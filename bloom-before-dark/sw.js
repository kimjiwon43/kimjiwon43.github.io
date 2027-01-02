const scope=self.registration.scope,prefix='bloom:'+scope+':',key=prefix+'37.1'
const files=['index.html','manifest.webmanifest','192.png','512.png','mask.png']
const urls=files.map(x=>new URL(x,scope).href)
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls.map(u=>new Request(u,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k)
 await clients.claim()
})())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 u.search=''
 const path=u.href===scope?urls[0]:u.href
 if(e.request.method==='GET'&&urls.includes(path))
  e.respondWith(caches.open(key).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
}
