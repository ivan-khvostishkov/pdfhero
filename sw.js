// PDFhero Service Worker — cache-first, one cache per version
//
// APP_VERSION is the single source of truth for the application version.
// The cache name is derived from it, index.html reads it back out of this
// file (see appVersionPromise), and the release workflow names the
// deployment bundle after it. Bump it here on every commit — nowhere else.
//
// How a release reaches people who already have PDFhero: the browser checks
// sw.js on every visit (it is served uncached), sees the new version, and
// installs this worker, which fills a fresh cache. It then takes over at
// once and deletes the old caches; the open page offers a reload.
const APP_VERSION = '1.18.0';

const CACHE_NAME = `pdfhero-v${APP_VERSION}`;

const CACHED_URLS = [
  './',
  './index.html',
  './manifest.json',
  './pdfcpu.wasm',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs',
  'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js',
];

// ICC profiles for PDFs built from images (see index.html, ICC_FILES).
// Pre-cached when present; a missing one must not stop the app installing.
const OPTIONAL_URLS = [
  './icc/CoatedFOGRA39.icc',
  './icc/sRGB.icc',
];

// Install: pre-cache all known assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(CACHED_URLS).then(() =>
        Promise.all(OPTIONAL_URLS.map((url) => cache.add(url).catch(() => {})))))
  );
  // Activate immediately without waiting for existing clients to close
  self.skipWaiting();
});

// Activate: remove any old versioned caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    )
  );
  // Take control of all open clients immediately
  self.clients.claim();
});

// Fetch: serve from cache, fall back to network and cache the response
self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  // Never serve this script from the cache: index.html reads APP_VERSION
  // back out of it, and a cached copy would keep reporting the version of
  // the release that first cached it.
  if (new URL(event.request.url).pathname.endsWith('/sw.js')) return;

  // Opening the app — the start URL, a bookmark, a file handed over by the
  // OS — is a navigation. Offline, any of them gets the cached app; query
  // strings and the like must not make it miss.
  const isNavigation = event.request.mode === 'navigate';

  event.respondWith(
    caches.match(event.request, { ignoreSearch: isNavigation }).then((cached) => {
      if (cached) {
        return cached;
      }
      if (isNavigation) {
        return caches.match('./index.html').then((app) => app || fetch(event.request));
      }

      // Not in cache — fetch from network and cache for future use
      return fetch(event.request)
        .then((response) => {
          // Only cache valid, non-opaque responses
          if (
            !response ||
            response.status !== 200 ||
            response.type === 'error'
          ) {
            return response;
          }

          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return response;
        })
        .catch(() => {
          // Network failed and nothing in cache — return nothing gracefully
          return new Response('Network error and no cached response available.', {
            status: 503,
            statusText: 'Service Unavailable',
          });
        });
    })
  );
});
