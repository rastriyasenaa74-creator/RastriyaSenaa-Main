/* Yahan OneSignal ka App ID daalein (ye secret nahi hai) */
const ONESIGNAL_APP_ID="82dd5ea1-fc31-485f-bb3b-17d6ce04f50f";

(function(){
  if(ONESIGNAL_APP_ID.indexOf("PASTE")===0)return;
  window.OneSignalDeferred=window.OneSignalDeferred||[];
  OneSignalDeferred.push(async function(OneSignal){
    await OneSignal.init({appId:ONESIGNAL_APP_ID,serviceWorkerPath:"sw.js",serviceWorkerParam:{scope:"/"}});
    var home=document.getElementById("rsHome");
    if(!home||!OneSignal.Notifications.isPushSupported()||OneSignal.User.PushSubscription.optedIn)return;
    var b=document.createElement("button");b.type="button";b.textContent="🔔 सूचना की घंटी चालू करें";
    b.style.cssText="display:block;width:calc(100% - 28px);margin:14px;padding:14px;border:0;border-radius:14px;background:#f4bd22;color:#111;font-weight:700;font-size:15px";
    b.onclick=async function(){
      await OneSignal.Notifications.requestPermission();
      if(OneSignal.Notifications.permission){await OneSignal.User.PushSubscription.optIn();b.remove()}
      else b.textContent="फोन की Settings में Notification Allow करें";
    };
    home.insertBefore(b,home.querySelector(".g"));
  });
  var s=document.createElement("script");s.src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";s.defer=true;document.head.appendChild(s);
})();
