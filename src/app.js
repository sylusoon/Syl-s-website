/* SVG constellation, accessible navigation, hash routes. No external dependencies. */
const main=document.getElementById('main'), menu=document.getElementById('menu'), panel=document.getElementById('menu-panel'), motion=document.getElementById('motion');
const esc=(v='')=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const href=s=>'#/'+s.id; const sec=id=>SITE.sections.find(s=>s.id===id);
let mode='map', lastNode=null, pending=null, resizeObserver=null;
const reduceQuery=matchMedia('(prefers-reduced-motion: reduce)');
function readPref(k){try{return localStorage.getItem(k)}catch{return null}}
function savePref(k,v){try{localStorage.setItem(k,v)}catch{}}
mode='map';
let motionOff=reduceQuery.matches;   // motion is part of the work; only the OS-level reduce-motion setting turns it down
function applyMotion(){document.documentElement.classList.toggle('reduce',motionOff);window.Universe?.setMotion(motionOff)}applyMotion();

reduceQuery.addEventListener('change',e=>{if(e.matches){motionOff=true;applyMotion()}});
/* The Index: the button left of the music note on the home page. Pointing at a row lights its nebula. */
function fillMenu(){if(!panel||!menu)return;const name=T('Index','索引');menu.setAttribute('aria-label',name);menu.title=name;panel.setAttribute('aria-label',name);
  panel.innerHTML=SITE.sections.map(s=>`<a href="${href(s)}" data-sec="${s.id}"><span class="sn">${chapterNo(s.id)}</span><span class="st">${esc(s.label)}</span></a>`).join('');
  panel.querySelectorAll('a').forEach(a=>{const on=()=>showPreview(a.dataset.sec),off=()=>showPreview(null);a.addEventListener('mouseenter',on);a.addEventListener('focus',on);a.addEventListener('mouseleave',off);a.addEventListener('blur',off)})}
