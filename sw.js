const CACHE_PREFIX = "radref-pwa-";
const CACHE_NAME = "radref-pwa-v45";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/radref-logo.svg",
  "./css/styles.css",
  "./js/core.js",
  "./js/data/glossary.js",
  "./js/data/glossary-extra.js?v=35",
  "./js/data/protocols.js",
  "./js/data/references.js",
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
  "./js/archive/auth-store.js?v=35",
  "./js/archive/image-editor.js?v=34",
  "./js/archive/my-archive.js?v=34",
  "./js/archive/report-templates.js?v=34",
  "./js/archive/study-mode.js?v=35",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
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
      Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc = event.request.mode === 'navigate' || /\.(html|js|css)$/i.test(url.pathname);
  if (isCodeOrDoc) {
    // Network-first para HTML/JS/CSS: sempre carrega a versão mais recente quando online e usa cache offline
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Stale-while-revalidate para imagens e ícones estáticos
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
});
