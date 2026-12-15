
const scope = new URL(self.registration.scope);
const shell = new URL('index.html', scope).href;
const script = new URL(self.location.href);
const cachePrefix = 'london-christmas-offline-';
const cacheName = cachePrefix + '1-' + script.search;
const assets = [
  'index.html',
  'app.js?v=' + script.searchParams.get('app.js'),
  'guides.js?v=' + script.searchParams.get('guides.js'),
  'style.css?v=' + script.searchParams.get('style.css'),
  'offline.js?v=2',
  'vendor/leaflet.js', 'vendor/leaflet.css',
  'transit/nandos.jpg', 'transit/cafe-open.jpg', 'transit/british.jpg', 'transit/gallery.jpg',
  'transit/snv.webp', 'transit/vauxhall.webp', 'transit/south-kensington.webp', 'transit/clapham-junction.webp'
].map(path => new URL(path, scope).href);
const assetsByURL = new Set(assets);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (request.destination === 'image' && ['avatars.mds.yandex.net', 'image.m.dragonpass.com', 'oss-images.dragonpass.com.cn'].includes(url.hostname)) {
    event.respondWith(caches.match(request, {cacheName: 'london-pkx-photos-v1'}).then(saved => saved || fetch(request)));
    return;
  }
  if (!url.href.startsWith(scope.href)) return;
  if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === new URL(shell).pathname)) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(shell)));
    return;
  }
  if (assetsByURL.has(url.href)) {
    event.respondWith((async () => (await (await caches.open(cacheName)).match(request)) || fetch(request))());
  }
});
