/* Syl's Taste: a playable vinyl record for the Music chapter (from archive/syl-taste-v4).
   Twelve grooves, outer to inner, one genre each. Tap a groove to play it, drag the record to spin it.
   Sound only starts after a tap. Leaving the page stops the music. */
(function(){
  const GENRES=['Jazz','R&B','Soul','Rock','Funk','Indie & Alternative','Folk & Traditional','Classical','Blues','Musical Theatre','Experimental','Everything Else'];
  const FILES=['01-jazz','02-rnb','03-soul','04-rock','05-funk','06-alternative','07-folk','08-classical','09-blues','10-musical','11-experimental','12-everything-else'].map(f=>`music/taste/${f}.mp3`);
  const R0=235,STEP=13.5;                       // groove k sits at radius R0-k*STEP (disc radius 250)
  const ARM={x:598,y:46,len:372};               // tonearm pivot and length, in the 640×500 stage
  let player=null,sel=0,loaded=-1,failed=false,raf=0;        // kept outside mount: switching language redraws the page while a track plays

  /* Where the stylus lands for a groove: swing the arm until its tip is that far from the spindle. */
  function armAngle(R){
    const tip=th=>{const r=th*Math.PI/180;return Math.hypot(ARM.x-ARM.len*Math.sin(r)-250,ARM.y+ARM.len*Math.cos(r)-250)};
    let lo=0,hi=60;for(let i=0;i<30;i++){const m=(lo+hi)/2;tip(m)>R?lo=m:hi=m}return (lo+hi)/2;
  }

  function markup(){
    const rings=GENRES.map((g,k)=>`<circle r="${R0-k*STEP}" pathLength="100" stroke-dasharray="${k<3?96-3*k:86} 100" transform="rotate(${k*137})"/>`).join('');
    const faint=Array.from({length:12},(_,k)=>`<circle class="fg" r="${R0+6-k*STEP}"/>`).join('');
    const list=GENRES.map((g,k)=>`<li><button type="button" data-k="${k}"><small>${String(k+1).padStart(2,'0')}</small>${esc(g)}</button></li>`).join('');
    return `<section class="mu-taste dev" aria-label="Syl’s Taste">
      <div class="tt-left"><p class="tt-cap">Syl’s taste pie chart</p><div class="tt">
        <div class="disc" role="group" aria-label="${T('Vinyl record. Tap a groove to listen, drag to spin.','黑胶唱片。点击纹路试听，拖动旋转。')}">
          <div class="rot"><svg class="rings" viewBox="-250 -250 500 500" aria-hidden="true"><circle class="base" r="249.5"/>${faint}${rings}</svg>
            <div class="lbl" aria-hidden="true"><i class="l-hole"></i><b>Syl’s Taste</b></div>
          </div><svg class="sheen" viewBox="-250 -250 500 500" aria-hidden="true"><defs><linearGradient id="tt-gl" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".15"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><circle r="249.5" fill="url(#tt-gl)"/></svg>
        </div>
        <svg class="arm" viewBox="0 0 640 500" aria-hidden="true"><g class="arm-g" style="transform-origin:${ARM.x}px ${ARM.y}px">
          <line class="a-rod" x1="${ARM.x}" y1="${ARM.y}" x2="${ARM.x}" y2="${ARM.y+ARM.len-26}"/>
          <path class="a-head" d="M${ARM.x-7} ${ARM.y+ARM.len-30} h14 l-3 30 h-8 z"/>
          <line class="a-cw" x1="${ARM.x}" y1="${ARM.y-34}" x2="${ARM.x}" y2="${ARM.y-14}"/></g>
          <circle class="a-piv" cx="${ARM.x}" cy="${ARM.y}" r="11"/><circle class="a-piv" cx="${ARM.x}" cy="${ARM.y}" r="3.5"/></svg>
      </div>
      <div class="tt-ctl">
        <button type="button" class="tt-play"><span class="tt-ic" aria-hidden="true"></span><span class="tt-now">Jazz</span></button>
        <ol class="tt-list">${list}</ol>
      </div></div>
      <i class="tt-rule" aria-hidden="true"></i>
      <div class="tt-right"></div>
    </section>`;
  }

  function mount(root){
    const sec=root.querySelector('.mu-taste');if(!sec)return;
    const disc=sec.querySelector('.disc'),rot=sec.querySelector('.rot'),rings=[...sec.querySelectorAll('.rings circle')];
    const armG=sec.querySelector('.arm-g'),btn=sec.querySelector('.tt-play'),now=sec.querySelector('.tt-now'),items=[...sec.querySelectorAll('.tt-list button')];
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!player){player=new Audio();player.preload='none'}
    let angle=0,drag=null,moved=0,last=0;
    const paint=()=>{rot.style.transform=`rotate(${angle}deg)`};
    const show=n=>{rings.forEach((c,i)=>c.classList.toggle('on',i===n));items.forEach((b,i)=>b.classList.toggle('on',i===n))};
    const state=()=>{const p=!player.paused;sec.classList.toggle('playing',p);btn.setAttribute('aria-label',(p?T('Pause ','暂停 '):T('Play ','播放 '))+GENRES[sel]);now.textContent=GENRES[sel]+(failed?T(' · tap to retry',' · 点击重试'):'');
      armG.style.transform=`rotate(${p?armAngle(R0-sel*STEP):0}deg)`;
      cancelAnimationFrame(raf);if(p&&!still){last=performance.now();const spin=t=>{if(drag==null){angle+=(t-last)*.045;paint()}last=t;raf=requestAnimationFrame(spin)};raf=requestAnimationFrame(spin)}};
    player.onplaying=player.onpause=player.onended=state;
    function listen(k,resume){sel=k;failed=false;show(k);if(!resume||loaded!==k){player.src=FILES[k];loaded=k}player.play().catch(e=>{if(e.name==='AbortError')return;loaded=-1;failed=true;player.pause();state()});state()}
    btn.onclick=()=>player.paused?listen(sel,true):player.pause();
    items.forEach((b,k)=>{b.onclick=()=>listen(k);b.onmouseenter=()=>show(k)});
    sec.querySelector('.tt-list').onmouseleave=()=>show(sel);
    const at=e=>{const r=disc.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)*500/r.width;
      return [Math.atan2(y,x)*180/Math.PI,d<80?-1:Math.max(0,Math.min(11,Math.round((R0-d)/STEP)))]};
    disc.onpointerdown=e=>{disc.setPointerCapture(e.pointerId);drag=at(e)[0];moved=0};
    disc.onpointermove=e=>{const [a,k]=at(e);
      if(drag!=null){let d=a-drag;if(d>180)d-=360;if(d<-180)d+=360;angle+=d;moved+=Math.abs(d);drag=a;paint()}else if(e.pointerType!=='touch'&&k>=0)show(k)};
    disc.onpointerup=e=>{const k=at(e)[1];drag=null;if(moved<4)listen(k<0?sel:k)};
    disc.onpointercancel=()=>{drag=null};
    disc.onpointerleave=()=>{if(drag==null)show(sel)};
    show(sel);state();
  }

  function stop(){if(player&&!player.paused)player.pause()}
  addEventListener('hashchange',()=>{if(!/^#\/?music/.test(location.hash))stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.SylTaste={markup,mount,stop};
})();
