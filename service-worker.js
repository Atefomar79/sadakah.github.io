const STATIC_CACHE_NAME = 'sadka-quran-static-v8'; // قم بزيادة الرقم إلى v8
const DYNAMIC_CACHE_NAME = 'sadka-quran-dynamic-v8'; // قم بزيادة الرقم إلى v8

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// البيانات الأساسية مع روابط HTTPS المؤكدة
const CORE_DATA_ASSETS = [
    'https://api.alquran.cloud/v1/quran/quran-uthmani',
    'https://api.quran.com/api/v4/quran/verses/uthmani?surah_number=36'
];


self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME).then(cache => {
        return cache.addAll(STATIC_ASSETS);
    }).then(() => {
        return caches.open(DYNAMIC_CACHE_NAME).then(cache => {
            return cache.addAll(CORE_DATA_ASSETS);
        });
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(keys
        .filter(key => key !== STATIC_CACHE_NAME && key !== DYNAMIC_CACHE_NAME)
        .map(key => caches.delete(key))
      ).then(() => {
        return self.clients.claim();
      });
    })
  );
});

self.addEventListener('fetch', event => {
  const requestUrl = new URL(event.request.url);

  // إذا كان الطلب لأحد الـ APIs، ابحث في الذاكرة أولاً
  if (requestUrl.hostname === 'api.quran.com' || requestUrl.hostname === 'api.alquran.cloud') {
      event.respondWith(
          caches.match(event.request).then(response => {
              return response || fetch(event.request);
          })
      );
  } else {
    // للملفات الأخرى، استخدم نفس الاستراتيجية
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request);
      })
    );
  }
});