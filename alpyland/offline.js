// Only these two guides and their shared artwork belong to this cache.
const name='phoenix-alpyland-1'
const urls=['skitrain.html','grossarl.html','alps.webp','guides.css','guides.js','route.js','trails.js','../boat.svg'].map(p=>new URL(p,self.location).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return
 e.respondWith((async()=>{
 const c=await caches.open(name)
 const old=await c.match(e.request)
 const update=fetch(e.request).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r}).catch(()=>old||Response.error())
 return Promise.race([update,new Promise(resolve=>{if(old)setTimeout(()=>resolve(old),1800)})])
 })())
})