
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

/* detail-xiaomo-20261226: 详情页客服小墨 wiring（静态入口优先，缺失时注入兜底） */
(function(){
 var fab=document.getElementById("xmFab"),panel=document.getElementById("xmPanel");
 if(!fab||!panel){
  fab=document.createElement("button");fab.id="xmFab";fab.type="button";
  fab.setAttribute("aria-expanded","false");fab.setAttribute("aria-label","打开网页客服小墨");
  fab.innerHTML='<span class="xm-ava" aria-hidden="true">墨</span>客服小墨<span class="xm-dot" aria-hidden="true"></span>';
  panel=document.createElement("section");panel.id="xmPanel";panel.setAttribute("role","dialog");
  panel.setAttribute("aria-label","网页客服小墨");
  panel.innerHTML='<div class="xm-head"><span class="xm-ava" aria-hidden="true">墨</span><div><b>小墨 · 网页客服</b><div class="xm-sub">在线陪你聊呀～有问题尽管问我哦</div></div><button id="xmClose" type="button" aria-label="关闭客服">×</button></div><div id="xmMsgs" aria-live="polite"></div><div id="xmChips"></div><div class="xm-foot"><input id="xmInput" type="text" maxlength="300" placeholder="问我价格、流程、交付都可以呀～" aria-label="输入咨询内容" autocomplete="off"><button id="xmSend" type="button">发送</button></div>';
  document.body.appendChild(fab);document.body.appendChild(panel);
 }
 var msgs=document.getElementById("xmMsgs"),input=document.getElementById("xmInput"),chips=document.getElementById("xmChips");
 var KB=[
  [/代写|降重|降ai|代考/,"这个要先说清楚哦：论文只做辅导、排版、结构梳理和表达润色，不代写、不降重降AI、也不代考。你把自己的稿子和学校格式要求发来，我按辅导口径认真帮你改好排漂亮。"],
  [/价格|多少钱|收费|报价|费用/,"价格明码标着呢：简历/翻译 ¥20 起，论文辅导 ¥25/3000字，PPT/平面 ¥30 起，CAD/视频 ¥60 起，电路 ¥80 起，网站/3D ¥100 起，Unity ¥120 起，UE ¥150 起。复杂需求我先核对再确认报价，你点头才付款。"],
  [/下单|流程|步骤/,"下单很简单：选好服务点立即下单，填需求和交付格式；我核对后确认报价；你确认后扫码付定金开工，先看水印预览，满意付尾款，网页交付无水印源文件。"],
  [/多久|交付|几天|加急|截止/,"看内容和截止时间哦。下单时把截止写清楚，我核对时确认能不能赶上，赶不上提前告诉你，绝不耽误。急单记得在需求里写明时间。"],
  [/付款|支付|扫码|定金|尾款|支付宝/,"先报价、你确认、再付款。报价确认后网页付款单给收款码，金额带小尾数、备注写订单号，照抄就好。定金建议50%，尾款验收满意再付。没报价千万别先付款。"],
  [/退款|退钱|不满意/,"退款规则清楚：未开始全额退；看预览不满意退70%、尾款不用付；交付不合格按比例退。原路退回付款账户。"],
  [/修改|改几次|返工/,"基础档含1次修改、进阶档3次、精修档5次。看预览时逐条写清意见，我改完发新版再确认。需求大改另行报价，先说清再动手。"],
  [/验收|预览|水印|确认/,"先发带订单号水印的预览，你仔细核对，确认或逐条提修改。确认后付尾款，到账发无水印源文件加PDF，保留7天可重发。"],
  [/密钥|key|解锁/,"到账金额分毫不差后，密钥在网页订单里给出，填上就能解锁。一单一把、用过作废。没收到先核对金额和备注，再来问我。"],
  [/格式|word|pdf|源文件/i,"下单时选格式：Word、PDF、PPT、源文件加PDF、图片都可以。你选什么我交什么，拿不准告诉我用途我帮你挑。"],
  [/你好|在吗|hi|hello/i,"你好呀，我是小墨～价格、流程、交付、退款都可以直接问我，或者点快捷问题也行。"]
 ];
 function answer(q){for(var i=0;i<KB.length;i++)if(KB[i][0].test(q))return KB[i][1];
  return "唔，这个我怕答不准，不敢乱说。你把需求在下单页填清楚，我核对后认真报价；也可以换个说法再问我，或点快捷问题试试。";}
 function add(text,me){var d=document.createElement("div");d.className="xm-msg "+(me?"me":"bot");d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
 var greeted=false;
 function toggle(open){panel.classList.toggle("open",open);fab.setAttribute("aria-expanded",open?"true":"false");
  if(open&&!greeted){greeted=true;add("你好呀，我是小墨～先报价、你确认、再付款；看水印预览验收，满意付尾款解锁源文件。价格、流程、交付都可以问我哦。",false);}
  if(open)setTimeout(function(){input.focus()},60);}
 function send(q){q=(q||input.value).trim();if(!q)return;add(q,true);input.value="";setTimeout(function(){add(answer(q),false)},300);}
 ["价格怎么算","怎么下单","多久交付","怎么付款","不满意能退吗","密钥怎么用"].forEach(function(c){
  var b=document.createElement("button");b.type="button";b.textContent=c;b.onclick=function(){send(c)};chips.appendChild(b);});
 fab.onclick=function(){toggle(!panel.classList.contains("open"))};
 document.getElementById("xmClose").onclick=function(){toggle(false);fab.focus()};
 document.getElementById("xmSend").onclick=function(){send()};
 input.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.isComposing)send();if(e.key==="Escape")toggle(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel.classList.contains("open")){toggle(false);fab.focus()}});
 window.__xiaomo={open:function(){toggle(true)},ask:send};
})();
