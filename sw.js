const root=self.registration.scope
const prefix='flux-log:'+root+':'
const current=prefix+'2.1.0'
const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].map(p=>new URL(p,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(current)
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==current)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 const k=url.href===root?assets[0]:url.href
 if(!assets.includes(k))return
 e.respondWith((async()=>{
 const cache=await caches.open(current)
 return (await cache.match(k))||fetch(e.request)
 })())
})
