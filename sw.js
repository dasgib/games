/* Gemeinsamer Service Worker für alle Spiele unter /games/.
   Netzwerk zuerst, am HTTP-Cache vorbei (GitHub Pages cacht 10 Minuten):
   Wer eine App neu startet, bekommt immer die aktuelle Version.
   Ohne Netz kommt der zuletzt geladene Stand aus dem Cache. */
const CACHE = 'games-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // Schriften usw. normal laden
  e.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: 'no-cache' }); // fragt beim Server nach, ob es etwas Neues gibt
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    } catch (err) {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
