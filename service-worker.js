 const CACHE_NAME = "pinokies-v3";

const urlsToCache = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/script.js",

  "./images/logo.png",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./images/cover.jpg",

  "./images/menu1.jpg",
  "./images/menu2.jpg",
  "./images/menu3.jpg",
  "./images/menu4.jpg",
  "./images/menu5.jpg"
];

self.addEventListener("install", event => {

  event.waitUntil(
    caches.open(CACHE_NAME)
    .then(cache => {
      return cache.addAll(urlsToCache);
    })
  );

});


self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys => {

      return Promise.all(

        keys.map(key => {

          if(key !== CACHE_NAME){

            return caches.delete(key);

          }

        })

      );

    })

  );

});


self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request)

    .then(response => {

      return response || fetch(event.request);

    })

    .catch(() => {

      return caches.match("./index.html");

    })

  );

});