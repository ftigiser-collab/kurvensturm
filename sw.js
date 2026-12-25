// Offline-Cache. VERSION bei jedem Update ändern, sonst bleiben Geräte auf dem alten Stand
const VERSION = 'kufensturm-4';
const FILES = ["./", "index.html", "manifest.webmanifest", "lib/schriften.css", "daten.js", "sprites.js", "sim.js", "ton.js", "land.js", "bild.js", "ui.js", "img/a0.webp", "img/a1.webp", "img/a2.webp", "img/h0.webp", "img/h1.webp", "img/h2.webp", "img/m.webp", "img/m2.webp", "img/m3.webp", "img/n.webp", "img/s.webp", "img/u.webp", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('kufensturm-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Seite aus dem Netz, wenn möglich; alles andere aus dem Cache
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; if (r.mode === 'navigate') e.respondWith(fetch(r).catch(() => caches.match('index.html'))); else e.respondWith(caches.match(r).then(q => q || fetch(r))) });
