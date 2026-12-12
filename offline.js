
const offlineButton = document.getElementById('offline-save');
const offlineStatus = document.getElementById('offline-status');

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
    offlineStatus.textContent = '오프라인 저장 완료';
  } catch {
    offlineStatus.textContent = '저장하지 못했어요. 인터넷 연결과 Safari 일반 탭을 확인해 주세요.';
  } finally {
    clearTimeout(timeout);
    offlineButton.disabled = false;
  }
}

offlineButton.addEventListener('click', saveOffline);
