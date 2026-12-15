const CACHE_NAME = 'stress-type-v7-storycard-bridge225-viral1';
const ASSETS = [
  '/stress-type/',
  '/stress-type/index.html',
  '/stress-type/js/i18n.js',
  '/stress-type/js/locales/ko.json',
  '/stress-type/js/locales/en.json',
  '/stress-type/js/locales/ja.json',
  '/stress-type/js/locales/zh.json',
  '/stress-type/js/locales/hi.json',
  '/stress-type/js/locales/ru.json',
  '/stress-type/js/locales/es.json',
  '/stress-type/js/locales/pt.json',
  '/stress-type/js/locales/id.json',
  '/stress-type/js/locales/tr.json',
  '/stress-type/js/locales/de.json',
  '/stress-type/js/locales/fr.json',
  '/stress-type/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
