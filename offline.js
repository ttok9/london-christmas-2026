
const offlineButton = document.getElementById('offline-save');
const offlineStatus = document.getElementById('offline-status');

async function checkTransferPhoto(cache, url) {
  const photo = new Image();
  photo.referrerPolicy = 'no-referrer';
  try {
    if (!await cache.match(url)) {
      const response = await fetch(url, {mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!response.ok && response.type !== 'opaque') return false;
      await cache.put(url, response);
    }
    photo.src = url;
    await photo.decode();
    return Boolean(await cache.match(url));
  } catch {
    await cache.delete(url);
    return false;
  }
}

async function saveOffline() {
  offlineButton.disabled = true;
  offlineStatus.textContent = '저장 중…';
  let timeout;
  try {
    if (!navigator.serviceWorker) throw new Error('Service worker unavailable');
    const workerURL = new URL('sw.js', location.href);
    for (const name of ['app.js', 'guides.js', 'style.css']) {
      const asset = document.querySelector('[src^="' + name + '?"] , [href^="' + name + '?"]');
      workerURL.searchParams.set(name, new URL(asset.src || asset.href).searchParams.get('v'));
    }
    const preparing = (async () => {
      const registration = await navigator.serviceWorker.register(workerURL);
      await registration.update().catch(() => {});
      const worker = registration.installing || registration.waiting || registration.active;
      if (!worker) throw new Error('Worker unavailable');
      if (worker.state !== 'activated') {
        await new Promise((resolve, reject) => {
          const check = () => {
            if (worker.state === 'activated' || worker.state === 'redundant') {
              worker.removeEventListener('statechange', check);
              worker.state === 'activated' ? resolve() : reject(new Error('Install failed'));
            }
          };
          worker.addEventListener('statechange', check);
          check();
        });
      }
    })();
    await Promise.race([preparing, new Promise((_, reject) => {
      timeout = setTimeout(() => reject(new Error('Save timed out')), 30000);
    })]);
    offlineStatus.textContent = '일정 저장 완료 · 환승 사진 확인 중…';
    clearTimeout(timeout);
    const photos = Object.values(transferPhotos);
    const checkPhotos = async () => {
      const cache = await caches.open('london-pkx-photos-v1');
      const results = await Promise.all(photos.map(url => checkTransferPhoto(cache, url)));
      return results.filter(Boolean).length;
    };
    const count = await Promise.race([
      checkPhotos().catch(() => null),
      new Promise(resolve => { timeout = setTimeout(() => resolve(null), 15000); })
    ]);
    offlineStatus.textContent = count === photos.length
      ? '오프라인 저장 완료 · 다싱 환승 사진 ' + count + '장 포함'
      : '일정·길 안내 저장 완료 · 환승 사진 ' + (count === null ? '확인 지연' : count + '/' + photos.length) + ' · 다시 저장해 주세요.';
  } catch {
    offlineStatus.textContent = '저장하지 못했어요. 인터넷 연결과 Safari 일반 탭을 확인해 주세요.';
  } finally {
    clearTimeout(timeout);
    offlineButton.disabled = false;
  }
}

offlineButton.addEventListener('click', saveOffline);
