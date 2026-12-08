/* Vela Art House: a lit candle in place of the mouse pointer; a soft glow where a finger touches on phones */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    var c=document.createElement('div');c.className='v-cur';c.setAttribute('aria-hidden','true');
    c.innerHTML='<span class="glow"></span><svg viewBox="0 0 28 58" width="28" height="58" aria-hidden="true"><defs><linearGradient id="vb" x1="0" x2="1"><stop offset="0" stop-color="#8f6a28"/><stop offset=".45" stop-color="#f3d48c"/><stop offset=".7" stop-color="#c9973f"/><stop offset="1" stop-color="#7a5a20"/></linearGradient><linearGradient id="vw" x1="0" x2="1"><stop offset="0" stop-color="#eadfc8"/><stop offset=".45" stop-color="#fffdf6"/><stop offset="1" stop-color="#ddcfb2"/></linearGradient><radialGradient id="vf" cx=".5" cy=".72" r=".6"><stop offset="0" stop-color="#fffbe8"/><stop offset=".4" stop-color="#ffd35e"/><stop offset=".8" stop-color="#ff9124"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient></defs><g class="fl"><path d="M14 0C16 5 19 8 19 12.2A5 5 0 0 1 9 12.2C9 8.6 12 6.4 14 0Z" fill="url(#vf)"/><ellipse cx="14" cy="13.4" rx="1.4" ry="2.4" fill="#6fa0ff" opacity=".45"/></g><rect x="13.4" y="15.2" width="1.2" height="3" rx=".5" fill="#3a2a1a"/><rect x="10" y="17.6" width="8" height="21" rx="1.4" fill="url(#vw)"/><path d="M10 19.5c1.5 0 1.4 4 2.5 4s.6-3.6 1.8-3.6" fill="none" stroke="#f2e8d4" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="14" cy="39.4" rx="9" ry="2.2" fill="url(#vb)"/><path d="M12.4 40.5h3.2l1 9h-5.2z" fill="url(#vb)"/><ellipse cx="14" cy="51" rx="7.4" ry="2.6" fill="url(#vb)"/><path d="M23.5 39.6c3 .6 3.6 3.6 1.2 4.3" fill="none" stroke="#c9973f" stroke-width="1.5" stroke-linecap="round"/></svg>';
    document.body.appendChild(c);document.documentElement.classList.add('v-candle');
    var x=-99,y=-99,tx=-99,ty=-99;
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;if(x<0){x=tx;y=ty}c.classList.add('on');
      var t=e.target.closest&&e.target.closest('a,button,summary,label,[role=button],.aw,.work');c.classList.toggle('hot',!!t)},{passive:true});
    document.addEventListener('pointerleave',function(){c.classList.remove('on')});
    addEventListener('pointerdown',function(){c.classList.add('down')});addEventListener('pointerup',function(){c.classList.remove('down')});
    (function loop(){x+=(tx-x)*(still?1:.35);y+=(ty-y)*(still?1:.35);c.style.transform='translate3d('+x+'px,'+y+'px,0)';requestAnimationFrame(loop)})();
  }else{
    addEventListener('touchstart',function(e){var t=e.touches[0];if(!t)return;var g=document.createElement('span');g.className='v-touch';g.style.left=t.clientX+'px';g.style.top=t.clientY+'px';document.body.appendChild(g);setTimeout(function(){g.remove()},950)},{passive:true});
  }
})();
/* the candle entrance: darkness, a painting found by candlelight, then the lights come up (once per visit) */
(function(){
  var I=document.getElementById('v-intro');if(!I)return;
  var seen=false;try{seen=sessionStorage.getItem('vela_in')==='1'}catch(e){}
  if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches){I.remove();return}
  document.documentElement.style.overflow='hidden';
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,t0=performance.now(),done=false;
  function at(x,y){I.style.setProperty('--ix',x+'%');I.style.setProperty('--iy',y+'%')}
  if(fine){I.addEventListener('pointermove',function(e){at(e.clientX/innerWidth*100,e.clientY/innerHeight*100)});at(50,58)}
  (function wander(){if(done)return;var t=(performance.now()-t0)/1000;if(!fine)at(50+32*Math.sin(t*.7),52+22*Math.sin(t*1.1));requestAnimationFrame(wander)})();
  function enter(){if(done)return;done=true;try{sessionStorage.setItem('vela_in','1')}catch(e){}
    I.classList.add('lit');setTimeout(function(){I.classList.add('gone');document.documentElement.style.overflow=''},900);setTimeout(function(){I.remove()},2600)}
  I.querySelector('.v-intro-skip').addEventListener('click',enter);
  addEventListener('wheel',enter,{once:true,passive:true});addEventListener('keydown',enter,{once:true});
  I.addEventListener('touchmove',enter,{passive:true});
  setTimeout(enter,fine?9000:6500);
})();
/* paintings in darkness: the candle (or a finger) brings them to light; linger and the whole work lights up */
(function(){
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  document.querySelectorAll('.v-lit').forEach(function(L){
    var timer=null,wander=!fine||L.classList.contains('v-hero-lit'),t0=performance.now(),host=L.closest('.v-candle-hero')||L;
    function at(cx,cy){var r=L.getBoundingClientRect();L.style.setProperty('--x',((cx-r.left)/r.width*100)+'%');L.style.setProperty('--y',((cy-r.top)/r.height*100)+'%')}
    if(fine){
      host.addEventListener('pointermove',function(e){wander=false;L.classList.add('touched');at(e.clientX,e.clientY);
        if(!timer&&!L.classList.contains('v-hero-lit'))timer=setTimeout(function(){L.classList.add('full')},2600)});
      host.addEventListener('pointerleave',function(){clearTimeout(timer);timer=null;L.classList.remove('full')});
    }else{
      host.addEventListener('touchstart',function(e){var t=e.touches[0];if(!t)return;wander=false;
        if(L.classList.contains('touched')&&!L.classList.contains('v-hero-lit'))L.classList.add('full');
        L.classList.add('touched');at(t.clientX,t.clientY)},{passive:true});
      host.addEventListener('touchmove',function(e){var t=e.touches[0];if(t)at(t.clientX,t.clientY)},{passive:true});
    }
    (function drift(){if(!wander)return;var s=(performance.now()-t0)/1000;
      L.style.setProperty('--x',(50+30*Math.sin(s*.45))+'%');L.style.setProperty('--y',(48+20*Math.sin(s*.7))+'%');requestAnimationFrame(drift)})();
  });
})();

