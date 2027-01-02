/* Yahan naye Apps Script ka /exec link paste karein */
const NEWS_URL="https://script.google.com/macros/s/AKfycbzbB_rrFiyGtHRw8WTsJRr4nIo3v5-HjwMQ2WEsT8CibuKBtYWchL-cccOdbk2PZEPURg/exec";

(function(){
  var ready=NEWS_URL.indexOf("https://")===0;
  function call(d){return fetch(NEWS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).then(function(r){return r.json()})}
  function el(tag,text,css){var e=document.createElement(tag);if(text)e.textContent=text;if(css)e.style.cssText=css;return e}
  var feed=document.getElementById("newsFeed"),form=document.getElementById("newsForm"),isAdmin=!!form;
  var card="background:#fff;color:#111;border:1px solid #ddd;border-radius:14px;padding:14px;margin:0 0 14px;text-align:left";

  function load(){
    if(!ready){feed.textContent="सूचना सेवा अभी चालू नहीं हुई है।";return}
    feed.textContent="लोड हो रहा है...";
    call({action:"list"}).then(function(r){
      if(!r.success)throw 0;
      feed.textContent=r.posts.length?"":"अभी कोई सूचना नहीं है।";
      r.posts.forEach(function(p){
        var c=el("article","",card);
        c.appendChild(el("b",p.by));
        c.appendChild(el("div",new Date(p.time).toLocaleString("hi-IN"),"font-size:11px;color:#777"));
        if(p.photo){var i=el("img","","width:100%;border-radius:10px;margin-top:8px");i.src=p.photo;i.alt="";c.appendChild(i)}
        c.appendChild(el("p",p.text,"white-space:pre-wrap;margin:8px 0 0"));
        if(p.meeting)c.appendChild(el("div","📅 बैठक: "+new Date(p.meeting).toLocaleString("hi-IN",{dateStyle:"medium",timeStyle:"short"}),"margin-top:8px;padding:8px;border-radius:8px;background:#eaf0fb;font-weight:700"));
        if(isAdmin&&p.by===admin.adminId){
          var x=el("button","पोस्ट हटाएं","margin-top:8px;border:0;background:none;color:#e31b23;font-weight:700");x.type="button";
          x.onclick=function(){if(x.dataset.sure){call({action:"delete",id:p.id,adminId:admin.adminId,password:admin.password}).then(function(r){if(r.success)load();else x.textContent=r.message})}else{x.dataset.sure=1;x.textContent="पक्का हटाएं?"}};
          c.appendChild(x);
        }
        feed.appendChild(c);
      });
    }).catch(function(){feed.textContent="सूचना लोड नहीं हुई। इंटरनेट देखें।"});
  }

  function shrink(file){
    return new Promise(function(ok,no){
      if(!file)return ok("");
      var i=new Image();i.onload=function(){var k=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",0.8))};
      i.onerror=no;i.src=URL.createObjectURL(file);
    });
  }

  if(!isAdmin){load();return}
  var msg=document.getElementById("newsMsg"),panel=document.getElementById("panel");
  form.addEventListener("submit",function(e){
    e.preventDefault();
    if(!ready){msg.textContent="पहले news.js में लिंक डालें।";return}
    var b=form.querySelector("button");b.disabled=true;msg.textContent="पोस्ट हो रही है...";
    shrink(form.photo.files[0]).then(function(photo){
      return call({action:"add",text:form.text.value,meeting:form.meeting.value,photo:photo,adminId:admin.adminId,password:admin.password});
    }).then(function(r){msg.textContent=r.success?"पोस्ट हो गई।":r.message;if(r.success){form.reset();load()}})
      .catch(function(){msg.textContent="पोस्ट नहीं हुई। दोबारा कोशिश करें।"}).then(function(){b.disabled=false});
  });
  var done=false;
  function start(){if(!done&&panel.style.display==="block"){done=true;load()}}
  new MutationObserver(start).observe(panel,{attributes:true,attributeFilter:["style"]});start();
})();
