// Service worker mínimo de Aiora: permite instalar la app en el celular.
// No guarda datos en caché: siempre pide la versión más reciente a la red.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<h1 style="font-family:sans-serif">Sin conexión</h1><p style="font-family:sans-serif">Revisa tu internet y vuelve a abrir Aiora.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
