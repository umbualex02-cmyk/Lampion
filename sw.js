const V="lampion-v5";
const FILES=["./","./index.html","./manifest.webmanifest","./videos.js","./legal.html","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{
    if(n&&n.ok&&new URL(e.request.url).origin===location.origin){const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return n;
  }).catch(()=>caches.match("./index.html"))));
});
