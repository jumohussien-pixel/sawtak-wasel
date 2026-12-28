/* ================= Service Worker لتشغيل التطبيق سريع وأوفلاين ================= */
const CACHE_NAME = "sawtak-wasel-v16";

// الملفات الأساسية المطلوبة عشان التطبيق يفتح حتى من غير إنترنت
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./evidence.html",
  "./style.css",
  "./app.js",
  "./privacy-notes.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

// عند التثبيت: نحفظ الملفات الأساسية في الكاش
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS);
    })
  );
  self.skipWaiting();
});

// عند التفعيل: نمسح أي نسخ كاش قديمة عشان التحديثات توصل فوراً
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) {
            return key !== CACHE_NAME;
          })
          .map(function (oldKey) {
            return caches.delete(oldKey);
          })
      );
    })
  );
  self.clients.claim();
});

// عند أي طلب: نجرب الشبكة الأول عشان نعرض أحدث نسخة، ولو مفيش نت نرجع للكاش فوراً
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith("/api/")) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(function (networkResponse) {
        if (networkResponse && networkResponse.ok) {
          const responseCopy = networkResponse.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            return cache.put(event.request, responseCopy);
          }).catch(function () {});
        }
        return networkResponse;
      })
      .catch(function () {
        return caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
          if (cached) {
            return cached;
          }
          if (event.request.mode === "navigate") {
            return caches.match("./").then(function (rootCached) {
              return rootCached || caches.match("./index.html");
            });
          }
          return undefined;
        });
      })
  );
});