function closeMenu(){if(!panel||!menu)return;panel.hidden=true;menu.setAttribute('aria-expanded','false')}
menu?.addEventListener('click',()=>{panel.hidden=!panel.hidden;menu.setAttribute('aria-expanded',String(!panel.hidden))});
document.addEventListener('click',e=>{if(menu&&!panel.hidden&&!panel.contains(e.target)&&!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(menu&&e.key==='Escape'&&!panel.hidden){closeMenu();menu.focus()}});
function indexRows(items){return items.map(s=>`<a class="index-row" href="${esc(s.href||href(s))}"><span class="number">${esc(s.num)}</span><span class="title">${esc(s.label)}</span><span class="sub">${esc(s.subtitle)}</span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')}
function rng(seed){let a=seed;return ()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}}
function drawMap(){const map=document.querySelector('.map');if(!map)return;const w=map.clientWidth,h=map.clientHeight, mobile=innerWidth<768; if(!w||!h)return;const positions={};SITE.sections.forEach(s=>{let p=mobile?s.mobile:s.desktop;positions[s.id]=[p[0]*w/100,p[1]*h/100];let a=map.querySelector(`[data-id="${s.id}"]`);a.style.left=p[0]+'%';a.style.top=p[1]+'%'});let stars='',random=rng(2241);for(let i=0;i<(mobile?110:260);i++){let x=random()*w,y=random()*h,r=.3+random()*.85,o=.12+random()*.42,tw=random()<.22;stars+=`<circle${tw?` class="tw" style="animation-delay:-${(random()*9).toFixed(1)}s;animation-duration:${(5+random()*6).toFixed(1)}s"`:''} cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${random()<.18?'#d9cdea':'#d1d5e0'}" opacity="${o.toFixed(2)}"/>`}for(let i=0;i<(mobile?4:9);i++){let x=random()*w,y=random()*h,l=4+random()*5;stars+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="glint" style="animation-delay:-${(random()*8).toFixed(1)}s"><circle r="1.1"/><path d="M-${l.toFixed(1)} 0H${l.toFixed(1)}M0 -${l.toFixed(1)}V${l.toFixed(1)}"/></g></g>`}const sf=map.querySelector('.starfield');sf.setAttribute('viewBox',`0 0 ${w} ${h}`);sf.innerHTML=stars;let lines='',seen=new Set();SITE.sections.forEach(s=>s.relations.forEach(id=>{let key=[s.id,id].sort().join('-');if(seen.has(key))return;seen.add(key);let [x,y]=positions[s.id],[a,b]=positions[id];let mx=(x+a)/2+(b-y)*.12,my=(y+b)/2-(a-x)*.12;lines+=`<path class="track" data-links="${s.id} ${id}" d="M${x} ${y} Q${mx} ${my} ${a} ${b}"/>`}));let islands=SITE.sections.map((s,i)=>{let [x,y]=positions[s.id],r=(mobile?24:Math.min(w/20,54))*s.size,ticks='';for(let k=0;k<24;k++){let a=k*Math.PI/12,l=k%6?3:7;ticks+=`M${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}L${(Math.cos(a)*(r-l)).toFixed(1)} ${(Math.sin(a)*(r-l)).toFixed(1)}`}let sp=r*.5;return `<g class="island" data-island="${s.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="halo" r="${(r*1.5).toFixed(1)}"/><circle class="ring" r="${r.toFixed(1)}"/><path class="ticks" d="${ticks}"/><circle class="ring in" r="${(r*.62).toFixed(1)}"/><g class="spin${i%2?' rev':''}"><circle class="dash" r="${(r*1.22).toFixed(1)}"/><circle class="bead" cx="${(r*1.22).toFixed(1)}" r="1.6"/></g><path class="spark" d="M-${sp.toFixed(1)} 0H${sp.toFixed(1)}M0 -${sp.toFixed(1)}V${sp.toFixed(1)}"/><path class="spark d" d="M-${(sp*.36).toFixed(1)} -${(sp*.36).toFixed(1)}L${(sp*.36).toFixed(1)} ${(sp*.36).toFixed(1)}M-${(sp*.36).toFixed(1)} ${(sp*.36).toFixed(1)}L${(sp*.36).toFixed(1)} -${(sp*.36).toFixed(1)}"/></g>`}).join('');const svg=map.querySelector('.map-svg');svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.innerHTML=`<ellipse class="orbit" cx="${w*.49}" cy="${h*.48}" rx="${w*.37}" ry="${h*.37}" transform="rotate(-12 ${w*.49} ${h*.48})"/><ellipse class="orbit" cx="${w*.49}" cy="${h*.48}" rx="${w*.28}" ry="${h*.32}" transform="rotate(16 ${w*.49} ${h*.48})"/>${lines}${islands}`}
function showPreview(id){window.Universe?.hover(id);let map=document.querySelector('.map'), preview=document.querySelector('.map-preview');if(!map||!preview)return;let s=sec(id);map.querySelectorAll('.node').forEach(a=>a.classList.toggle('active',a.dataset.id===id));map.querySelectorAll('.track').forEach(a=>a.classList.toggle('active',!!id&&a.dataset.links.split(' ').includes(id)));map.querySelectorAll('.island').forEach(a=>a.classList.toggle('active',a.dataset.island===id));preview.innerHTML=s?`<span class="eyebrow">${s.num} / ${esc(s.role)}</span><span class="preview-title">${seg(s.subtitle)}</span>`:'';preview.classList.remove('changed');void preview.offsetWidth;preview.classList.add('changed');let photo=map.querySelector('.map-photo');photo.classList.toggle('visible',!!s?.previewAsset);photo.style.backgroundImage=s?.previewAsset?`url(${JSON.stringify(s.previewAsset)})`:'';}
function landing(){main.innerHTML=`<section class="landing"><div class="landing-head"><div><div class="eyebrow"><span class="exposure" aria-hidden="true"><i></i><svg class="aperture" viewBox="-11 -11 22 22" aria-hidden="true"><circle r="10"/><path d="M4.20 0.00L2.10 3.64L-2.10 3.64L-4.20 0.00L-2.10 -3.64L2.10 -3.64ZM4.20 0.00L4.69 8.83M2.10 3.64L-5.30 8.48M-2.10 3.64L-9.99 -0.35M-4.20 0.00L-4.69 -8.83M-2.10 -3.64L5.30 -8.48M2.10 -3.64L9.99 0.35"/></svg><time>00:00:00</time></span><span class="sr-only">A personal darkroom</span> / <span class="inf" aria-label="ongoing">∞</span></div><h1 class="hello"><span class="hi">${T('Hi, I’m','嗨！欢迎。我是')}</span><span class="nm">Sylvia Liu <span class="wink">;)</span></span></h1><p class="lead">${T('Welcome. Wander wherever you like.','很高兴认识你，请随心探索吧。')}</p></div></div><div id="view"></div></section>`;main.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;savePref('sylvia-view',mode);main.querySelectorAll('[data-mode]').forEach(a=>a.setAttribute('aria-pressed',String(a.dataset.mode===mode)));renderView()}));renderView()}
function renderView(){resizeObserver?.disconnect();const view=document.getElementById('view');if(!view)return;if(mode==='index'){window.Universe?.setView('index');view.innerHTML=`<nav class="sommaire" aria-label="Section index"><p class="som-h">Contents</p>${SITE.sections.map((s,i)=>`<a href="${href(s)}"><span class="sn">${['I','II','III','IV','V','VI','VII'][i]}.</span><span class="st">${esc(s.label)}</span><span class="sl"></span><span class="ss">${esc(s.subtitle)}</span></a>`).join('')}</nav>`;return}view.innerHTML=`<div class="map" aria-label="Section map"><div class="atmosphere"></div><div class="map-photo"></div><svg class="starfield" aria-hidden="true"></svg><svg class="map-svg" aria-hidden="true"></svg>${SITE.sections.map(s=>`<a class="node" href="${href(s)}" data-id="${s.id}" aria-label="${esc(s.label)}: ${esc(s.subtitle)}"><span class="core"></span><span class="label"><span class="lt"><span class="ln">${esc(s.label)}</span>${s.hover?`<span class="lh" aria-hidden="true">${esc(s.hover)}</span>`:''}</span><small>${esc(s.role)}</small></span></a>`).join('')}</div><div class="map-preview" aria-hidden="true"></div>${felisMarkup()}`;initFelis(view);const map=view.querySelector('.map'), preview=view.querySelector('.map-preview');drawMap();resizeObserver=new ResizeObserver(drawMap);resizeObserver.observe(map);window.Universe?.attachMap(map);showPreview(null);map.querySelectorAll('.node').forEach(a=>{let id=a.dataset.id;a.addEventListener('mouseenter',()=>showPreview(id));a.addEventListener('mouseleave',()=>{if(document.activeElement!==a)showPreview(null)});a.addEventListener('focus',()=>showPreview(id));a.addEventListener('blur',()=>showPreview(null));a.addEventListener('click',()=>{lastNode=id})});map.addEventListener('pointermove',e=>{if(motionOff||e.pointerType==='touch')return;let rect=map.getBoundingClientRect();map.style.setProperty('--px',`${((e.clientX-rect.left)/rect.width-.5)*8}px`);map.style.setProperty('--py',`${((e.clientY-rect.top)/rect.height-.5)*8}px`)});map.addEventListener('pointerleave',()=>{map.style.setProperty('--px','0px');map.style.setProperty('--py','0px')})}
function page(id,body,cls='',title=null,subtitle=null){const s=sec(id);main.innerHTML=`<article class="page ${cls}"><a class="back" href="#/" aria-label="Back to map or index">← <span>Back to ${mode==='map'?'map':'index'}</span></a><div class="eyebrow">${s.num} / ${esc(s.role)}</div>${title===false?'':`<h1>${esc(title||s.label)}</h1><p class="dek">${esc(subtitle||s.subtitle)}</p>`}${body}</article>`}
function placeholder(text,sub='Approved media to be added'){return `<div class="media-placeholder" role="img" aria-label="${esc(text)} — placeholder"><span class="cross" aria-hidden="true">✳</span><span>${esc(text)}</span><small>${esc(sub)}</small></div>`}
function showAbout(){page('about',`<div class="draft">About / Draft copy</div>${SITE.about.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="rule"></div><h2>My Journey</h2><div class="journey">${SITE.journey.map(j=>`<article><h3>${esc(j.title)}</h3><p>${esc(j.text)}</p></article>`).join('')}</div><div class="rule"></div><h2>What guides me</h2><div class="values"><article><h3>Connection.</h3><p>To build genuine relationships with people.</p></article><article><h3>Curiosity.</h3><p>To keep asking how the world works.</p></article><article><h3>Courage.</h3><p>To take thoughtful risks, even when the outcome is uncertain.</p></article></div>`,'',null,SITE.about.intro)}
function showSoula(){page('soula',`${placeholder('SouLA / stage & team photography')}<div class="metric"><strong>${esc(SITE.soula.headline)}</strong><span>${esc(SITE.soula.metric)}</span></div><div class="draft">Audience scope and measurement date pending confirmation.</div><p>Music, collective creation, and the work of building a community.</p><div class="section-grid">${SITE.soula.sections.map(s=>`<article><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></article>`).join('')}</div>${SITE.soula.footnote?`<p class="footnote">${esc(SITE.soula.footnote)}</p>`:''}`)}
function showCuriosities(){page('curiosities',`<div class="empty"><div class="ring" aria-hidden="true"></div><h1>Still unfolding.</h1><p>To be discovered.</p></div>`,'',false)}
function showConnect(){page('connect',`<p>If our paths resonate, I’d love to hear from you.</p><div class="connect-links"><a href="mailto:${esc(SITE.email)}"><div>Email<br><span>${esc(SITE.email)}</span></div>↗</a><a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener noreferrer"><div>LinkedIn<br><span>Connect with Sylvia</span></div>↗</a>${SITE.instagram?`<a href="https://www.instagram.com/${encodeURIComponent(SITE.instagram)}/" target="_blank" rel="noopener noreferrer"><div>Instagram<br><span>@${esc(SITE.instagram)}</span></div>↗</a>`:''}</div>`,'', 'Perhaps our paths will cross.','An open harbor.')}
function notFound(){main.innerHTML='<article class="page"><h1>Uncharted.</h1><p>This destination does not exist.</p><a class="back" href="#/">← Back to map</a></article>'}
/* Reading position. The browser's Back and Forward buttons, a refresh, and the link from an entry or a series
   back to its list all return to the place the visitor left; any other link opens its page at the top.
   Each history entry carries a number (history.state.syl) and its position is kept for this tab only. */
history.scrollRestoration='manual';
let herePath=null,hereKey=null,goTo=0,leftAt={};
try{leftAt=JSON.parse(sessionStorage.getItem('sl-left'))||{}}catch{}
function keepPlace(){if(hereKey===null)return;leftAt[hereKey]=leftAt['/'+herePath]=Math.round(scrollY);try{sessionStorage.setItem('sl-left',JSON.stringify(leftAt))}catch{}}
addEventListener('pagehide',keepPlace);
document.addEventListener('visibilitychange',()=>{if(document.hidden)keepPlace()});
function returnTo(path){
  const from=herePath;if(from===path&&history.state?.syl===hereKey)return;   // the same page drawn again in the other language
  keepPlace();herePath=path;
  const known=history.state?.syl;let y=null;
  if(known!=null){hereKey=known;y=leftAt[known]}
  else{hereKey=Date.now();history.replaceState({...history.state,syl:hereKey},'');if(from&&path&&from.startsWith(path+'/'))y=leftAt['/'+path]}
  goTo=y||0;if(goTo)requestAnimationFrame(settle);
}
function settle(){if(goTo)scrollTo({top:goTo,behavior:'instant'})}
function route(focus=true){resizeObserver?.disconnect();closeMenu();document.body.classList.remove('navigating');clearTimeout(pending);pending=null;document.documentElement.classList.remove('lv-open');window.SylviaCursor?.host(null);document.querySelector('.cmos')?.remove();const path=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean),id=path[0];returnTo(path.join('/'));document.documentElement.classList.toggle('book',!!id);window.SylviaCursor?.lock(null);if(!id){landing();document.title='Welcome;)'}else{let s=sec(id);document.title=`${s?.label||'Uncharted'} — Sylvia Liu`;window.Universe?.setView('page',id);({about:bookAbout,work:()=>bookWork(path[1]),music:bookMusic,soula:()=>location.replace('#/music'),lens:()=>bookLens(path[1]),curiosities:bookCuriosities,connect:bookConnect}[id]||bookNotFound)()}if(focus){window.scrollTo(0,0);if(!id&&lastNode&&mode==='map'){main.querySelector(`[data-id="${lastNode}"]`)?.focus({preventScroll:true})}else main.focus({preventScroll:true})}}
/* Book pages: every section opens as a chapter set like a French literary book, in black and white. */
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const CAT_SVG=`<svg viewBox="138 144 310 746" aria-hidden="true"><path d="${document.querySelector('.mark.logo path')?.getAttribute('d')||''}"/></svg>`;
const FIN='<i class="fin" aria-hidden="true"></i>';
const HOME_LINK='Back to Syl’s Universe';   // stays in English on the Chinese pages too (Sylvia's choice)
const chapterNo=id=>ROMAN[SITE.sections.findIndex(s=>s.id===id)]||'';
const chLabel=id=>chapterNo(id);
/* words the segmenter splits; a word joiner keeps them whole. Longest first. */
const KEEP_ZH=['读完','北卡罗来纳','转瞬即逝','尽我所能','安娜堡','密歇根','天际线','能动性','内驱力','碎片化','高反差','悖论','转译','蜕变','较为','逃离','纹理','瞥见','观者','展厅','展板','景观','并置','知晓','抓拍','走动','触及','两种','两幅','两件','两块','两个','多张','空无','领地','而非','一侧','横向','跃上','纵向','纵深','求索','求学','始于','满绩','转学','途经','此前','此处','交汇','共情','终将','热衷','倒推','长线','启封','私密','冲扫','扫街','未被','显影'];
const whole=t=>KEEP_ZH.reduce((a,w)=>a.split(w).join([...w].join('\u2060')),String(t));
/* Chinese: keep each word on one line (e.g. never 加|州) */
const segDom=root=>{if(!root||SL_LANG()!=='zh'||!window.Intl?.Segmenter)return;const S=new Intl.Segmenter('zh',{granularity:'word'}),w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(n=>{if(!/[\u4e00-\u9fff]/.test(n.data))return;const f=document.createDocumentFragment();for(const x of S.segment(whole(n.data))){if(x.isWordLike&&x.segment.length>1){const s=document.createElement('span');s.className='nw';s.textContent=x.segment;f.append(s)}else f.append(x.segment)}n.replaceWith(f)})};
/* Keep hyphenated English words (high-contrast, self-protection) on one line, and Chinese names inside English text. */
const nobr=root=>{if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);const re=SL_LANG()==='zh'?/[A-Za-z0-9’']+(?:[-‐][A-Za-z0-9’']+)+[.,;:!?’”)]*/g:/[A-Za-z0-9’']+(?:[-‐][A-Za-z0-9’']+)+[.,;:!?’”)]*|\(?[\u4e00-\u9fff\u2060]{2,}\)?[.,;:]*/g;ns.forEach(n=>{re.lastIndex=0;if(!re.test(n.data)||n.parentElement.closest('.nw,script,style,svg'))return;re.lastIndex=0;const f=document.createDocumentFragment();let i=0,m;while(m=re.exec(n.data)){f.append(n.data.slice(i,m.index));const sp=document.createElement('span');sp.className='nw';sp.textContent=m[0];f.append(sp);i=m.index+m[0].length}f.append(n.data.slice(i));n.replaceWith(f)})};
const seg=t=>{if(SL_LANG()!=='zh'||!window.Intl?.Segmenter)return esc(t);t=whole(t);return [...new Intl.Segmenter('zh',{granularity:'word'}).segment(t)].map(x=>x.isWordLike&&x.segment.length>1?`<span class="nw">${esc(x.segment)}</span>`:esc(x.segment)).join('')};
function bookNight(){let j=false;try{j=localStorage.getItem('sl-jour')==='1'}catch(e){}document.documentElement.classList.toggle('jour',j);return j}
function chapter(id,{title,dek,dekHtml,rc,body,sub,back}){
  const s=sec(id),i=SITE.sections.findIndex(x=>x.id===id),next=SITE.sections[(i+1)%SITE.sections.length],n=chapterNo(id);
  const jour=bookNight();
  main.innerHTML=`<article class="book" data-ch="${esc(id)}">
  <div class="rh"><a class="back" href="${back?back[0]:'#/'}">← ${back?`<span>${esc(back[1])}</span>`:`<span lang="en">${HOME_LINK}</span>`}</a><span class="rc">${esc(rc||s.label)}</span>
    <span class="rr"><button class="jn" type="button" aria-label="Switch between night and day pages"><span class="${jour?'':'on'}">${T('Night','夜')}</span> · <span class="${jour?'on':''}">${T('Day','昼')}</span></button><span class="folio">${n}${sub?'.'+esc(sub):''}</span></span></div>
  <header class="chead"><p class="cno dev">${chLabel(id)}</p><h1 class="dev">${seg(title||s.label)}</h1>${dekHtml||`<p class="cdek dev">${seg(dek||s.subtitle)}</p>`}<div class="orn dev" aria-hidden="true">⁂</div></header>
  <div class="cbody">${body}</div>
  <nav class="turn dev" aria-label="Next chapter"><a href="#/${esc(next.id)}"><small>${chLabel(next.id)}</small><span>${esc(next.label)} →</span></a></nav>
  </article>`;
  bindBook();
}
function bindBook(){
  nobr(main.querySelector('.cbody'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  main.querySelectorAll('.dev').forEach((el,i)=>{if(el.closest('.chead'))el.style.transitionDelay=(0.35+i*0.16)+'s';io.observe(el)});
  const b=main.querySelector('.jn');
  b?.addEventListener('click',e=>{
    const j=!document.documentElement.classList.contains('jour');try{localStorage.setItem('sl-jour',j?'1':'0')}catch(err){}
    const go=()=>{document.documentElement.classList.toggle('jour',j);b.children[0].classList.toggle('on',!j);b.children[1].classList.toggle('on',j)};
    if(!document.startViewTransition||reduceQuery.matches){go();return}
    const x=e.clientX||innerWidth-40,y=e.clientY||40,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.startViewTransition(go).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.2,.7,.2,1)',pseudoElement:'::view-transition-new(root)'}));
  });
}
const prose=ps=>`<div class="prose dev">${ps.map((p,i)=>`<p>${seg(p)}${i===ps.length-1?FIN:''}</p>`).join('')}</div>`;
const leaders=rows=>`<ol class="leaders dev">${rows.map(r=>`<li><a href="${esc(r.href)}"${r.ext?' target="_blank" rel="noopener noreferrer"':''}><b>${esc(r.a)}</b><span class="lead"></span><span class="rv">${esc(r.b)}</span></a></li>`).join('')}</ol>`;
const endcat=`<div class="fin-c dev">${FIN}</div>`;

function bookAbout(){
  const p=SITE.about.paragraphs,para=(t,first)=>`<div class="col"><div class="prose ab-p dev${first?'':' plain'}"><p>${seg(t)}</p></div></div>`;
  const fig=(cls,b,i,extra='')=>`<figure class="ab-fig ${cls} dev"><canvas aria-hidden="true"${extra}></canvas><figcaption><b>${seg(b)}</b><i>${seg(i)}</i></figcaption></figure>`;
  const ind=T('Consulting|Fashion|Luxury|Digital products|Consumer & retail|Tech|Manufacturing|Media|Music','咨询|时尚|奢侈品|数字产品|消费零售|科技|制造|媒体|音乐');
  const tier=(y,t,d)=>`<text x="300" y="${y}" style="transition-delay:${d}s">${t}</text>`;
  const pyramid=`<figure class="ab-pyr dev" aria-label="${T('Core abilities','底层能力')}: High Agency, Taste, Decisiveness, Empathy, Deep Thinking, Resilience">
    <svg viewBox="0 0 600 330" role="img" aria-hidden="true"><path class="pyr-edge" d="M300 8 L568 322 L32 322 Z"/><path class="pyr-cut" d="M206 118 H394 M142 193 H458 M83 262 H517"/><circle class="pyr-apex" cx="300" cy="8" r="3.4"/>
    ${tier(94,'High Agency',1.2)}${tier(163,'Taste · Decisiveness',.9)}${tier(235,'Empathy · Deep Thinking',.6)}${tier(300,'Resilience',.3)}</svg></figure>`;
  const TRACKS=['2veF4EOyA8zhcLjmlqXwzo','2jI6Z31VHzapVyPBdaTMuX','7N0spG9rT7zFYBBdhICrt8'];
  const playlist=`<div class="ab-playlist dev" aria-label="Playlist">${TRACKS.map(id=>`<iframe title="Spotify" data-src="https://open.spotify.com/embed/track/${id}?utm_source=generator&amp;theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`).join('')}</div>`;
  chapter('about',{title:T('About','关于'),rc:"Syl's Bio",dekHtml:'<span hidden></span>',body:`<section class="journey about-flow" aria-label="Sylvia Liu">
    <figure class="ab-portrait dev"><img src="photos/portrait-960.webp" srcset="photos/portrait-960.webp 960w, photos/portrait-1440.webp 1440w" sizes="(max-width:800px) 100vw, 760px" width="1440" height="960" alt="Sylvia Liu" decoding="async"></figure>
    <h2 class="sh ab-name dev">Sylvia Liu:</h2>
    ${para(p[0],true)}
    <figure class="jr-origin dev"><canvas aria-hidden="true"></canvas></figure>
    ${para(p[1])}
    <div class="jr-route">${SITE.journey.map(j=>`<div class="jr-stop ${j.side==='l'?'l':'r'}"><b>${seg(j.place)}</b><i>${esc(j.when)}</i><span>${esc(j.text)}</span></div>`).join('')}</div>
    <figure class="jr-ocean dev"><canvas aria-hidden="true"></canvas><figcaption><b>${T('Los Angeles, California','加州 · 洛杉矶')}</b><i>Junior &amp; Senior</i><span class="jr-sch">UCLA</span></figcaption></figure>
    ${p.slice(2).map((t,k)=>para(t)+[
      `<figure class="ab-fig ab-ind dev"><canvas aria-hidden="true" data-labels="${esc(ind)}"></canvas></figure>${pyramid}`,
      `<figure class="ab-fig ab-art dev"><canvas aria-hidden="true"></canvas><nav class="ab-links" aria-label="${T('Music, photography, writing','音乐、摄影、写作')}"><a href="#/music" aria-label="${T('Music','音乐')}"></a><a href="#/lens" aria-label="${T('Photography','摄影')}"></a><a href="#/curiosities" aria-label="${T('Writing','写作')}"></a></nav><figcaption class="ab-tri"><span>${T('Music','音乐')}</span><span>${T('Photography','摄影')}</span><span>${T('Writing','写作')}</span></figcaption></figure>`,
      `<figure class="ab-fig ab-star dev"><div class="cprog ab-prog dev" role="status"><span class="cbar" aria-hidden="true"><i></i></span><span class="ctx">${T('Always iterating, version by version…','版本持续迭代中…')}</span></div><canvas aria-hidden="true"></canvas></figure>`][k]||'').join('')}
  </section>
  <div class="col wrap">
    <div class="run ab-notes dev">${T(`<p><b>Connection.</b> A discerning mind, an undivided heart. Build real connections with everything and everyone, as equals and with sincerity.</p><p><b>Curiosity.</b> Stay sharp, keep asking, be truly curious.</p><p><b>Courage.</b> Judge with care, decide with conviction, own the outcome with ease.${FIN}</p>`,`<p><b>Connection.</b> ${seg('智有明辨，心无分别。平等而真诚地与万物建立起真实的联系。')}</p><p><b>Curiosity.</b> ${seg('保持敏锐，持续追问，真正好奇。')}</p><p><b>Courage.</b> ${seg('审慎地判断，果断地决策，坦然地承担。')}${FIN}</p>`)}</div>
    ${playlist}
  </div>`});
  const j=main.querySelector('.journey');const go=()=>{if(!j.isConnected)return;window.SylviaJourney?SylviaJourney.mount(j):setTimeout(go,60)};requestAnimationFrame(go);
}
/* A chapter kept in its own file may still be on its way: wait for it, and say so if it never comes.
   Only the first file is required; the page can be drawn without the others. */
function whenLoaded(files,render){
  const hash=location.hash;main.innerHTML='';
  setTimeout(()=>{if(location.hash===hash&&!main.firstChild)main.innerHTML=`<article class="book perdu"><p class="cdek" role="status"><span class="nw">${T('Loading…','加载中…')}</span></p></article>`},700);
  Promise.all(files.map(f=>sylLoad(f))).then(ok=>{if(location.hash!==hash)return;if(ok[0]){render();settle()}else bookUnloaded()});
}
function bookWork(slug){window.SylWork?SylWork.render(slug):whenLoaded(['work.js'],()=>SylWork.render(slug))}
function bookMusic(){window.SylMusic&&window.SylTaste?SylMusic.render():whenLoaded(['music.js','taste.js'],()=>SylMusic.render())}
function bookUnloaded(){
  bookNight();
  main.innerHTML=`<article class="book perdu"><div class="pcat">${CAT_SVG}</div><h1>${seg(T('This page didn’t load.','这一页没能加载出来。'))}</h1><p class="cdek">${seg(T('The connection may have dropped. Please try again.','网络可能开了小差，请再试一次。'))}</p><a class="pback" href="${esc(location.hash)}">${seg(T('Try again','再试一次'))}</a></article>`;
  main.querySelector('.pback').onclick=e=>{e.preventDefault();route()};
}
/* Through My Lens, hung as an exhibition. The chapter is the lobby: one room per series,
   each shown by its cover with a wall label. A room is a sequenced hang (varied scale and
   placement, museum labels beside the work), a contact sheet in a vitrine, and a viewer. */
const LENS_HANG=['hero','right','left','pair','small','wide','pair','right','small','left'];
const lensSrc=(x,n,w)=>`photos/lens/${x.slug}/${n}-${w}.webp`;
const lensImg=(x,im,sizes,lazy=1)=>`<img ${lazy?'loading="lazy" ':''}decoding="async" src="${lensSrc(x,im.n,960)}" srcset="${lensSrc(x,im.n,960)} 960w, ${lensSrc(x,im.n,2000)} 2000w" sizes="${sizes}" width="${im.w}" height="${im.h}" alt="${esc(im.alt)}">`;
const lensExp=im=>{const p=(im.x||'').split(' · ');return p.length>2?[`${p[0]}, ${p[1]}`,p.slice(2).join(', ')]:[im.x||'','']};
function lensStrip(x){
  const fr=x.images.map((im,i)=>`<button type="button" class="fr" data-photo="${i}" aria-label="${T('Open frame '+(i+1),'查看第 '+(i+1)+' 帧')}"><span class="fx">${lensImg(x,im,'180px')}</span><i>${i+1}<b>▸</b>${i+1}A</i></button>`).join('');
  return `<div class="strip" style="--n:${x.images.length}"><span class="edge" aria-hidden="true">SYL ${esc(x.slug.toUpperCase())} ${esc(x.date||'')}</span><div class="strip-in">${fr}</div></div>`;
}
function lensWork(x,i,cls){const im=x.images[i];return `<figure class="work ${cls}${im.h>im.w?' tall':''}"><button type="button" data-photo="${i}" aria-label="${T('View plate','查看第')} ${i+1}${T('',' 幅')}">${lensImg(x,im,cls==='hero'||cls==='wide'?'(max-width:700px) 100vw, 1200px':'(max-width:700px) 100vw, 760px')}</button></figure>`}
function lensHang(x){
  const H=x.hang||LENS_HANG,N=x.images.length,out=[];let i=0,k=0;
  while(i<N){let h=i===0?'hero':H[k++%H.length];if(h==='hero'&&i>0)h='wide';
    if(h==='pair'&&i+1<N){out.push(`<div class="bay pair dev">${lensWork(x,i,'pa')}${lensWork(x,i+1,'pb')}</div>`);i+=2}
    else{out.push(`<div class="bay dev ${h==='pair'?'wide':h}">${lensWork(x,i,h==='pair'?'wide':h)}</div>`);i++}}
  return out.join('');
}
function bookLens(slug){
  const ME=(k,a,sz)=>`<img loading="lazy" decoding="async" src="photos/lens/me/${k}-640.webp" srcset="photos/lens/me/${k}-640.webp 640w, photos/lens/me/${k}-1400.webp 1400w" sizes="${sz}" alt="${a}">`;
  if(slug==='obscura'){
    chapter('lens',{title:'Obscura',dek:T('Artist statement · 2027 WACsmash','创作理念 · 2027 WACsmash'),back:['#/lens',T('Through My Lens','摄影')],body:`<article class="lens-read dev" lang="en">${SITE.lensStatement||''}</article><p class="lens-back dev"><a href="#/lens">← ${T('Back to the photographs','回到摄影')}</a></p>${endcat}`});return;
  }
  if(slug){
    const x=SITE.photos.find(s=>s.slug===slug);if(!x)return bookNotFound();
    const cr=x.credit?(x.credit.u?`<a href="${esc(x.credit.u)}" target="_blank" rel="noopener">${esc(x.credit.t)}</a>`:esc(T(x.credit.t,x.credit.tZh||x.credit.t))):'',dl=[esc([x.date,x.place].filter(Boolean).join(' · ')),cr].filter(Boolean).join(' · ');
    chapter('lens',{title:T(x.title,x.titleZh),dekHtml:dl?`<p class="cdek dev s-dek">${dl}</p>`:' ',sub:SITE.photos.indexOf(x)+1,back:['#/lens',T('Through My Lens','摄影')],body:`<div class="hang">${lensHang(x)}</div>
      <div class="vitrine dev">${lensStrip(x)}</div>${endcat}
      ${lensDialog(x)}`});
    lensViewer(x);return;
  }
  const P=SITE.photos;
  const clusters=P.map((x,r)=>{const L=lensCluster(x,r),n=x.images.length,href=`#/lens/${esc(x.slug)}`;
    const prints=L.items.map(o=>{const im=x.images[o.i];return `<a class="print" href="${href}" tabindex="-1" style="--x:${o.d.x}%;--y:${o.d.y}%;--w:${o.d.w}%;--mx:${o.m.x}%;--my:${o.m.y}%;--mw:${o.m.w}%;--dl:${o.dl}s">${lensImg(x,im,'(max-width:700px) 40vw, 220px',0)}</a>`}).join('');
    const meta=[x.date,x.place].filter(Boolean).join(' · ');
    return `<section class="cluster dev" id="s-${esc(x.slug)}" style="--ar:${L.d.ar};--mar:${L.m.ar};--cy:${L.d.cy}%;--mcy:${L.m.cy}%">${prints}<a class="c-label" href="${href}"><span class="c-t${T(x.title,x.titleZh).length<=24?' one':''}">${esc(T(x.title,x.titleZh))}</span>${meta?`<span class="c-m">${esc(meta)}</span>`:''}${x.credit?`<span class="c-m c-cr">${esc(T(x.credit.t,x.credit.tZh||x.credit.t))}</span>`:''}<span class="c-n">${T(n+' photographs',n+' 张')}</span></a></section>`}).join('');
  const lo=SITE.lensLoose?.images?.length?SITE.lensLoose:null;
  const loose=lo?`<section class="loose" id="s-loose" aria-label="${T('Untitled','无题')}">${lo.images.map((im,i)=>`<button type="button" class="lp dev" data-photo="${i}" style="--ar:${(im.w/im.h).toFixed(3)}">${lensImg(lo,im,'(max-width:700px) 50vw, 400px')}</button>`).join('')}</section>`:'';
  const marks=[...P.map(x=>['s-'+x.slug,T(x.title,x.titleZh)]),...(lo?[['s-loose',T('Untitled','无题')]]:[])];
  const intro=!lensSeen;lensSeen=true;
  chapter('lens',{title:T('My Intimate Other Eye','我亲密的另一只眼睛'),dek:"See u in Syl's lens",body:`<div class="eye-row dev"><div class="lens-intro">${T(`<p>The lens has always been my closest friend.<br>I sometimes leave home without a handbag, a coat, even a credit card, but never without at least one camera. I shoot digital more often, yet I love film more: developing and scanning a roll feels like opening a private tin of canned memories. I am the nostalgic type, devoted to things vintage and old-school. Fashion portraits and event photography are my side quests; street photography is how I observe the world and engage with it.<br>In January 2027, before I graduate, I will show my photographs for the first time as a Virtual Artist at UCLA’s <a href="https://www.instagram.com/wacsmash" target="_blank" rel="noopener">2027 WACsmash</a> exhibition “Obscura”, and I don’t think it will be the last time. If you are curious, you can read the artist statement <a class="lens-more" href="#/lens/obscura">here</a>. I believe anyone who wants to express something and keeps making work is already a creator, no training required.</p>`,`<p>镜头一直是我最亲密的朋友。<br>出门时我偶尔忘记带手袋，外套，甚至信用卡，但不会忘记携带至少一部相机。我较频繁地使用数码，但更加喜欢胶片，冲扫时如同启封一听私密的记忆罐头——我是很念旧的类型，执着于复古和老派的东西。时尚人像与活动摄影是我的支线副业，人文扫街是我观察世界并与之交互的方式。<br>2027年1月，我会在毕业前以 Virtual Artist 的身份在 UCLA 的 <a href="https://www.instagram.com/wacsmash" target="_blank" rel="noopener">2027 WACsmash</a> 展览“Obscura”上进行我的第一次摄影作品展出尝试，我想这不会是最后一次。如果对此感兴趣可以在<a class="lens-more" href="#/lens/obscura">此处</a>查看创作理念，我相信所有拥有表达意愿并坚持输出的人都已经是一位创作者，无需任何训练。</p>`)}</div>
    <figure class="eye-lead">${ME('wink',T('Sylvia winking behind a compact film camera','Sylvia 举着胶片相机眨眼'),'(max-width:700px) 40vw, 260px')}</figure>
    <p class="eye-cap">${T('I am more at home taking the picture than being in it.<br>I like observing, composing and capturing.','比起被拍摄，我更习惯做拍摄者。<br>喜欢观测、构建与捕获。')}</p></div>
    <div class="clusters" aria-label="${T('Series','系列')}">${clusters}</div>${loose}<div class="ab-playlist lens-pl dev" aria-label="Playlist">${LENS_TRACKS.map(id=>`<iframe title="Spotify" data-src="https://open.spotify.com/embed/track/${id}?utm_source=generator&amp;theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`).join('')}</div>${endcat}
    <nav class="bars" aria-label="${T('Sections','板块')}">${marks.map(([id,l])=>`<button type="button" data-go="${id}" aria-label="${esc(l)}"><i></i></button>`).join('')}</nav>${lo?lensDialog(lo):''}`});
  if(lo){lensViewer(lo);lensRows()}
  lensBars();
  main.querySelectorAll('.eye-row .lens-intro,.eye-row .eye-cap').forEach(segDom);
  if(intro)lensShutter();
}
/* The camera wakes: a sensor frame lights, a readout line sweeps it, the shutter curtains part,
   and only then does the page develop, slowly. Plays once per visit. */
var lensSeen=false;
const LENS_TRACKS=['0jJMtodsNsGaQQZsn4PD8n','0tGWcbplNiSkw8RxhMPuMJ','15MUF6KnRsUQcvD43tZUVx'];
function lensShutter(){
  const art=main.querySelector('.book');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  art.classList.add('hold');
  const o=document.createElement('div');o.className='cmos';o.setAttribute('aria-hidden','true');
  o.innerHTML='<i class="cu t"></i><i class="cu b"></i><b class="sensor"><s></s></b><em class="cm-line">'+T('Press the shutter, or blink.','按下快门，或眨眨眼睛。')+'</em>';
  document.body.appendChild(o);
  o.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('go')));
  setTimeout(()=>{art.classList.remove('hold');art.classList.add('unfold')},2950);
  setTimeout(()=>o.remove(),4100);
}
/* Each series hangs like prints pinned to a gallery wall: mixed orientations, all square to the wall,
   packed loosely around the title card. Layout is seeded by the series so it never shuffles. */
function lensCluster(x,r){
  const imgs=x.images.slice(0,9);
  let seed=[...x.slug].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7+r);
  const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
  function pack(o){
    const placed=[],c={x:50-o.cw/2,y:-o.ch/2,w:o.cw,h:o.ch};
    const hit=(a,b)=>a.x<b.x+b.w+o.g&&b.x<a.x+a.w+o.g&&a.y<b.y+b.h+o.g&&b.y<a.y+a.h+o.g;
    imgs.forEach((im,i)=>{
      const tall=im.h>im.w,w=tall?o.pw[0]+rnd()*o.pw[1]:o.lw[0]+rnd()*o.lw[1],h=w*im.h/im.w;
      let best=null,bs=1e9;
      for(let k=0;k<900;k++){
        const b={x:rnd()*(100-w),y:(rnd()-.5)*o.span-h/2,w,h};
        if(hit(b,c)||placed.some(p=>hit(b,p)))continue;
        const dx=(b.x+w/2-50)/o.sx,dy=(b.y+h/2)/o.sy,s=Math.hypot(dx,dy)+rnd()*o.j;
        if(s<bs){bs=s;best=b}
      }
      if(best)placed.push({...best,i});
    });
    const all=[...placed,c],y0=Math.min(...all.map(p=>p.y)),y1=Math.max(...all.map(p=>p.y+p.h)),H=y1-y0;
    return {ar:(100/H).toFixed(4),cy:((-y0)/H*100).toFixed(2),
      items:placed.map(p=>({i:p.i,x:p.x.toFixed(2),y:((p.y-y0)/H*100).toFixed(2),w:p.w.toFixed(2),cx:p.x+p.w/2-50,cy:p.y+p.h/2}))};
  }
  const d=pack({cw:46,ch:27,g:2.6,pw:[18,4],lw:[26,6],span:120,sx:1,sy:1,j:3});
  const m=d;
  const mi=new Map(m.items.map(p=>[p.i,p]));
  const items=d.items.filter(p=>mi.has(p.i)).map(p=>({i:p.i,d:p,m:mi.get(p.i),dl:(.15+Math.hypot(p.cx,p.cy*1.4)/40).toFixed(2)}));
  return {d,m,items};
}
function lensDialog(x){return `<dialog class="lv" aria-label="${T('Photograph viewer','照片查看器')}"><div class="lv-f"><img alt=""></div><button class="lv-p" data-prev aria-label="${T('Previous','上一张')}"><span>‹</span></button><button class="lv-n" data-next aria-label="${T('Next','下一张')}"><span>›</span></button><div class="lv-hud"><span class="lv-t">${esc(T(x.title,x.titleZh))}</span><span class="lv-c"></span><span class="lv-x"></span></div><button class="lv-close" data-close aria-label="${T('Close','关闭')}">×</button></dialog>`}
/* Outline on the left edge, like a document's: one short bar per section, the one in view is lit. */
/* Untitled wall: rows run the full width; each row holds the same count and its prints share one height. */
function lensRows(){
  const box=main.querySelector('.loose');if(!box)return;const items=[...box.querySelectorAll('.lp')];let last=0;
  const lay=()=>{if(!box.isConnected){removeEventListener('resize',lay);return}
    const w=box.clientWidth,per=w<520?2:w<900?3:w<1300?4:w<1800?5:6;if(per===last)return;last=per;
    const rows=Math.ceil(items.length/per),base=Math.floor(items.length/rows),extra=items.length%rows;let k=0;
    box.replaceChildren(...Array.from({length:rows},(_,r)=>{const d=document.createElement('div');d.className='lrow';d.append(...items.slice(k,k+=base+(r<extra?1:0)));return d}))};
  addEventListener('resize',lay);lay();
}
function lensBars(){
  const bars=[...main.querySelectorAll('.bars [data-go]')],secs=bars.map(b=>document.getElementById(b.dataset.go)),nav=main.querySelector('.bars');if(!nav)return;
  const sm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  bars.forEach((b,i)=>b.onclick=()=>{const t=secs[i];if(!t)return;scrollTo({top:t.getBoundingClientRect().top+scrollY-110,behavior:sm?'auto':'smooth'})});
  const tick=()=>{if(!nav.isConnected){removeEventListener('scroll',tick);return}
    const mid=innerHeight*.45;let k=-1;secs.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<mid)k=i});
    bars.forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-current',i===k?'true':'false')})};
  addEventListener('scroll',tick,{passive:true});tick();
}
function lensViewer(x){
  const d=main.querySelector('.lv'),img=d.querySelector('img'),N=x.images.length;let i=0,trigger,sx=null;
  const pre=n=>{const im=x.images[(n+N)%N];new Image().src=lensSrc(x,im.n,2000)};
  /* the print already on the page shows at once; the large file replaces it when it arrives, and if it never does the print stays */
  function set(n){i=(n+N)%N;const im=x.images[i],big=new Image(),at=i,show=()=>img.classList.add('in');
    img.classList.remove('in');img.alt=im.alt;img.onload=img.onerror=show;img.src=lensSrc(x,im.n,960);
    const k=2000/Math.max(im.w,im.h);img.width=Math.round(im.w*k);img.height=Math.round(im.h*k);
    big.onload=()=>{if(i===at)img.src=big.src};big.src=lensSrc(x,im.n,2000);
    if(img.complete)show();d.querySelector('.lv-c').textContent=`${i+1} / ${N}`;pre(i+1);pre(i-1)}
  main.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{trigger=b;set(+b.dataset.photo);d.showModal();window.SylviaCursor?.host(d);document.documentElement.classList.add('lv-open')}));
  d.querySelector('[data-prev]').onclick=()=>set(i-1);d.querySelector('[data-next]').onclick=()=>set(i+1);d.querySelector('[data-close]').onclick=()=>d.close();
  d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')set(i-1);if(e.key==='ArrowRight')set(i+1)});
  d.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  d.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)set(dx<0?i+1:i-1);sx=null});
  d.addEventListener('close',()=>{document.documentElement.classList.remove('lv-open');window.SylviaCursor?.host(null);trigger?.focus()});
}
function bookCuriosities(){
  const soon=T('Notes in the making.','旁注整理中。'); // the placeholder line, until the first notes go in
  chapter('curiosities',{body:`<p class="mg-soon dev">${seg(soon)}</p>`});
}
function bookConnect(){
  const rows=[{a:T('Email','邮箱'),b:SITE.email,href:'mailto:'+SITE.email},{a:'LinkedIn',b:'linkedin.com/in/sylvialiu030',href:SITE.linkedin,ext:1}];
  if(SITE.instagram)rows.push({a:'Instagram',b:'@'+SITE.instagram,href:`https://www.instagram.com/${encodeURIComponent(SITE.instagram)}/`,ext:1});
  const note=T('Visits to this site are logged, with IP\u00a0address and approximate location. Only Sylvia sees the log, and each entry is deleted after 90\u00a0days.','本站会记录访问，包括 IP\u00a0地址和大致位置。记录只有 Sylvia 能看到，满 90\u00a0天即删除。');
  chapter('connect',{title:T('All the waters of the world meet again.','全世界的水都会重逢。'),dekHtml:'<span hidden></span>',body:`<div class="col">${leaders(rows)}${endcat}<p class="log-note dev">${seg(note)}</p></div>`});
}
function bookNotFound(){
  bookNight();
  main.innerHTML=`<article class="book perdu"><div class="pcat">${CAT_SVG}</div><p class="cno">CDIV</p><h1>${seg(T('This frame didn’t develop.','这一帧没有显影。'))}</h1><p class="cdek">${seg(T('The page you were looking for has wandered off — like a cat.','你要找的页面，像猫一样溜走了。'))}</p><a class="pback" href="#/">← <span lang="en">${HOME_LINK}</span></a></article>`;
}

const NAVZ={'#/work':'工作','#/music':'音乐','#/lens':'镜头','#/connect':'联系'};
function paintLang(){const zh=SL_LANG()==='zh';fillMenu();
  document.querySelectorAll('.lang-switch [data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lang===SL_LANG())));
  document.querySelectorAll('.topnav a').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=zh?(NAVZ[x.getAttribute('href')]||x.dataset.en):x.dataset.en});
  document.querySelectorAll('.footer .fl a').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=zh&&x.dataset.en==='Email'?'邮箱':x.dataset.en})}
