/* netopt-20261226 弱网/省流量检测 */
(function(){try{var c=navigator.connection||{};if(c.saveData||/(^|-)2g$/.test(c.effectiveType||''))document.documentElement.classList.add('bk-slow-net');}catch(e){}})();
/* perf-stability-20261226: API 请求超时，避免弱网无限转圈；幂等键防重复下单 */
(function(){if(!window.fetch||!window.AbortController)return;var raw=window.fetch.bind(window);
window.fetch=function(input,init){init=init||{};if(init.signal)return raw(input,init);
var url=typeof input==="string"?input:(input&&input.url)||"";
if(url.indexOf("/api/")<0)return raw(input,init);
var ctl=new AbortController();init.signal=ctl.signal;
var ms=(init.method&&init.method!=="GET")?20000:12000;
var timer=setTimeout(function(){ctl.abort()},ms);
return raw(input,init).finally(function(){clearTimeout(timer)});};})();
/* clean-url-20261226: 旧 .html 网址跳干净路径 */
(function(){if(/\.html$/.test(location.pathname)){var p=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'');location.replace(p+location.search+location.hash);}})();

/* multipage-router-20261226 */
(function(){
  var page=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  var map={'#services':'services','#samples':'samples','#flow':'flow',
    '#acceptance':'flow#acceptance','#paykey':'flow#paykey','#faq':'flow#faq',
    '#expand':'services#expand','#bundles':'services#bundles',
    '#myorders':'order#myorders','#reviews':'samples#reviews','#admin':'order#admin'};
  var h=location.hash||'';
  if(h.indexOf('#order')===0 && page!=='order'){location.replace('order'+h);return;}
  if(map[h] && map[h].split('#')[0]!==page){location.replace(map[h]);return;}
  try{
    var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
    if(nav&&nav.type==='reload'&&h&&h.indexOf('#order')!==0){
      history.replaceState(null,'',location.pathname+location.search);
      if('scrollRestoration' in history)history.scrollRestoration='manual';
      window.scrollTo(0,0);
    }
  }catch(e){}
  window.addEventListener('hashchange',function(){
    if((location.hash||'').indexOf('#order')===0&&page!=='order')
      location.href='order'+location.hash;
  });
  document.addEventListener('click',function(ev){
    if(ev.target&&ev.target.id==='backBtn'){ev.preventDefault();ev.stopPropagation();location.href='services';return;}
    var t=ev.target;
    var card=t.closest?t.closest('[data-order]'):null;
    if(card&&page!=='order'){
      ev.preventDefault();ev.stopPropagation();
      location.href=['service-resume','service-translation','service-paper','service-ppt','service-design','service-cad','service-video','service-circuit','service-website','service-model3d','service-unity','service-ue'][+card.getAttribute('data-order')]||'services';return;
    }
    var a=t.closest?t.closest('a[href^="#order"]'):null;
    if(a&&page!=='order'){
      ev.preventDefault();location.href='order'+a.getAttribute('href');
    }
  },true);
})();


