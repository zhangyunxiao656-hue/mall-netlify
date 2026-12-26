
/* clean-url-20261226: 旧 .html 网址跳干净路径 */
(function(){if(/\.html$/.test(location.pathname)){location.replace(location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'')+location.search+location.hash);}})();
// 详情页：选档位更新价格与下单档位；点击反馈靠 CSS :active。
(function(){
  var tiers=document.querySelectorAll(".tier");
  var priceEl=document.getElementById("stickyPrice");
  var orderBtns=document.querySelectorAll("[data-order-link]");
  function pick(t){
    tiers.forEach(function(x){x.setAttribute("aria-checked",x===t?"true":"false")});
    var topPrice=document.querySelector(".buy-card .price");if(topPrice)topPrice.innerHTML="¥"+t.dataset.price+" <small>"+t.dataset.unit+" · "+t.dataset.name+"</small>";
    if(priceEl)priceEl.innerHTML="¥"+t.dataset.price+" <small>"+t.dataset.unit+" · "+t.dataset.name+"</small>";
    try{sessionStorage.setItem("baoku-tier",t.dataset.tierValue)}catch(e){}
  }
  tiers.forEach(function(t){t.addEventListener("click",function(){pick(t)})});
  var def=document.querySelector('.tier[data-default="1"]')||tiers[0];
  if(def)pick(def);
})();

/* detail-xiaomo: 入口跳独立聊天页 */
(function(){var fab=document.getElementById("xmFab");if(fab&&fab.tagName!=="A"){fab.onclick=function(){location.href="chat"}}window.__xiaomo={open:function(){location.href="chat"}};})();
