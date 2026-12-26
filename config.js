window.SHOP_CONFIG = {
  API_BASE: "https://thorough-victory-production.up.railway.app",
  WECHAT_QR_URL: "pay-wechat-merchant.svg?v=20261226content1",
  ALIPAY_QR_URL: "pay-alipay-merchant.svg?v=20261226content1"
};
/* bk-api-failover 2026-12-26: Railway unreachable/slow -> Eurobase backup, same DB */
(function(){
  if(!window.fetch || window.__bkFailover) return; window.__bkFailover = 1;
  var MAIN = "https://thorough-victory-production.up.railway.app";
  var BACK = "https://baoku-order-api.eurobase.dev";
  var raw = window.fetch.bind(window);
  function attempt(url, init, ms){
    if(!window.AbortController) return raw(url, init);
    var ctl = new AbortController();
    var init2 = Object.assign({}, init || {}, {signal: ctl.signal});
    var t = setTimeout(function(){ ctl.abort(); }, ms);
    return raw(url, init2).finally(function(){ clearTimeout(t); });
  }
  window.fetch = function(input, init){
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if(url.indexOf(MAIN + "/api/") !== 0) return raw(input, init);
    var method = ((init && init.method) || (typeof input !== "string" && input.method) || "GET").toUpperCase();
    var ms = method === "GET" ? 9000 : 16000;
    return attempt(url, init, ms).then(function(r){
      if(r.status >= 502 && r.status <= 504) throw new Error("main " + r.status);
      return r;
    }).catch(function(){
      return attempt(BACK + url.slice(MAIN.length), init, ms + 6000);
    });
  };
})();
