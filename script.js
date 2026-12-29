// 吉米の萬事屋：當前頁導覽英文高亮＋Now Loading 切換動畫＋漂浮金幣星星
(function(){
  var path=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.nav-link').forEach(function(a){
    var href=new URL(a.getAttribute('href')||'',location.href).pathname.replace(/index\.html$/,'');
    if(href===path)a.classList.add('active');
  });
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced){
    for(var i=0;i<7;i++){var c=document.createElement('span');c.className='floaty';c.textContent=i%2?'🪙':'⭐';
      c.style.left=(4+Math.random()*92)+'vw';c.style.animationDuration=(9+Math.random()*9)+'s';c.style.animationDelay=(-Math.random()*10)+'s';document.body.appendChild(c);}
    for(var j=0;j<12;j++){var t=document.createElement('span');t.className='twinkle';t.textContent='✦';
      t.style.left=(Math.random()*96)+'vw';t.style.top=(Math.random()*92)+'vh';t.style.animationDelay=(Math.random()*1.6)+'s';document.body.appendChild(t);}
  }
  var warrior='<svg viewBox="0 0 12 11" shape-rendering="crispEdges" aria-hidden="true">'
    +'<rect x="4" y="0" width="4" height="1" fill="#c0c8d8"/><rect x="3" y="1" width="6" height="1" fill="#c0c8d8"/>'
    +'<rect x="3" y="2" width="2" height="1" fill="#fff"/><rect x="5" y="2" width="2" height="1" fill="#22263f"/><rect x="7" y="2" width="2" height="1" fill="#fff"/>'
    +'<rect x="4" y="3" width="4" height="1" fill="#c0c8d8"/><rect x="2" y="4" width="8" height="1" fill="#4da3ff"/>'
    +'<rect x="1" y="5" width="2" height="2" fill="#c0c8d8"/><rect x="3" y="5" width="6" height="2" fill="#4da3ff"/><rect x="9" y="5" width="2" height="2" fill="#c0c8d8"/>'
    +'<rect x="4" y="6" width="4" height="1" fill="#ffc93c"/><rect x="3" y="7" width="6" height="1" fill="#4da3ff"/>'
    +'<rect x="3" y="8" width="2" height="2" fill="#1b2560"/><rect x="7" y="8" width="2" height="2" fill="#1b2560"/>'
    +'<rect x="2" y="10" width="3" height="1" fill="#22263f"/><rect x="7" y="10" width="3" height="1" fill="#22263f"/></svg>';
  var overlay=document.createElement('div');overlay.id='loading-overlay';overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML='<div class="load-text">Now Loading......</div><div class="load-track"><div class="warrior">'+warrior+'</div></div><div class="load-bar"><span></span></div>';
  document.body.appendChild(overlay);
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href');if(!href||href.charAt(0)==='#')return;
    var url;try{url=new URL(href,location.href);}catch(_){return;}
    if(url.origin!==location.origin)return; // 外部連結（LINE@）不攔截
    if(url.pathname===location.pathname&&url.hash)return;
    e.preventDefault();overlay.classList.add('show');
    setTimeout(function(){location.href=url.href;},reduced?60:700);
  });
})();