/* Guggenheim-style film: picks the right shape, pause, music, full screen */
(function(){
  var f=document.querySelector('.g-film'); if(!f) return;
  var v=f.querySelector('.g-vid'), a=document.getElementById('g-aud');
  var tall=window.matchMedia('(max-aspect-ratio: 4/5)').matches;
  if(tall&&v.dataset.tallposter) v.poster=v.dataset.tallposter;
  v.src=tall?v.dataset.tall:v.dataset.wide; v.muted=true;
  var p=v.play(); if(p&&p.catch) p.catch(function(){});
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.pause();f.classList.add('paused');}
  f.querySelector('.g-play').addEventListener('click',function(){
    if(v.paused){v.play();f.classList.remove('paused');this.setAttribute('aria-label','Pause film');if(f.classList.contains('sound'))a.play();}
    else{v.pause();a.pause();f.classList.add('paused');this.setAttribute('aria-label','Play film');}
  });
  f.querySelector('.g-snd').addEventListener('click',function(){
    if(f.classList.contains('sound')){a.pause();f.classList.remove('sound');this.setAttribute('aria-label','Play music');}
    else{a.volume=0;a.play();var t=0,iv=setInterval(function(){t+=.05;a.volume=Math.min(.7,t);if(t>=.7)clearInterval(iv)},80);f.classList.add('sound');this.setAttribute('aria-label','Stop music');}
  });
  f.querySelector('.g-fs').addEventListener('click',function(){
    if(f.requestFullscreen) f.requestFullscreen(); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  });
})();