var SERVICES=[
 {name:"简历制作",cat:"文档",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/><circle cx='12' cy='13' r='3'/><path d='M7.5 20c.8-2 2.4-3 4.5-3s3.7 1 4.5 3'/></svg>",bg:"#e8f6ff",price:20,unit:"元起",desc:"按目标岗位制作成品简历，交付 Word + PDF。",tags:["Word+PDF","按岗位改"],hot:true},
 {name:"翻译",cat:"文档",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3.5 4.5A2 2 0 0 1 5.5 2.5h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-4.5 3.5v-11.5Z'/><path d='M7 6h6M10 4.7v1.3c0 1.5-.7 2.8-2 3.7M8.5 7.8c.6 1 1.5 1.8 2.6 2.4'/><path d='M18.5 11h2a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 12 18v-5.5A1.5 1.5 0 0 1 13.5 11h5Z'/><path d='m14.8 17.5 1.7-3.7 1.7 3.7M15.4 16.2h2.2'/></svg>",bg:"#e9f9f1",price:20,unit:"元起",desc:"中英互译，保留原排版与术语一致。",tags:["保留排版"]},
 {name:"论文成稿",cat:"文档",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z'/><path d='M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5'/><path d='M9 7h7M9 11h5'/></svg>",bg:"#f3eaff",price:25,unit:"元 / 3000字",desc:"选题、提纲、成稿修改与排版，成品交付，格式对齐学校要求。",tags:["提纲+修改","格式对齐"]},
 {name:"PPT 制作",cat:"设计",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 4h18v12H3z'/><path d='M12 16v3M8.5 21h7'/><path d='M7 13V9.5M11 13V7M15 13v-4.5M19 13V8'/></svg>",bg:"#ffeef2",price:30,unit:"元起",desc:"模板套用加排版美化，汇报和答辩都能直接讲。",tags:["模板+精修"],hot:true},
 {name:"平面设计",cat:"设计",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><circle cx='12' cy='12' r='9'/><circle cx='8' cy='10' r='1.1' fill='currentColor' stroke='none'/><circle cx='12' cy='7.5' r='1.1' fill='currentColor' stroke='none'/><circle cx='16' cy='10' r='1.1' fill='currentColor' stroke='none'/><path d='M12 21c-1.5 0-2.5-1-2.5-2.2 0-1.5 1.4-2.3 3.3-2.3H17a4 4 0 0 0 4-4'/></svg>",bg:"#fff6e0",price:30,unit:"元起",desc:"海报、封面、配图，精细打磨后交付。",tags:["海报","封面"]},
 {name:"CAD 制图",cat:"工程",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 17L17 3l4 4L7 21H3z'/><path d='M13.5 6.5l4 4M10 10l2 2M7 13l2 2'/></svg>",bg:"#e8f6ff",price:60,unit:"元起",desc:"二维绘图与出图，标注规范。",tags:["出图"]},
 {name:"视频制作",cat:"设计",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/><path d='M3.5 9L5 4h15l-1.5 5M8 4.5L6.5 9M13 4.5L11.5 9M18 4.5L16.5 9'/><path d='M10.5 12.5l4.5 2.5-4.5 2.5z'/></svg>",bg:"#f3eaff",price:60,unit:"元起",desc:"剪辑、字幕、简单动画，逐帧检查后交付。",tags:["字幕","动画"]},
 {name:"电路 / PCB 制作",cat:"工程",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='6' y='6' width='12' height='12' rx='2'/><rect x='10' y='10' width='4' height='4' rx='1'/><path d='M9 6V3M15 6V3M9 21v-3M15 21v-3M6 9H3M6 15H3M21 9h-3M21 15h-3'/></svg>",bg:"#e9f9f1",price:80,unit:"元起",desc:"仿真搭建与 PCB 绘制，结果可复现。",tags:["仿真","PCB"]},
 {name:"网站制作",cat:"开发",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='3' y='4' width='18' height='13' rx='2'/><path d='M3 8h18M6.5 6h.1M9.5 6h.1M8 21h8M12 17v4'/><path d='M9.5 11l-2 1.7 2 1.7M14.5 11l2 1.7-2 1.7'/></svg>",bg:"#e8f6ff",price:100,unit:"元起",desc:"页面搭建与部署，上线实测给你链接。",tags:["部署上线"]},
 {name:"3D 建模",cat:"设计",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 2.8l8.5 4.7v9L12 21.2l-8.5-4.7v-9z'/><path d='M3.5 7.5L12 12l8.5-4.5M12 12v9.2'/></svg>",bg:"#ffeef2",price:100,unit:"元起",desc:"建模与渲染出图，多角度预览。",tags:["渲染出图"]},
 {name:"Unity 制作",cat:"开发",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M7 7h10a5 5 0 0 1 5 5c0 2.8-2.2 5-4.8 4.2L14.5 15h-5L6.8 16.2C4.2 17 2 14.8 2 12a5 5 0 0 1 5-5z'/><path d='M7.5 10v4M5.5 12h4'/><circle cx='16' cy='10.8' r='.9' fill='currentColor' stroke='none'/><circle cx='18.2' cy='13' r='.9' fill='currentColor' stroke='none'/></svg>",bg:"#f3eaff",price:120,unit:"元起",desc:"场景与交互实现，可运行演示。",tags:["可演示"]},
 {name:"UE 制作",cat:"开发",icon:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 3l9 5-9 5-9-5z'/><path d='M3.5 12.5L12 17l8.5-4.5M3.5 17L12 21.5l8.5-4.5'/></svg>",bg:"#fff3e0",price:150,unit:"元起",desc:"场景搭建与蓝图逻辑，画面质感拉满。",tags:["蓝图"]}
];
var DETAIL_PAGES=['service-resume', 'service-translation', 'service-paper', 'service-ppt', 'service-design', 'service-cad', 'service-video', 'service-circuit', 'service-website', 'service-model3d', 'service-unity', 'service-ue'];
var CATS=["全部","文档","设计","工程","开发"];
var grid=document.getElementById("grid"),sel=document.getElementById("svc"),filters=document.getElementById("filters");
var curCat="全部";var curSort="hot",onlyFav=false;var FAVS=[];try{FAVS=JSON.parse(localStorage.getItem("baoku-favs")||"[]")}catch(e){}
function render(cat){
  curCat=cat||curCat;
  var q=(document.getElementById("search").value||"").trim().toLowerCase();
  grid.innerHTML="";var shown=0;
  var order=SERVICES.map(function(s,i){return i});if(curSort==="low")order.sort(function(a,b){return SERVICES[a].price-SERVICES[b].price});if(curSort==="high")order.sort(function(a,b){return SERVICES[b].price-SERVICES[a].price});if(curSort==="hot")order.sort(function(a,b){return (SERVICES[b].hot?1:0)-(SERVICES[a].hot?1:0)});
  order.forEach(function(i){var s=SERVICES[i];
    if(onlyFav&&FAVS.indexOf(i)<0)return;
    if(curCat!=="全部"&&s.cat!==curCat)return;
    if(q&&(s.name+s.desc+s.cat+s.tags.join(" ")).toLowerCase().indexOf(q)<0)return;
    shown++;
    var d=document.createElement("article");d.className="card reveal in";
    var tags=s.tags.map(function(t){return "<span>"+t+"</span>"}).join("");
    d.innerHTML="<div class='top'><div class='icon' style='background:"+s.bg+"'>"+s.icon+"</div>"+(s.hot?"<span class='hot'>主推</span>":"")+"</div>"+
      "<h3>"+s.name+"</h3><p class='desc'>"+s.desc+"</p><div class='meta'>"+tags+"</div>"+
      "<div class='price-row'><div class='price'>¥"+s.price+" <small>"+s.unit+"</small></div></div>";
    var b=document.createElement("button");b.className="buy";b.textContent=s.auto?"立即购买":"下单";b.setAttribute("aria-label","下单"+s.name);
    b.onclick=function(ev){ev.stopPropagation();goOrder(i)};
    d.setAttribute("role","button");d.setAttribute("tabindex","0");d.setAttribute("aria-label","查看详情"+s.name+"，¥"+s.price+s.unit);
    d.onclick=function(){location.href=DETAIL_PAGES[i]};
    d.onkeydown=function(ev){if(ev.target!==d)return;if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();location.href=DETAIL_PAGES[i]}};
    d.querySelector(".price-row").appendChild(b);
    var fb=document.createElement("button");fb.className="fav-btn";fb.type="button";fb.innerHTML="<svg viewBox='0 0 24 24' width='14' height='14' fill='currentColor' aria-hidden='true'><path d='M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.4l-5.8 3 1.1-6.4L2.6 9.4l6.5-.9z'/></svg>";fb.setAttribute("aria-label","收藏"+s.name);fb.setAttribute("aria-pressed",FAVS.indexOf(i)>=0?"true":"false");
    fb.onclick=function(ev){ev.stopPropagation();var k=FAVS.indexOf(i);if(k>=0)FAVS.splice(k,1);else FAVS.push(i);try{localStorage.setItem("baoku-favs",JSON.stringify(FAVS))}catch(e){}render(curCat)};
    d.querySelector(".price-row").appendChild(fb);
    var sh=document.createElement("button");sh.className="buy share-btn";sh.type="button";sh.textContent="分享";
    sh.onclick=function(ev){ev.stopPropagation();var url=location.origin+location.pathname.replace(/[^/]*$/,DETAIL_PAGES[i]);if(navigator.clipboard)navigator.clipboard.writeText(url);sh.textContent="已复制";setTimeout(function(){sh.textContent="分享"},1500)};
    d.querySelector(".price-row").appendChild(sh);grid.appendChild(d);
  });
  var meta=document.getElementById("searchMeta");
  if(meta)meta.textContent="找到 "+shown+" 项"+(curCat!=="全部"?"（"+curCat+"类）":"")+(q?"（含搜索）":"")+"，点卡片看详情";
  if(!shown)grid.innerHTML="<div class='empty'><b>没找到这个服务</b><p>换个词试试，或直接下单写需求，我们核对能不能做。</p><button class='btn btn-s' type='button' id='searchReset'>查看全部12项</button></div>";
  var rb=document.getElementById("searchReset");
  if(rb)rb.onclick=function(){document.getElementById("search").value="";document.querySelectorAll("#filters .chip").forEach(function(x,j){x.classList.toggle("on",j===0);x.setAttribute("aria-pressed",j===0?"true":"false")});render("全部");document.getElementById("search").focus()};
}
CATS.forEach(function(c,i){
  var b=document.createElement("button");b.className="chip"+(i===0?" on":"");b.textContent=c;b.setAttribute("aria-pressed",i===0?"true":"false");
  b.onclick=function(){filters.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")});b.classList.add("on");b.setAttribute("aria-pressed","true");render(c)};
  filters.appendChild(b);
});

SERVICES.forEach(function(s){var o=document.createElement("option");o.textContent=s.name+"（¥"+s.price+s.unit+"）";sel.appendChild(o)});
render("全部");
var __searchT=0;document.getElementById("search").addEventListener("input",function(){clearTimeout(__searchT);__searchT=setTimeout(function(){render(curCat)},80)});
document.getElementById("sortSel").addEventListener("change",function(){curSort=this.value;render(curCat)});
document.getElementById("favOnly").addEventListener("click",function(){onlyFav=!onlyFav;this.classList.toggle("on",onlyFav);this.setAttribute("aria-pressed",onlyFav?"true":"false");render(curCat)});
var reqEl=document.getElementById("req");
var DRAFT_FIELDS=["svc","fmt","audience","scene","tier","quoteAmt","subject","deadline","contact","school","req"];
var matItems=[];
function fmtSize(n){if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";if(n<1073741824)return (n/1048576).toFixed(2)+" MB";return (n/1073741824).toFixed(2)+" GB"}
function matBrief(){if(!matItems.length)return "无（未选文件，原件在网页提交）";return matItems.map(function(m,i){return (i+1)+". "+m.name+"（"+fmtSize(m.size)+"）"}).join("；")}
function renderMats(){var ul=document.getElementById("matList");ul.innerHTML="";matItems.forEach(function(m){var li=document.createElement("li");li.textContent=m.name+" · "+fmtSize(m.size);ul.appendChild(li)});var tot=matItems.reduce(function(a,m){return a+m.size},0);document.getElementById("matMeta").textContent=matItems.length?("共 "+matItems.length+" 个文件，合计 "+fmtSize(tot)+"。仅清单在本机生成；原件按网页订单提示提交。"):"尚未选择文件。"}
function depositCalc(){var s=SERVICES[sel.selectedIndex];var tier=document.getElementById("tier").value;var mult=tier.indexOf("×2")>-1?2:(tier.indexOf("×1.5")>-1?1.5:1);var v=Math.round(s.price*mult*100)/100;var q=document.getElementById("quoteAmt");if(q)q.value=v;var d=Math.round(v*50)/100;var rest=Math.round((v-d)*100)/100;var out=document.getElementById("depositOut");if(out)out.innerHTML="自动报价 <b>¥"+v.toFixed(2)+"</b>（"+s.name+"起步价 ¥"+s.price+s.unit+" × 档位）：先付定金 <b>¥"+d.toFixed(2)+"</b>，验收后付尾款 <b>¥"+rest.toFixed(2)+"</b>。提交后本页直接出收款码付款。";return {quote:v,deposit:d,rest:rest}}
function saveDraft(){try{var d={};DRAFT_FIELDS.forEach(function(id){d[id]=document.getElementById(id).value});d._mats=matItems;d._ts=Date.now();localStorage.setItem("baoku-draft2",JSON.stringify(d))}catch(e){}}
function updProgress(){
  var done=0;
  if(document.getElementById("subject").value.trim())done++;
  if(document.getElementById("contact").value.trim().length>=5)done++;
  if(reqEl.value.trim().length>=20)done++;
  if(document.getElementById("deadline").value)done++;
  var pct=Math.round(done/4*100);
  document.getElementById("formProgressBar").style.width=pct+"%";
  document.getElementById("formProgressText").textContent=done>=4?"必填齐了，点提交并付款，本页直接付款。":"还差 "+(4-done)+" 项：科目、联系方式、需求20字、截止时间。草稿自动存本机。";
}
function updCount(){document.getElementById("reqCount").textContent=reqEl.value.length;updProgress()}
try{
  var draft2=JSON.parse(localStorage.getItem("baoku-draft2")||"null");
  if(draft2&&draft2._ts&&Date.now()-draft2._ts>7*864e5){localStorage.removeItem("baoku-draft2");draft2=null}
  if(draft2){DRAFT_FIELDS.forEach(function(id){if(draft2[id])document.getElementById(id).value=draft2[id]});if(Array.isArray(draft2._mats))matItems=draft2._mats.filter(function(m){return m&&typeof m.name==="string"&&typeof m.size==="number"});}
  else{var draft=localStorage.getItem("baoku-draft");if(draft)reqEl.value=draft;}
}catch(e){}
var __draftT=0;function saveDraftSoon(){clearTimeout(__draftT);__draftT=setTimeout(saveDraft,250)}DRAFT_FIELDS.forEach(function(id){document.getElementById(id).addEventListener("input",function(){saveDraftSoon();updProgress()});document.getElementById(id).addEventListener("change",function(){saveDraft();updProgress()})});addEventListener("pagehide",saveDraft);document.addEventListener("visibilitychange",function(){if(document.hidden)saveDraft()});
reqEl.addEventListener("input",updCount);updCount();
renderMats();depositCalc();
document.getElementById("matFiles").addEventListener("change",function(){matItems=Array.prototype.map.call(this.files,function(f){return {name:f.name,size:f.size}});renderMats();saveDraft()});
document.getElementById("quoteAmt").addEventListener("input",depositCalc);
document.getElementById("clearDraft").addEventListener("click",function(){matItems=[];document.getElementById("matFiles").value="";document.getElementById("tier").selectedIndex=0;document.getElementById("quoteAmt").value="";renderMats();depositCalc()});
var dl=document.getElementById("deadline");dl.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16);
var STEPS=[["已下单","提交需求"],["自动报价","起步价×档位"],["本页付款","扫码认单"],["制作交付","预览验收"],["制作中","状态可查"],["交付核验","逐项检查"],["确认收货","满意收官"]];
var flow=document.getElementById("flowSteps");
STEPS.forEach(function(s,i){var e=document.createElement("div");e.className="fstep";e.innerHTML="<div class='n'>"+(i+1)+"</div><b>"+s[0]+"</b><p>"+s[1]+"</p>";flow.appendChild(e)});
var submitted={};
/* 商城服务 -> orders_api 的 type/service_type（后端白名单，改名须同步 orders_api.py） */
var API_MAP={
 "简历制作":["文科","简历/求职材料"],"翻译":["文科","翻译/英语"],
 "论文成稿":["论文","论文成稿修改与排版"],"PPT 制作":["设计","PPT/视频"],
 "平面设计":["设计","平面设计"],"CAD 制图":["理工","CAD 制图"],
 "视频制作":["设计","视频制作"],"电路 / PCB 制作":["理工","电路/PCB制作"],
 "网站制作":["计算机","网站制作"],"3D 建模":["设计","3D 建模"],
 "Unity 制作":["计算机","Unity 制作"],"UE 制作":["计算机","虚幻引擎 (UE) 制作"]
};
var FMT_MAP={"Word 文档":"Word","PDF":"PDF","PPT 文件":"PPT","源文件 + PDF":"其他","图片":"设计图","其他（备注里写）":"其他"};
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
document.getElementById("orderBtn").onclick=function(){
  var btn=this,s=SERVICES[sel.selectedIndex];
  var subject=document.getElementById("subject").value.trim();
  var contact=document.getElementById("contact").value.trim(),req=document.getElementById("req").value.trim();
  var fmt=document.getElementById("fmt").value;
  var tier=document.getElementById("tier").value;
  var dep=depositCalc();
  var audVal=document.getElementById("audience").value,sceneVal=document.getElementById("scene").value.trim();
  var brief="提交简报\n身份/场景："+audVal+(sceneVal?"（"+sceneVal+"）":"")+"\n服务："+s.name+"（¥"+s.price+s.unit+"，起步价待确认）\n档位："+tier+"\n交付格式："+fmt+"\n科目/主题："+subject+"\n截止时间："+(document.getElementById("deadline").value||"未填")+"\n联系方式："+contact+"\n需求："+req+"\n资料清单："+matBrief()+(dep?("\n定金试算：报价 ¥"+dep.quote.toFixed(2)+"，50% 定金 ¥"+dep.deposit.toFixed(2)+"，尾款 ¥"+dep.rest.toFixed(2)+"（以报价单为准）"):"")+"\n原件在网页提交，并备注订单号。";
  var box=document.getElementById("result");box.style.display="block";
  var __bt=req.toLowerCase().replace(/\s/g,""),__banned=["代写","代考","降重","降ai","刷粉","刷单","伪造","破解账号","绕过验证码"];
  for(var __bi=0;__bi<__banned.length;__bi++){if(__bt.indexOf(__banned[__bi])>-1){box.style.background="#2a1f0d";box.style.color="#ffe1a8";box.style.borderColor="#ffb020";box.textContent="这类需求我们不接：代写、代考、降重、刷量、伪造、破解都不做。可以改成排版、润色、修改成稿或讲解需求再提交。";document.getElementById("req").focus();return}}
  function warn(msg){box.style.background="#2a1f0d";box.style.color="#ffe1a8";box.style.borderColor="#ffb020";box.textContent=msg}
  ["subject","contact","req","deadline"].forEach(function(id){document.getElementById(id).classList.remove("err")});
  if(document.getElementById("hp").value){return}
  if(!subject)document.getElementById("subject").classList.add("err");
  if(!contact)document.getElementById("contact").classList.add("err");
  if(req.length<20)reqEl.classList.add("err");
  if(contact&&contact.length<5)document.getElementById("contact").classList.add("err");
  var dlVal=document.getElementById("deadline").value;
  if(dlVal&&new Date(dlVal).getTime()<Date.now()){document.getElementById("deadline").classList.add("err");warn("截止时间已经过了，改一个未来的时间再提交。");document.getElementById("deadline").focus();return}
  if(!subject||contact.length<5||req.length<20||!dlVal){if(!dlVal)document.getElementById("deadline").classList.add("err");warn("还差必填项：科目填好、截止时间选好、联系方式至少5位、需求说明写够 20 字，报价才准。");var fe=document.querySelector(".err");if(fe){fe.setAttribute("aria-invalid","true");fe.focus()}return}
  var key=s.name+"|"+tier+"|"+fmt+"|"+(document.getElementById("deadline").value||"")+"|"+subject+"|"+contact+"|"+req;
  if(submitted[key]){box.style.background="#0e2a1e";box.style.color="#b9f2d4";box.style.borderColor="#12b981";
    box.innerHTML="这笔订单已提交过，订单号 <b>"+esc(submitted[key])+"</b>，不会重复提交。";return}
  var apiBase=((window.SHOP_CONFIG||{}).API_BASE||"").replace(/\/$/,"");
  if(!apiBase){box.style.background="#2a1f0d";box.style.color="#ffe1a8";box.style.borderColor="#ffb020";box.innerHTML="下单 API 未通：本次未提交、未生成订单号、未扣款。请复制下面简报发客服小墨确认报价，资料原件在网页提交。<div class='brief-box'>"+esc(brief)+"</div>";return}
  var mapped=API_MAP[s.name]||["其他","其他"];
  var payload={subject:subject,type:mapped[0],service_type:mapped[1],
    delivery_format:FMT_MAP[fmt]||"其他",tier:tier,
    school:document.getElementById("school").value.trim(),
    requirements:req,contact:contact,
    deadline:document.getElementById("deadline").value||null,
    notes:"商城下单：身份"+audVal+(sceneVal?"（"+sceneVal+"）":"")+"；"+s.name+"（¥"+s.price+s.unit+"，起步价待确认）；交付格式原文："+fmt+"；档位："+tier+"；资料清单："+matBrief()+(dep?("；定金试算报价¥"+dep.quote.toFixed(2)+"定金¥"+dep.deposit.toFixed(2)+"尾款¥"+dep.rest.toFixed(2)+"以报价单为准"):"")+"；原件在网页提交"};
  btn.disabled=true;btn.setAttribute("aria-busy","true");btn.textContent="提交中…";
  payload.client_key=key;var __tk="";try{__tk=localStorage.getItem("bk_token")||""}catch(e){}fetch(apiBase+"/api/orders",{method:"POST",headers:Object.assign({"Content-Type":"application/json"},__tk?{Authorization:"Bearer "+__tk}:{}),
    body:JSON.stringify(payload)})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(d){return {ok:r.ok,d:d}})})
  .then(function(x){
    if(!x.ok||!x.d.order_id){warn("提交失败："+(x.d.detail||"服务暂时不可用")+"。未生成订单号，可改好后重试。");return}
    submitted[key]=x.d.order_id;try{localStorage.setItem("bk_last_order",x.d.order_id)}catch(e){}try{localStorage.removeItem("baoku-draft");localStorage.removeItem("baoku-draft2")}catch(e){}
    box.style.background="#0e2a1e";box.style.color="#b9f2d4";box.style.borderColor="#12b981";
    var _po=x.d.order||{};var _pay=_po.pay_amount?Number(_po.pay_amount).toFixed(2):dep.deposit.toFixed(2);box.innerHTML="<b>已提交，订单号 "+esc(x.d.order_id)+"</b><br>自动报价 ¥"+dep.quote.toFixed(2)+"，先付定金应付 <b>¥"+_pay+"</b>（带尾数认单）。扫下面微信或支付宝商户码付款，备注订单号，本页不用跳转。"+"<div class='bk-pay-here' id='bkPayHere'></div>";if(window.__bkStartPay)window.__bkStartPay(x.d.order_id,contact);
  })
  .catch(function(){warn("网络不通，提交失败，未生成订单号。请检查网络后重试。")})
  .finally(function(){btn.disabled=false;btn.removeAttribute("aria-busy");btn.textContent="提交并付款"});
};
/* 独立下单页：点服务单开一页，带服务名/价格，返回按钮回首页 */
var HOME_TITLE=document.title;
function syncSummary(){
  var s=SERVICES[sel.selectedIndex];if(!s)return;
  document.getElementById("ordIcon").innerHTML=s.icon;
  document.getElementById("ordIcon").style.background=s.bg;
  document.getElementById("ordName").textContent=s.name;
  document.getElementById("ordDesc").textContent=s.desc;
  document.getElementById("ordPrice").textContent="¥"+s.price;
  document.getElementById("ordUnit").textContent=s.unit+"，自动报价直接付款";
}
function showOrder(i){
  if(typeof i==="number"&&SERVICES[i])sel.selectedIndex=i;
  syncSummary();
  document.getElementById("homeView").classList.add("view-hidden");
  document.getElementById("homeExtra").classList.add("view-hidden");
  var ov=document.getElementById("orderView");ov.classList.remove("view-hidden");
  ov.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in")});
  try{var tv=sessionStorage.getItem("baoku-tier");if(tv){var te=document.getElementById("tier");for(var k=0;k<te.options.length;k++)if(te.options[k].value===tv)te.selectedIndex=k;}}catch(e){}
  document.title=SERVICES[sel.selectedIndex].name+"下单，宝库接单";
  window.scrollTo(0,0);
  document.getElementById("ordName").focus({preventScroll:true});
}
function showHome(targetId){
  document.getElementById("orderView").classList.add("view-hidden");
  document.getElementById("homeView").classList.remove("view-hidden");
  document.getElementById("homeExtra").classList.remove("view-hidden");
  document.title=HOME_TITLE;
  if(targetId){var el=document.getElementById(targetId);if(el){requestAnimationFrame(function(){el.scrollIntoView({behavior:"smooth"})});return}}
  window.scrollTo(0,0);
}
function goOrder(i){
  var h="#order-"+i;
  if(location.hash===h)showOrder(i);else location.hash=h;
}
if("scrollRestoration" in history)history.scrollRestoration="manual";
function route(){
  var h=location.hash||"";
  if(h.indexOf("#order")===0){
    var n=parseInt(h.replace("#order-",""),10);
    showOrder(isNaN(n)||n<0||n>=SERVICES.length?sel.selectedIndex:n);
  }else if(["#services","#samples","#flow","#acceptance","#paykey","#expand","#faq"].indexOf(h)>=0){
    showHome(h.slice(1));
  }else{
    showHome(null);
  }
}
window.addEventListener("hashchange",route);
document.getElementById("backBtn").onclick=function(){
  if(location.hash==="#services")showHome("services");else location.hash="#services";
};
sel.addEventListener("change",function(){
  syncSummary();
  if(!document.getElementById("orderView").classList.contains("view-hidden")){
    document.title=SERVICES[sel.selectedIndex].name+"下单，宝库接单";
    history.replaceState(null,"","#order-"+sel.selectedIndex);
  }
});
document.querySelectorAll("[data-order]").forEach(function(el){
  var i=parseInt(el.getAttribute("data-order"),10);
  el.onclick=function(){goOrder(i)};
  el.onkeydown=function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();goOrder(i)}};
});
syncSummary();
(function(){
  var nav=(performance.getEntriesByType&&performance.getEntriesByType("navigation")[0])||{};
  var isReload=nav.type==="reload"||(performance.navigation&&performance.navigation.type===1);
  if(isReload&&["#services","#samples","#flow","#acceptance","#paykey","#expand","#faq"].indexOf(location.hash)>=0){
    history.replaceState(null,"",location.pathname+location.search);
    showHome(null);
  }else route();
})();
/* reveal 兜底：无 IO 直接全显；首屏内立即显；IO 漏触发时超时补显，绝不留隐形内容 */
(function(){
  var els=document.querySelectorAll(".reveal");
  function show(el){el.classList.add("in")}
  if(!("IntersectionObserver" in window)){els.forEach(show);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -4% 0px"});
  els.forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top<innerHeight&&r.bottom>0)show(el);else io.observe(el);
  });
  setTimeout(function(){
    document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.top<innerHeight*1.2)show(el);
    });
  },1500);
})();

/* 高端灵动：卡片倾斜 + 光标光晕 + 交错入场 */
(function(){
  var glow=document.querySelector(".cursor-glow");
  if(glow&&matchMedia("(pointer:fine)").matches&&innerWidth>=1024&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!(navigator.connection&&navigator.connection.saveData)){
    var tx=innerWidth/2,ty=innerHeight*.3,cx=tx,cy=ty;
    var __glowRaf=0;function __glowLoop(){__glowRaf=0;if(document.hidden)return;cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;glow.style.transform="translate3d("+cx+"px,"+cy+"px,0)";if(Math.abs(tx-cx)>.5||Math.abs(ty-cy)>.5)__glowRaf=requestAnimationFrame(__glowLoop)}addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;if(!__glowRaf)__glowRaf=requestAnimationFrame(__glowLoop)},{passive:true});
  }
  function tilt(el){
    if(!matchMedia("(pointer:fine)").matches)return;
    var __tiltRaf=0,__tiltEv=null;el.addEventListener("pointermove",function(e){__tiltEv=e;if(__tiltRaf)return;__tiltRaf=requestAnimationFrame(function(){__tiltRaf=0;var ev=__tiltEv;if(!ev)return;var r=el.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateY("+(x*5)+"deg) rotateX("+(-y*5)+"deg) translateY(-4px)";});},{passive:true});
    el.addEventListener("pointerleave",function(){el.style.transform=""});
  }
  document.querySelectorAll(".card,.sc-card").forEach(tilt);
  new MutationObserver(function(){document.querySelectorAll(".card:not([data-tilt])").forEach(function(c){c.dataset.tilt=1;tilt(c)})}).observe(document.getElementById("grid"),{childList:true});
  document.querySelectorAll(".grid .card").forEach(function(c,i){c.style.transitionDelay=(i%4*70)+"ms"});
})();

;

/* 隐私友好漏斗埋点：仅本机匿名计数，尊重 DNT，不采集个人信息 */
(function(){try{
 if(navigator.doNotTrack==="1")return;
 var K="baoku-funnel";function load(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return{}}}
 function track(ev){var d=load();d[ev]=(d[ev]||0)+1;d.last=ev;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}window.__funnel=d}
 window.__track=track;track("page_view");
 document.addEventListener("click",function(e){var t=e.target.closest("a,button,.card,.sc-card,summary");if(!t)return;
  if(t.classList.contains("card")||t.classList.contains("sc-card"))track("service_click");
  else if(t.id==="orderBtn")track("submit_attempt");
  else if(t.tagName==="SUMMARY")track("faq_open");
  else if((t.getAttribute("href")||"").indexOf("#order")===0)track("order_click");});
 window.addEventListener("hashchange",function(){if(location.hash.indexOf("#order")===0)track("order_view")});
 var cd=document.getElementById("clearDraft");if(cd)cd.onclick=function(){try{localStorage.removeItem("baoku-draft");localStorage.removeItem("baoku-draft2")}catch(e){}
  ["subject","deadline","contact","school","scene","req"].forEach(function(id){var el=document.getElementById(id);if(el){el.value="";el.dispatchEvent(new Event("input"))}});try{localStorage.removeItem("baoku-draft");localStorage.removeItem("baoku-draft2")}catch(e){}
  var res=document.getElementById("result");if(res)res.style.display="none";track("draft_clear")};
}catch(e){}})();

;

(function(){
 if(window.matchMedia("(hover:none)").matches||window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 var raf=0,px=0,py=0;
 function paint(){raf=0;document.querySelectorAll(".card").forEach(function(c){
   var r=c.getBoundingClientRect();
   if(px<r.left-240||px>r.right+240||py<r.top-240||py>r.bottom+240)return;
   c.style.setProperty("--lx",(px-r.left)+"px");c.style.setProperty("--ly",(py-r.top)+"px");});}
 document.addEventListener("pointermove",function(e){px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(paint);},{passive:true});
 function addLight(c){if(c.querySelector(".card-light"))return;var s=document.createElement("span");s.className="card-light";s.setAttribute("aria-hidden","true");c.appendChild(s);}
 document.querySelectorAll(".card").forEach(addLight);
 var grid=document.getElementById("grid");
 if(grid)new MutationObserver(function(){grid.querySelectorAll(".card").forEach(addLight);}).observe(grid,{childList:true});
})();

;

/* 扫码付款密钥交付：付款单参数 order/amount/tail/channel，密钥兑换走订单API，不假解锁 */
(function(){
 var q=new URLSearchParams(location.search);
 if(!q.get("order")){try{var __saved=sessionStorage.getItem("baoku-pay");if(__saved)q=new URLSearchParams(__saved)}catch(e){}}
 else{try{sessionStorage.setItem("baoku-pay",location.search.slice(1))}catch(e){}}
 if(location.search){try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}}
 var order=q.get("order")||"",amount=parseFloat(q.get("amount")||""),tail=parseInt(q.get("tail")||"0",10);
 if(!/^[A-Za-z0-9_-]{4,40}$/.test(order))order="";
 if(!(amount>0&&amount<=100000)||Math.abs(amount*100-Math.round(amount*100))>1e-6)amount=NaN;else amount=Math.round(amount*100)/100;
 if(!(tail>=0&&tail<100))tail=0;
 if(order&&!isNaN(amount)){var ph=document.getElementById("payHint");if(ph)ph.textContent="付款前核对：金额和备注须与网页报价单一致，对不上不要付，先问客服小墨。尾数认单，多付少付都认不了；截图不算到账，以到账为准。";}
 var cfg=window.SHOP_CONFIG||{};
 var qrUrl=(q.get("channel")==="alipay"?cfg.ALIPAY_QR_URL:cfg.WECHAT_QR_URL)||"";
 if(qrUrl&&order&&!isNaN(amount)&&amount>0){var img=document.getElementById("payQrImg");img.src=qrUrl;img.style.display="block";var w=document.getElementById("payQrWait");if(w)w.style.display="none";}
 if(order)document.getElementById("payRemark").textContent=order;
 if(!isNaN(amount)&&amount>0){
   var due=amount;
   document.getElementById("payAmount").textContent="¥"+due.toFixed(2);
 }
 var cr=document.getElementById("copyRemark");if(!order){cr.disabled=true;cr.textContent="待付款单";}cr.onclick=function(){if(!order)return;
   var btn=this,t=document.getElementById("payRemark").textContent;
   if(window.__copyText)window.__copyText(t,null,"");
   btn.textContent="已复制，去付款粘贴备注";
   setTimeout(function(){btn.textContent="复制备注"},2200);
 };
 var exp=parseInt(q.get("exp")||"0",10),expEl=document.getElementById("payExpiry");
 if(exp>0&&expEl){
   (function tick(){
     var left=exp-Date.now();
     if(left<=0){expEl.textContent="付款单已过期，不要付款，找客服小墨重新发单。";var img=document.getElementById("payQrImg");if(img)img.style.display="none";return}
     var m=Math.floor(left/60000),sec=Math.floor(left%60000/1000);
     expEl.textContent="付款单剩余 "+m+" 分 "+(sec<10?"0":"")+sec+" 秒，过期重新发单。";
     setTimeout(tick,1000);
   })();
 }
 var keyEl=document.getElementById("keyInput");
 keyEl.addEventListener("input",function(){
   var v=keyEl.value.toUpperCase().replace(/[^A-Z0-9]/g,"");
   if(v.indexOf("KEY")===0)v=v.slice(3);
   v=v.slice(0,16);
   var parts=[];for(var i=0;i<v.length;i+=4)parts.push(v.slice(i,i+4));
   keyEl.value=v?("KEY-"+parts.join("-")):"";
 });
 document.getElementById("redeemBtn").onclick=function(){var lk=window.__redeemLocked&&window.__redeemLocked();if(lk){document.getElementById("keyUnlock").style.display="block";document.getElementById("keyUnlock").textContent="尝试太多次，请 "+lk+" 秒后再试，或找客服小墨核对。";return;}
   var key=document.getElementById("keyInput").value.trim().toUpperCase();
   var box=document.getElementById("keyResult");
   if(!/^KEY-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)){box.textContent="密钥格式不对，应为 KEY-XXXX-XXXX-XXXX-XXXX。";return;}
   var apiBase=(cfg.API_BASE||"").replace(/\/$/,"");
   if(!apiBase||!order){box.textContent="密钥已收到格式无误；订单接口开通前由客服小墨核对到账后解锁，请把密钥和订单号发小墨确认。";return;}
   var rbtn=this;rbtn.disabled=true;rbtn.textContent="核验中…";box.textContent="核验中…";
   fetch(apiBase+"/api/orders/"+encodeURIComponent(order)+"/redeem",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:key})})
   .then(function(r){return r.json().catch(function(){return{}}).then(function(d){return{ok:r.ok,d:d}})})
   .then(function(x){
     if(x.ok){document.getElementById("keyUnlock").style.display="block";box.textContent="密钥核验通过，已解锁交付。";}
     else box.textContent="未解锁："+(x.d.detail||"密钥不对或已用过，找客服小墨人工认领。");
   }).catch(function(){box.textContent="网络不通，未解锁，请重试或问客服小墨。";})
   .finally(function(){rbtn.disabled=false;rbtn.textContent="解锁交付"});
 };
})();

