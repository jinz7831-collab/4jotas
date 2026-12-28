// Permite abrir la app sin internet. Primero busca la versión nueva y, si no hay red, usa la guardada.
const CAJA = 'bolsa-v8', BASE = ['./', 'index.html', 'estilo.css', 'contenido.js', 'clases.js', 'logica.js', 'jota.js', 'app.js', 'manifest.webmanifest', 'logo.svg', 'icono-180.png', 'icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bolsa-') && x !== CAJA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('/voz/')) return;   // el audio va directo a la red
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CAJA).then(c => c.put(e.request, copia))); } return r; }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
