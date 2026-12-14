'use strict';
// The Flutter site that used to live here is gone. If a browser still has its
// service worker, this replacement removes it and reloads open tabs, so they
// pick up the redirect instead of an old cached copy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try { for (const key of await caches.keys()) await caches.delete(key); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => { if (c.url && 'navigate' in c) c.navigate(c.url); });
    } catch (e) {}
  })());
});
