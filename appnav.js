/* Sirf app ke andar: niche Instagram jaisa tab bar */
document.head.appendChild(Object.assign(document.createElement("script"),{src:"features.js"}));
(function(){
  var app=false;
  try{app=sessionStorage.getItem("rsApp")==="1"}catch(e){}
  app=app||matchMedia("(display-mode: standalone)").matches||document.referrer.indexOf("android-app://")===0;
  if(!app)return;
  try{sessionStorage.setItem("rsApp","1")}catch(e){}
  var KEYS=["rsMember","rsAdmin"];
  function forget(k){try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch(e){}}
  try{KEYS.forEach(function(k){var v=localStorage.getItem(k)||sessionStorage.getItem(k);if(v){localStorage.setItem(k,v);sessionStorage.setItem(k,v)}})}catch(e){}
  document.addEventListener("click",function(e){
    if(e.target.closest(".actions button.black"))forget("rsMember");
    if(e.target.closest("#logoutBtn,#rsLogoutTop,#rsLogoutSettings"))forget("rsAdmin");
  },true);
  function inside(){try{return !!(localStorage.getItem("rsMember")||localStorage.getItem("rsAdmin")||sessionStorage.getItem("rsMember")||sessionStorage.getItem("rsAdmin"))}catch(e){return false}}
  var page=location.pathname.split("/").pop()||"index.html";
  if(!inside()&&["login.html","admin.html","register.html","status.html"].indexOf(page)<0){location.replace("login.html");return}
  function splash(){
    try{if(sessionStorage.getItem("rsWelcome")){setTimeout(function(){document.documentElement.classList.remove("rsboot")},60);return}sessionStorage.setItem("rsWelcome","1")}catch(e){}
    var st=document.createElement("style");
    st.textContent="@keyframes rsZoom{from{opacity:0;transform:scale(1.18)}25%{opacity:1}to{opacity:1;transform:scale(1)}}@keyframes rsUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}@keyframes rsLine{from{width:0}to{width:150px}}"+
      "#rsSplash{position:fixed;inset:0;z-index:99999;overflow:hidden;background:#021b52;display:flex;flex-direction:column;align-items:center;transition:opacity .7s;font-family:Arial,sans-serif;text-align:center}"+
      "#rsSplash .p{position:relative;width:100%;max-width:520px;max-height:62vh;aspect-ratio:1;overflow:hidden}#rsSplash .p img{width:100%;height:100%;object-fit:cover;object-position:top;animation:rsZoom 3.5s ease-out both}"+
      "#rsSplash .p:after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:30%;background:linear-gradient(transparent,#021b52)}"+
      "#rsSplash .l{position:relative;width:96px;margin-top:-52px;animation:rsUp 1s 1.6s ease-out both}#rsSplash b{color:#fff;font-size:28px;margin-top:14px;animation:rsUp 1s 2.4s ease-out both}"+
      "#rsSplash hr{border:0;height:3px;margin:12px 0;background:#f4bd22;animation:rsLine 1s 3.2s ease-out both}#rsSplash em{color:#f4bd22;font-style:normal;font-weight:700;font-size:17px;animation:rsUp 1s 3.6s ease-out both}#rsSplash small{color:#cfe0ff;font-size:13px;margin-top:8px;animation:rsUp 1s 4.2s ease-out both}";
    document.head.appendChild(st);
    var d=document.createElement("div");d.id="rsSplash";
    d.innerHTML='<div class="p"><img src="welcome.jpg" alt=""></div><img class="l" src="logo.png" alt="RastriyaSenaa"><b>जय भीम · जय संविधान</b><hr><em>RastriyaSenaa में आपका स्वागत है</em><small>मानव जन कल्याण समिति</small>';
    /* photo load hone ke baad hi animation shuru ho */
    var pre=new Image(),shown=false;
    function show(){if(shown)return;shown=true;document.body.appendChild(d);document.documentElement.classList.remove("rsboot");setTimeout(function(){d.remove()},6500)}
    pre.onload=pre.onerror=show;pre.src="welcome.jpg";setTimeout(show,2500);
  }
  function build(){
    var old=document.getElementById("splash");if(old)old.remove();
    splash();
    var tabs=[
      ["index.html","Home",'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>'],
      ["news.html","सूचना",'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 20h4"/>'],
      [(function(){try{return localStorage.getItem("rsAdmin")?"admin.html":"login.html?card=1"}catch(e){return "login.html"}})(),"प्रोफ़ाइल",'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 4-7 8-7s8 2.5 8 7"/>']
    ];
    var st=document.createElement("style");
    st.textContent="#rsTabs{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:flex;background:#fff;border-top:1px solid #ddd;padding:6px 0 calc(6px + env(safe-area-inset-bottom,0px))}"+
      "#rsTabs a{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;color:#222;text-decoration:none;font:600 11px Arial,sans-serif}"+
      "#rsTabs a.on{color:#e31b23}#rsTabs svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}"+
      "body{padding-bottom:70px!important}footer{display:none!important}@media print{#rsTabs{display:none!important}}";
    document.head.appendChild(st);
    var nav=document.createElement("nav");nav.id="rsTabs";
    nav.innerHTML=tabs.map(function(t){
      var on=page===t[0]||(t[0]==="login.html"&&page==="admin.html");
      return '<a href="'+t[0]+'"'+(on?' class="on" aria-current="page"':'')+'><svg viewBox="0 0 24 24">'+t[2]+'</svg>'+t[1]+'</a>';
    }).join("");
    document.body.appendChild(nav);
    function gate(){var ok=inside();nav.style.display=ok?"flex":"none";var l=document.getElementById("rsMore");var cv=document.getElementById("cardArea");if(l)l.style.display=cv&&cv.style.display==="block"?"none":"flex";
      if(page==="login.html"){var card=document.getElementById("cardArea"),on=ok&&card&&card.style.display==="block";Array.from(document.querySelectorAll("#loginForm,.login-tabs,h1,.sub")).filter(function(x){return !x.closest(".mcard")}).forEach(function(x){x.style.display=on?"none":"";if(x.id==="loginForm"||x.className==="login-tabs")x.style.display=on?"none":(x.className==="login-tabs"?"flex":"")})}}
    if(page==="login.html"){var box=document.querySelector("#loginForm");if(box&&!document.getElementById("rsMore")){var m=document.createElement("div");m.id="rsMore";m.style.cssText="display:flex;gap:8px;margin-top:14px";m.innerHTML=[["register.html","रजिस्ट्रेशन करें"],["status.html","स्थिति देखें"]].map(function(x){return '<a href="'+x[0]+'" style="flex:1;text-align:center;padding:12px;border:2px solid #0145ab;border-radius:8px;color:#0145ab;font-weight:700;text-decoration:none">'+x[1]+'</a>'}).join("");box.parentNode.appendChild(m)}}
    var top=document.querySelector(".rs-topright");
    if(top){var hm=document.createElement("a");hm.href="index.html";hm.textContent="🏠 Home";hm.style.cssText="padding:10px 14px;border-radius:8px;background:#0145ab;color:#fff;font-weight:700;text-decoration:none;margin-right:8px";top.insertBefore(hm,top.firstChild)}
    var ca=document.getElementById("cardArea");
    if(page==="login.html"&&ca&&location.search.indexOf("card=1")<0){new MutationObserver(function(){if(ca.style.display==="block")setTimeout(function(){location.replace("index.html")},300)}).observe(ca,{attributes:true,attributeFilter:["style"]})}
    /* jis role se abhi login hua, sirf wahi yaad rahe */
    var box2=document.getElementById(page==="admin.html"?"panel":"cardArea");
    if(box2&&(page==="admin.html"||page==="login.html")){new MutationObserver(function(){if(box2.style.display==="block")forget(page==="admin.html"?"rsMember":"rsAdmin")}).observe(box2,{attributes:true,attributeFilter:["style"]})}
    /* card load hote waqt form mat dikhao */
    var fm=document.getElementById("loginForm"),has=false;try{has=!!localStorage.getItem("rsMember")}catch(e){}
    if(page==="login.html"&&has&&fm&&location.search.indexOf("card=1")>=0){
      var w=document.createElement("p");w.textContent="ID कार्ड लोड हो रहा है...";w.style.cssText="text-align:center;font-weight:700";fm.parentNode.insertBefore(w,fm);
      var wait=document.createElement("style");wait.textContent="#loginForm,.login-tabs,#rsMore{display:none!important}";document.head.appendChild(wait);
      var n0=0,t=setInterval(function(){var c=document.getElementById("cardArea");if((c&&c.style.display==="block")||++n0>50){clearInterval(t);w.remove();wait.remove()}},300);
    }
    /* andar ke pages app jaise */
    var T={"about.html":"पदाधिकारी","mission.html":"मिशन","contact.html":"संपर्क","news.html":"सूचना और बैठक","register.html":"सदस्य बनें","status.html":"स्थिति देखें"}[page];
    if(T){
      var bar=document.createElement("div");bar.id="rsBar";
      bar.innerHTML='<a href="'+(inside()?"index.html":"login.html")+'" aria-label="वापस">←</a><b>'+T+'</b><img src="logo.png" alt="">';
      document.body.insertBefore(bar,document.body.firstChild);
      var ps=document.createElement("style");
      ps.textContent="#rsBar{position:sticky;top:0;z-index:8000;display:flex;align-items:center;gap:12px;padding:12px 14px;background:#0145ab;color:#fff;font:700 19px Arial,sans-serif}#rsBar a{color:#fff;text-decoration:none;font-size:26px;line-height:1}#rsBar b{flex:1}#rsBar img{width:38px;height:38px}"+
        "header,footer,.head h1,.head h2,main h2:first-child{display:none!important}body{background:#f4f5f8!important}.section{padding:12px 0!important}.head{margin:0 0 12px!important;padding:0!important}.head p{font-size:14px!important;margin:0!important}"+
        ".two,.three,.grid{display:block!important}.card{padding:16px!important;margin:0 0 12px!important;min-height:0!important;border-radius:14px!important;box-shadow:0 2px 10px #0001!important}.card h3{margin:0 0 6px!important;font-size:17px!important}.card p{margin:0!important;font-size:14px!important}"+
        (page==="about.html"?"body>*:not(#rsBar):not(#rsOfficers):not(#rsTabs):not(#rsSplash){display:none!important}":"");
      document.head.appendChild(ps);
    }
    if(inside())document.body.appendChild(Object.assign(document.createElement("script"),{src:"push.js"}));
    gate();setInterval(gate,600);

    var s2=document.createElement("style");
    s2.textContent="header .top{display:none!important}header .brand{display:flex;flex-wrap:wrap;align-items:center;column-gap:8px;padding-left:52px;background:url(logo.png) left center/44px 44px no-repeat;min-height:44px;flex-direction:column;align-items:flex-start;justify-content:center}";
    document.head.appendChild(s2);
    if(page==="index.html")home();
  }
  function home(){
    var st=document.createElement("style");
    st.textContent="body{background:#f4f5f8!important}body>*:not(#rsHome):not(#rsTabs):not(#rsSplash){display:none!important}"+
      "#rsHome{font-family:Arial,sans-serif;color:#111;max-width:520px;margin:0 auto}#rsHome *{box-sizing:border-box}"+
      "#rsHome .h{display:flex;align-items:center;gap:12px;background:#0145ab;color:#fff;padding:16px 16px 56px}#rsHome .h img{width:54px;height:54px}#rsHome .h b{display:block;font-size:21px}#rsHome .h small{color:#f4bd22;font-size:12px}"+
      "#rsHome .ban{display:flex;align-items:center;gap:14px;margin:-40px 14px 0;padding:16px;background:#fff;border-radius:18px;box-shadow:0 6px 20px #0002}#rsHome .ban img{width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid #f4bd22}#rsHome .ban strong{font-size:17px;line-height:1.45}#rsHome .ban span{display:block;margin-top:6px;color:#e31b23;font-size:12px;font-weight:700}"+
      "#rsHome .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 14px}#rsHome .g a{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:16px;padding:16px 4px;text-decoration:none;color:#111;font-size:12px;font-weight:700;box-shadow:0 2px 10px #0001}#rsHome .g a:last-child:nth-child(odd){grid-column:1/-1}#rsHome .g i{font-style:normal;width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;background:#eaf0fb}"+
      "#rsHome .c{display:flex;margin:0 14px 16px;background:#e31b23;color:#fff;border-radius:16px;padding:14px 0;text-align:center}#rsHome .c div{flex:1;font-size:12px}#rsHome .c b{display:block;font-size:24px}"+
      "#rsHome .f{text-align:center;font-weight:700;color:#0145ab;font-size:13px;padding:4px}";
    document.head.appendChild(st);
    var soc=[["X (Twitter)","#000","https://x.com/RastriyaSenaa_"],["Facebook","#1877f2","https://www.facebook.com/share/1JkKQFvTW6/"],["Instagram","#c13584","https://www.instagram.com/rastriyasenaa__"],["YouTube","#e00","https://youtube.com/@rastriyasenaa"]];
    var d=document.createElement("main");d.id="rsHome";
    d.innerHTML='<div class="h"><img src="logo.png" alt=""><div><b>RastriyaSenaa</b><small>मानव जन कल्याण समिति</small></div></div>'+
      '<div class="ban" style="flex-direction:column;text-align:center"><img src="baba-saheb-web.jpg" alt="डॉ. बाबासाहेब आंबेडकर"><div><span style="margin:0">विचार • शिक्षा • समानता</span><strong style="display:block;margin:8px 0;font-size:20px">शिक्षित बनो, संगठित रहो और संघर्ष करो</strong><em style="display:block;font-style:normal;color:#555;font-size:14px;line-height:1.6">“जो कौम अपना इतिहास नहीं जानती, वह कौम अपना भविष्य नहीं बना सकती।”</em><span>— डॉ. बाबासाहेब आंबेडकर</span></div></div>'+
      '<div class="g" style="grid-template-columns:1fr 1fr">'+soc.map(function(x){return '<a target="_blank" rel="noopener" style="background:'+x[1]+';color:#fff;font-size:15px" href="'+x[2]+'">'+x[0]+'</a>'}).join("")+'</div>'+
      '<div class="g" style="grid-template-columns:1fr 1fr">'+(localStorage.getItem("rsAdmin")?[["admin.html","⚙️","एडमिन पैनल"]]:[["login.html?card=1","🪪","ID कार्ड"]]).concat([["about.html","👥","पदाधिकारी"],["mission.html","🎯","मिशन"],["news.html","📢","सूचना"],["contact.html","📞","संपर्क"]]).map(function(b){return '<a href="'+b[0]+'"><i>'+b[1]+'</i>'+b[2]+'</a>'}).join("")+'</div>'+
      '<div class="c"><div><b data-from="registerCount">—</b>पंजीकरण</div><div><b data-from="approveCount">—</b>स्वीकृत सदस्य</div></div>'+
      '<div class="f">जय भीम · जय संविधान</div>';
    document.body.insertBefore(d,document.getElementById("rsTabs"));
    d.querySelectorAll("[data-from]").forEach(function(o){
      var src=document.getElementById(o.getAttribute("data-from"));if(!src)return;
      function copy(){var v=src.textContent.trim();if(v)o.textContent=v}
      copy();new MutationObserver(copy).observe(src,{childList:true,characterData:true,subtree:true});
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
