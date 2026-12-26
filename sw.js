/* 宝库商城离线缓存 perf-stability-20261226：弱网先给缓存，API/下载永不缓存。 */
const CACHE = 'baoku-v20261226-stylefix1';
const CORE = ['./', 'services', 'samples', 'flow', 'order', 'forum', 'chat', 'help', 'complaint', 'changelog', '/shop.css?v=20261226mailspeed1', '/shop.js?v=20261226mailspeed1', 'detail.css?v=20261226dockfix1', 'detail.js?v=20261226dockfix1'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function cachePut(req, res) {
  if (!res || !res.ok || res.type !== 'basic') return res;
  const copy = res.clone();
  caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
  return res;
}
function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))]);
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/api/') || url.pathname.endsWith('/config.js')) return;
  if (/\.(pdf|docx|pptx|xlsx|mp4|dxf|obj|stl|csv|md|py|srt|txt|cs|cpp|h|cir|gbr)$/i.test(url.pathname)
      && !url.pathname.endsWith('/llms.txt') && !url.pathname.endsWith('/robots.txt')
      && !url.pathname.endsWith('/security.txt')) return;
  if (req.mode === 'navigate') {
    e.respondWith(withTimeout(fetch(req), 2800).then(r => cachePut(req, r))
      .catch(() => caches.match(req, {ignoreSearch: true})
        .then(hit => hit || caches.match('./'))
        .then(hit => hit || fetch(req))));
    return;
  }
  const isCode = /\.(css|js)$/.test(url.pathname);
  if (isCode) {
    // 样式/脚本永不因超时丢弃：网络优先，失败回缓存，再失败重试网络
    e.respondWith(fetch(req,{cache:'no-store'}).then(r=>cachePut(req,r))
      .catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const network = fetch(req).then(r => cachePut(req, r)).catch(() => hit);
    if (hit) { e.waitUntil(network.catch(() => {})); return hit; }
    return network;
  }));
});
