// Cache-first so the app (and its ~40 MB of models) works offline after the first reading.
const CACHE = 'samudrika-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const isPage = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async c => {
    if (isPage) { // network first for the page itself, so updates arrive
      try { const r = await fetch(e.request); c.put(e.request, r.clone()); return r; } catch (_) { return (await c.match(e.request)) || (await c.match('./')); }
    }
    const hit = await c.match(e.request); if (hit) return hit;
    const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r;
  }));
});
