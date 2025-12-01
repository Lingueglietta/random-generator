self.addEventListener("install", e=>{
  e.waitUntil(caches.open("random-generator-cache").then(cache=>{
    return cache.addAll(["index.html","manifest.json","logo.png","ping.mp3"]);
  }));
});
self.addEventListener("fetch", e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
