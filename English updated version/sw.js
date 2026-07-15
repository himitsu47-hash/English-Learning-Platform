// ============================================
// SW.JS — Service Worker for Offline Support
// ============================================

const CACHE_NAME = 'english-mastery-v2';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/state.js',
  './js/router.js',
  './js/utils.js',
  './js/curriculum.js',
  './js/vocabulary.js',
  './js/ai-service.js',
  './js/gamification.js',
  './js/dashboard.js',
  './js/lesson.js',
  './js/learn.js',
  './js/writing.js',
  './js/conversation.js',
  './js/vocab-practice.js',
  './js/review.js',
  './js/screens.js',
  './manifest.json',
];

// Install — cache all assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS).catch(() => {
        // Silently fail for individual assets
        console.log('Some assets failed to cache');
      });
    })
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch — cache first, then network
self.addEventListener('fetch', (event) => {
  // Skip non-GET and API requests
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('generativelanguage.googleapis.com')) return;
  if (event.request.url.includes('fonts.googleapis.com')) {
    // Network first for fonts
    event.respondWith(
      fetch(event.request).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).then((fetchResponse) => {
        const clone = fetchResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return fetchResponse;
      });
    }).catch(() => {
      // Fallback for navigation
      if (event.request.mode === 'navigate') {
        return caches.match('./index.html');
      }
    })
  );
});
