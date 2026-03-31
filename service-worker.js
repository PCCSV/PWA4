const CACHE = "inspection-cache";

self.addEventListener("install", e => {

  e.waitUntil(

    caches.open(CACHE).then(cache => {

      return cache.addAll([
        "/",
        "/index.html",
        "/inspection.html",
        "/js/app.js",
        "/css/styles.css"
      ]);

    })

  );

});

self.addEventListener("fetch", e => {

  e.respondWith(

    caches.match(e.request)
    .then(r => r || fetch(e.request))

  );

});