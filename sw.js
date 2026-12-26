/* Service Worker cho Naruto Wiki — hỗ trợ mở nhanh & offline cơ bản */
const CACHE_NAME = 'naruto-wiki-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './quests.html',
  './videos.html',
  './styles.css',
  './wiki.css',
  './chatbot.css',
  './config.js',
  './guides.js',
  './quests-data.js',
  './wiki-shops-data.js',
  './wiki-addons.js',
  './sync.js',
  './app.js',
  './videos.js',
  './chatbot.js',
  './favicon.svg',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Chỉ cache tài nguyên cùng origin (không can thiệp Supabase / YouTube / Google Fonts)
  if (url.origin !== self.location.origin) return;

  // HTML, JS, CSS: ưu tiên mạng (để nhận bản cập nhật mới ngay), fallback cache khi offline
  const isCodeOrDoc = req.mode === 'navigate'
    || req.headers.get('accept')?.includes('text/html')
    || /\.(js|css)(\?|$)/i.test(url.pathname);
  if (isCodeOrDoc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Hình ảnh & tài nguyên tĩnh khác: trả từ cache trước, cập nhật ngầm ở background
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
