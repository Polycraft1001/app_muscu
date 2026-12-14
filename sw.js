// Service worker : l'app fonctionne hors ligne (sous-sol de la salle 😉)
// Change le numéro de version à chaque mise à jour importante.
const CACHE = 'muscu-v3';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

const put = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Page principale : réseau d'abord (mises à jour immédiates), cache si pas de réseau ou réseau trop lent
  if (e.request.mode === 'navigate') {
    e.respondWith(new Promise(resolve => {
      let done = false;
      const fallback = () => caches.match('./index.html').then(r => r || caches.match('./'));
      const timer = setTimeout(() => { if (!done) { done = true; fallback().then(resolve); } }, 3000);
      fetch(e.request).then(res => { put('./index.html', res); if (!done) { done = true; clearTimeout(timer); resolve(res); } })
        .catch(() => { if (!done) { done = true; clearTimeout(timer); fallback().then(resolve); } });
    }));
    return;
  }

  // Autres fichiers : cache d'abord, mise à jour en arrière-plan
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(cached => {
      const network = fetch(e.request).then(res => put(e.request, res)).catch(() => cached);
      return cached || network;
    })
  );
});