;

/* 交互补强：扩增咨询预填、导航高亮、验收复制模板 */
(function(){
  document.querySelectorAll("[data-consult]").forEach(function(a){
    a.addEventListener("click",function(){
      var name=a.getAttribute("data-consult");
      var subj=document.getElementById("subject"),req=document.getElementById("req");
      if(subj&&!subj.value.trim()){subj.value=name;subj.dispatchEvent(new Event("input"))}
      if(req&&req.value.trim().length<20){req.value="我想下单"+name+"，请先看样例后给我报价。我的具体需求是：";req.dispatchEvent(new Event("input"))}
      try{sessionStorage.setItem("baoku-prefill",JSON.stringify({subject:name,req:"我想下单"+name+"，请先看样例后给我报价。我的具体需求是："}))}catch(e){}
    });
  });
  function copyText(t,okEl,okMsg){
    function done(){if(okEl)okEl.textContent=okMsg}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(function(){fallback()})}
    else fallback();
    function fallback(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(e){}ta.remove();done()}
  }
  window.__copyText=copyText;
  var ar=document.getElementById("acceptResult");
  var ac=document.getElementById("acceptConfirm"),av=document.getElementById("acceptRevise");
  if(ac)ac.onclick=function(){copyText("订单号：____\n预览已看，确认验收。请发尾款付款单，付清后发无水印源文件。",ar,"确认语已复制，填上订单号发客服小墨即可。")};
  if(av)av.onclick=function(){copyText("订单号：____\n预览修改意见：\n1. 第几页/哪一处：____\n2. 改成什么样：____\n3. 其他：____",ar,"修改模板已复制，逐条填好发客服小墨。")};
  var links=document.querySelectorAll(".nav-links a");
  function setActive(){
    var h=location.hash||"#";
    links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")===h)});
  }
  window.addEventListener("hashchange",setActive);setActive();
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting&&!document.getElementById("orderView").offsetParent===false){}
        if(e.isIntersecting&&document.getElementById("orderView").classList.contains("view-hidden")){
          links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)});
        }
      });
    },{rootMargin:"-40% 0px -55% 0px"});
    ["services","samples","flow","acceptance","paykey","faq"].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
  }
})();

