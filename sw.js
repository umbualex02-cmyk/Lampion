const V="lampion-v6";
const FILES=["./","./index.html","./manifest.webmanifest","./videos.js","./legal.html","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:"no-cache"}).then(n=>{
      if(n&&n.ok){const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp))}
      return n;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html")))
  );
});
