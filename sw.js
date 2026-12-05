const CACHE_NAME = "radref-pwa-v28";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/core.js",
  "./js/data/glossary.js",
  "./js/data/protocols.js",
  "./js/calculators/geral-contraste.js",
  "./js/calculators/abdome-torax.js",
  "./js/calculators/neuro-msk.js",
  "./js/calculators/msk-joints.js",
  "./js/calculators/usg-obs-ped.js",
  "./js/visuals/pacs-engine.js",
  "./js/visuals/neuro-realistic.js",
  "./js/visuals/abdome-realistic.js",
  "./js/visuals/msk-realistic.js",
  "./js/visuals/torax-realistic.js",
  "./js/visuals/usg-realistic.js",
  "./js/visuals/ped-realistic.js",
  "./js/visuals/obs-realistic.js",
  "./js/visuals/geral-contraste-realistic.js",
  "./js/archive/auth-store.js",
  "./js/archive/my-archive.js",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // Stale-while-revalidate para assets locais (inclusive imagens futuras em /assets/)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});
