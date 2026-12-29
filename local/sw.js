
const CACHE='iotcloud-5a34c3fd0711657f';
const FILES=["./","index.html","frontend-build.json","manifest.webmanifest","icons/iotcloud.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","assets/index-M80kYGMC.css","assets/App-DE3uZkN2.css","assets/LoginPage-DwkZsze-.css","assets/LocalConnect-DHhIIlr8.css","assets/AuthShell-DJ4Pg5Xy.css","assets/AdminPage-DF7t4eyI.css","assets/index-s99JBjIE.js","assets/App-B9HMmtSP.js","assets/GitHubPage-DTFISzBV.js","assets/LoginPage-DSziODzq.js","assets/LocalConnect-CfPUMPvJ.js","assets/githubAuth-CowSSI0I.js","assets/RegisterPage-Crv3Q8wH.js","assets/AuthShell-DvEU3o_P.js","assets/AdminPage-B8nEy0pd.js","assets/deviceProtocol-BIV2pJUb.js","assets/ThemeToggle-DcB3SDvI.js"];
const urls=FILES.map(file=>new URL(file,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls))));
self.addEventListener('message',event=>{if(event.data==='ACTIVATE')self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('iotcloud-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;
 const url=new URL(request.url);url.hash='';
 if(request.method!=='GET'||!urls.includes(url.href))return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).catch(()=>caches.open(CACHE).then(cache=>cache.match(new URL('index.html',self.registration.scope).href))));return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(request)));
});
