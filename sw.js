// Offline lernen: immer erst das Neueste aus dem Netz, sonst die zuletzt geladene Fassung.
const LAGER = "vokabeln-1";
const SEITE = ["./", "style.css", "schrift.css", "stand.js", "woerter.js", "kontexte.js", "bilder.js", "texte.js", "konfig.js", "konto.js", "app.js", "firebase.js", "bild/logo.svg", "schrift/onest-latin-wght-normal.woff2", "schrift/onest-latin-ext-wght-normal.woff2", "schrift/onest-cyrillic-wght-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(SEITE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("vokabeln-") && n !== LAGER).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const lager = await caches.open(LAGER), alt = () => lager.match(e.request, { ignoreSearch: true });
    const netz = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok && !u.search) lager.put(e.request, r.clone()); return r; });
    netz.catch(() => {});
    try { return await Promise.race([netz, new Promise((_, nein) => setTimeout(nein, 4000))]); }
    catch { return await alt() || netz; }
  })());
});
