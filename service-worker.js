const CACHE_NAME = "qinggan-trip-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/app-icon.svg",
  "./assets/mingsha-crescent.jpg",
  "./assets/xining.jpg",
  "./assets/dunhuang-night.jpg",
  "./assets/dadi-zhizi.jpg",
  "./assets/golmud.jpg",
  "./assets/mogao.jpg",
  "./assets/water-yadan.jpg",
  "./assets/jiayuguan.jpg",
  "./assets/chaka.jpg",
  "./assets/qilian.jpg",
  "./assets/gobi-road.jpg",
  "./assets/emerald-lake.jpg",
  "./assets/yulin-caves.jpg",
  "./assets/qinghai-lake.jpg",
  "./assets/zhangye-danxia.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      });
    })
  );
});
