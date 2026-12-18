/* Prototype data. Series 1 is real; 2 to 4 are placeholders until the photos arrive. */
const J=[['GR IV, 28mm','f/2.8, 1/2500, ISO 250'],['GR IV, 28mm','f/2.8, 1/1250, ISO 320'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/1250, ISO 320'],['GR IV, 28mm','f/2.8, 1/2500, ISO 100'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['X-T5, 24mm','f/5.6, 1/500, ISO 160'],['X-T5, 24mm','f/5.6, 1/950, ISO 160'],['X-T5, 25mm','f/5.6, 1/420, ISO 160']];
const LAB=[
 {id:'la-march',title:'We Are All Jacky',zh:'我们都是 Jacky',meta:'Los Angeles, 12.12.2026',kind:'人文扫街',
  imgs:J.map((x,i)=>{const n=String(i+1).padStart(2,'0');return{s:`../photos/lens/la-march/${n}-960.webp`,l:`../photos/lens/la-march/${n}-2000.webp`,tall:i===3,cam:x[0],exp:x[1]}})},
 {id:'fashion',title:'Fashion',zh:'时尚',meta:'待放',kind:'时尚',ph:'#3a2f2c',n:12},
 {id:'film',title:'Film',zh:'胶片',meta:'待放',kind:'胶片',ph:'#2c3236',n:14},
 {id:'portrait',title:'Portrait',zh:'人像',meta:'待放',kind:'人像',ph:'#33302a',n:10}
];
LAB.forEach(s=>{if(s.ph)s.imgs=Array.from({length:s.n},(_,i)=>({ph:s.ph,tall:i%4===1,cam:'',exp:''}))});
const pic=(im,big)=>im.ph?`<span class="ph" style="--ph:${im.ph}"></span>`:`<img src="${big?im.l:im.s}" alt="" draggable="false" loading="lazy">`;
