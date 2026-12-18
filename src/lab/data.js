/* Prototype data. Series 1 is real; 2 to 4 are placeholders until the photos arrive. */
const J=[['GR IV, 28mm','f/2.8, 1/2500, ISO 250'],['GR IV, 28mm','f/2.8, 1/1250, ISO 320'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['GR IV, 28mm','f/2.8, 1/1250, ISO 320'],['GR IV, 28mm','f/2.8, 1/2500, ISO 100'],['GR IV, 28mm','f/2.8, 1/2500, ISO 125'],['X-T5, 24mm','f/5.6, 1/500, ISO 160'],['X-T5, 24mm','f/5.6, 1/950, ISO 160'],['X-T5, 25mm','f/5.6, 1/420, ISO 160']];
const LAB=[
 {id:'la-march',title:'We Are All Jacky',zh:'我们都是 Jacky',meta:'Los Angeles, 12.12.2026',kind:'人文扫街',
  imgs:J.map((x,i)=>{const n=String(i+1).padStart(2,'0');return{s:`../photos/lens/la-march/${n}-960.webp`,l:`../photos/lens/la-march/${n}-2000.webp`,tall:i===3,cam:x[0],exp:x[1]}})},
 {id:'garden',title:'Aloeswood Incense: The First Brazier',zh:'第一炉香',meta:'2.23.2025',kind:'人像',imgs:Array.from({length:12},(_,i)=>{const n=String(i+1).padStart(2,'0');return{s:`../photos/lens/garden/${n}-960.webp`,l:`../photos/lens/garden/${n}-2000.webp`,tall:![1,2,3,4,8].includes(i),cam:i==8?'X-T5, 83mm':i==9?'GR II, 28mm':'',exp:i==8?'f/22, 1/125, ISO 12800':i==9?'f/2.8, 1/80, ISO 100':''}})},
 {id:'fashion',title:'Fashion',zh:'时尚',meta:'待放',kind:'时尚',ph:'#3a2f2c',n:12},
 {id:'film',title:'Film',zh:'胶片',meta:'待放',kind:'胶片',ph:'#2c3236',n:14}
];
LAB.forEach(s=>{if(s.ph)s.imgs=Array.from({length:s.n},(_,i)=>({ph:s.ph,tall:i%4===1,cam:'',exp:''}))});
const pic=(im,big)=>im.ph?`<span class="ph" style="--ph:${im.ph}"></span>`:`<img src="${big?im.l:im.s}" alt="" draggable="false" loading="lazy">`;
