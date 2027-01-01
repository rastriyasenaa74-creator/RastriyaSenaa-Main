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
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
