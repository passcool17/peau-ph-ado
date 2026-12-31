// Service worker de « Ma peau et son pH ». Change VERSION à chaque publication.
const VERSION = '1.2.0';
const CACHE = 'peau-ph-ado-' + VERSION;
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/app.js', 'js/data.js', 'js/natural.js', 'js/product.js', 'js/oat.js', 'js/avatar.js', 'js/voice.js', 'js/label.js', 'audio/manifest.json',
  'fonts/figtree-latin.woff2', 'fonts/figtree-latin-ext.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'og-card.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('peau-ph-ado-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => (r.ok ? r : caches.open(CACHE).then((c) => c.match('index.html')))).catch(() => caches.open(CACHE).then((c) => c.match('index.html'))));
    return;
  }
  const audio = u.pathname.includes('/audio/') && u.pathname.endsWith('.mp3');
  e.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(req).then((r) => {
    if (audio && r.ok) { const copy = r.clone(); c.put(req, copy); }
    return r;
  })));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));
    if (c) return c.focus();
    return self.clients.openWindow('./#/routine');
  }));
});
