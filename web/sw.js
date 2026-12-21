// Najpierw sieć (świeża wersja), a bez zasięgu ostatnia zapisana kopia.
const CACHE = 'f31';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add('./')));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(e.request, { signal: AbortSignal.timeout(3000) });
      if (fresh.ok) await cache.put('./', fresh.clone());
      return fresh;
    } catch {
      return (await cache.match('./')) || Response.error();
    }
  })());
});
