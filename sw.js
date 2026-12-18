/* Questa app si è spostata in ByBle PoliTo: il vecchio service worker cancella le sue cache, si disinstalla e ricarica la pagina */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const ks = await caches.keys();
  await Promise.all(ks.filter(k => k.startsWith("informatica-")).map(k => caches.delete(k)));
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => { try { c.navigate(c.url); } catch (x) {} });
})()));
