// غيّر رقم النسخة (v1 إلى v2 ...) كلما عدّلت أي ملف، ليحدّث الهاتف نسخته عند أول اتصال.
const CACHE = 'san3aty-services-v1';
const CORE = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './fonts/el-messiri-arabic-700-normal.woff2', './fonts/el-messiri-latin-700-normal.woff2', './fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2', './fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2', './fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2', './fonts/ibm-plex-sans-arabic-latin-400-normal.woff2', './fonts/ibm-plex-sans-arabic-latin-500-normal.woff2', './fonts/ibm-plex-sans-arabic-latin-700-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    // أي صورة مكتوب مسارها في app.js (داخل مجلد images) تُحفظ تلقائياً للعمل بدون إنترنت
    try {
      const js = await (await fetch('./app.js', { cache: 'reload' })).text();
      const imgs = [...new Set(js.match(/images\/[\w.\-\/]+\.(?:jpe?g|png|webp|avif|gif)/gi) || [])];
      await Promise.allSettled(imgs.map(u => c.add(new Request('./' + u, { cache: 'reload' }))));
    } catch (err) {}
  })());
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// الملفات من الذاكرة أولاً (للعمل بدون إنترنت)، مع تحديثها بصمت عند وجود اتصال
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => hit || caches.match('./index.html'));
    return hit || net;
  }));
});
