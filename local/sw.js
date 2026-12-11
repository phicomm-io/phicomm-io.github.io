
const CACHE='iotcloud-8562d5365a8e5a16';
const FILES=["./","index.html","frontend-build.json","manifest.webmanifest","icons/iotcloud.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","assets/index-wvBR9p2T.css","assets/App-B08KYinw.css","assets/LoginPage-DwkZsze-.css","assets/LocalConnect-DHhIIlr8.css","assets/AuthShell-DJ4Pg5Xy.css","assets/AdminPage-drW-Mofc.css","assets/index-DjkBOFdT.js","assets/App-Co2R6g6Q.js","assets/GitHubPage-D-cVcmGs.js","assets/LoginPage-Bn8DrX7c.js","assets/LocalConnect-CA0gb5Dc.js","assets/githubAuth-DdzqEUgi.js","assets/RegisterPage-7GDdJkUE.js","assets/AuthShell-CSL79fbJ.js","assets/AdminPage-Cla8JjZG.js","assets/deviceProtocol-BCZuWLsR.js","assets/ThemeToggle-D1S9W5TH.js"];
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
