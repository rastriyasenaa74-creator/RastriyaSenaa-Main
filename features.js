/* news ticker, padadhikari (About page aur admin panel) */
(function(){
  var page=location.pathname.split("/").pop()||"index.html";
  if(["index.html","about.html","admin.html"].indexOf(page)<0)return;
  var URL_="";
  function call(d){return fetch(URL_,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).then(function(r){return r.json()})}
  function el(t,text,css){var e=document.createElement(t);if(text)e.textContent=text;if(css)e.style.cssText=css;return e}
  function saved(k){try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}}
  function auth(){
    if(page==="admin.html")return {adminId:admin.adminId,password:admin.password};
    var m=saved("rsMember"),a=saved("rsAdmin");
    return m?{memberId:m[0],mobile:m[1]}:a?{adminId:a[0],password:a[1]}:null;
  }
  function ticker(){
    var home=document.getElementById("rsHome");if(!home)return;
    call({action:"list"}).then(function(r){
      if(!r.success||!r.posts.length)return;
      var text=r.posts.slice(0,5).map(function(p){return p.text.replace(/\s+/g," ")}).join("   ★   ");
      var bar=el("div","","overflow:hidden;white-space:nowrap;background:#e31b23;color:#fff;padding:8px 0;font-weight:700;font-size:13px"),s=el("span",text,"display:inline-block;padding-left:100%");
      bar.appendChild(s);home.insertBefore(bar,home.firstChild);
      s.animate([{transform:"translateX(0)"},{transform:"translateX(-100%)"}],{duration:Math.max(12000,text.length*180),iterations:Infinity});
    }).catch(function(){});
  }
  function officers(box){
    var who=auth();
    if(!who){box.textContent="पदाधिकारियों की जानकारी देखने के लिए मेंबर लॉगिन करें।";return}
    box.textContent="लोड हो रहा है...";who.action="officers";
    call(who).then(function(r){
      if(!r.success){box.textContent=r.message;return}
      box.textContent=r.officers.length?"":"अभी कोई पदाधिकारी नहीं जोड़ा गया।";
      r.officers.forEach(function(o){
        var c=el("div","","display:flex;gap:12px;align-items:center;background:#fff;color:#111;border:1px solid #ddd;border-radius:12px;padding:12px;margin-bottom:10px;text-align:left");
        if(o.photo){var i=el("img","","width:64px;height:64px;border-radius:50%;object-fit:cover");i.src=o.photo;i.alt="";c.appendChild(i)}
        var t=el("div");t.appendChild(el("b",o.name));t.appendChild(el("div",o.post,"color:#e31b23;font-weight:700"));
        t.appendChild(el("div",[o.area,o.mobile].filter(Boolean).join(" · "),"font-size:12px;color:#666"));
        if(page==="admin.html"){var x=el("button","हटाएं","border:0;background:none;color:#e31b23;padding:4px 0");x.type="button";
          x.onclick=function(){if(!x.dataset.sure){x.dataset.sure=1;x.textContent="पक्का हटाएं?";return}var d=auth();d.action="deleteOfficer";d.id=o.id;call(d).then(function(){officers(box)})};t.appendChild(x)}
        c.appendChild(t);box.appendChild(c);
      });
    }).catch(function(){box.textContent="जानकारी लोड नहीं हुई।"});
  }
  function shrink(f){return new Promise(function(ok,no){if(!f)return ok("");var i=new Image();i.onload=function(){var k=Math.min(1,600/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",0.8))};i.onerror=no;i.src=URL.createObjectURL(f)})}
  function adminForm(){
    var view=document.getElementById("rsDashboardView"),panel=document.getElementById("panel");if(!view)return;
    var card=el("div","","margin-top:14px");card.className="rs-card";
    card.innerHTML='<h3>पदाधिकारी जोड़ें</h3><form>'+[["name","नाम *"],["post","पद *"],["area","क्षेत्र / जिला"],["mobile","मोबाइल (वैकल्पिक)"]].map(function(x){return '<input name="'+x[0]+'" placeholder="'+x[1]+'" maxlength="120" style="width:100%;padding:10px;margin-bottom:8px;box-sizing:border-box">'}).join("")+'<input type="file" name="photo" accept="image/*" style="max-width:100%"><button class="btn red" style="width:100%;margin-top:10px">जोड़ें</button></form><p></p><div></div>';
    view.appendChild(card);
    var f=card.querySelector("form"),msg=card.querySelector("p"),list=card.lastChild,done=false;
    f.addEventListener("submit",function(e){
      e.preventDefault();var b=f.querySelector("button");b.disabled=true;msg.textContent="सेव हो रहा है...";
      shrink(f.elements.photo.files[0]).then(function(p){var d=auth();d.action="addOfficer";["name","post","area","mobile"].forEach(function(k){d[k]=f.elements[k].value});d.photo=p;return call(d)})
        .then(function(r){msg.textContent=r.success?"जुड़ गया।":r.message;if(r.success){f.reset();officers(list)}})
        .catch(function(){msg.textContent="सेव नहीं हुआ।"}).then(function(){b.disabled=false});
    });
    function start(){if(!done&&panel.style.display==="block"){done=true;officers(list)}}
    new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["style"]});start();
  }
  function run(){
    fetch("news.js",{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){
      var m=t.match(/NEWS_URL\s*=\s*["'](https:[^"']+)/);if(!m)return;URL_=m[1];
      if(page==="index.html")ticker();
      if(page==="admin.html")adminForm();
      if(page==="about.html"){var w=el("div","","max-width:560px;margin:0 auto;padding:16px");w.appendChild(el("h2","पदाधिकारी"));var box=el("div");w.appendChild(box);var ft=document.querySelector("footer");document.body.insertBefore(w,ft&&ft.parentNode===document.body?ft:null);officers(box)}
    });
  }
  if(document.readyState==="complete")run();else addEventListener("load",run);
})();
