/* Journey: a scroll-drawn route from the grasslands to the Pacific. */
(function(){
const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
function ink(el){const c=getComputedStyle(el).color.match(/[\d.]+/g)||[230,230,230];return c.slice(0,3).join(',')}
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);return {x,W:r.width,H:r.height}}
function rnd(s){return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}

/* Origin: wind through the grassland, the city rising beside it */
function origin(cv){
  let g=fit(cv),R=rnd(7),blades=[],towers=[],streaks=[];
  function build(){R=rnd(7);blades=[];towers=[];const W=g.W,H=g.H,edge=W*.64;
    for(let i=0;i<Math.round(W*.75);i++){const x=R()*W*.7;const fade=x<edge?1:Math.max(0,1-(x-edge)/(W*.06));if(R()>fade)continue;
      const row=R();blades.push({x,b:H-2-row*26,h:(14+R()*46)*(1-row*.55),w:.5+R()*.6*(1-row*.4),a:.22+.5*(1-row)*R(),p:R()*6.28})}
    let x=W*.66;while(x<W-6){const w=6+R()*16,h=40+Math.pow(R(),1.4)*(H*.72);towers.push({x,w,h,lit:[...Array(3)].map(()=>({y:R(),s:R()*6.28}))});x+=w+2+R()*7}
    streaks=[...Array(7)].map(()=>({y:H*(.12+R()*.45),o:R()*W,l:40+R()*90,v:18+R()*26}))}
  build();
  return t=>{const {x,W,H}=g,c=ink(cv);x.clearRect(0,0,W,H);
    x.strokeStyle=`rgba(${c},.35)`;x.lineWidth=.6;x.beginPath();x.moveTo(0,H-1.5);x.lineTo(W,H-1.5);x.stroke();
    // wind streaks
    for(const s of streaks){const px=((s.o+t*s.v)%(W*.75+s.l))-s.l;const al=.16*Math.sin(Math.PI*Math.max(0,Math.min(1,px/(W*.7))));
      x.strokeStyle=`rgba(${c},${al})`;x.lineWidth=.6;x.beginPath();x.moveTo(px,s.y);x.quadraticCurveTo(px+s.l*.5,s.y-4,px+s.l,s.y+1);x.stroke()}
    // a gust rolling across the grass
    const gx=((t*95)%(W*.7+500))-250;
    for(const b of blades){const gust=Math.exp(-Math.pow((b.x-gx)/110,2));
      const sway=.18+.12*Math.sin(t*1.1+b.x*.013+b.p*.2)+.08*Math.sin(t*.43-b.x*.004)+.55*gust;
      const tx=b.x+sway*b.h,ty=b.b-b.h*(1-.28*sway*sway);
      x.strokeStyle=`rgba(${c},${b.a})`;x.lineWidth=b.w;x.beginPath();x.moveTo(b.x,b.b);x.quadraticCurveTo(b.x+sway*b.h*.15,b.b-b.h*.6,tx,ty);x.stroke()}
    // steel forest
    for(const k of towers){x.strokeStyle=`rgba(${c},.42)`;x.lineWidth=.7;x.strokeRect(k.x+.5,H-1.5-k.h,k.w,k.h);
      for(const l of k.lit){const on=.5+.5*Math.sin(t*.7+l.s*3);if(on>.7){x.fillStyle=`rgba(${c},${(on-.7)*2})`;x.fillRect(k.x+k.w*.5-.75,H-1.5-k.h*(.1+.8*l.y),1.5,1.5)}}}
  }
}

