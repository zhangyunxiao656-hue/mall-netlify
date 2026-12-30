/* bk-api-proxy 2026-12-27: 国内直连 Railway 易被重置, cn/Netlify/正式域先走同源代理(_redirects), 失败自动重试直连 */
(function(){
  var MAIN = "https://baoku-order-api.eurobase.dev";
  var BACK = "https://thorough-victory-production.up.railway.app";
  var host = (window.location && location.hostname) || "";
  var sameOrigin = host === "cn.baoku.cc.cd" || host === "baoku.cc.cd" || host === "www.baoku.cc.cd" || /\.netlify\.app$/.test(host);
  var ORIGIN = sameOrigin ? location.origin : "";
  window.SHOP_CONFIG = {
    API_BASE: sameOrigin ? ORIGIN : MAIN,
    WECHAT_QR_URL: "pay-wechat-merchant.svg?v=20261227auditfix1",
    ALIPAY_QR_URL: "pay-alipay-merchant.svg?v=20261227auditfix1"
  };
  if(!window.fetch || window.__bkFailover) return; window.__bkFailover = 1;
  var raw = window.fetch.bind(window);
  function attempt(url, init, ms){
    if(!window.AbortController) return raw(url, init);
    var ctl = new AbortController();
    var init2 = Object.assign({}, init || {}, {signal: ctl.signal});
    var t = setTimeout(function(){ ctl.abort(); }, ms);
    return raw(url, init2).finally(function(){ clearTimeout(t); });
  }
  function direct(path, init, method, ms){
    return attempt(MAIN + path, init, ms).then(function(r){
      if(r.status >= 502 && r.status <= 504) return attempt(BACK + path, init, ms + 6000);
      return r;
    }).catch(function(e){
      if(method !== "GET" && method !== "HEAD") throw e;
      return attempt(BACK + path, init, ms + 6000);
    });
  }
  window.fetch = function(input, init){
    if(typeof input !== "string") return raw(input, init);
    var path = "";
    if(input.indexOf(MAIN + "/api/") === 0 || input === MAIN + "/health") path = input.slice(MAIN.length);
    else if(ORIGIN && (input.indexOf(ORIGIN + "/api/") === 0 || input === ORIGIN + "/health")) path = input.slice(ORIGIN.length);
    else return raw(input, init);
    var method = ((init && init.method) || "GET").toUpperCase();
    var ms = method === "GET" ? 9000 : 16000;
    /* bk-ip-direct 2026-12-28: 认证探针/注册登录绕同源代理直连主API看真实IP,
       经Netlify/Eurobase代理只看到代理出口IP,校园网识别不出;主API失败才切备 */
    if(path.indexOf("/api/forum/verify/")===0 || path.indexOf("/api/auth/")===0 || path.indexOf("/api/admin/")===0 || path==="/api/orders" || path.indexOf("/api/orders/")===0) return direct(path, init, method, ms + 6000);
    if(!ORIGIN) return direct(path, init, method, ms);
    return attempt(ORIGIN + path, init, method === "GET" ? 9000 : 14000).then(function(r){
      if(r.status === 404 || r.status === 405 || r.status === 501 || (r.status >= 502 && r.status <= 504)) return direct(path, init, method, ms);
      return r;
    }).catch(function(){ return direct(path, init, method, ms); });
  };
})();
