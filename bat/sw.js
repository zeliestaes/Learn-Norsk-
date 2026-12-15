/* Service worker : application utilisable hors ligne.
   La liste PRECACHE est générée par `node scripts/build-sw.js`. */
const VERSION = '7683682eea';
const CACHE = 'bat-' + VERSION;
const PRECACHE = ['./'];
// -- PRECACHE-START
PRECACHE.push("./app.js", "./assets/nunito.woff2", "./audio.js", "./bateau.json", "./boat.js", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./illus.js", "./index.html", "./manifest.webmanifest", "./style.css", "./util.js");
// -- PRECACHE-END

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bat-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord (les mises à jour apparaissent dès que l'appli est ouverte avec internet),
// cache en secours pour le mode hors ligne.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
      if (r.ok) cache.put(req, r.clone());
      return r;
    } catch {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') { const home = await cache.match('./'); if (home) return home; }
      throw new Error('offline');
    }
  })());
});
