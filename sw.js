// Service Worker: merkt sich die App-Dateien, damit Kartney auch ohne Internet startet.
const CACHE = 'kartney-v20';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'kartney-ics').map(k => caches.delete(k))))); self.clients.claim(); });
// Erst im Internet nach einer neuen Version schauen, sonst die gemerkte nehmen.
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  // Die Kalenderdatei mit den Terminen liegt nur auf dem Gerät und wird von hier ausgeliefert.
  if (new URL(e.request.url).pathname.endsWith('/kartney-termine.ics')){ e.respondWith(caches.open('kartney-ics').then(c => c.match(e.request, {ignoreSearch:true})).then(r => r || new Response('', {status:404}))); return; }
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request))); });