/* Pacific: wave lines under a low sun */
function ocean(cv){
  const g=fit(cv);
  return t=>{const {x,W,H}=g,c=ink(cv);x.clearRect(0,0,W,H);const hz=H*.34,cx=W*.5;
    x.save();x.beginPath();x.rect(0,0,W,hz);x.clip();x.strokeStyle=`rgba(${c},.5)`;x.lineWidth=.8;x.beginPath();x.arc(cx,hz+6,46,Math.PI,0);x.stroke();x.restore();
    x.strokeStyle=`rgba(${c},.45)`;x.lineWidth=.6;x.beginPath();x.moveTo(0,hz);x.lineTo(W,hz);x.stroke();
    for(let i=1;i<15;i++){const f=i/14,y=hz+Math.pow(f,1.6)*(H-hz-4),amp=.6+f*5,k=.012-f*.006;
      x.strokeStyle=`rgba(${c},${.12+f*.35})`;x.lineWidth=.5+f*.5;x.beginPath();
      for(let px=0;px<=W;px+=6){const py=y+amp*Math.sin(px*k+t*(.5+f*.9)+i*1.7)+amp*.4*Math.sin(px*k*2.3-t*.6);px?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
    // the sun's path on the water
    for(let i=0;i<9;i++){const y=hz+8+i*9,w=(26-i*2)*(.6+.4*Math.sin(t*1.3+i));x.strokeStyle=`rgba(${c},${.35-i*.03})`;x.beginPath();x.moveTo(cx-w/2,y);x.lineTo(cx+w/2,y);x.stroke()}
  }
}

/* Product strategy: many industries orbiting one core, each with its own icon */
const ICONS=[
  'M3 21h18M6 21v-7M11 21V9M16 21V4M20 8l-4-4-4 4', // consulting
  'M12 7.5a2.2 2.2 0 1 1 2.2-2.2M12 7.5v1.8L3 16.5h18l-9-7.2', // fashion
  'M7 4h10l4 5-9 12L3 9zM3 9h18M9.5 4 8 9l4 12M14.5 4 16 9l-4 12', // luxury
  'M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2', // digital products
  'M5 8h14l-1.2 13H6.2zM9 8V6.5a3 3 0 0 1 6 0V8', // consumer & retail
  'M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4', // tech
  'M2.5 21V11l6 3.5V11l6 3.5V6h4l1 15zM2.5 21h19', // manufacturing
  'M3 4.5h18v12H3zM10 7.8v5.4l4.6-2.7zM8 20.5h8', // media
  'M9 18V5.5l11-2.2V16M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z' // music
].map(d=>typeof Path2D!=='undefined'?new Path2D(d):null);
function industries(cv){
  const g=fit(cv),labels=(cv.dataset.labels||'').split('|').filter(Boolean),n=labels.length||1,font=getComputedStyle(cv).fontFamily;
  const fs=g.W<500?11:13,IS=g.W<500?15:18;g.x.font=`${fs}px ${font}`;const half=Math.max(...labels.map(l=>g.x.measureText(l).width))/2;
  return t=>{const {x,W,H}=g,c=ink(cv);x.clearRect(0,0,W,H);const cx=W/2,cy=H/2,rx=Math.min(330,W/2-Math.max(half,IS/2)-6),ry=H*.3;
    x.strokeStyle=`rgba(${c},.14)`;x.lineWidth=.6;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);x.stroke();
    const act=Math.floor(t/1.6)%n,ph=(t%1.6)/1.6;x.font=`${fs}px ${font}`;x.textAlign='center';x.textBaseline='middle';
    const pts=labels.map((l,i)=>{const a=i/n*Math.PI*2+t*.06-Math.PI/2;return {l,i,a,px:cx+Math.cos(a)*rx,py:cy+Math.sin(a)*ry,on:i===act}});
    for(const q of pts){x.strokeStyle=`rgba(${c},${q.on?.45:.12})`;x.lineWidth=.6;x.beginPath();x.moveTo(cx,cy);x.lineTo(q.px,q.py);x.stroke();
      if(q.on){const k=Math.sin(Math.PI*ph),dx=cx+(q.px-cx)*ph,dy=cy+(q.py-cy)*ph;x.fillStyle=`rgba(${c},${.8*k})`;x.beginPath();x.arc(dx,dy,1.8,0,7);x.fill()}}
    for(const q of pts){const r=IS*.72;x.save();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(q.px,q.py,r,0,7);x.fill();x.restore();
      x.strokeStyle=`rgba(${c},${q.on?.6:.2})`;x.lineWidth=.6;x.beginPath();x.arc(q.px,q.py,r,0,7);x.stroke();
      const ic=ICONS[q.i%ICONS.length];if(ic){x.save();x.translate(q.px-IS/2,q.py-IS/2);x.scale(IS/24,IS/24);x.lineWidth=1.3;x.lineJoin='round';x.lineCap='round';x.strokeStyle=`rgba(${c},${q.on?1:.6})`;x.stroke(ic);x.restore()}
      x.fillStyle=`rgba(${c},${q.on?.95:.5})`;x.fillText(q.l,q.px,q.py+(Math.sin(q.a)<0?-1:1)*(r+fs*.9))}
    const pulse=.5+.5*Math.sin(t*1.4);x.strokeStyle=`rgba(${c},${.25+.3*pulse})`;x.beginPath();x.arc(cx,cy,9+pulse*5,0,7);x.stroke();
    x.fillStyle=`rgba(${c},.9)`;x.beginPath();x.arc(cx,cy,3.2,0,7);x.fill()}
}

/* Companions: a sound wave, a lens opening, a line of handwriting */
function companions(cv){
  const g=fit(cv);
  return t=>{const {x,W,H}=g,c=ink(cv);x.clearRect(0,0,W,H);const w=W/3,cy=H/2;x.lineWidth=.8;
    // music
    for(let i=0;i<23;i++){const px=w*.15+i*(w*.7/22),e=Math.sin(Math.PI*i/22),h=6+e*(H*.32)*(.35+.65*Math.abs(Math.sin(t*2.1+i*.55)*Math.sin(t*.7+i*.21)));
      x.strokeStyle=`rgba(${c},${.25+.5*e})`;x.beginPath();x.moveTo(px,cy-h/2);x.lineTo(px,cy+h/2);x.stroke()}
    // photography: aperture
    const ax=w*1.5,R=Math.min(w*.3,H*.36),open=.45+.4*(.5+.5*Math.sin(t*.8));x.strokeStyle=`rgba(${c},.5)`;x.beginPath();x.arc(ax,cy,R,0,7);x.stroke();
    for(let k=0;k<7;k++){const a=k/7*Math.PI*2+t*.15,bx=ax+Math.cos(a)*R,by=cy+Math.sin(a)*R,ia=a+Math.PI*.5+ (1-open)*.9;
      x.strokeStyle=`rgba(${c},.38)`;x.beginPath();x.moveTo(bx,by);x.lineTo(ax+Math.cos(ia)*R*open*.95,cy+Math.sin(ia)*R*open*.95);x.stroke()}
    x.strokeStyle=`rgba(${c},.65)`;x.beginPath();x.arc(ax,cy,R*open*.6,0,7);x.stroke();
    // writing
    const sx=w*2.12,ex=w*2.88,cyc=4.5,p=Math.min(1,(t%cyc)/(cyc*.8)),fade=t%cyc>cyc*.88?1-(t%cyc-cyc*.88)/(cyc*.12):1;
    x.strokeStyle=`rgba(${c},${.75*fade})`;x.lineWidth=1;x.beginPath();
    for(let s=0;s<=p*160;s++){const u=s/160,px=sx+(ex-sx)*u+6*Math.sin(u*Math.PI*14),py=cy+8*Math.sin(u*Math.PI*14+1)*(.6+.4*Math.sin(u*9))-3*Math.cos(u*Math.PI*7);s?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
    x.strokeStyle=`rgba(${c},.2)`;x.lineWidth=.6;x.beginPath();x.moveTo(sx,cy+18);x.lineTo(ex,cy+18);x.stroke()}
}

/* North star: a rippling path that rises and falls, climbing toward a fixed point */
function northstar(cv){
  const g=fit(cv);let R=rnd(11);const dust=[...Array(60)].map(()=>({x:R(),y:R()*.8,s:R()*6.28,r:.4+R()*.8}));
  return t=>{const {x,W,H}=g,c=ink(cv);x.clearRect(0,0,W,H);
    for(const d of dust){x.fillStyle=`rgba(${c},${.1+.25*(.5+.5*Math.sin(t*.9+d.s))})`;x.fillRect(d.x*W,d.y*H,d.r,d.r)}
    const sx=W*.86,sy=H*.18,tw=.6+.4*Math.sin(t*2.2);x.strokeStyle=`rgba(${c},${.5+.4*tw})`;x.lineWidth=.8;x.beginPath();
    for(let k=0;k<4;k++){const a=k*Math.PI/4,l=(k%2?6:13)*(.8+.3*tw);x.moveTo(sx-Math.cos(a)*l,sy-Math.sin(a)*l);x.lineTo(sx+Math.cos(a)*l,sy+Math.sin(a)*l)}x.stroke();
    x.fillStyle=`rgba(${c},.95)`;x.beginPath();x.arc(sx,sy,2,0,7);x.fill();
    // a rising trend with waves on it: big swells early on, calming as it nears the star
    const x0=W*.04,y0=H*.8,x1=sx-16,y1=sy+14;
    const P=(u,off=0,ph=0)=>{const amp=(H*.11)*Math.pow(1-u,1.1)+2,wv=Math.sin(u*Math.PI*6.5-t*.9+ph)+.35*Math.sin(u*Math.PI*15+t*.6+ph*1.7);
      return [x0+(x1-x0)*u,y0+(y1-y0)*(u*u*(3-2*u))+amp*wv+off]};
    const line=(to,off,ph,al,lw)=>{x.strokeStyle=`rgba(${c},${al})`;x.lineWidth=lw;x.beginPath();for(let i=0;i<=to*180;i++){const [px,py]=P(i/180,off,ph);i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()};
    // echoes, like ripples spreading from the main line
    [[-14,.5,.07],[-7,.25,.12],[7,-.25,.12],[14,-.5,.07]].forEach(([o,ph,al])=>line(1,o,ph,al,.6));
    x.setLineDash([2,6]);line(1,0,0,.2,.7);x.setLineDash([]);
    const prog=(t%10)/10;line(prog,0,0,.75,1.2);
    const [hx,hy]=P(prog);x.fillStyle=`rgba(${c},.14)`;x.beginPath();x.arc(hx,hy,8,0,7);x.fill();x.fillStyle=`rgba(${c},1)`;x.beginPath();x.arc(hx,hy,2.4,0,7);x.fill();
    x.strokeStyle=`rgba(${c},.3)`;x.lineWidth=.6;x.beginPath();x.moveTo(0,H-1.5);x.lineTo(W,H-1.5);x.stroke()}
}
const ARTS={'ab-ind':industries,'ab-art':companions,'ab-star':northstar};

function mount(root){
  const cvO=root.querySelector('.jr-origin canvas'),cvS=root.querySelector('.jr-ocean canvas'),route=root.querySelector('.jr-route'),stops=[...root.querySelectorAll('.jr-stop')];
  const svg=document.createElementNS(NS,'svg');svg.classList.add('jr-svg');svg.setAttribute('aria-hidden','true');route.prepend(svg);
  let len=0,base,line,head,glow;
  function layout(){
    const r=route.getBoundingClientRect(),W=r.width,H=r.height;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML='';
    const pts=[[W*.5,0]];stops.forEach(s=>{const y=s.offsetTop+14,left=s.classList.contains('l');const px=W*(left?.42:.58);pts.push([px,y]);s.style.setProperty('--dx',px+'px')});pts.push([W*.5,H]);
    let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i],m=(y1-y0)*.55;d+=` C${x0},${y0+m} ${x1},${y1-m} ${x1},${y1}`}
    base=document.createElementNS(NS,'path');base.setAttribute('d',d);base.setAttribute('class','jr-base');
    line=document.createElementNS(NS,'path');line.setAttribute('d',d);line.setAttribute('class','jr-line');
    glow=document.createElementNS(NS,'circle');glow.setAttribute('r','9');glow.setAttribute('class','jr-glow');
    head=document.createElementNS(NS,'circle');head.setAttribute('r','2.6');head.setAttribute('class','jr-head');
    svg.append(base,line,glow,head);pts.slice(1,-1).forEach(([x,y])=>{const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','3.2');c.setAttribute('class','jr-pin');svg.insertBefore(c,glow)});
    len=line.getTotalLength();line.style.strokeDasharray=len;scroll()}
  function scroll(){if(!line)return;const r=route.getBoundingClientRect(),vh=innerHeight;
    let p=reduce()?1:Math.max(0,Math.min(1,(vh*.62-r.top)/r.height));const L=len*p;line.style.strokeDashoffset=len-L;
    const q=line.getPointAtLength(Math.max(.01,L));head.setAttribute('cx',q.x);head.setAttribute('cy',q.y);glow.setAttribute('cx',q.x);glow.setAttribute('cy',q.y);
    const pins=svg.querySelectorAll('.jr-pin');stops.forEach((s,i)=>{const lit=q.y>=s.offsetTop+8||p>=1;s.classList.toggle('lit',lit);pins[i]?.classList.toggle('lit',lit)})}
  let dO=cvO?origin(cvO):null,dS=cvS?ocean(cvS):null,raf=0,vis=new Set();
  const extra=[...root.querySelectorAll('.ab-fig canvas')];let dX=extra.map(cv=>ARTS[[...cv.parentNode.classList].find(k=>ARTS[k])](cv));
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)));[cvO,cvS,...extra].forEach(c=>c&&io.observe(c));
  const t0=performance.now();function tick(now){if(!root.isConnected){cleanup();return}const t=(now-t0)/1000;if(vis.has(cvO))dO(t);if(vis.has(cvS))dS(t);extra.forEach((cv,i)=>vis.has(cv)&&dX[i](t));raf=requestAnimationFrame(tick)}
  function resize(){if(cvO)dO=origin(cvO);if(cvS)dS=ocean(cvS);dX=extra.map(cv=>ARTS[[...cv.parentNode.classList].find(k=>ARTS[k])](cv));layout();if(reduce()){dO&&dO(3);dS&&dS(3);dX.forEach(d=>d(3))}}
  function cleanup(){cancelAnimationFrame(raf);io.disconnect();removeEventListener('scroll',scroll);removeEventListener('resize',resize)}
  addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize);
  requestAnimationFrame(()=>{layout();if(reduce()){dO&&dO(3);dS&&dS(3);dX.forEach(d=>d(3))}else raf=requestAnimationFrame(tick)});
  if(document.fonts)document.fonts.ready.then(()=>root.isConnected&&layout());
}
window.SylviaJourney={mount};
})();
