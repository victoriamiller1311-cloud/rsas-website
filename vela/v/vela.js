/* Vela Art House: a lit candle in place of the mouse pointer; a soft glow where a finger touches on phones */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    var c=document.createElement('div');c.className='v-cur';c.setAttribute('aria-hidden','true');
    c.innerHTML='<span class="glow"></span><span class="wax"></span><span class="wick"></span><span class="fl"></span>';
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
