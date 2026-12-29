var PREFIX='threadref-';
var CACHE='threadref-v81';
var ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./data-1.js','./data-2.js','./data-4.js','./data-5.js','./data-6.js','./data-7.js','./data-8.js','./data-9.js','./data-10.js','./data-11.js','./data-12.js','./data-13.js','./data-14.js','./data-15.js','./data-16.js','./data-17.js','./data-18.js','./data-19.js','./data-20.js','./data-21.js','./data-22.js','./data-23.js','./data-24.js','./data-25.js','./data-26.js','./data-27.js','./data-28.js','./data-29.js','./data-30.js','./data-31.js','./data-32.js','./data-33.js','./data-34.js','./data-35.js','./data-36.js','./data-37.js','./data-38.js','./data-39.js','./data-40.js','./data-41.js','./data-42.js','./data-43.js','./data-44.js','./data-45.js','./data-46.js','./data-47.js','./data-48.js','./data-49.js','./data-50.js','./data-51.js','./data-52.js','./data-53.js','./data-54.js','./data-55.js','./data-56.js','./data-57.js','./data-59.js','./data-60.js','./data-61.js','./data-62.js','./data-63.js','./data-64.js','./data-65.js','./data-66.js','./data-67.js','./data-68.js','./data-69.js','./data-70.js','./data-71.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k.indexOf(PREFIX)===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put('./index.html',copy);});
      return res;
    }).catch(function(){return caches.open(CACHE).then(function(c){return c.match('./index.html');}).then(function(r){return r||Response.error();});}));
    return;
  }
  /* the catalogue data files are always fetched from the network, so a new catalogue
     arrives on the next load even when the browser holds an older copy. the pattern
     must allow the ?v= query the app appends, or the request falls through to the
     cache-first branch below and the device keeps the old catalogue. */
  if(/data-\d+\.js(\?.*)?$/.test(e.request.url)){
    e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return res;
    }).catch(function(){return caches.open(CACHE).then(function(c){return c.match(e.request);});}));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(e.request).then(function(hit){
      return hit || fetch(e.request).then(function(res){
        var copy=res.clone();
        c.put(e.request,copy);
        return res;
      }).catch(function(){return c.match('./index.html');});
    });
  }));
});