;

/* Liquid Glass 引擎: 位移图(超椭圆SDF边缘折射) + 光角随指针 + 触摸发光 + 导航收缩 */
(function(){
 var reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
 /* 位移图: 中性灰=不位移, 边缘按法线方向弯折, pow 锐化边缘带 */
 function makeMap(){
  var SZ=256,PAD=52,W=SZ+PAD*2,c=document.createElement("canvas");c.width=c.height=W;
  var x=c.getContext("2d"),img=x.createImageData(W,W),d=img.data;
  for(var j=0;j<W;j++)for(var i=0;i<W;i++){
   var u=(i-PAD)/SZ*2-1,v=(j-PAD)/SZ*2-1,k=(j*W+i)*4;
   var r=Math.pow(Math.pow(Math.abs(u),4)+Math.pow(Math.abs(v),4),.25); /* 超椭圆 n=4 苹果圆角 */
   var t=Math.min(Math.max((r-.62)/.38,0),1),e=Math.pow(t,3);
   var len=Math.hypot(u,v)||1;
   d[k]=128-(u/len)*e*110;d[k+1]=128-(v/len)*e*110;d[k+2]=128;d[k+3]=255;
  }
  x.putImageData(img,0,0);return c.toDataURL();
 }
 var __heavyFx=innerWidth>=1024&&matchMedia("(pointer:fine)").matches&&!(navigator.connection&&navigator.connection.saveData);try{if(__heavyFx){var m=makeMap();
  ["lg-map","lg-map-soft"].forEach(function(id){var el=document.getElementById(id);
   if(el){el.setAttribute("href",m);el.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",m);}});}}catch(e){}
 if(reduced)return;
 /* 光角: 全局虚拟光源跟随指针, 高光沿轮廓移动; 滚动时光角微转 */
 var raf=0,ang=215,tAng=215,nav=document.querySelector("nav");
 function paint(){raf=0;ang+=(tAng-ang)*.12;
  document.documentElement.style.setProperty("--lg-ang",ang.toFixed(1)+"deg");
  if(Math.abs(tAng-ang)>.4)raf=requestAnimationFrame(paint);}
 if(__heavyFx)document.addEventListener("pointermove",function(e){
  tAng=215+(e.clientX/innerWidth-.5)*130+(e.clientY/innerHeight-.5)*60;
  if(!raf)raf=requestAnimationFrame(paint);
  /* 卡片高光中心跟随指针(与既有 card-light 共用 --lx/--ly) */
  document.querySelectorAll(".sample,.sc-card").forEach(function(c){
   var r=c.getBoundingClientRect();
   if(e.clientX<r.left-160||e.clientX>r.right+160||e.clientY<r.top-160||e.clientY>r.bottom+160)return;
   c.style.setProperty("--lx",(e.clientX-r.left)+"px");c.style.setProperty("--ly",(e.clientY-r.top)+"px");});
 },{passive:true});
 /* 导航收缩 + 滚动光转 */
 var ticking=false;
 addEventListener("scroll",function(){if(ticking)return;ticking=true;
  requestAnimationFrame(function(){ticking=false;
   if(nav)nav.classList.toggle("lg-compact",scrollY>140);
   tAng=215+Math.min(scrollY/12,60);if(!raf)raf=requestAnimationFrame(paint);});
 },{passive:true});
 /* 触摸/按下内发光, 从触点扩散 */
 document.addEventListener("pointerdown",function(e){
  var t=e.target.closest(".btn,.chip,.buy,.nav-cta");if(!t)return;
  var r=t.getBoundingClientRect();
  t.style.setProperty("--tx",(e.clientX-r.left)+"px");t.style.setProperty("--ty",(e.clientY-r.top)+"px");
  t.classList.add("lg-glow");
  setTimeout(function(){t.classList.remove("lg-glow")},420);
 },{passive:true});
})();

;

/* 组件库原生合并引擎: 无框架, 全部降级安全 */
(function(){
 var reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
 /* 1 灵动岛 */
 var island=document.createElement("div");island.id="dynIsland";island.setAttribute("role","status");island.setAttribute("aria-live","polite");
 island.innerHTML='<svg class="di-check" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><span class="di-text"></span>';
 document.body.appendChild(island);
 var hideT=0;
 window.__island=function(msg,ms){
   island.querySelector(".di-text").textContent=msg;
   island.classList.remove("show");void island.offsetWidth;island.classList.add("show");
   clearTimeout(hideT);hideT=setTimeout(function(){island.classList.remove("show")},ms||2600);
 };
 document.addEventListener("click",function(e){
   var t=e.target.closest("a,button");if(!t)return;
   if(t.id==="copyRemark"&&!t.disabled)__island("备注已复制，扫码付款时粘贴备注");
   else if(t.id==="acceptConfirm")__island("确认语已复制，填订单号发小墨");
   else if(t.id==="acceptRevise")__island("修改模板已复制，逐条填好发小墨");
   else if(t.id==="clearDraft")__island("草稿已清空");
   else if((t.getAttribute("href")||"").indexOf("#order")===0)__island("先填需求，确认报价再付款");
 },{passive:true});
 /* 3 粒子金尘: 首屏内, 近指针微连线, 离屏暂停 */
 var hero=document.querySelector(".hero");
 if(hero&&!reduced&&innerWidth>=1024&&matchMedia("(pointer:fine)").matches&&!(navigator.connection&&navigator.connection.saveData)){
   var cv=document.createElement("canvas");cv.id="heroParticles";cv.setAttribute("aria-hidden","true");
   hero.insertBefore(cv,hero.firstChild);
   var ctx=cv.getContext("2d"),W=0,H=0,pts=[],mx=-999,my=-999,running=true,dpr=Math.min(devicePixelRatio||1,1.5);
   function size(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
     var n=Math.min(36,Math.max(18,Math.floor(W/28)));pts=[];
     for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.22,r:Math.random()*1.7+.6,a:Math.random()*.55+.25});}
   size();addEventListener("resize",size,{passive:true});
   hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
   hero.addEventListener("pointerleave",function(){mx=my=-999},{passive:true});
   if("IntersectionObserver" in window)new IntersectionObserver(function(es){running=es[0].isIntersecting}).observe(hero);
   (function loop(){requestAnimationFrame(loop);if(!running||document.hidden)return;
     ctx.clearRect(0,0,W,H);
     for(var i=0;i<pts.length;i++){var p=pts[i];
       p.x+=p.vx;p.y+=p.vy;
       if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
       var dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;
       if(d2<14400){ctx.strokeStyle="rgba(230,200,135,"+(0.16*(1-Math.sqrt(d2)/120)).toFixed(3)+")";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.stroke();}
       ctx.fillStyle="rgba(230,200,135,"+p.a+")";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
     }})();
 }
 /* 4 3D卡眩光跟随 */
 if(matchMedia("(pointer:fine)").matches&&!reduced){
   document.querySelectorAll(".sc-card").forEach(function(c){
     var g=document.createElement("span");g.className="card-glare";g.setAttribute("aria-hidden","true");c.appendChild(g);
     c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();
       c.style.setProperty("--gx",((e.clientX-r.left)/r.width*100)+"%");
       c.style.setProperty("--gy",((e.clientY-r.top)/r.height*100)+"%");},{passive:true});
   });
 }
 /* 5 勾选描边: 信任条入视口依次画勾 */
 var trust=document.querySelector(".trust");
 if(trust){
   trust.querySelectorAll("span").forEach(function(s){
     s.innerHTML=s.innerHTML.replace("✓",'<svg class="ani-check" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>');
   });
   if("IntersectionObserver" in window&&!reduced){
     new IntersectionObserver(function(es,o){if(es[0].isIntersecting){trust.classList.add("in");o.disconnect()}},{threshold:.4}).observe(trust);
   }else trust.classList.add("in");
 }
 /* 6 数字滚动: 弹簧缓出计数, 保留前缀 */
 var stats=document.querySelectorAll(".hero-stats b");
 function roll(el){
   var raw=el.textContent.trim(),m=raw.match(/^([^0-9]*)([0-9]+)(.*)$/);if(!m)return;
   var pre=m[1],target=parseInt(m[2],10),suf=m[3];
   if(reduced||target===0){el.textContent=raw;return}
   var t0=performance.now(),dur=1100;
   (function step(t){var k=Math.min((t-t0)/dur,1);
     var e=1-Math.pow(1-k,4); /* easeOutQuart 近 Motion 弹簧感 */
     el.textContent=pre+Math.round(target*e)+suf;
     if(k<1)requestAnimationFrame(step);else el.textContent=raw;
   })(t0);
 }
 if(stats.length){
   if("IntersectionObserver" in window){
     var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){stats.forEach(roll);io.disconnect()}},{threshold:.35});
     io.observe(document.querySelector(".hero-stats"));
   }else stats.forEach(roll);
 }
})();

;

(function(){
var topBtn=document.getElementById("toTop");
addEventListener("scroll",function(){topBtn.classList.toggle("show",scrollY>700)},{passive:true});
topBtn.addEventListener("click",function(){scrollTo({top:0,behavior:"smooth"})});
var bar=document.getElementById("offlineBar");
function net(){bar.style.display=navigator.onLine?"none":"block"}
addEventListener("online",net);addEventListener("offline",net);net();
var banned=["代写","代考","降重","降ai","刷粉","刷单","伪造","破解账号","绕过验证码"];
var req=document.getElementById("req"),btn=document.getElementById("orderBtn"),res=document.getElementById("result");
if(req&&btn){btn.addEventListener("click",function(e){
 var t=(req.value||"").toLowerCase().replace(/\s/g,"");
 for(var i=0;i<banned.length;i++){if(t.indexOf(banned[i])>-1){e.preventDefault();e.stopImmediatePropagation();
  if(res)res.textContent="这类需求我们不接：代写、代考、降重、刷量、伪造、破解都不做。可以改成排版、润色、修改成稿或讲解需求再提交。";
  req.focus();return false;}}
},true);}
})();

;

/* antiBotGuard: client layer only; server must enforce rate-limit/lockout */
(function(){var t0=Date.now();
window.__fillTooFast=function(){return Date.now()-t0<3000};
var fails=0,lock=0;try{fails=+(localStorage.getItem("redeemFails")||0);lock=+(localStorage.getItem("redeemLock")||0)}catch(e){}
window.__redeemLocked=function(){return Date.now()<lock?Math.ceil((lock-Date.now())/1000):0};
window.__redeemFail=function(){fails++;try{localStorage.setItem("redeemFails",fails)}catch(e){}if(fails>=5){lock=Date.now()+Math.min(3600000,300000*Math.pow(2,fails-5));try{localStorage.setItem("redeemLock",lock)}catch(e){}}};
window.__redeemOk=function(){fails=0;lock=0;try{localStorage.removeItem("redeemFails");localStorage.removeItem("redeemLock")}catch(e){}};
document.addEventListener("DOMContentLoaded",function(){var f=document.querySelector("form")||document.body;var h=document.createElement("input");h.type="text";h.name="company_website";h.tabIndex=-1;h.autocomplete="off";h.setAttribute("aria-hidden","true");h.style.cssText="position:absolute;left:-9999px;width:1px;height:1px";f.appendChild(h);window.__honeypot=function(){return h.value!==""}});
})();

;

