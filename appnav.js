/* Sirf app ke andar: niche Instagram jaisa tab bar */
(function(){
  var app=false;
  try{app=sessionStorage.getItem("rsApp")==="1"}catch(e){}
  app=app||matchMedia("(display-mode: standalone)").matches||document.referrer.indexOf("android-app://")===0;
  if(!app)return;
  try{sessionStorage.setItem("rsApp","1")}catch(e){}
  function build(){
    var page=location.pathname.split("/").pop()||"index.html";
    var tabs=[
      ["index.html","Home",'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>'],
      ["about.html","About",'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/>'],
      ["register.html","Join",'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>'],
      ["status.html","Status",'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>'],
      ["login.html","Login",'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 4-7 8-7s8 2.500 8 7"/>']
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

    var s2=document.createElement("style");
    s2.textContent="header .top{display:none!important}header .brand{display:flex;flex-wrap:wrap;align-items:center;column-gap:8px;padding-left:52px;background:url(logo.png) left center/44px 44px no-repeat;min-height:44px;flex-direction:column;align-items:flex-start;justify-content:center}";
    document.head.appendChild(s2);
    if(page==="index.html")home();
  }
  function home(){
    var st=document.createElement("style");
    st.textContent="body{background:#f4f5f8!important}body>*:not(#rsHome):not(#rsTabs):not(#splash){display:none!important}"+
      "#rsHome{font-family:Arial,sans-serif;color:#111;max-width:520px;margin:0 auto}#rsHome *{box-sizing:border-box}"+
      "#rsHome .h{display:flex;align-items:center;gap:12px;background:#0145ab;color:#fff;padding:16px 16px 56px}#rsHome .h img{width:54px;height:54px}#rsHome .h b{display:block;font-size:21px}#rsHome .h small{color:#f4bd22;font-size:12px}"+
      "#rsHome .ban{display:flex;align-items:center;gap:14px;margin:-40px 14px 0;padding:16px;background:#fff;border-radius:18px;box-shadow:0 6px 20px #0002}#rsHome .ban img{width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid #f4bd22}#rsHome .ban strong{font-size:17px;line-height:1.45}#rsHome .ban span{display:block;margin-top:6px;color:#e31b23;font-size:12px;font-weight:700}"+
      "#rsHome .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 14px}#rsHome .g a{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:16px;padding:16px 4px;text-decoration:none;color:#111;font-size:12px;font-weight:700;box-shadow:0 2px 10px #0001}#rsHome .g i{font-style:normal;width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;background:#eaf0fb}"+
      "#rsHome .c{display:flex;margin:0 14px 16px;background:#e31b23;color:#fff;border-radius:16px;padding:14px 0;text-align:center}#rsHome .c div{flex:1;font-size:12px}#rsHome .c b{display:block;font-size:24px}"+
      "#rsHome .f{text-align:center;font-weight:700;color:#0145ab;font-size:13px;padding:4px}";
    document.head.appendChild(st);
    var btn=[["register.html","📝","सदस्य बनें"],["login.html","🪪","ID कार्ड"],["status.html","🔍","स्थिति देखें"],["about.html","👥","हमारे बारे में"],["mission.html","🎯","मिशन"],["contact.html","📞","संपर्क"]];
    var d=document.createElement("main");d.id="rsHome";
    d.innerHTML='<div class="h"><img src="logo.png" alt=""><div><b>RastriyaSenaa</b><small>मानव जन कल्याण समिति</small></div></div>'+
      '<div class="ban"><img src="baba-saheb-web.jpg" alt="डॉ. बाबासाहेब आंबेडकर"><div><strong>शिक्षित बनो, संगठित रहो और संघर्ष करो</strong><span>— डॉ. बाबासाहेब आंबेडकर</span></div></div>'+
      '<div class="g">'+btn.map(function(b){return '<a href="'+b[0]+'"><i>'+b[1]+'</i>'+b[2]+'</a>'}).join("")+'</div>'+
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
