/* Offline support. Own files: network first (3s), then saved copy. Photos, fonts, Leaflet: saved copy first.
   Map tiles are left alone on purpose. */
var SHELL = "jp-shell-v2", EXT = "jp-ext-v2";
var FILES = ["./", "index.html", "css/app.css", "js/app.js", "js/data.js", "manifest.webmanifest", "icons/icon.svg", "icons/icon-180.png", "icons/icon-192.png"];
var CDN = [
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css",
  "https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@500;700&display=swap"
];
var HOSTS = /^(upload\.wikimedia\.org|thumb\.wikimedia\.org|fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/;

self.addEventListener("install", function (e) {
  e.waitUntil(Promise.all([
    caches.open(SHELL).then(function (c) {
      return Promise.all(FILES.map(function (f) { return c.add(new Request(f, { cache: "reload" })).catch(function () {}); }));
    }),
    caches.open(EXT).then(function (c) {
      return Promise.all(CDN.map(function (u) { return c.add(new Request(u, { mode: "cors", credentials: "omit" })).catch(function () {}); }));
    })
  ]).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("jp-") === 0 && k !== SHELL && k !== EXT; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function networkFirst(req) {
  return caches.open(SHELL).then(function (cache) {
    var saved = function () {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || (req.mode === "navigate" ? cache.match("index.html") : undefined);
      });
    };
    /* no-cache: ask the server every time, so an edited plan is not held back by the 10 minute browser cache.
       A server error must not replace a good saved copy. */
    var net = fetch(req, { cache: "no-cache" }).then(function (res) {
      if (res.ok) { cache.put(req, res.clone()); return res; }
      return saved().then(function (hit) { return hit || res; });
    });
    var slow = new Promise(function (resolve) { setTimeout(resolve, 3000); }).then(saved);
    return Promise.race([net, slow]).then(function (res) { return res || net; }).catch(function () {
      return saved().then(function (hit) { return hit || Response.error(); });
    });
  });
}

function cacheFirst(req) {
  return caches.open(EXT).then(function (cache) {
    return cache.match(req.url, { ignoreVary: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res.ok) cache.put(req.url, res.clone());
        return res;
      });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) e.respondWith(networkFirst(req));
  else if (HOSTS.test(url.hostname)) e.respondWith(cacheFirst(req));
});