(function(){try{
var sel=document.getElementById("estSvc");
if(sel&&typeof SERVICES!=="undefined"){SERVICES.forEach(function(v,i){var o=document.createElement("option");o.value=i;o.textContent=v.name+" ¥"+v.price+v.unit;sel.appendChild(o)})}
function est(){if(!sel||typeof SERVICES==="undefined")return 0;var v=SERVICES[+sel.value||0];var q=Math.max(1,Math.min(100,+document.getElementById("estQty").value||1));var t=+document.getElementById("estTier").value||1;var n=Math.round(v.price*q*t);document.getElementById("estOut").textContent="估算起价：¥"+n+"（最终以报价单为准）";return n}
["estSvc","estTier","estQty"].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener("input",est)});est();
var go=document.getElementById("estGo");if(go)go.onclick=function(){var v=SERVICES[+sel.value||0];var t="估价下单："+v.name+"，估算起价¥"+est()+"，请核对需求后报价。";var r=document.getElementById("req");if(r&&!r.value)r.value=t;try{sessionStorage.setItem("baoku-prefill",JSON.stringify({svc:+sel.value,req:t}))}catch(e){}location.href="order"};
document.querySelectorAll("[data-bundle]").forEach(function(a){a.addEventListener("click",function(){var t="组合下单："+a.getAttribute("data-bundle")+"，请核对需求后报价。";var r=document.getElementById("req");if(r)r.value=t;try{sessionStorage.setItem("baoku-prefill",JSON.stringify({req:t}))}catch(e){}})})
function copy(t,msg){if(navigator.clipboard)navigator.clipboard.writeText(t);if(window.__island)window.__island(msg)}
var cw=document.getElementById("copyWechat");if(cw&&cw.tagName==="BUTTON")cw.onclick=function(){location.href="chat"};
function tog(id,cls,key){var b=document.getElementById(id);if(!b)return;if(localStorage.getItem(key)==="1"){document.documentElement.classList.add(cls);b.setAttribute("aria-pressed","true")}b.onclick=function(){var on=document.documentElement.classList.toggle(cls);b.setAttribute("aria-pressed",on);try{localStorage.setItem(key,on?"1":"0")}catch(e){}}}
var ex=document.getElementById("exportBrief");if(ex)ex.onclick=function(){var ids=[["svc","服务"],["fmt","交付格式"],["audience","身份"],["scene","场景"],["tier","档位"],["subject","科目主题"],["deadline","截止时间"],["contact","联系方式"],["school","学校"],["req","需求说明"]];ids.forEach(function(p){var e=document.getElementById(p[0]);if(e)lines.push(p[1]+"："+(p[0]==="svc"?(e.options[e.selectedIndex]||{}).text||e.value:e.value))});var b=new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="baoku-brief.txt";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)};
}catch(e){}})();

;
(()=>{const b=document.createElement('div');b.id='scrollProgress';document.body.appendChild(b);let __raf=0;const f=()=>{if(__raf)return;__raf=requestAnimationFrame(()=>{__raf=0;const h=document.documentElement;const m=h.scrollHeight-h.clientHeight;b.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')'})};b.style.width='100%';b.style.transformOrigin='0 50%';addEventListener('scroll',f,{passive:true});f()})();
;

(function(){
var WX="";
var KB=[
{k:["价格","多少钱","收费","报价","费用"],a:"来啦来啦，价格都明码标着呢，不用担心被乱报价哦～(๑•̀ㅂ•́)و✧ 简历/翻译 ¥20 起，论文成稿 ¥25/3000字，PPT/平面 ¥30 起，CAD/视频 ¥60 起，电路 ¥80 起，网站/3D ¥100 起，Unity ¥120 起，UE ¥150 起呀。需求复杂一点的话，我会先仔细核对再确认报价，你点头同意了才付款，放心好啦～"},
{k:["怎么下单","下单","流程","步骤"],a:"下单超简单的，我一步步陪你走哦～(｡･ω･｡)ﾉ♡ 第一步，选好服务点「立即下单」，把需求和想要的交付格式填清楚呀；第二步，我在网页里核对后给你确认报价；第三步，你确认啦就微信扫码付定金开工，先看带水印的预览，满意确认后再付尾款，最后在网页交付无水印源文件哒。哪里卡住了随时喊我哦～"},
{k:["多久","交付","几天","加急","截止"],a:"这个要看具体内容和截止时间呢～你下单时把截止时间写清楚呀，我核对的时候会认真确认能不能赶上，赶不上一定提前告诉你，绝不耽误你的事哦 (´･ω･`)。如果是急单，记得在需求里大大地写明时间，我优先帮你盯着哒～"},
{k:["付款","支付","扫码","定金","尾款","支付宝"],a:"付款顺序要记好哦：先报价、你确认了、再付款呀～(๑•̀ㅂ•́)و✧ 报价确认后，网页付款单会给出收款码，金额带小尾数、备注要写订单号，照着抄就好啦。定金是报价的50%哦，尾款等你验收确认满意了再付，退款会原路退回哒。还没报价的时候千万不要先付款哦，乖～"},
{k:["退款","退钱","不满意"],a:"别担心，退款规则写得清清楚楚的呢～还没开始做的话全额退哦；看了预览不满意退70%、尾款也不用付啦；交付不合格就按比例退呀 (´･ω･`)。退款会原路退回付款账户，以订单号和流水为准，不会让你吃亏哒～"},
{k:["修改","改几次","返工"],a:"可以改的呀，放心放心～基础档含1次修改、进阶档3次、精修档5次哦 (｡･ω･｡)ﾉ♡ 看预览的时候把意见一条一条写清楚，我改完会发新版给你再确认哒。要是需求大改、和原来完全不一样啦，那就另行报价哦，先说清再动手～"},
{k:["验收","预览","水印","确认"],a:"验收是在线进行的哦，超方便哒～我先发带订单号水印的预览给你看，你慢慢看、仔细核对，确认没问题或者逐条提修改都可以呀 (๑•̀ㅂ•́)و✧。你确认后付尾款，到账我就发无水印源文件加PDF啦，还会保留7天，弄丢了可以重发哦～"},
{k:["密钥","key","解锁"],a:"密钥是这样用哒，听我慢慢说哦～到账金额分毫不差以后，密钥会在网页订单里给出，你在付款区填上密钥就能解锁啦 (｡･ω･｡)ﾉ♡。一单一把、用过就作废哦。要是没收到密钥，先核对一下金额和备注有没有照抄对，再来问我，我帮你一起找呀～"},
{k:["格式","word","pdf","源文件"],a:"格式可以自己选哦～下单的时候选好就行啦：Word、PDF、PPT、源文件加PDF、图片或者其他都可以哒 (๑•̀ㅂ•́)و✧。你选什么，我就交什么，不会乱给哦。要是拿不准选哪种，告诉我用途，我帮你挑呀～"},
{k:["资料","文件","原件","上传","发给你"],a:"资料原件在网页提交就好啦，记得备注上订单号哦，这样我一眼就能对上是哪一单哒～(｡･ω･｡)ﾉ♡ 文件大或者格式特殊的话，先在需求里写一句告诉我，我好提前准备呀～"},
{k:["论文","代写","降重","降ai","考试","代考"],a:"这个要先和你说清楚哦，乖～论文做排版、结构梳理与修改，成品交付和表达润色哒，不代写、不降重降AI、也不代考哦 (´･ω･`)。你把自己的稿子和学校格式要求发来，我按成品交付认真帮你改好、排漂亮，放心交给我呀～"},
{k:["简历"],a:"简历制作 ¥20 起哦，一页版加 Word/PDF 都给你哒～(๑•̀ㅂ•́)و✧ 你把现有简历和目标岗位在网页下单时提交就好啦，我先核对报价，你确认了我再开工。岗位写得越具体，我帮你改得越贴合哦～"},
{k:["ppt","课件","答辩"],a:"PPT制作 ¥30 起呀，封面加内页会统一成一套好看的风格哦～(｡･ω･｡)ﾉ♡ 你把内容大纲、页数和截止时间发来，我先报价，你点头我再做哒。有喜欢的配色或者模板感觉，也一起告诉我哦～"},
{k:["cad","图纸","法兰"],a:"CAD制图 ¥60 起哦，交工程图加DXF源文件哒～你把尺寸要求或者草图发来呀，我先仔细核对能不能做、怎么做，再给你报价哦 (๑•̀ㅂ•́)و✧。尺寸写得越全，画出来越准呢～"},
{k:["视频","剪辑","动画"],a:"视频制作 ¥60 起呀～你把素材发来，再告诉我想做多长、什么风格、要不要字幕哦 (｡･ω･｡)ﾉ♡。我先核对素材再报价，你确认了才开工哒。有参考视频的话也可以一起发我看看哦～"},
{k:["网站","小程序","网页"],a:"网站制作 ¥100 起哦，交能直接打开的页面和源码说明哒～你说清想要什么功能、做几页呀，我先核对再报价哦 (๑•̀ㅂ•́)و✧。功能列得越细，我估得越准，不会中途乱加价哒～"},
{k:["微信","支付宝","联系","人工","客服电话"],a:"就在这里问我就可以啦，我一直在线陪你哒～(｡･ω･｡)ﾉ♡ 价格、流程、交付、退款，什么都可以问哦。问得具体一点，我答得更准呢，快试试呀～"},
{k:["你好","在吗","hi","hello"],a:"你好呀你好呀，我是小墨，见到你超开心的～(｡･ω･｡)ﾉ♡ 价格、流程、交付都可以直接打字问我哦，或者点下面可爱的快捷问题也行哒。慢慢来，不着急，我陪你慢慢看呀～"}
];
var CHIPS=["查我的订单","价格怎么算","怎么下单","多久交付","怎么付款","不满意能退吗","密钥怎么用"];
var fab=document.getElementById("xmFab"),panel=document.getElementById("xmPanel"),msgs=document.getElementById("xmMsgs"),input=document.getElementById("xmInput"),chips=document.getElementById("xmChips");
if(!panel||!msgs||!input||!chips){window.__xiaomo={open:function(){location.href="chat"}};return}
var greeted=false;
function add(text,me){var d=document.createElement("div");d.className="xm-msg "+(me?"me":"bot");d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;try{var h=JSON.parse(localStorage.getItem("xmChat")||"[]");h.push({t:text,me:!!me,at:Date.now()});localStorage.setItem("xmChat",JSON.stringify(h.slice(-30)))}catch(e){}}
function answer(q){var s=q.toLowerCase();if(/格式|word|pdf|源文件/.test(s))return KB[8].a;var svc=[["简历","简历制作 ¥20 起哦，一页版加 Word/PDF 都给你哒～"],["翻译","翻译 ¥20 起呀，按字数和语种核对后确认哦～"],["论文","论文成稿 ¥25/3000字哦，做排版润色成品交付哒～"],["ppt","PPT制作 ¥30 起呀，封面内页统一风格哦～"],["平面","平面设计 ¥30 起哦，海报封面都可以哒～"],["cad","CAD制图 ¥60 起呀，交工程图加DXF源文件哦～"],["视频","视频制作 ¥60 起哦，时长风格先告诉我呀～"],["电路","电路/PCB制作 ¥80 起呀，先核对需求再确认哦～"],["网站","网站制作 ¥100 起哦，功能页数说清更准哒～"],["3d","3D建模 ¥100 起呀，先看参考图再确认哦～"],["unity","Unity制作 ¥120 起哦，交脚本和接入说明哒～"],["ue","UE制作 ¥150 起呀，交源码和说明哦～"]];if(/代写|降重|降ai|代考/.test(s))return KB[10].a;if(/多少钱|价格|收费|报价|费用/.test(s)){for(var n=0;n<svc.length;n++){if(s.indexOf(svc[n][0])>-1)return svc[n][1]+"(｡･ω･｡)ﾉ♡ 复杂一点的需求我会先仔细核对，再确认报价，你点头才付款哦～"}}for(var i=0;i<KB.length;i++){for(var j=0;j<KB[i].k.length;j++){if(s.indexOf(KB[i].k[j])>-1)return KB[i].a}}return "唔，这个我怕答不准呢，不敢乱说哦 (´･ω･`)。你把需求在下单页填清楚一点呀，我核对后认真给你报价哒；也可以换个说法再问我，或者点下面的快捷问题试试哦～"}

/* xm-order-query-v1 客服真查订单 */
function xmApi(){return (window.SHOP_CONFIG&&SHOP_CONFIG.API_BASE)||"https://thorough-victory-production.up.railway.app"}
function xmOrderId(q){var s=String(q||"").toUpperCase().replace(/BK[\s\-]/g,"BK");var m=s.match(/BK[A-Z0-9]{10,17}/);if(m)return m[0].slice(0,17);if(/查.*订单|订单.*(状态|进度|到哪|查)|我的订单|查一下进度|我的单到哪|好了吗/.test(q)){try{return localStorage.getItem("bk_last_order")||""}catch(e){}}return ""}
function xmWantOrder(q){return /查.*订单|订单.*(状态|进度|到哪|查)|我的订单|查一下进度|我的单到哪/.test(q)}
function xmContact(){try{var u=JSON.parse(localStorage.getItem("bk_user")||"null");if(u&&u.email)return u.email;
 var d=JSON.parse(localStorage.getItem("baoku-draft2")||"null");if(d&&d.contact)return d.contact}catch(e){}return ""}
function xmMoney(v){return v==null?"未报价":"¥"+Number(v).toFixed(2)}
function xmNext(o){var m={pending_clarify:"下一步：我们先问清要求再报价，还没报价、不用付款哦。报价出来我会第一时间告诉你哒～",
 quoted:"下一步：在本页订单区扫码付款，金额尾数照抄、备注订单号，10分钟内付哦，过期就不要付啦～",
 deposit_paid:"下一步：定金已到账，马上开工做预览，做好发你验收哦～",
 in_progress:"下一步：正在制作中，做好预览就发你验收哦～",
 preview:"下一步：预览已出，在本页订单区看预览，满意确认验收、要改逐条写清哦～",
 revising:"下一步：正在按你的意见修改，改完发新版给你确认哦～",
 accepted:"下一步：已验收确认，付尾款后解锁无水印源文件哦～",
 balance_paid:"下一步：尾款已到账，用密钥解锁就能下载交付文件啦～",
 unlocked:"下一步：已解锁，在本页订单区下载交付文件就可以啦～",
 delivered:"这单已经交付完成啦，文件在本页订单区里，弄丢了喊我重发哦～",
 cancelled:"这单已取消，如需重新做直接下新单就好哦～",
 refunded:"这单已退款，退款原路退回付款账户哦～",
 pay_expired:"这单付款超时已关闭，不要再付啦。需要的话重新下单、重新报价哦～",
 amount_mismatch:"这单金额不符待核对，先不要再付款，我核对流水后告诉你哦～",
 disputed:"这单争议处理中，我盯着处理，有结果马上告诉你哦～"};
 return m[o.status]||"下一步看「我的订单」里的最新动态哦～"}
function xmFmtOrder(d,files){var o=d.order||d;var L=[];
 L.push("查到啦，已为你查询哦 (｡･ω･｡)ﾉ♡");
 L.push("订单号："+o.order_id);
 L.push("当前状态："+(o.status_label||o.status));
 if(o.subject)L.push("内容："+o.subject+(o.service_type?"（"+o.service_type+(o.tier?" · "+o.tier:"")+"）":""));
 if(o.deadline)L.push("截止时间："+o.deadline);
 if(d.order){L.push("报价："+xmMoney(o.quote_amount)+(o.pay_amount!=null?"，应付："+xmMoney(o.pay_amount)+(o.tail?"（含尾数0."+String(o.tail).padStart(2,"0")+"，照抄别改）":""):""));
  if(o.pay_status_label)L.push("付款状态："+o.pay_status_label+(o.paid_amount!=null?"，已付："+xmMoney(o.paid_amount):""));
  if(o.status==="quoted"&&o.pay_expires_at){var left=Math.round((Date.parse(o.pay_expires_at)-Date.now())/60000);
   L.push(left>0?"付款还剩约"+left+"分钟，过期不要付哦～":"付款已过期，不要付啦，重新报价哦～")}
  if(files&&files.length){var pv=files.filter(function(f){return f.kind==="preview"}).length;
   var dv=files.filter(function(f){return f.kind==="delivery"}).length;
   L.push("文件：预览"+pv+"个、交付"+dv+"个，在「我的订单」里看哦～")}
  else if(["preview","accepted","balance_paid","unlocked","delivered"].indexOf(o.status)>-1)L.push("文件：还没看到文件记录，我帮你盯着哦～");
  if(o.events&&o.events.length){var e=o.events[o.events.length-1];
   L.push("最新动态："+(e.note||e.type)+(e.at?"（"+String(e.at).replace("T"," ").slice(0,16)+"）":""))}
 }else{L.push("报价和付款详情要登录下单账号、或在「我的订单」填下单联系方式才能看哦，我先把真状态告诉你啦～")}
 L.push(xmNext(o));return L.join("\n")}
function xmQueryOrder(id){var tk="";try{tk=localStorage.getItem("bk_token")||""}catch(e){}
 var c=xmContact();var url=xmApi()+"/api/orders/"+encodeURIComponent(id)+(c?"?contact="+encodeURIComponent(c):"");
 return fetch(url,{headers:tk?{Authorization:"Bearer "+tk}:{}}).then(function(r){
  return r.json().catch(function(){return{}}).then(function(d){return{ok:r.ok,d:d}})})
 .then(function(x){if(x.ok&&x.d&&x.d.ok)return xmFmtOrder(x.d,x.d.files);
  if(x.d&&x.d.detail)return "唔，已为你查询，这个订单号查不到哦 (´･ω･`)："+x.d.detail+"。你核对一下订单号有没有抄错，订单号是BK开头那串哦～";
  return "唔，已为你查询，没查到这单哦 (´･ω･`)，核对一下订单号有没有抄错呀～"})
 .catch(function(){return "唔，我刚真查后台时网络没通，没查到就不乱说哦 (´･ω･`)。你稍后再发一次订单号，我马上再查呀～"})}
function send(q){q=(q||input.value).trim();if(!q)return;add(q,true);input.value="";var oid=xmOrderId(q);if(oid){add("收到订单号啦，我现在就去后台真查，稍等我一下下哦～",false);xmQueryOrder(oid).then(function(t){add(t,false)});return}if(xmWantOrder(q)){add("把 BK 开头的订单号发我呀，我马上真查状态、报价和付款进度哦～",false);return}setTimeout(function(){add(answer(q),false)},350)}
CHIPS.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c;b.onclick=function(){send(c)};chips.appendChild(b)});
function toggle(open){panel.classList.toggle("open",open);fab.setAttribute("aria-expanded",open?"true":"false");if(open){if(!greeted){greeted=true;try{var h=JSON.parse(localStorage.getItem("xmChat")||"[]").filter(function(m){return Date.now()-m.at<7*864e5});if(h.length){h.forEach(function(m){var d=document.createElement("div");d.className="xm-msg "+(m.me?"me":"bot");d.textContent=m.t;msgs.appendChild(d)});msgs.scrollTop=msgs.scrollHeight}else add("你好呀，我是小墨，见到你好开心～(｡･ω･｡)ﾉ♡ 价格、流程、交付、退款都可以问我哦，点下面的快捷问题也超方便哒，慢慢来不着急呀～",false)}catch(e){add("你好呀，我是小墨，见到你好开心～(｡･ω･｡)ﾉ♡ 价格、流程、交付、退款都可以问我哦，点下面的快捷问题也超方便哒，慢慢来不着急呀～",false)}}setTimeout(function(){input.focus()},60)}}
fab.onclick=function(){if(window.__xmSuppress){window.__xmSuppress=false;return}toggle(!panel.classList.contains("open"))};
document.getElementById("xmClose").onclick=function(){toggle(false);fab.focus()};
document.getElementById("xmSend").onclick=function(){send()};
input.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.isComposing)send();if(e.key==="Escape")toggle(false)});