document.querySelectorAll('.lang-switch [data-lang]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.lang===SL_LANG())return;const y=scrollY;setSiteLang(b.dataset.lang);paintLang();route(false);requestAnimationFrame(()=>scrollTo(0,y))}));
paintLang();

/* ——— Easter egg: Felis, the lost cat constellation ———
   A few ordinary-looking stars in the empty north-east of the map. As the pointer comes near, the reticle
   locks on, lines draw between the stars and the cat appears, with its name. A click opens its story. */
const CAT_D=document.querySelector('.mark.logo path')?.getAttribute('d')||'';
function felisMarkup(){
  return `<div class="felis" id="felis"><button class="felis-hit" type="button" aria-label="Felis, a lost constellation. Open its story." aria-haspopup="dialog">
    <svg class="felis-art" viewBox="118 124 350 786" aria-hidden="true"><defs>
      <pattern id="felis-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="9" stroke="#e6e9f2" stroke-width="1.4"/></pattern>
      <clipPath id="felis-clip"><path d="${CAT_D}"/></clipPath></defs>
      <g class="felis-cat"><rect x="118" y="124" width="350" height="786" fill="url(#felis-hatch)" clip-path="url(#felis-clip)" opacity=".38"/><path d="${CAT_D}" fill="none" stroke="#e6e9f2" stroke-width="3"/></g>
      <polyline class="felis-lines" fill="none" stroke="#e6e9f2" stroke-width="2.2" stroke-dasharray="7 9"/>
      <g class="felis-stars"></g></svg></button>
    <div class="felis-name" aria-hidden="true"><em>Felis</em><small>${T('Felis · Lalande, 1799 · a lost constellation','Felis 猫座 · 拉朗德，1799 · 失落的星座')}</small></div>
    <div class="felis-card" role="dialog" aria-label="Felis, the lost cat constellation" hidden>
      <button class="felis-x" type="button" aria-label="Close">×</button>
      <p class="fc-k"><a href="https://en.wikipedia.org/wiki/Felis_(constellation)" target="_blank" rel="noopener noreferrer" title="Felis on Wikipedia">Felis</a> · <span>${T('the Cat','猫座')}</span></p>
      ${T('<p>Felis was created in 1799 by the French astronomer Jérôme Lalande. Two years later, Johann Elert Bode drew it into his great star atlas, <i>Uranographia</i> (1801).</p>','<p>猫座由法国天文学家热罗姆·拉朗德在 1799 年创立。两年后的 1801 年，约翰·埃勒特·波得将其画进了自己的星图巨著《Uranographia》。</p>')}
      <p>${T('Lalande loved cats dearly. The sky held two lions and a lynx, yet not a single cat, and this he regretted. So he gave the cat a constellation of its own.','拉朗德喜欢猫，非常。天上有两头狮子和一只猞猁，却没有一只猫，他对此感到遗憾。于是，他为猫创造了一个属于它自己的星座。')}</p>
      <div class="fc-note-wrap"><svg class="fc-arrow" viewBox="0 0 70 54" aria-hidden="true"><path d="M62 50 C 40 52, 18 44, 22 28 C 25 16, 40 16, 38 27 C 36 36, 20 34, 10 12"/><path d="M5 18 L10 11 L16 17"/></svg><p class="fc-note">${T('Syl: I share his regret. :(','Syl：我对此也很遗憾。:(')}</p></div>
      <p>${T('It never found a lasting place among the official constellations, and by the end of the nineteenth century it had faded from star charts, a lost constellation.','它始终没能在正式星座中站稳脚跟。至十九世纪末，它已从星图中被隐去，成了一个失落的星座。')}</p>
    </div></div>`;
}
let felisOff=null;   // ends the last drawing's listeners
function initFelis(view){
  felisOff?.abort();felisOff=new AbortController();const signal=felisOff.signal;
  const box=view.querySelector('#felis');if(!box)return;
  const svg=box.querySelector('.felis-art'),path=svg.querySelector('.felis-cat path'),line=svg.querySelector('.felis-lines'),sg=svg.querySelector('.felis-stars');
  const card=box.querySelector('.felis-card'),hit=box.querySelector('.felis-hit');
  // place the stars on the cat's own outline, so the constellation really draws the logo
  const L=path.getTotalLength(),picks=[0.02,0.1,0.19,0.3,0.42,0.53,0.64,0.76,0.88];
  const pts=picks.map(f=>path.getPointAtLength(f*L));
  line.setAttribute('points',pts.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
  sg.innerHTML=pts.map((p,i)=>`<circle cx="${p.x}" cy="${p.y}" r="${i%3?7:10}" class="fs-glow"/><circle cx="${p.x}" cy="${p.y}" r="${i%3?3:4.4}" class="fs"/>`).join('');
  let p=0,target=0,raf=0,open=false;
  const center=()=>{const r=svg.getBoundingClientRect();return {x:r.left+r.width*.6,y:r.top+r.height*.46,r:Math.max(r.width,r.height)}};
  function step(){p+=(target-p)*0.08;if(Math.abs(target-p)<0.002)p=target;box.style.setProperty('--fp',p.toFixed(3));
    if(p!==target)raf=requestAnimationFrame(step);else raf=0}
  function set(t){target=t;if(!raf)raf=requestAnimationFrame(step)}
  function onMove(e){if(open||!box.isConnected)return;const c=center(),d=Math.hypot(e.clientX-c.x,e.clientY-c.y);
    const near=1-Math.min(1,Math.max(0,(d-c.r*0.35)/(c.r*0.9)));   // 0 far … 1 right over it
    const was=target>0.25;set(near);if(near>0.25&&!was)window.SylviaSound?.hover('felis');window.SylviaCursor?.lock(near>0.25?{x:c.x,y:c.y}:null)}
  addEventListener('pointermove',onMove,{passive:true,signal});
  function show(v){open=v;card.hidden=!v;box.classList.toggle('open',v);hit.setAttribute('aria-expanded',String(v));if(v){set(1);window.SylviaCursor?.lock(null);card.querySelector('.felis-x').focus()}else hit.focus()}
  hit.addEventListener('click',()=>show(!open));
  card.querySelector('.felis-x').addEventListener('click',()=>show(false));
  card.addEventListener('pointerdown',e=>e.stopPropagation());
  document.addEventListener('keydown',e=>{if(open&&box.isConnected&&e.key==='Escape')show(false)},{signal});
  document.addEventListener('pointerdown',e=>{if(open&&box.isConnected&&!box.contains(e.target))show(false)},{signal});
}

window.addEventListener('hashchange',()=>route());
// Normal links and keyboard activation work without interception; only mouse clicks on map nodes receive a short transition.
main.addEventListener('click',e=>{const a=e.target.closest('.node');if(!a||motionOff||e.detail===0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();if(pending)return;document.body.classList.add('navigating');if(window.Universe){pending=1;window.Universe.flyTo(a.dataset.id,()=>{pending=null;location.hash=a.getAttribute('href')});return}pending=setTimeout(()=>{pending=null;location.hash=a.getAttribute('href')},300)});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'})});
route(false);

/* darkroom exposure timer: time spent on the site, shown like an enlarger timer */
(()=>{const t0=Date.now(),pad=n=>String(n).padStart(2,'0');setInterval(()=>{const el=document.querySelector('.exposure time');if(!el)return;const s=Math.floor((Date.now()-t0)/1000);el.textContent=`${pad(Math.floor(s/3600))}:${pad(Math.floor(s/60)%60)}:${pad(s%60)}`},1000)})();

/* Connect page: a water ripple wherever you click */
addEventListener('pointerdown',e=>{
  if(e.button!==0||!/^#\/?connect\b/.test(location.hash)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(e.target instanceof Element&&e.target.closest('a,button,.lang-switch'))return;
  const r=document.createElement('span');r.className='ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
  r.innerHTML='<i></i><i></i><i></i>';document.body.appendChild(r);setTimeout(()=>r.remove(),2600);
},{passive:true});

/* Spotify embeds: only load them once Spotify answers. Where it is blocked (mainland China, some school
   and office networks) the playlist is removed instead of leaving empty error boxes on the page. */
let spotifyOK=null;
function spotifyReachable(){if(!spotifyOK)spotifyOK=new Promise(res=>{if(!window.fetch||!window.AbortController)return res(true);const c=new AbortController(),t=setTimeout(()=>{c.abort();res(false)},5000);fetch('https://open.spotify.com/favicon.ico',{mode:'no-cors',cache:'no-store',signal:c.signal}).then(()=>{clearTimeout(t);res(true)},()=>{clearTimeout(t);res(false)})});return spotifyOK}
function wakeSpotify(){const f=document.querySelectorAll('iframe[data-src]');if(!f.length)return;spotifyReachable().then(ok=>document.querySelectorAll('iframe[data-src]').forEach(el=>{if(ok){el.src=el.dataset.src;el.removeAttribute('data-src')}else{const box=el.closest('.ab-playlist');if(box)box.remove();else el.remove()}}))}
new MutationObserver(wakeSpotify).observe(document.getElementById('main'),{childList:true,subtree:true});wakeSpotify();
