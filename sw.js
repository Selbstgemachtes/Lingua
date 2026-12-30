// Learning offline: always the latest from the network first, otherwise the version loaded last.
const CACHE = "lingua-1";
const FILES = ["./", "style.css", "fonts.css", "storage.js", "words.js", "topics.js", "pictures.js", "texts.js", "config.js", "account.js", "install.js", "app.js", "firebase.js", "img/logo.svg", "fonts/onest-latin-wght-normal.woff2", "fonts/onest-latin-ext-wght-normal.woff2", "fonts/onest-cyrillic-wght-normal.woff2"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(
  caches.keys().then(names => Promise.all(names.filter(name => name.startsWith("lingua-") && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const network = fetch(event.request, { cache: "no-cache" }).then(response => {
      if (response.ok && !url.search) cache.put(event.request, response.clone());
      return response;
    });
    network.catch(() => {});
    try {
      return await Promise.race([network, new Promise((_, reject) => setTimeout(reject, 4000))]);
    } catch {
      return await cache.match(event.request, { ignoreSearch: true }) || network;
    }
  })());
});
