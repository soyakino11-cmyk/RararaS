const cacheName='island-v5'
self.oninstall=e=>e.waitUntil((async()=>{
const cache=await caches.open(cacheName)
await cache.addAll(['/','/app.webmanifest','/rank.js','/data.js','/depictions.js','/chem.js','/questions.js','/solutions.js','/tools.js','/molecules.js','/lab.js','/island3d.js','/three.min.js','/icon192.png','/icon512.png'])
let list=await (await fetch('/assets.json')).json()
for(let i=0;i<list.length;i+=6)await cache.addAll(list.slice(i,i+6))
await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('island-')&&k!==cacheName)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{const url=new URL(e.request.url)
if(url.origin!==location.origin||url.pathname.startsWith('/api/')||e.request.method!=='GET')return
e.respondWith((async()=>{let cache=await caches.open(cacheName)
if(url.pathname.endsWith('.webp'))return await cache.match(e.request)||fetch(e.request)
try{const res=await fetch(e.request);if(res.ok)await cache.put(e.request,res.clone());return res}catch{return await cache.match(e.request)||await cache.match('/')}})())}

