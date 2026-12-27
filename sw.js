/* 宝库弱网优化 netopt-20261226: 缓存优先秒开, 后台静默更新, 永不裸奔。 */
const CACHE = 'baoku-v20261227-auditfix1';
const CORE = ['./', '/shop.css?v=20261227auditfix1', '/shop.js?v=20261227auditfix1', '/detail.css?v=20261227auditfix1', '/detail.js?v=20261227auditfix1'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(pruneCache).then(() => self.clients.claim()));
});
const MAX_ENTRIES = 140; /* bk-cache-prune */
async function pruneCache() {
  try {
    const c = await caches.open(CACHE);
    const keys = await c.keys();
    if (keys.length <= MAX_ENTRIES) return;
    const core = new Set(CORE.map(u => new URL(u, location.href).href));
    let excess = keys.length - MAX_ENTRIES;
    for (const k of keys) { if (excess <= 0) break; if (!core.has(k.url)) { await c.delete(k); excess--; } }
  } catch (_) {}
}
function cachePut(req, res) {
  if (!res || !res.ok || res.status === 206 || res.type !== 'basic') return res;
  if (req.headers && req.headers.get('range')) return res;
  const len = +(res.headers.get('content-length') || 0);
  if (len > 1500000) return res; /* 大图不占SW缓存, 走HTTP缓存 */
  const copy = res.clone();
  caches.open(CACHE).then(c => c.put(req, copy)).then(pruneCache).catch(() => {});
  return res;
}
const OFFLINE = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>宝库接单</title><body style="background:#0a0910;color:#f5ead2;font-family:sans-serif;text-align:center;padding:18vh 24px"><h1 style="color:#e6c887">网络开小差啦</h1><p>页面已保存在本机, 网络恢复后点下面重新打开。</p><p><a href="/" style="color:#e6c887">重新打开宝库</a></p></body></html>';
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/api/') || url.pathname.endsWith('/config.js')) return;
  if (/^\/(me|chat|admin)(\.html)?$/.test(url.pathname)) return; /* bk-no-cache-personal 个人页不进缓存 */
  if (/\.(pdf|docx|pptx|xlsx|mp4|dxf|obj|stl|csv|md|py|srt|cs|cpp|h|cir|gbr)$/i.test(url.pathname)) return;
  if (req.mode === 'navigate') {
    // 弱网: HTML network-first, 3.5秒超时才给缓存, 防旧版长期不更新
    e.respondWith((async () => {
      const hit = await caches.match(req, {ignoreSearch: true}) || await caches.match('./');
      const net = fetch(req).then(r => cachePut(req, r)).catch(() => fetch(req).then(r => cachePut(req, r))); /* bk-netfix-retry */
      if (!hit) {
        try { return await net; }
        catch (_) { return new Response(OFFLINE, {headers: {'Content-Type': 'text/html; charset=utf-8'}}); }
      }
      e.waitUntil(net.catch(() => {}));
      const fast = await Promise.race([
        net.catch(() => null),
        new Promise(r => setTimeout(() => r(null), 3500))
      ]);
      return fast || hit;
    })());
    return;
  }
  // css/js/字体/图片: 缓存优先秒开(带版本号), 后台更新
  e.respondWith((async () => {
    const hit = await caches.match(req, {ignoreSearch: false});
    const net = fetch(req).then(r => cachePut(req, r)).catch(() => fetch(req.url + (req.url.includes('?') ? '&' : '?') + 'r=netfix').then(r => cachePut(req, r))).catch(() => fetch(req).then(r => cachePut(req, r)));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    try { return await net; }
    catch (_) {
      if (/\.(css|js)$/.test(url.pathname)) return new Response('', {headers: {'Content-Type': url.pathname.endsWith('.css') ? 'text/css' : 'text/javascript'}});
      return new Response('', {status: 504});
    }
  })());
});

// 校园网空闲预热: 首屏后空闲时顺序缓存常用页, 下次秒开, 不抢首屏
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'bk-warm') return;
  const pages = ['/forum', '/services', '/order', '/samples', '/flow', '/changelog'];
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of pages) {
      try { if (!(await c.match(u, {ignoreSearch: true}))) await c.add(u); } catch (_) {}
    }
  })());
});
