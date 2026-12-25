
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

/* audit3-xiaomo：详情/子页客服入口，自动答疑+直达下单，不假装真人 */
(function(){
 if(document.getElementById("xmFab"))return;
 var st=document.createElement("style");st.textContent=
 "#xmFab{position:fixed;right:14px;bottom:92px;z-index:80;min-height:48px;padding:0 18px;border-radius:999px;border:1px solid rgba(230,200,135,.5);background:#171321;color:#f5efe4;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 12px 32px rgba(0,0,0,.4)}"+
 "#xmFab:active{transform:scale(.96)}#xmPanel{position:fixed;right:14px;bottom:152px;z-index:81;width:min(340px,calc(100vw - 28px));background:#14121d;color:#f5efe4;border:1px solid rgba(230,200,135,.35);border-radius:18px;padding:16px;display:none;box-shadow:0 18px 44px rgba(0,0,0,.5)}"+
 "#xmPanel.open{display:block}#xmPanel p{font-size:14px;line-height:1.7;margin:0 0 10px}#xmPanel a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;background:#e6c887;color:#141118;font-weight:800;text-decoration:none}"+
 "#xmPanel button{width:100%;min-height:44px;margin-top:8px;border-radius:999px;border:1px solid rgba(230,200,135,.4);background:transparent;color:#f5efe4;font:inherit;cursor:pointer}";
 document.head.appendChild(st);
 var fab=document.createElement("button");fab.id="xmFab";fab.type="button";fab.textContent="客服小墨";fab.setAttribute("aria-expanded","false");fab.setAttribute("aria-label","打开网页客服小墨");
 var panel=document.createElement("section");panel.id="xmPanel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","网页客服小墨");
 panel.innerHTML="<p>你好呀，我是小墨～先报价、你确认、再付款；看水印预览验收，满意付尾款解锁源文件。未开始全额退，看样不满意退70%。具体报价把需求填到下单页，我核对后确认哦。</p><a href='order'>去下单咨询</a><button type='button' id='xmClose2'>关闭</button>";
 document.body.appendChild(fab);document.body.appendChild(panel);
 fab.onclick=function(){var open=panel.classList.toggle("open");fab.setAttribute("aria-expanded",open?"true":"false")};
 panel.querySelector("#xmClose2").onclick=function(){panel.classList.remove("open");fab.setAttribute("aria-expanded","false");fab.focus()};
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel.classList.contains("open")){panel.classList.remove("open");fab.focus()}});
})();