window.__xiaomo={open:function(){toggle(true)},ask:send};
})();

;

(function(){var mode="login",mask=document.getElementById("authMask"),btn=document.getElementById("authBtn"),msg=document.getElementById("authMsg");
function api(){return (window.SHOP_CONFIG&&SHOP_CONFIG.API_BASE)||""}
function user(){try{return JSON.parse(localStorage.getItem("bk_user")||"null")}catch(e){return null}}
function render(){var u=user();btn.textContent=u?((u.nickname||u.email.split("@")[0]).slice(0,8)):"登录 / 注册";btn.title=u?"个人中心":"";
 if(u){var c=document.getElementById("contact");if(c&&!c.value)c.value=u.email}}
btn.onclick=function(){if(user()){location.href="/me";return}mask.classList.add("open");if(api())fetch(api()+"/health").catch(function(){})};
document.getElementById("authClose").onclick=function(){mask.classList.remove("open")};
mask.onclick=function(e){if(e.target===mask)mask.classList.remove("open")};
function setMode(m){mode=m;document.getElementById("tabLogin").className=m==="login"?"on":"";document.getElementById("tabReg").className=m==="reg"?"on":"";
 document.getElementById("authGo").textContent=m==="login"?"登录":"注册并登录";var cr=document.getElementById("authCodeRow");if(cr)cr.style.display=m==="reg"?"block":"none";document.getElementById("authTitle").textContent=m==="login"?"欢迎回来呀～":"来注册一个吧～";msg.textContent=""}
document.getElementById("tabLogin").onclick=function(){setMode("login")};
document.getElementById("tabReg").onclick=function(){setMode("reg")};
var sendBtn=document.getElementById("authSendCode"),cooling=false;if(sendBtn)sendBtn.onclick=function(){if(cooling)return;var email=document.getElementById("authEmail").value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent="先填对邮箱，再点发送验证码哦～";return}if(!api()){msg.textContent="账号服务开通中，先游客下单也可以哒～";return}sendBtn.disabled=true;msg.textContent="验证码发送中哦～";fetch(api()+"/api/auth/send-code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email,purpose:"register"})}).then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})}).then(function(x){if(!x.ok){sendBtn.disabled=false;msg.textContent=(x.d&&x.d.detail)||"发送没成功，再试一次哦～";return}msg.textContent=((x.d&&x.d.detail)||"验证码已发到邮箱啦")+"，垃圾箱也瞅一眼哦～";cooling=true;var left=30;sendBtn.textContent=left+"秒后重发";var timer=setInterval(function(){left--;if(left<=0){clearInterval(timer);cooling=false;sendBtn.disabled=false;sendBtn.textContent="重新发送"}else sendBtn.textContent=left+"秒后重发"},1000);var ci=document.getElementById("authCode");if(ci)ci.focus()}).catch(function(){sendBtn.disabled=false;msg.textContent="网络开小差啦，稍后再试哦～"})};
document.getElementById("authGo").onclick=function(){var email=document.getElementById("authEmail").value.trim(),pass=document.getElementById("authPass").value;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent="邮箱好像填错啦，再检查一下哦～";return}
 if(pass.length<8){msg.textContent="密码至少 8 位哦，安全一点哒～";return}
 var codeEl=document.getElementById("authCode"),code=codeEl?codeEl.value.trim():"";if(mode==="reg"&&!/^\d{6}$/.test(code)){msg.textContent="填一下邮箱里的 6 位验证码哦～";return}
 if(!api()){msg.textContent="账号服务开通中，先游客下单也可以哒～";return}
 msg.textContent="稍等一下下哦～";
 fetch(api()+(mode==="login"?"/api/auth/login":"/api/auth/register"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(mode==="reg"?{email:email,password:pass,code:code}:{email:email,password:pass})})
 .then(function(r){return r.json().then(function(d){return{ok:r.ok,d:d}})})
 .then(function(x){if(!x.ok){msg.textContent=(x.d&&x.d.detail)||"没成功，再试一次哦～";return}
  localStorage.setItem("bk_token",x.d.token);localStorage.setItem("bk_user",JSON.stringify(x.d.user));mask.classList.remove("open");render()})
 .catch(function(){msg.textContent="网络开小差啦，稍后再试哦～"})};
render()})();

;

/* 全量完善：我的订单/文件/验收/评价/后台/付款验签 */
(function(){
function api(){return ((window.SHOP_CONFIG||{}).API_BASE||"").replace(/\/$/,"")}
function tok(){try{return localStorage.getItem("bk_token")||""}catch(e){return ""}}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function call(method,path,body,headers){
  var h=Object.assign({"Content-Type":"application/json"},headers||{});
  if(tok())h.Authorization="Bearer "+tok();
  return fetch(api()+path,{method:method,headers:h,body:body?JSON.stringify(body):undefined})
    .then(function(r){return r.json().catch(function(){return{}}).then(function(d){return{ok:r.ok,status:r.status,d:d}})});
}
function contactOf(){return document.getElementById("qContact").value.trim()}
function fileToB64(file){return new Promise(function(res,rej){
  if(file.size>3*1024*1024){rej(new Error("单个文件不超过3MB，大文件拆分或压缩"));return}
  var r=new FileReader();r.onload=function(){res(String(r.result).split(",")[1]||"")};
  r.onerror=rej;r.readAsDataURL(file);});}
function download(fid,name,orderId){
  var q=contactOf()?"?contact="+encodeURIComponent(contactOf()):"";
  call("GET","/api/orders/"+encodeURIComponent(orderId)+"/files/"+encodeURIComponent(fid)+q).then(function(x){
    if(!x.ok){alert(x.d.detail||"下载失败");return}
    var bin=atob(x.d.data_base64),arr=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([arr],{type:x.d.mime||"application/octet-stream"}));
    a.download=x.d.name||name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);
  });}
