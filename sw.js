// Macht die Seite ohne Empfang verfügbar. Gespeichert wird nur die Seite selbst, nie etwas, das jemand antippt.
// Zuerst das Netz, damit Warnungen aktuell sind. Kommt drei Sekunden lang nichts, die gespeicherte Fassung.
const C = 'heimkommen-3';
const DATEIEN = ['./', './index.html', './en.html', './manifest.webmanifest', './manifest-en.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const netz = fetch(e.request).then(async r => { if (r.ok) await (await caches.open(C)).put(e.request, r.clone()); return r; });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith((async () => {
    const alt = await caches.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await caches.match('./index.html'));
    if (!alt) return netz;
    return Promise.race([netz.then(r => r.ok ? r : alt, () => alt), new Promise(r => setTimeout(r, 3000, alt))]);
  })());
});
