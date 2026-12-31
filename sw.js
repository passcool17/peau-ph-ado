// Service worker de « Ma peau et son pH ». Change VERSION à chaque publication.
const VERSION = '1.2.1';
const CACHE = 'peau-ph-ado-' + VERSION;
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/app.js', 'js/data.js', 'js/natural.js', 'js/product.js', 'js/oat.js', 'js/avatar.js', 'js/voice.js', 'js/label.js', 'audio/manifest.json',
  'audio/recette-01.mp3', 'audio/recette-02.mp3', 'audio/recette-03.mp3', 'audio/recette-04.mp3', 'audio/recette-05.mp3', 'audio/recette-06.mp3', 'audio/recette-07.mp3', 'audio/guide-01.mp3', 'audio/guide-02.mp3', 'audio/guide-03.mp3', 'audio/guide-04.mp3', 'audio/guide-05.mp3', 'audio/guide-06.mp3', 'audio/routine-matin-01.mp3', 'audio/routine-matin-02.mp3', 'audio/routine-matin-03.mp3', 'audio/routine-soir-01.mp3', 'audio/routine-soir-02.mp3',
  'fonts/figtree-latin.woff2', 'fonts/figtree-latin-ext.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'og-card.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('peau-ph-ado-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
async function audioRange(res, range) {
  if (!res || res.status !== 200 || !range) return res;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!m || (!m[1] && !m[2])) return res;
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start, end;
  if (!m[1]) { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1; }
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
    'Content-Length': String(end - start + 1)
  } });
}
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
  e.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(audio ? new Request(u.href) : req).then((r) => {
    if (audio && r.status === 200) { const copy = r.clone(); c.put(u.href, copy); }
    return r;
  })).then((r) => audio ? audioRange(r, req.headers.get('range')) : r));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));
    if (c) return c.focus();
    return self.clients.openWindow('./#/routine');
  }));
});
