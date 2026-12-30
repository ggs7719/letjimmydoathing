// 吉米の萬事屋：當前頁英文高亮＋每頁專屬動態＋Now Loading Jimmy 跑步
(function(){
  var path=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.nav-link').forEach(function(a){
    var href=new URL(a.getAttribute('href')||'',location.href).pathname.replace(/index\.html$/,'');
    if(href===path)a.classList.add('active');
  });
  // 手機版折疊選單（漢堡按鈕）
  var hud=document.querySelector('.hud'),navToggle=document.querySelector('.nav-toggle');
  function closeNav(){
    if(!hud||!navToggle)return;
    hud.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded','false');
    navToggle.setAttribute('aria-label','開啟選單');
  }
  if(hud&&navToggle){
    navToggle.addEventListener('click',function(){
      var open=hud.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded',open?'true':'false');
      navToggle.setAttribute('aria-label',open?'關閉選單':'開啟選單');
    });
    hud.querySelectorAll('#site-nav a').forEach(function(a){a.addEventListener('click',closeNav);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav();});
    window.addEventListener('resize',function(){if(window.innerWidth>899)closeNav();});
  }
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function S(inner){return '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">'+inner+'</svg>';}
  var SH={
    star:S('<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" fill="#ffe9a8"/>'),
    petal:S('<ellipse cx="12" cy="12" rx="6" ry="10" fill="#ffb7c9" transform="rotate(35 12 12)"/>'),
    heart:S('<path d="M12 21C6 16 3 12.5 3 9a5 5 0 019-3 5 5 0 019 3c0 3.5-3 7-9 12z" fill="#ff7a90"/>'),
    arrow:S('<path d="M12 3l7 8h-4v10h-6V11H5z" fill="#7ee2a0"/>'),
    spark:S('<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" fill="#ff8fd0"/>'),
    coin:S('<circle cx="12" cy="12" r="9" fill="#ffc93c" stroke="#b8860b" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#b8860b" stroke-width="2"/>'),
    crown:S('<path d="M3 18h18l-2-9-5 4-2-7-2 7-5-4z" fill="#ffc93c" stroke="#b8860b"/>'),
    bulb:S('<circle cx="12" cy="10" r="6" fill="#ffe066"/><rect x="10" y="16" width="4" height="4" fill="#8a5a2b"/>'),
    stamp:S('<rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="#ff5470" stroke-width="2.6"/><circle cx="12" cy="12" r="4.5" fill="#ff5470"/>'),
    q:S('<circle cx="12" cy="12" r="10" fill="#4da3ff"/><text x="12" y="17" font-size="14" text-anchor="middle" fill="#fff" font-weight="bold">?</text>'),
    mail:S('<rect x="2" y="5" width="20" height="14" rx="2" fill="#fff" stroke="#4da3ff" stroke-width="2"/><path d="M3 7l9 7 9-7" fill="none" stroke="#4da3ff" stroke-width="2"/>')
  };
  var PAGE={
    'page-home':['star','p-twinkle',16],'page-sweet':['petal','p-fall',12],
    'page-level':['arrow','p-rise',10],'page-magic':['spark','p-fall',14],
    'page-shop':['coin','p-fall',12],'page-heart':['heart','p-rise',12],
    'page-solo':['crown','p-twinkle',8],'page-creator':['bulb','p-twinkle',10],
    'page-biz':['stamp','p-stamp',5],'page-pricing':['coin','p-twinkle',12],
    'page-faq':['q','p-rise',9],'page-cases':['star','p-twinkle',12],'page-contact':['mail','p-fly',6]
  };
  if(!reduced){
    var cfg=null;
    for(var k in PAGE){if(document.body.classList.contains(k)){cfg=PAGE[k];break;}}
    if(cfg){
      for(var i=0;i<cfg[2];i++){
        var p=document.createElement('span');p.className='particle '+cfg[1];p.innerHTML=SH[cfg[0]];
        var sz=14+Math.random()*18;p.style.width=sz+'px';p.style.height=sz+'px';
        p.style.left=(2+Math.random()*94)+'vw';
        if(cfg[1]==='p-twinkle'||cfg[1]==='p-stamp')p.style.top=(6+Math.random()*82)+'vh';
        else p.style.top='0';
        p.style.animationDuration=(cfg[1]==='p-twinkle'?1.6+Math.random()*1.8:7+Math.random()*8)+'s';
        p.style.animationDelay=(-Math.random()*9)+'s';
        p.style.opacity=.55+Math.random()*.4;
        document.body.appendChild(p);
      }
    }
  }
  // 像素 Jimmy：黑髮、圍裙、木刀、茶杯
  var jimmy='<svg viewBox="0 0 16 14" shape-rendering="crispEdges" aria-hidden="true">'
    +'<rect x="5" y="0" width="5" height="2" fill="#1c1c28"/><rect x="4" y="1" width="7" height="2" fill="#1c1c28"/>'
    +'<rect x="5" y="3" width="5" height="3" fill="#f2c79b"/><rect x="6" y="4" width="1" height="1" fill="#222"/><rect x="9" y="4" width="1" height="1" fill="#222"/>'
    +'<rect x="4" y="6" width="7" height="1" fill="#2b3a67"/><rect x="5" y="7" width="5" height="3" fill="#f5efe0"/>'
    +'<rect x="6" y="8" width="3" height="1" fill="#d64533"/><rect x="3" y="7" width="2" height="2" fill="#f2c79b"/>'
    +'<rect x="0" y="9" width="4" height="1" fill="#b07a45"/><rect x="10" y="7" width="2" height="2" fill="#f2c79b"/>'
    +'<rect x="12" y="6" width="3" height="2" fill="#fff"/><rect x="12" y="5" width="1" height="1" fill="#cfe8ff"/>'
    +'<rect x="5" y="10" width="2" height="3" fill="#2b3a67"/><rect x="8" y="10" width="2" height="3" fill="#2b3a67"/>'
    +'<rect x="4" y="13" width="3" height="1" fill="#222"/><rect x="8" y="13" width="3" height="1" fill="#222"/></svg>';
  var overlay=document.createElement('div');overlay.id='loading-overlay';overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<div class="load-text">Now Loading......</div><div class="load-track"><div class="warrior jimmy-runner">'+jimmy+'</div></div><div class="load-bar"><span></span></div>';
  document.body.appendChild(overlay);
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href');if(!href||href.charAt(0)==='#')return;
    var url;try{url=new URL(href,location.href);}catch(_){return;}
    if(url.origin!==location.origin)return;
    if(url.pathname===location.pathname&&url.hash)return;
    e.preventDefault();overlay.classList.add('show');
    setTimeout(function(){location.href=url.href;},reduced?60:700);
  });
  // 回上一頁（bfcache 還原）時隱藏 loading，避免卡在讀取畫面
  function hideLoading(){overlay.classList.remove('show');}
  window.addEventListener('pageshow',function(e){hideLoading();});
  window.addEventListener('popstate',hideLoading);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)hideLoading();});
  hideLoading();
  // 圖片快取 service worker（HTML network-first，不卡舊版）
  if('serviceWorker' in navigator){
    var me=document.querySelector('script[src*="script.js"]');
    var base=me?new URL(me.getAttribute('src'),location.href):new URL('script.js',location.href);
    window.addEventListener('load',function(){
      navigator.serviceWorker.register(new URL('sw.js?v=20261230b',base).href).catch(function(){});
    });
  }
})();