function renderOrder(o,files,box){
  var div=document.createElement("article");div.className="sample";
  var html="<h3>"+esc(o.order_id)+" · "+esc(o.status_label||o.status)+"</h3>"+
    "<p>"+esc(o.service_type||"")+" "+esc(o.subject||"")+"</p>";
  if(o.pay_amount&&o.status==="quoted"){var _exp=o.pay_expires_at?Date.parse(o.pay_expires_at):0;var _left=_exp?Math.max(0,Math.round((_exp-Date.now())/1000)):0;
    html+="<div class='pay-block'><b>付款流程：扫码付款认单</b><p class='pay-big'>应付 ¥"+Number(o.pay_amount).toFixed(2)+"</p>"+
    "<p>1 扫下面微信或支付宝商户码 &nbsp; 2 金额照抄带尾数 &nbsp; 3 备注写订单号 <code>"+esc(o.order_id)+"</code> &nbsp; 4 到账分毫不差自动认单发密钥</p>"+
    (_exp?("<p class='hint'>"+(_left>0?("付款单剩余约 "+Math.ceil(_left/60)+" 分钟，过期不要付，找客服小墨重新报价。"):"付款单已过期，不要付款，找客服小墨重新报价。")+"</p>"):"")+
    "<div class='pay-qrs'><figure><img src='/pay-wechat-merchant.png' alt='微信商户收款码' loading='lazy'><figcaption>微信扫码</figcaption></figure>"+
    "<figure><img src='/pay-alipay-merchant.png' alt='支付宝商户收款码' loading='lazy'><figcaption>支付宝扫码</figcaption></figure></div>"+
    "<p class='hint'>多付少付都认不了，截图不算到账，以到账为准。对不上不要付，先问客服小墨。</p></div>";}
  else if(o.status==="pending_clarify"){html+="<div class='pay-block'><b>付款码生成中</b><p>正在自动报价出码，几秒后本页自动显示微信和支付宝商户码，不用刷新、不要先付款。</p></div>";}
  if(o.events&&o.events.length)html+="<p class='hint'>"+o.events.map(function(e){return esc(e.note||e.type)}).join(" → ")+"</p>";
  var st=o.status;
  if(window.__bkSetStep)window.__bkSetStep(st==="preview"?4:(["accepted","balance_paid","unlocked","delivered"].indexOf(st)>-1?4:(["deposit_paid","in_progress","revising"].indexOf(st)>-1?3:2)));
  html+="<div class='sample-links'></div>";
  if(["pending_clarify","quoted"].indexOf(st)>-1){
    html+="<details class='bk-more'><summary>传资料原件（选填）</summary><div class='pay-row'><label class='bk-file-btn'>选择资料文件<input type='file' class='upMat'></label></div></details>";
  }else if(["deposit_paid","in_progress","revising"].indexOf(st)>-1){
    html+="<p class='hint'>正在制作，做好预览会在这里出现，验收也在本页。</p><div class='pay-row'><label class='bk-file-btn'>补充资料文件<input type='file' class='upMat'></label></div>";
  }else if(st==="preview"){
    html+="<p class='hint'>预览在上面，点开看。满意确认验收，要改就提修改。</p><div class='pay-row'>"
      +"<button class='btn btn-p' type='button' data-act='accept'>确认验收</button>"
      +"<button class='btn btn-s' type='button' data-act='revise'>提修改</button></div>";
  }else if(st==="accepted"){
    html+="<p class='hint'>已验收，付尾款后在这里解锁下载无水印交付文件。</p>";
  }else if(["balance_paid","unlocked","delivered"].indexOf(st)>-1){
    html+="<p class='hint'>交付文件在上面，点开下载。</p>"
      +"<details class='bk-eval-fold'><summary>评价这一单（选填）</summary><div class='pay-row'>"
      +"<select class='rvStars' aria-label='评分'><option value='5'>5分</option><option value='4'>4分</option><option value='3'>3分</option><option value='2'>2分</option><option value='1'>1分</option></select>"
      +"<input class='rvText' placeholder='说说做得怎么样' style='flex:1;min-width:140px'>"
      +"<button class='btn btn-s' type='button' data-act='review'>提交评价</button></div></details>";
  }
  html+="<p class='hint msg'></p>";
  div.innerHTML=html;
  var links=div.querySelector(".sample-links"),msg=div.querySelector(".msg");
  (files||[]).forEach(function(f){
    var b=document.createElement("button");b.type="button";b.className="btn btn-s";
    b.textContent=({delivery:"交付文件",preview:"预览文件",material:"资料文件"}[f.kind]||"文件")+"："+f.name;
    b.onclick=function(){download(f.file_id,f.name,o.order_id)};links.appendChild(b);});
  var _up=div.querySelector(".upMat");if(_up)_up.onchange=function(){
    var file=this.files[0];if(!file)return;msg.textContent="上传中…";
    fileToB64(file).then(function(b64){
      return call("POST","/api/orders/"+encodeURIComponent(o.order_id)+"/files",
        {kind:"material",name:file.name,mime:file.type,data_base64:b64,contact:contactOf()});
    }).then(function(x){msg.textContent=x.ok?"资料已传。":(x.d.detail||"上传失败")})
      .catch(function(e){msg.textContent=e.message||"上传失败"});};
  div.querySelectorAll("[data-act]").forEach(function(b){b.onclick=function(){
    var act=b.getAttribute("data-act");
    if(act==="review"){
      call("POST","/api/orders/"+encodeURIComponent(o.order_id)+"/review",
        {rating:Number(div.querySelector(".rvStars").value),text:div.querySelector(".rvText").value,contact:contactOf()})
        .then(function(x){msg.textContent=x.ok?"评价已提交，审核后展示。":(x.d.detail||"评价失败")});return;}
    var note=act==="revise"?(prompt("修改意见逐条写：第几页/哪一处，改成什么样")||""):"确认验收";
    if(act==="revise"&&!note)return;
    call("POST","/api/orders/"+encodeURIComponent(o.order_id)+"/"+act,{note:note,contact:contactOf()})
      .then(function(x){msg.textContent=x.ok?("已记录："+x.d.order.status_label):(x.d.detail||"失败")});
  };});
  box.appendChild(div);
}
function showOrder(id,target){
  var box=target||document.getElementById("myList");box.innerHTML="查询中…";
  var q=contactOf()?"?contact="+encodeURIComponent(contactOf()):"";
  call("GET","/api/orders/"+encodeURIComponent(id)+q).then(function(x){
    box.innerHTML="";
    if(!x.ok){box.textContent=x.d.detail||"查不到";return}
    if(x.d.order)renderOrder(x.d.order,x.d.files,box);
    else box.textContent="订单 "+x.d.order_id+"："+x.d.status_label+"（填下单联系方式看详情和文件）";
  }).catch(function(){box.textContent="网络不通，请重试。"});}
window.__bkShowOrder=showOrder;
document.getElementById("qGo").onclick=function(){
  var id=document.getElementById("qOrder").value.trim();
  if(id)showOrder(id);};
document.getElementById("myRefresh").onclick=function(){
  var box=document.getElementById("myList");
  if(!tok()){box.textContent="先登录看自己的订单，或用订单号加联系方式查。";return}
  box.innerHTML="加载中…";
  call("GET","/api/auth/me").then(function(x){
    box.innerHTML="";
    if(!x.ok){box.textContent="登录已过期，重新登录。";return}
    if(x.d.user.phone)document.getElementById("profPhone").value=x.d.user.phone;
    if(!x.d.orders.length){box.textContent="还没有订单。";return}
    x.d.orders.forEach(function(o){
      call("GET","/api/orders/"+encodeURIComponent(o.order_id)).then(function(y){
        if(y.d.order)renderOrder(y.d.order,y.d.files,box);});});
  }).catch(function(){box.textContent="网络不通，请重试。"});};
document.getElementById("profSave").onclick=function(){
  call("POST","/api/auth/profile",{phone:document.getElementById("profPhone").value.trim()})
    .then(function(x){document.getElementById("profMsg").textContent=x.ok?"手机号已保存。":(x.d.detail||"先登录")});};
document.getElementById("passSave").onclick=function(){
  call("POST","/api/auth/change-password",{old_password:document.getElementById("oldPass").value,
    new_password:document.getElementById("newPass").value})
    .then(function(x){document.getElementById("profMsg").textContent=x.ok?"密码已改。":(x.d.detail||"改密码失败")});};
/* 公开评价 */
if(api())call("GET","/api/reviews").then(function(x){
  if(x.ok&&x.d.reviews&&x.d.reviews.length){
    document.getElementById("reviewList").innerHTML=x.d.reviews.map(function(r){
      return "<article class='sample'><h3>"+esc(r.service_type||"服务")+" · "+"★".repeat(Math.max(0,Math.min(5,Number(r.rating)||0)))+"</h3><p>"+esc(r.text)+"</p></article>"}).join("");}
}).catch(function(){});
/* 付款单验签：带 sig 时服务端验过才显示收款码 */
(function(){
  var q=new URLSearchParams(location.search);
  if(!q.get("sig")||!api())return;
  var img=document.getElementById("payQrImg");if(img)img.style.display="none";
  call("POST","/api/pay/verify",{order:q.get("order"),amount:Number(q.get("amount")),
    tail:Number(q.get("tail")),sig:q.get("sig")}).then(function(x){
    if(x.ok&&x.d.ok){if(img&&img.src)img.style.display="block";}
    else{var h=document.getElementById("payHint");if(h)h.textContent="付款单核验没通过，不要付款，找客服小墨重新发单。";}
  }).catch(function(){});
})();
/* 后台：#admin 打开，令牌只存本机 session */
function adminHeaders(){return {"X-Admin-Token":document.getElementById("adminToken").value.trim()}}
if(location.hash==="#admin")document.getElementById("admin").hidden=false;
window.addEventListener("hashchange",function(){
  if(location.hash==="#admin")document.getElementById("admin").hidden=false;});
document.getElementById("adminLoad").onclick=function(){
  var box=document.getElementById("adminList");box.innerHTML="加载中…";
  call("GET","/api/orders",null,adminHeaders()).then(function(x){
    box.innerHTML="";
    if(!x.ok){box.textContent="令牌不对或后台未开通。";return}
    x.d.orders.forEach(function(o){
      var div=document.createElement("article");div.className="sample";
      div.innerHTML="<h3>"+esc(o.order_id)+" · "+esc(o.status_label)+"</h3><p>"+
        esc(o.service_type||"")+" "+esc(o.subject||"")+"｜"+esc(o.contact||"")+"</p>"+
        "<p class='hint'>"+esc((o.requirements||"").slice(0,200))+"</p>"+
        "<div class='pay-row'><input class='qAmt' type='number' step='0.01' placeholder='报价金额' style='width:120px'>"+
        "<select class='qStage'><option value='deposit'>定金</option><option value='balance'>尾款</option></select>"+
        "<button class='btn btn-s' data-a='quote' type='button'>发报价单</button></div>"+
        "<div class='pay-row'><input class='pAmt' type='number' step='0.01' placeholder='到账金额' style='width:120px'>"+
        "<select class='pCh'><option value='wechat'>微信</option><option value='alipay'>支付宝</option></select>"+
        "<button class='btn btn-s' data-a='paid' type='button'>核到账发密钥</button></div>"+
        "<div class='pay-row'><select class='stSel'>"+
        ["pending_clarify","quoted","deposit_paid","in_progress","preview","revising","accepted","balance_paid","unlocked","delivered","cancelled","refunded"]
          .map(function(st){return "<option value='"+st+"'"+(st===o.status?" selected":"")+">"+st+"</option>"}).join("")+
        "</select><button class='btn btn-s' data-a='status' type='button'>改状态</button>"+
        "<label>传预览/交付 <input type='file' class='upDel'></label>"+
        "<select class='upKind'><option value='preview'>预览</option><option value='delivery'>交付</option></select></div>"+
        "<p class='hint msg'></p>";
      var msg=div.querySelector(".msg");
      div.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){
        var a=b.getAttribute("data-a");
        if(a==="quote")call("POST","/api/orders/"+o.order_id+"/quote",
          {amount:Number(div.querySelector(".qAmt").value),stage:div.querySelector(".qStage").value},adminHeaders())
          .then(function(y){msg.textContent=y.ok?("应付 ¥"+y.d.order.pay_amount+" 付款链接参数 "+y.d.pay_url_params):(y.d.detail||"失败")});
        if(a==="paid")call("POST","/api/orders/"+o.order_id+"/paid",
          {amount:Number(div.querySelector(".pAmt").value),channel:div.querySelector(".pCh").value},adminHeaders())
          .then(function(y){msg.textContent=y.ok?("密钥（只显示这一次）："+y.d.key):(y.d.detail||"失败")});
        if(a==="status")call("POST","/api/orders/"+o.order_id+"/status",
          {status:div.querySelector(".stSel").value},adminHeaders())
          .then(function(y){msg.textContent=y.ok?"状态已改。":(y.d.detail||"失败")});
      };});
      div.querySelector(".upDel").onchange=function(){
        var file=this.files[0];if(!file)return;msg.textContent="上传中…";
        fileToB64(file).then(function(b64){
          return call("POST","/api/orders/"+o.order_id+"/files",
            {kind:div.querySelector(".upKind").value,name:file.name,mime:file.type,data_base64:b64},adminHeaders());
        }).then(function(y){msg.textContent=y.ok?"文件已传。":(y.d.detail||"上传失败")})
          .catch(function(e){msg.textContent=e.message||"上传失败"});};
      box.appendChild(div);
    });
    if(!x.d.orders.length)box.textContent="还没有订单。";
  }).catch(function(){box.textContent="网络不通。"});};
document.getElementById("adminExport").onclick=function(){
  fetch(api()+"/api/admin/export.csv",{headers:adminHeaders()}).then(function(r){return r.text()})
    .then(function(t){var a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="orders.csv";a.click();});};
document.getElementById("adminReviews").onclick=function(){
  var box=document.getElementById("adminList");box.innerHTML="加载中…";
  call("GET","/api/admin/reviews",null,adminHeaders()).then(function(x){
    box.innerHTML="";
    if(!x.ok){box.textContent="令牌不对。";return}
    x.d.reviews.forEach(function(r){
      var div=document.createElement("article");div.className="sample";
      div.innerHTML="<h3>"+esc(r.order_id)+" · "+(Number(r.rating)||0)+"分"+(r.approved?"（已展示）":"")+"</h3><p>"+esc(r.text)+"</p>";
      if(!r.approved){var b=document.createElement("button");b.className="btn btn-s";b.textContent="审核展示";
        b.onclick=function(){call("POST","/api/admin/reviews/"+r.review_id+"/approve",{},adminHeaders())
          .then(function(y){b.textContent=y.ok?"已展示":"失败"});};div.appendChild(b);}
      box.appendChild(div);});
    if(!x.d.reviews.length)box.textContent="没有评价。";
  });};
})();

;

