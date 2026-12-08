// Service worker: English Grammar A1–B2
//
// Strategy (changed from v1):
//  - The whole course lives inside index.html (HTML+CSS+JS in one file), so
//    that document is now served NETWORK-FIRST: online users always get the
//    latest lessons/quizzes immediately, no more waiting on a manual
//    CACHE_NAME bump. Offline users still fall back to the last cached copy.
//  - Static, effectively-immutable assets (fonts, icons, manifest) stay
//    CACHE-FIRST for instant offline loads and fewer network requests.
//
// You still don't need to remember to bump CACHE_NAME for content changes.
// Only bump it if you change *which files* are precached (e.g. add/rename
// a font or icon in STATIC_ASSETS) — that's what forces old cached static
// files to be dropped on activate.
const CACHE_NAME = 'grammar-a1-b2-v5';

//  - VERSION — штамп релиза (tools/stamp-version.js). Нужен, чтобы sw.js
//    менялся при каждом релизе: браузер видит новый воркер и ставит его.
//    Кэши он не трогает — их имя выше. Руками не править.
const VERSION = '2026-12-08.11';

//  - Картинки (assets/img/*.webp) — отдельный кэш, который activate не стирает.
//    Версии -640 кладутся сразу при установке, полные — при первом показе;
//    офлайн вместо недостающей полной отдаётся -640. Заменил картинку под
//    тем же именем — подними IMG_CACHE.
const IMG_CACHE = 'grammar-img-v1';
const IMG_PRECACHE = [
  'scene-pharmacy', 'scene-football', 'scene-pool', 'scene-lake', 'scene-stables', 'scene-office',
  'scene-morning', 'scene-blackout', 'scene-fitness', 'scene-astana', 'scene-newyear', 'scene-client', 'scene-call', 'scene-alina-books', 'scene-august', 'scene-supermarket',
  'cast-karolina', 'cast-son', 'cast-daughter', 'world-map',
  'mom-a1-tobe', 'mom-a1-havegot', 'mom-a1-articles', 'mom-a1-plurals', 'mom-a1-pronouns', 'mom-a1-demonstratives', 'mom-a1-thereis',
  'mom-a1-prepositions', 'mom-a1-questionwords', 'mom-a1-imperatives', 'mom-a1-can', 'mom-a1-someany', 'mom-a1-pastbe',
  'cast-mom-family', 'cast-mom-hero', 'cast-mom-son1', 'cast-mom-son2', 'cast-mom-dau', 'cast-mom-gdau', 'cast-mom-gson', 'cast-mom-nb'
].map((id) => './assets/img/' + id + '-640.webp');

// Anything matched here is served network-first.
const HTML_URLS = ['./', './index.html'];

const STATIC_ASSETS = [
  './manifest.json',
  './assets/fonts/manrope-cyrillic-500.woff2',
  './assets/fonts/manrope-latin-500.woff2',
  './assets/fonts/manrope-cyrillic-700.woff2',
  './assets/fonts/manrope-latin-700.woff2',
  './assets/fonts/manrope-cyrillic-800.woff2',
  './assets/fonts/manrope-latin-800.woff2',
  './assets/fonts/golos-text-cyrillic-400.woff2',
  './assets/fonts/golos-text-latin-400.woff2',
  './assets/fonts/golos-text-cyrillic-500.woff2',
  './assets/fonts/golos-text-latin-500.woff2',
  './assets/fonts/golos-text-cyrillic-600.woff2',
  './assets/fonts/golos-text-latin-600.woff2',
  './assets/fonts/golos-text-cyrillic-700.woff2',
  './assets/fonts/golos-text-latin-700.woff2',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-192-maskable.png',
  './assets/icons/icon-512-maskable.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon-32.png',
  './assets/icons/favicon-16.png'
];

const ASSETS_TO_CACHE = HTML_URLS.concat(STATIC_ASSETS);

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)),
      caches.open(IMG_CACHE).then((cache) => cache.addAll(IMG_PRECACHE))
    ])
  );
  // skipWaiting здесь нет: новый воркер не должен подхватывать открытую
  // страницу посреди занятия. Он ждёт, пока плашка «Обновить» пришлёт
  // SKIP_WAITING. Первая установка активируется сама.
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME && key !== IMG_CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isHtmlRequest(request) {
  if (request.mode === 'navigate') return true;
  const path = new URL(request.url).pathname;
  return path.endsWith('/') || path.endsWith('/index.html');
}

function isImgRequest(request) {
  const url = new URL(request.url);
  return url.origin === self.location.origin && /\/assets\/img\/[^/]+\.webp$/.test(url.pathname);
}

async function imgResponse(request) {
  const cache = await caches.open(IMG_CACHE);
  const hit = await cache.match(request.url);
  if (hit) return hit;
  try {
    const res = await fetch(request.url);
    if (res.ok) await cache.put(request.url, res.clone());
    return res;
  } catch (e) {
    const small = await cache.match(request.url.replace(/(-640)?\.webp$/, '-640.webp'));
    if (small) return small;
    throw e;
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const request = event.request;

  // version.json — вопрос «что сейчас на сервере»: ответ из кэша его убил бы.
  if (new URL(request.url).pathname.endsWith('/version.json')) return;

  if (isImgRequest(request)) {
    event.respondWith(imgResponse(request));
    return;
  }

  if (isHtmlRequest(request)) {
    // Network-first: try to get the freshest lesson content. Cache a copy
    // as we go, so offline visitors still get the most recent successful
    // load rather than whatever was cached at install time.
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Static assets: cache-first for instant offline loads.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok && request.url.startsWith(self.location.origin)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
