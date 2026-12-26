// Macht die Seite offline verfügbar. Zeigt sofort die gespeicherte Fassung und holt im Hintergrund die neue.
const C = 'heimkommen-1';
const DATEIEN = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(DATEIEN)).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(treffer => {
    const netz = fetch(e.request).then(r => { if (r && r.ok) { const kopie = r.clone(); caches.open(C).then(c => c.put(e.request, kopie)); } return r; }).catch(() => treffer || caches.match('./index.html'));
    return treffer || netz;
  }));
});
