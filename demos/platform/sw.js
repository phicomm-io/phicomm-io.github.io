
const CACHE='iotcloud-c69a401fe8a6b76d';
const FILES=["./","index.html","frontend-build.json","manifest.webmanifest","icons/iotcloud.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","assets/index-BNzFEhEU.css","assets/App-DwckLQ2l.css","assets/LoginPage-DwkZsze-.css","assets/LocalConnect-DHhIIlr8.css","assets/AuthShell-DJ4Pg5Xy.css","assets/AdminPage-drW-Mofc.css","assets/index-B0C3QFf0.js","assets/demo-C9ZfrP9C.js","assets/App-Bs1-BIFg.js","assets/GitHubPage-BTgVwpLH.js","assets/LoginPage-BLfk2U5F.js","assets/LocalConnect-BorXGjJb.js","assets/githubAuth-CoZ-_VBW.js","assets/RegisterPage-DngGAeQ0.js","assets/AuthShell-uS6A7rl0.js","assets/AdminPage-B-KhkCai.js","assets/deviceProtocol-CHpGQyjR.js","assets/ThemeToggle-ChmSFYUy.js"];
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
