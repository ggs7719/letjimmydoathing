// 吉米の萬事屋 service worker：圖片 cache-first 快取、HTML network-first 不卡舊版
// 更新圖片/網站後把 VERSION 往上加，舊快取會自動清除
var VERSION='wanshi-v1';
var IMG_CACHE=VERSION+'-img';
var PAGE_CACHE=VERSION+'-page';
var PRECACHE=['assets/hero-poster.jpg',
 'assets/hero-sweet-home.jpg','assets/hero-level-up.jpg','assets/hero-magic-beauty.jpg','assets/hero-shop-boost.jpg',
 'assets/hero-heart-talk.jpg','assets/hero-solo-boss.jpg','assets/hero-creator-lab.jpg','assets/hero-biz-faceup.jpg',
 'assets/case-sweet-home.jpg','assets/case-level-up.jpg','assets/case-magic-beauty.jpg','assets/case-shop-boost.jpg',
 'assets/case-heart-talk.jpg','assets/case-solo-boss.jpg','assets/case-creator-lab.jpg','assets/case-biz-faceup.jpg'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(IMG_CACHE).then(function(c){
    return Promise.all(PRECACHE.map(function(u){return c.add(u).catch(function(){});}));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k.indexOf(VERSION)!==0;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin!==location.origin)return;
  var isImage=/\/assets\/.+\.(jpe?g|png|webp|gif|svg)$/i.test(url.pathname);
  if(isImage){ // cache-first，背景更新
    e.respondWith(caches.open(IMG_CACHE).then(function(cache){
      return cache.match(req).then(function(hit){
        var net=fetch(req).then(function(res){
          if(res&&res.ok)cache.put(req,res.clone());
          return res;
        }).catch(function(){return hit;});
        return hit||net;
      });
    }));
    return;
  }
  if(req.mode==='navigate'||/\.html$|\/$/.test(url.pathname)){ // HTML network-first
    e.respondWith(fetch(req).then(function(res){
      var copy=res.clone();
      caches.open(PAGE_CACHE).then(function(c){c.put(req,copy);});
      return res;
    }).catch(function(){return caches.match(req);}));
    return;
  }
  // CSS/JS 等：stale-while-revalidate
  e.respondWith(caches.open(PAGE_CACHE).then(function(cache){
    return cache.match(req).then(function(hit){
      var net=fetch(req).then(function(res){
        if(res&&res.ok)cache.put(req,res.clone());
        return res;
      }).catch(function(){return hit;});
      return hit||net;
    });
  }));
});
