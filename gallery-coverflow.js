(() => {
  const track = document.getElementById('galleryTrack');
  if (!track) return;
  const slides = [...track.querySelectorAll('a')], n = slides.length;
  if (!n) return;
  const section = track.closest('section'), count = section.querySelector('#coverCount');
  const play = section.querySelector('[data-cover-play]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, timer, paused = reduced.matches, visible = false, hovered = false, focused = false, start = null, suppressUntil = 0;
  function render() {
    slides.forEach((slide,i) => {
      const offset = ((i-current+Math.floor(n/2)+n)%n)-Math.floor(n/2), distance = Math.abs(offset);
      slide.style.setProperty('--offset',offset);
      slide.style.setProperty('--scale',Math.max(.55,1-distance*.18));
      slide.style.setProperty('--opacity',distance>2?0:1);
      slide.style.setProperty('--layer',n-distance);
      slide.style.setProperty('--brightness',1-distance*.13);
      slide.style.setProperty('--events',distance>2?'none':'auto');
      slide.dataset.active = String(distance===0);
      slide.tabIndex = distance===0?0:-1;
      slide.setAttribute('aria-hidden',String(distance>2));
    });
    count.textContent = `${String(current+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;
  }
  function schedule(){clearInterval(timer);if(!paused&&!hovered&&!focused&&visible&&!document.hidden)timer=setInterval(()=>move(1,false),4500);}
  function move(delta,reset=true){current=(current+delta+n)%n;render();if(reset)schedule();}
  function syncPlay(){play.textContent=paused?'▶':'❚❚';play.setAttribute('aria-label',paused?'Start automatic rotation':'Pause automatic rotation');schedule();}
  slides.forEach((slide,i)=>{slide.querySelector('img').loading='eager';slide.addEventListener('click',e=>{if(Date.now()<suppressUntil){e.preventDefault();return;}if(i!==current){e.preventDefault();current=i;render();schedule();}});});
  section.querySelector('[data-cover-prev]').addEventListener('click',()=>move(-1));
  section.querySelector('[data-cover-next]').addEventListener('click',()=>move(1));
  play.addEventListener('click',()=>{paused=!paused;syncPlay();});
  section.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
  track.addEventListener('pointerdown',e=>{if(e.isPrimary)start={x:e.clientX,y:e.clientY,id:e.pointerId};});
  window.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){suppressUntil=Date.now()+400;move(dx<0?1:-1);}});
  track.addEventListener('pointercancel',()=>{start=null;});
  track.addEventListener('dragstart',e=>e.preventDefault());
  section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule();}});
  section.addEventListener('pointerleave',()=>{hovered=false;schedule();});
  section.addEventListener('focusin',()=>{focused=true;schedule();});
  section.addEventListener('focusout',e=>{if(!section.contains(e.relatedTarget)){focused=false;schedule();}});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener?.('change',()=>{paused=reduced.matches;syncPlay();});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.25}).observe(track);else visible=true;
  track.classList.add('cover-ready');render();syncPlay();
})();
