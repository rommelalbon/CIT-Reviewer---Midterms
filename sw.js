/* Offline support: the app shell is cached; the page itself is network-first so updates arrive when online. */
const VERSION="cx-202612050832";
const SHELL=["./","index.html","manifest.webmanifest","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(/\/podcast_[^/]*\.mp3$/.test(url.pathname))return;
  if(req.mode==="navigate"){
    const isApp=/\/(index\.html)?$/.test(url.pathname);
    const key=isApp?"index.html":req;
    e.respondWith(fetch(req).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key).then(hit=>hit||caches.match("index.html"))));
    return;
  }
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(VERSION).then(x=>x.put(req,c))}return r}).catch(()=>hit);return hit||net}));
  }
});
