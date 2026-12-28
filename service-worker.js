/* أَثَر: يفتح الموقع بدون إنترنت ويحفظ الخطوط والصور للقراءة بلا اتصال */
const SHELL = 'athar-shell-v6';
const RUNTIME = 'athar-rt-v4';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // لا نخزّن طلبات قاعدة البيانات والحسابات أبدًا (إلا الصور العامة)
  if (url.hostname.endsWith('.supabase.co') && !url.pathname.startsWith('/storage/v1/object/public/')) return;

  // فتح الصفحة: الشبكة أولًا (لتصل التحديثات)، وعند انقطاع الإنترنت النسخة المحفوظة
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => { const copy = r.clone(); caches.open(SHELL).then((c) => c.put('./index.html', copy)); return r; })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // ملفات الموقع والخطوط والمكتبات والصور العامة: المحفوظ أولًا ثم التحديث في الخلفية
  const cacheable = url.origin === location.origin
    || /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)
    || url.hostname === 'cdn.jsdelivr.net'
    || url.pathname.startsWith('/storage/v1/object/public/');
  if (!cacheable) return;

  e.respondWith(
    caches.open(RUNTIME).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r && (r.status === 200 || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })
  );
});

// إشعارات الموبايل
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification('أَثَر', {
    body: d.text || 'لديك إشعار جديد', icon: './icon-192.png', badge: './icon-192.png',
    tag: d.id, data: { id: d.id }, dir: 'rtl', lang: 'ar'
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const c = list.find((x) => x.url.startsWith(self.registration.scope));
    if (c) { if (id) c.postMessage({ openNote: id }); return c.focus(); }
    return self.clients.openWindow(id ? './?n=' + encodeURIComponent(id) : './');
  }));
});
