/* Syl's Taste: a playable vinyl record for the Music chapter (from archive/syl-taste-v4).
   Twelve grooves, outer to inner, one genre each. Tap a groove to play it, drag the record to spin it.
   Sound only starts after a tap. Leaving the page stops the music. */
(function(){
  const GENRES=['Jazz','R&B','Soul','Rock','Funk','Indie & Alternative','Folk & Traditional','Classical','Blues','Musical Theatre','Experimental','Everything Else'];
  const FILES=['01-jazz','02-rnb','03-soul','04-rock','05-funk','06-alternative','07-folk','08-classical','09-blues','10-musical','11-experimental','12-everything-else'].map(f=>`music/taste/${f}.mp3`);
  const R0=235,STEP=13.5;                       // groove k sits at radius R0-k*STEP (disc radius 250)
  const ARM={x:598,y:46,len:372};               // tonearm pivot and length, in the 640×500 stage
  let player=null,groove=null;

  /* The grooves, drawn once in grey: fine rings, a little noise, and the soft band where light catches them. */
  function pressGrooves(){
    if(groove)return groove;
    const N=1100,h=N/2,k=N/500,cv=document.createElement('canvas');cv.width=cv.height=N;
    const c=cv.getContext('2d'),img=c.createImageData(N,N),v=img.data;let seed=72;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i+=4){
      const dx=x-h,dy=y-h,r=Math.hypot(dx,dy)/k;if(r>250||r<74)continue;
      const a=Math.atan2(dy,dx),d=(241.75-r)/STEP,f=d-Math.floor(d);
      const q=Math.sin(2*a+1.35+.013*Math.sin(r)),lt=Math.exp(-12*q*q)+.3*Math.exp(-3*q*q)+.18*Math.cos(4*a+.4);
      const g=Math.sin(r*6.1+.65*Math.sin(1.4*r)+.12*Math.sin(a*5))+.55*Math.sin(r*3.72);
      let t=14+3*Math.sin(r*.82)+2.5*Math.sin(r*2.1)+g*5+(rnd()-.5)*9+(34+g*16)*lt;
      if(f<.093||r<80||r>242)t=5+lt*14;           // the quiet bands between tracks
      if(f<.021||r>248.6)t=28+52*lt;               // their bright lips, and the rim
      if(r>245&&r<248)t=6+lt*6;
      v[i]=v[i+1]=v[i+2]=t;v[i+3]=255;
    }
    c.putImageData(img,0,0);return groove=cv;
  }

  /* Where the stylus lands for a groove: swing the arm until its tip is that far from the spindle. */
  function armAngle(R){
    const tip=th=>{const r=th*Math.PI/180;return Math.hypot(ARM.x-ARM.len*Math.sin(r)-250,ARM.y+ARM.len*Math.cos(r)-250)};
    let lo=0,hi=60;for(let i=0;i<30;i++){const m=(lo+hi)/2;tip(m)>R?lo=m:hi=m}return (lo+hi)/2;
  }

  function markup(){
    const rings=GENRES.map((g,k)=>`<circle r="${R0-k*STEP}" pathLength="100" stroke-dasharray="${k<3?96-3*k:86} 100" transform="rotate(${k*137})"/>`).join('');
    const list=GENRES.map((g,k)=>`<li><button type="button" data-k="${k}"><small>${String(k+1).padStart(2,'0')}</small>${esc(g)}</button></li>`).join('');
    return `<section class="mu-taste dev" aria-label="Syl’s Taste">
      <div class="tt">
        <div class="disc" role="group" aria-label="${T('Vinyl record. Tap a groove to listen, drag to spin.','黑胶唱片。点击纹路试听，拖动旋转。')}">
          <div class="rot"><canvas aria-hidden="true"></canvas><svg class="rings" viewBox="-250 -250 500 500" aria-hidden="true">${rings}</svg>
            <div class="lbl" aria-hidden="true"><span class="l-top">SYLVIA LIU</span><i class="l-hole"></i><span class="l-cat">${typeof CAT_SVG==='string'?CAT_SVG:''}</span><span class="l-rpm">33⅓</span><b>Syl’s Taste</b><span class="l-bot">SIDE B · VOL. 01</span></div>
          </div><i class="sheen" aria-hidden="true"></i>
        </div>
        <svg class="arm" viewBox="0 0 640 500" aria-hidden="true"><g class="arm-g" style="transform-origin:${ARM.x}px ${ARM.y}px">
          <line class="a-rod" x1="${ARM.x}" y1="${ARM.y}" x2="${ARM.x}" y2="${ARM.y+ARM.len-26}"/>
          <path class="a-head" d="M${ARM.x-7} ${ARM.y+ARM.len-30} h14 l-3 30 h-8 z"/>
          <line class="a-cw" x1="${ARM.x}" y1="${ARM.y-34}" x2="${ARM.x}" y2="${ARM.y-14}"/></g>
          <circle class="a-piv" cx="${ARM.x}" cy="${ARM.y}" r="11"/><circle class="a-piv" cx="${ARM.x}" cy="${ARM.y}" r="3.5"/></svg>
      </div>
      <div class="tt-side">
        <p class="tt-k">Syl’s Taste</p>
        <p class="tt-line">${T('I’ll listen to anything, but jazz and R&amp;B have always been my staples.',seg('风格上与类型上从不挑食，但 Jazz 和 R&B 一直是我的主食。'))}</p>
        <button type="button" class="tt-play"><span class="tt-ic" aria-hidden="true"></span><span class="tt-now">Jazz</span></button>
        <ol class="tt-list">${list}</ol>
        <p class="tt-hint">${T('Tap a groove to listen · drag to spin','点击纹路试听 · 拖动唱片旋转')}</p>
      </div>
    </section>`;
  }

  function mount(root){
    const sec=root.querySelector('.mu-taste');if(!sec)return;
    const disc=sec.querySelector('.disc'),rot=sec.querySelector('.rot'),cv=rot.querySelector('canvas'),rings=[...sec.querySelectorAll('.rings circle')];
    const armG=sec.querySelector('.arm-g'),btn=sec.querySelector('.tt-play'),now=sec.querySelector('.tt-now'),items=[...sec.querySelectorAll('.tt-list button')];
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(()=>{const g=pressGrooves();cv.width=cv.height=g.width;cv.getContext('2d').drawImage(g,0,0)});
    if(!player){player=new Audio();player.preload='none'}
    let sel=0,angle=0,drag=null,moved=0,raf=0,last=0;
    const paint=()=>{rot.style.transform=`rotate(${angle}deg)`};
    const show=n=>{rings.forEach((c,i)=>c.classList.toggle('on',i===n));items.forEach((b,i)=>b.classList.toggle('on',i===n))};
    const state=()=>{const p=!player.paused;sec.classList.toggle('playing',p);btn.setAttribute('aria-label',(p?T('Pause ','暂停 '):T('Play ','播放 '))+GENRES[sel]);now.textContent=GENRES[sel];
      armG.style.transform=`rotate(${p?armAngle(R0-sel*STEP):0}deg)`;
      cancelAnimationFrame(raf);if(p&&!still){last=performance.now();const spin=t=>{if(drag==null){angle+=(t-last)*.2;paint()}last=t;raf=requestAnimationFrame(spin)};raf=requestAnimationFrame(spin)}};
    player.onplaying=player.onpause=player.onended=state;
    function listen(k){sel=k;show(k);player.src=FILES[k];player.play().catch(e=>{if(e.name!=='AbortError')now.textContent=GENRES[k]+T(' · tap to retry',' · 点击重试')});state()}
    btn.onclick=()=>player.paused?listen(sel):player.pause();
    items.forEach((b,k)=>{b.onclick=()=>listen(k);b.onmouseenter=()=>show(k)});
    sec.querySelector('.tt-list').onmouseleave=()=>show(sel);
    const at=e=>{const r=disc.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)*500/r.width;
      return [Math.atan2(y,x)*180/Math.PI,d<80?-1:Math.max(0,Math.min(11,Math.round((R0-d)/STEP)))]};
    disc.onpointerdown=e=>{disc.setPointerCapture(e.pointerId);drag=at(e)[0];moved=0};
    disc.onpointermove=e=>{const [a,k]=at(e);disc.style.setProperty('--lx',Math.cos(a*Math.PI/180).toFixed(3));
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
