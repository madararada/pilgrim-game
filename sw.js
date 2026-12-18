'use strict';
const key='pilgrim-ac177a3fc5fb',files=["./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pilgrim-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 let req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 const path=req.mode==='navigate'&&u.pathname===new URL('./',location.href).pathname?'./index.html':req;
 event.respondWith(caches.open(key).then(cache=>cache.match(path,{ignoreSearch:true})).then(copy=>copy||fetch(req)));
});
