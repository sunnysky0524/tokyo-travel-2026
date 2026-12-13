const CACHE='tokyo-guide-v42';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./travel-assistant.js','./shopping-list.js?v=42'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(async cache=>{
    await cache.addAll(CORE.map(path=>new Request(path,{cache:'reload'})));
  }));
  self.skipWaiting();
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('tokyo-guide-')&&key!==CACHE).map(key=>caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(url.searchParams.has('version-check')){event.respondWith(fetch(req,{cache:'no-store'}));return;}
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(req.mode==='navigate'){
      try{
        const response=await fetch(req);
        // Keep the installed offline snapshot consistent with its scripts.
        return response;
      }catch(e){
        return await cache.match('./index.html')||await cache.match('./')||Response.error();
      }
    }
    const cached=await cache.match(req);
    if(url.pathname.endsWith('/shopping-list.js')||url.pathname.endsWith('/travel-assistant.js')){
      try{const response=await fetch(req,{cache:'no-store'});if(response.ok){await cache.put(req,response.clone());return response;}}catch(e){}
      return cached||Response.error();
    }
    if(cached)return cached;
    try{
      const response=await fetch(req);
      if(response.ok)cache.put(req,response.clone()).catch(()=>{});
      return response;
    }catch(e){return Response.error()}
  })());
});