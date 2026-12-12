
const CACHE='iotcloud-66e67b9007c48d86';
const FILES=["./","index.html","frontend-build.json","manifest.webmanifest","icons/iotcloud.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","assets/index-BUO0n2_x.css","assets/App-Dk5NJ2V4.css","assets/LoginPage-DwkZsze-.css","assets/LocalConnect-DHhIIlr8.css","assets/AuthShell-DJ4Pg5Xy.css","assets/AdminPage-drW-Mofc.css","assets/index-BSfLIcsV.js","assets/demo-DTCU181P.js","assets/App-JnGS1-OZ.js","assets/GitHubPage-Cabc03ki.js","assets/LoginPage-CD3k19bZ.js","assets/LocalConnect-DA3LvqIR.js","assets/githubAuth-BLsUVR07.js","assets/RegisterPage-CeBwNi4h.js","assets/AuthShell-D2KXkZdP.js","assets/AdminPage-BxOZyPUJ.js","assets/deviceProtocol-DoUSh8Bd.js","assets/ThemeToggle-KQBAagQ9.js"];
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