(function(){
var fab=document.getElementById("xmFab"),panel=document.getElementById("xmPanel");
if(!fab||!panel)return;
var fold=document.createElement("span");
fold.className="xm-fold";fold.textContent="\u2212";fold.title="折叠客服按钮";
fold.setAttribute("role","button");fold.setAttribute("aria-label","折叠客服按钮");
fab.appendChild(fold);
fab.title="客服小墨：可拖动移位，点左上角 \u2212 折叠贴边";
var state={left:null,top:null,collapsed:false,side:"right"};
try{var saved=JSON.parse(localStorage.getItem("xmFabState")||"null");if(saved)state=Object.assign(state,saved)}catch(e){}
function save(){try{localStorage.setItem("xmFabState",JSON.stringify(state))}catch(e){}}
function clamp(v,lo,hi){return Math.max(lo,Math.min(hi,v))}
function applyPos(left,top){
  var w=fab.offsetWidth,h=fab.offsetHeight;
  var cta=document.querySelector(".sticky-cta"),reserve=12;
  if(cta&&getComputedStyle(cta).display!=="none"){var cr=cta.getBoundingClientRect();if(cr.height>0)reserve=Math.max(reserve,innerHeight-cr.top+10)}
  left=clamp(left,4,Math.max(4,innerWidth-w-4));
  top=clamp(top,4,Math.max(4,innerHeight-h-reserve));
  fab.style.left=left+"px";fab.style.top=top+"px";fab.style.right="auto";fab.style.bottom="auto";
  state.left=left;state.top=top;
  state.side=(left+w/2<innerWidth/2)?"left":"right";
  fab.classList.toggle("xm-side-left",state.side==="left");
  fab.classList.toggle("xm-side-right",state.side==="right");
}
function placePanel(){
  var pw=Math.min(380,innerWidth-24);
  var ph=panel.offsetHeight||Math.min(560,innerHeight-120);
  var fr=fab.getBoundingClientRect();
  var left=(state.side==="left")?12:innerWidth-pw-12;
  var top=(fr.top>innerHeight/2)?(fr.top-ph-12):(fr.bottom+12);
  panel.style.left=clamp(left,12,Math.max(12,innerWidth-pw-12))+"px";
  panel.style.top=clamp(top,12,Math.max(12,innerHeight-ph-12))+"px";
  panel.style.right="auto";panel.style.bottom="auto";
}
function setCollapsed(on){
  state.collapsed=!!on;
  fab.classList.toggle("xm-collapsed",state.collapsed);
  fold.textContent=state.collapsed?"+":"\u2212";
  fold.title=state.collapsed?"展开客服按钮":"折叠客服按钮";
  fold.setAttribute("aria-label",fold.title);
  fab.setAttribute("aria-label",state.collapsed?"展开客服小墨":"打开客服小墨");
  if(state.collapsed){
    if(panel.classList.contains("open")){panel.classList.remove("open");fab.setAttribute("aria-expanded","false")}
    var w=fab.offsetWidth;
    applyPos(state.side==="left"?4:innerWidth-w-4,state.top==null?fab.getBoundingClientRect().top:state.top);
  }
  save();
}
if(state.left!=null&&state.top!=null)applyPos(state.left,state.top);
else{var r0=fab.getBoundingClientRect();applyPos(r0.left,r0.top)}
if(state.collapsed)setCollapsed(true);
new MutationObserver(function(){if(panel.classList.contains("open"))placePanel()}).observe(panel,{attributes:true,attributeFilter:["class"]});
var __xmResizeT=0;addEventListener("resize",function(){clearTimeout(__xmResizeT);__xmResizeT=setTimeout(function(){applyPos(state.left,state.top);if(state.collapsed)setCollapsed(true);if(panel.classList.contains("open"))placePanel();save()},120)},{passive:true});
var drag=null,suppressClick=false;
fab.addEventListener("contextmenu",function(e){e.preventDefault()});
fab.addEventListener("pointerdown",function(e){
  if(e.target===fold)return;
  var r=fab.getBoundingClientRect();
  drag={id:e.pointerId,sx:e.clientX,sy:e.clientY,left:r.left,top:r.top,moved:false};
  try{fab.setPointerCapture(e.pointerId)}catch(err){}
});
fab.addEventListener("pointermove",function(e){
  if(!drag||e.pointerId!==drag.id)return;
  var dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;fab.classList.add("xm-dragging");
  applyPos(drag.left+dx,drag.top+dy);
  if(panel.classList.contains("open"))placePanel();
  e.preventDefault();
});
function endDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  var moved=drag.moved;drag=null;fab.classList.remove("xm-dragging");
  if(moved){
    suppressClick=true;window.__xmSuppress=true;setTimeout(function(){suppressClick=false},350);
    var w=fab.offsetWidth;
    applyPos(state.side==="left"?12:innerWidth-w-12,state.top);
    if(state.collapsed)setCollapsed(true);
    if(panel.classList.contains("open"))placePanel();
    save();
  }
}
fab.addEventListener("pointerup",endDrag);
fab.addEventListener("pointercancel",endDrag);
fab.addEventListener("click",function(e){
  if(suppressClick){e.stopImmediatePropagation();e.preventDefault();return}
  if(state.collapsed){e.stopImmediatePropagation();e.preventDefault();setCollapsed(false)}
},true);
fold.addEventListener("pointerdown",function(e){e.stopPropagation()});
fold.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();suppressClick=false;setCollapsed(!state.collapsed)});
fab.addEventListener("keydown",function(e){
  var step=16,used=true;
  if(e.key==="ArrowLeft")applyPos(state.left-step,state.top);
  else if(e.key==="ArrowRight")applyPos(state.left+step,state.top);
  else if(e.key==="ArrowUp")applyPos(state.left,state.top-step);
  else if(e.key==="ArrowDown")applyPos(state.left,state.top+step);
  else used=false;
  if(used){e.preventDefault();save();if(panel.classList.contains("open"))placePanel()}
});
window.__xiaomoDrag={collapse:function(){setCollapsed(true)},expand:function(){setCollapsed(false)},state:function(){return Object.assign({},state)}};
})();

;
if('serviceWorker' in navigator){var _swHadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',function(){if(!_swHadController)return;try{var _k='bk-sw-reload';var _last=+sessionStorage.getItem(_k)||0;if(Date.now()-_last<60000)return;sessionStorage.setItem(_k,Date.now())}catch(e){}location.reload()});window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){r.update();setInterval(function(){r.update()},30*60*1000);document.addEventListener('visibilitychange',function(){if(!document.hidden)r.update()})}).catch(function(){})})}
;

(function(){
 var imgs=["/samples/01-resume","/samples/04-ppt","/samples/06-cad"];
 document.querySelectorAll(".sc-card").forEach(function(c,i){
   if(c.querySelector("img"))return;
   var im=document.createElement("img");im.src=imgs[i%3]+"-640.webp";im.srcset=imgs[i%3]+"-640.webp 640w, "+imgs[i%3]+"-960.webp 960w";im.sizes="(max-width:720px) 92vw, 420px";im.width=960;im.height=720;im.alt="交付样例预览";im.loading="lazy";im.decoding="async";
   c.insertBefore(im,c.firstChild);
 });
 var box=document.querySelector("#samples .samples");
 if(box&&!document.querySelector(".bk-progress")){
   var bar=document.createElement("div");bar.className="bk-progress";bar.setAttribute("aria-hidden","true");
   bar.innerHTML="<i></i>";box.parentNode.insertBefore(bar,box.nextSibling);
   var fill=bar.querySelector("i");
   var upd=function(){var max=box.scrollWidth-box.clientWidth;
     fill.style.width=(max>0?Math.max(12,Math.min(100,(box.scrollLeft/max)*100)):100)+"%";};
   box.addEventListener("scroll",upd,{passive:true});upd();
 }
 var top=document.getElementById("toTop");
 if(top){var on=function(){top.classList.toggle("bk-show",window.scrollY>600)};
   window.addEventListener("scroll",on,{passive:true});on();}
})();

/* click-anim-20261226 */
(function(){
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var SEL=".btn,.buy,.chip,.nav-cta,.back-btn,.page-entry,.sample-links a,.sticky-cta a,.nav-links a,.card,.sample,.sc-card,summary";
 document.addEventListener("pointerdown",function(e){
  if(e.button!==undefined&&e.button!==0)return;
  var t=e.target.closest?e.target.closest(SEL):null;
  if(!t||t.disabled||t.closest("#xmFab"))return;
  var r=t.getBoundingClientRect();if(!r.width)return;
  var d=Math.max(r.width,r.height)*2.2,s=document.createElement("span");
  s.className="bk-ripple";s.setAttribute("aria-hidden","true");
  s.style.width=s.style.height=d+"px";
  s.style.left=(e.clientX-r.left)+"px";s.style.top=(e.clientY-r.top)+"px";
  t.appendChild(s);setTimeout(function(){s.remove()},700);
 },{passive:true});
})();

/* baoku-prefill-consume：套餐/估价/咨询预填跨页恢复 */
(function(){try{var raw=sessionStorage.getItem("baoku-prefill");if(!raw)return;sessionStorage.removeItem("baoku-prefill");var d=JSON.parse(raw);
var subj=document.getElementById("subject"),req=document.getElementById("req"),svc=document.getElementById("svc");
if(svc&&typeof d.svc==="number"&&svc.options[d.svc]){svc.selectedIndex=d.svc;svc.dispatchEvent(new Event("change"))}
if(subj&&d.subject&&!subj.value.trim())subj.value=d.subject;
if(req&&d.req&&req.value.trim().length<20)req.value=d.req;
[subj,req].forEach(function(e){if(e)e.dispatchEvent(new Event("input"))});}catch(e){}})();

/* dockfix-20261226: 投诉进底部 dock 胶囊, 不再漂浮压卡 */
(function(){
 var bar=document.querySelector(".sticky-cta,.sticky");
 var c=document.querySelector('a[aria-label="投诉与售后"]');
 if(bar&&c&&!bar.contains(c)){c.classList.add("dock-complaint");c.removeAttribute("style");bar.insertBefore(c,bar.firstChild);}
})();

/* campus-speed-20261226: 空闲预热常用页 + 弱网降级 */
(function(){
  try{
    var c=navigator.connection||{};
    if(c.saveData||/2g/.test(c.effectiveType||''))document.documentElement.classList.add('bk-lite');
    else if(/3g/.test(c.effectiveType||''))document.documentElement.classList.add('bk-lite');
    var warm=function(){
      if(c.saveData||/2g/.test(c.effectiveType||''))return;
      if(navigator.serviceWorker&&navigator.serviceWorker.controller)
        navigator.serviceWorker.controller.postMessage({type:'bk-warm'});
    };
    if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:8000});
    else setTimeout(warm,4000);
  }catch(e){}
})();
/* traffic-agg: aggregate page/from counts only, no personal tracking */
(function(){try{var api=(window.SHOP_CONFIG&&SHOP_CONFIG.API_BASE||'').replace(/\/$/,'');if(!api)return;
var page=(location.pathname.replace(/^\//,'').replace(/\.html$/,'')||'home');
var from=new URLSearchParams(location.search).get('from')||'direct';
var body=JSON.stringify({page:page,from:from});
if(navigator.sendBeacon)navigator.sendBeacon(api+'/api/track',new Blob([body],{type:'application/json'}));
else fetch(api+'/api/track',{method:'POST',headers:{'Content-Type':'application/json'},body:body,keepalive:true}).catch(function(){});}catch(e){}})();

/* merge14-ui: PWA install hint (A font button removed 2026-12-26) */
(function(){try{localStorage.removeItem('bk-font');document.documentElement.style.fontSize='';
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();
var p=document.createElement('button');p.textContent='安装宝库到桌面';
p.style.cssText='position:fixed;right:12px;bottom:76px;z-index:60;background:#e6c887;color:#14121d;border:0;border-radius:999px;padding:8px 14px;font-weight:700';
p.onclick=function(){e.prompt();p.remove()};document.body.appendChild(p);setTimeout(function(){p.remove()},15000)});
}catch(e){}})();

/* home-order-fix-20261226: 订单当前步/同页付款轮询/选填收纳 */
(function(){
  window.__bkSetStep=function(n){
    document.querySelectorAll("#bkSteps li").forEach(function(li){
      var k=Number(li.getAttribute("data-step"));
      li.classList.toggle("on",k===n);li.classList.toggle("done",k<n);
    });
  };
  var panel=document.querySelector(".order .panel");
  if(panel&&document.getElementById("orderBtn")){
    /* 选填项收纳: 身份/场景/学校进折叠, 主表单只留必填+档位+资料 */
    if(!panel.querySelector(".bk-more-opts")){
      var det=document.createElement("details");det.className="bk-more bk-more-opts";
      det.innerHTML="<summary>更多选项（身份 / 场景 / 学校，选填）</summary>";
      var aud=document.getElementById("audience"),sch=document.getElementById("school");
      var audRow=aud?aud.closest(".row"):null;
      var anchor=document.getElementById("matBox");
      if(audRow&&anchor){anchor.parentNode.insertBefore(det,anchor);det.appendChild(audRow);}
      if(sch){var wrap=sch.parentElement;if(wrap&&det.parentNode)det.appendChild(wrap);}
    }
    ["svc","tier"].forEach(function(id){
      var e=document.getElementById(id);
      if(e)e.addEventListener("change",function(){try{depositCalc()}catch(_){}});
    });
    try{depositCalc()}catch(_){}
  }
  var pollTimer=null,pollLeft=0;
  window.__bkStartPay=function(orderId,contact){
    window.__bkSetStep(2);
    var qo=document.getElementById("qOrder"),qc=document.getElementById("qContact");
    if(qo)qo.value=orderId;if(qc&&contact)qc.value=contact;
    var form=panel;if(form)form.querySelectorAll(":scope > *:not(#result)").forEach(function(el){el.style.display="none"});
    var res=document.getElementById("result");if(res)res.scrollIntoView({behavior:"smooth",block:"start"});
    function render(){
      var box=document.getElementById("bkPayHere");
      if(box&&window.__bkShowOrder)window.__bkShowOrder(orderId,box);
    }
    render();
    if(pollTimer)clearInterval(pollTimer);
    pollLeft=60;
    pollTimer=setInterval(function(){
      var box=document.getElementById("bkPayHere");
      if(!box||--pollLeft<=0){clearInterval(pollTimer);pollTimer=null;return}
      /* 只在还没出收款码时轮询, 出码后停, 不打断付款/上传 */
      if(box.textContent.indexOf("还没报价")>-1||box.textContent.indexOf("待问清")>-1||box.textContent.indexOf("生成中")>-1)render();
      else{clearInterval(pollTimer);pollTimer=null;}
    },3000);
    document.addEventListener("click",function(ev){
      if(ev.target&&ev.target.id==="bkPayRefresh")render();
    });
  };
})();
