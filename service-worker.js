const STATIC_CACHE_NAME = 'sadka-quran-static-v7'; // تحديث الإصدار
const DYNAMIC_CACHE_NAME = 'sadka-quran-dynamic-v7';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

const CORE_DATA_ASSETS = [
    'https://api.alquran.cloud/v1/quran/quran-uthmani', // نص القرآن كاملاً
    'https://api.quran.com/api/v4/quran/verses/uthmani?surah_number=36' // نص سورة يس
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
  event.respondWith(
    caches.match(event.request).then(response => {
        return response || fetch(event.request).catch(() => {
            // يمكنك هنا إرجاع صفحة أوفلاين احتياطية إذا فشل كل شيء
        });
    })
  );
});