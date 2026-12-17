
const CACHE='iotcloud-41f5d24daa1c3e70';
const FILES=["./","index.html","frontend-build.json","manifest.webmanifest","icons/iotcloud.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","assets/index-M80kYGMC.css","assets/App-DE3uZkN2.css","assets/LoginPage-DwkZsze-.css","assets/LocalConnect-DHhIIlr8.css","assets/AuthShell-DJ4Pg5Xy.css","assets/AdminPage-DF7t4eyI.css","assets/index-BdxGcKsk.js","assets/App-Dd0Tfiae.js","assets/GitHubPage-BhCvHApH.js","assets/LoginPage-UaRlMZ2D.js","assets/LocalConnect-BSbl06Yp.js","assets/githubAuth-Dtdzfmbs.js","assets/RegisterPage-DJVVVq8k.js","assets/AuthShell-C3qzWlAB.js","assets/AdminPage-C9Q0Ex7i.js","assets/deviceProtocol-Bcb9XRJH.js","assets/ThemeToggle-DNjnWVn6.js"];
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
