try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js')}catch(e){}
const CACHE='rs-v4';
const FILES=['index.html','login.html','styles.css','site.js','appnav.js?v=5','features.js','welcome.jpg','logo.png','baba-saheb-web.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* saved file turant dikhao, peeche se nayi file le aao */
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/\.apk$|\/news\.js$/.test(u.pathname))return;
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();return caches.open(CACHE).then(c=>c.put(e.request,copy)).then(()=>r)}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(hit=>hit||net));
});
