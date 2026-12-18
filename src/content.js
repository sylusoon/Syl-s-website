/* Editable content. Only approved facts and explicit draft placeholders. */
const SITE = {
  name:'Sylvia Liu', email:'sylvialiu030@g.ucla.edu', linkedin:'https://www.linkedin.com/in/sylvialiu030/', instagram:'sylusoon',
  // Add an approved image URL to previewAsset to bring photography into the map.
  sections:[
    {id:'about',label:'About',hover:'README.md',num:'01',subtitle:'Always iterating, version by version.',role:'North star',desktop:[49,47],mobile:[49,42],size:1.25,relations:['work','music','lens','curiosities','connect']},
    {id:'work',label:'Selected Work',num:'02',subtitle:'Understanding how value is created.',role:'Build / understand',desktop:[75,19],mobile:[75,13],size:1,relations:['about','music']},
    {id:'music',label:'Music',num:'03',subtitle:'Ways of singing.',role:'A Cappella & More',desktop:[81,60],mobile:[77,57],size:.96,relations:['about','work','lens']},
    {id:'lens',label:'Through My Lens',num:'04',subtitle:'Ways of seeing.',role:'Observe / feel',desktop:[23,70],mobile:[25,67],size:1.03,relations:['about','curiosities','music']},
    {id:'curiosities',label:'Curiosities',num:'05',subtitle:'Still unfolding.',role:'Uncharted',desktop:[20,24],mobile:[22,17],size:.79,relations:['about','lens'],status:'placeholder'},
    {id:'connect',label:'Connect',num:'06',subtitle:'All the waters of the world meet again.',role:'At your leisure',desktop:[58,85],mobile:[55,91],size:.72,relations:['about']}
  ],
  about:{intro:'Between reason and imagination.', paragraphs:["Born in China and raised between Beijing’s towering steel forests and Inner Mongolia’s boundless grasslands. The vast horizons of the prairie taught me to explore outward, while the city’s vertical landscape inspired me to reach upward.","My journey has taken me from mainland China to Hong Kong, Ohio, North Carolina, Ann Arbor, and California. Currently based in Los Angeles, I remain open to wherever opportunity calls.","I began with marketing, exploring the intersection of art and commerce. Over time, I came to realize that a major need not define a career, and that the role of marketing in commercial decisions varies across industries. I continue to seek work that brings analytical rigor and creative imagination together.","I value genuine human connection, curiosity about the world, and the courage to take thoughtful risks. Working backward from my ultimate goal, I hope to leave a creative and meaningful impact on the world."]},
  journey:[{place:'Hong Kong',when:'Years to add',text:'School or company, and what I did there. To be added.',side:'r'},{place:'Ohio',when:'Years to add',text:'To be added.',side:'l'},{place:'North Carolina',when:'Years to add',text:'To be added.',side:'r'},{place:'Ann Arbor, Michigan',when:'Years to add',text:'To be added.',side:'l'}],
  work:[{group:'intern',slug:'tiktok',title:'TikTok US LIVE Gaming',category:'Product & growth',status:'Details forthcoming'},{group:'intern',slug:'ey-parthenon',title:'EY-Parthenon',category:'Strategy & research',status:'Case pending review'},{group:'own',slug:'venture',title:'Independent venture',category:'Entrepreneurship',status:'Case pending review'},{group:'own',slug:'other',title:'Other selected experiences',category:'Product / commerce',status:'Selection pending'}],
  // Photo series, newest roll first. Images live in photos/lens/<slug>/NN-960.webp and NN-2000.webp.
  // {slug,date,place,placeZh,tags:[street|fashion|film|digital|portrait|travel],cover,title,titleZh,dek,dekZh,intro,introZh,gear,images:[{n,x:'exposure',w,h,alt}]}. No borrowed art.
  photos:[{slug:'la-march',date:'12.12.2026',place:'Los Angeles',placeZh:'洛杉矶',tags:['street','digital'],cover:2,title:'We Are All Jacky',titleZh:'我们都是 Jacky',dek:'Street photography · Los Angeles · 12.12.2026',dekZh:'扫街 · 洛杉矶 · 12.12.2026',intro:'On 12.12.2026 I joined the march in Los Angeles for Jacky Liang, and photographed the street as it moved.',introZh:'12.12.2026，我参与了洛杉矶为 Jacky Liang 发起的游行，一路走，一路扫街。',gear:'Ricoh GR IV · Fujifilm X-T5',images:[
    {n:'01',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 250',w:960,h:640,alt:"Marchers pressed together with signs raised, a small child carried at the front."},
    {n:'02',x:'GR IV · 28mm · f/2.8 · 1/1250 · ISO 320',w:960,h:640,alt:"Demonstrators line a ledge with signs reading “United against Asian violence” and “We need holistic solutions, not racist scapegoating.”"},
    {n:'03',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"A man lifts a sign over the crowd: “We are Jacky. No violence.”"},
    {n:'04',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:640,h:960,alt:"A man in red holds a sign: “Hold criminals accountable. We deserve safe communities.”"},
    {n:'05',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"A crowd under a clear sky, signs reading “We are all Jacky” and “Asian lives matter.”"},
    {n:'06',x:'GR IV · 28mm · f/2.8 · 1/1250 · ISO 320',w:960,h:640,alt:"A man holds a sign high among the trees and towers downtown."},
    {n:'07',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 100',w:960,h:640,alt:"An American flag flies over the crowd, Los Angeles City Hall behind it."},
    {n:'08',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"Signs reading “Community safety for all” and “Justice for Jacky” rise over the crowd."},
    {n:'09',x:'X-T5 · 24mm · f/5.6 · 1/500 · ISO 160',w:960,h:640,alt:"A “Stop Asian hate” sign among American flags."},
    {n:'10',x:'X-T5 · 24mm · f/5.6 · 1/950 · ISO 160',w:960,h:640,alt:"A raised fist against the sky, City Hall in the distance."},
    {n:'11',x:'X-T5 · 25mm · f/5.6 · 1/420 · ISO 160',w:960,h:640,alt:"A handwritten sign about mercy and cruelty, held up near City Hall."}]}],
  soula:{footnote:'Ways of seeing. Ways of singing.',headline:'210,000',metric:'Social media audience in one year.',sections:[{title:'Growth & leadership',text:'The story behind the growth, creative decisions and team-building is to be added.'},{title:'Creative work',text:'Selected performances and recordings will appear here once approved.'},{title:'Community & partnerships',text:'Stories of collaboration and shared creation, to be added.'}]}
};
window.SITE = SITE;

/* ——— Language: English is the base; Chinese is a patch applied on top. ——— */
const SITE_ZH={
  sections:[
    {label:'关于 Sylvia',subtitle:'版本持续迭代中。',role:'北极星'},
    {label:'工作与实践',subtitle:'理解价值如何被创造。',role:'构建 / 理解'},
    {label:'音乐',subtitle:'歌唱的方式。',role:'A Cappella 及其他'},
    {label:'摄影',subtitle:'观看的方式。',role:'观察 / 感受'},
    {label:'好奇',subtitle:'仍在展开。',role:'未知之境'},
    {label:'联系方式',subtitle:'全世界的水都会重逢。',role:'随时静候'}],
  about:{intro:'在理性与想象之间。',paragraphs:[
    '生于中国，成长在北京林立的钢铁森林与内蒙古辽阔的草原之间。草原无边的地平线教会我向外探索，城市垂直的天际线则让我想要向上生长。',
    '我的旅程从中国大陆出发，途经香港、俄亥俄、北卡罗来纳、安娜堡，一路来到加州。如今我住在洛杉矶，也愿意去往任何机会召唤的地方。',
    '我从市场营销起步，探索艺术与商业的交汇处。渐渐地我意识到，专业并不定义一个人的职业，而市场营销在商业决策中的分量也因行业而异。我一直在寻找能把分析的严谨与创意的想象结合起来的工作。',
    '我珍视真诚的人际连接、对世界的好奇，以及审慎冒险的勇气。从最终的目标倒推回来，我希望为这个世界留下有创造力、也有意义的影响。']},
  journey:[
    {place:'香港',when:'年份待补充',text:'学校或公司，以及我在那里做了什么。待补充。'},
    {place:'俄亥俄',when:'年份待补充',text:'待补充。'},
    {place:'北卡罗来纳',when:'年份待补充',text:'待补充。'},
    {place:'密歇根 · 安娜堡',when:'年份待补充',text:'待补充。'}],
  work:[
    {title:'TikTok 美国直播游戏',category:'产品与增长',status:'详情即将补充'},
    {title:'EY-Parthenon 安永博智',category:'战略与研究',status:'案例待审阅'},
    {title:'独立创业项目',category:'创业',status:'案例待审阅'},
    {title:'其他精选经历',category:'产品 / 商业',status:'待筛选'}],
  soula:{footnote:'观看的方式，歌唱的方式。',metric:'一年内的社交媒体受众。',sections:[
    {title:'成长与领导力',text:'关于增长、创作决策与团队建设的故事，待补充。'},
    {title:'创作',text:'精选演出与录音将在确认后呈现。'},
    {title:'社群与合作',text:'关于协作与共同创作的故事，待补充。'}]}
};
(function(){
  const BASE=JSON.parse(JSON.stringify(SITE));
  const merge=(a,b)=>{if(b===undefined)return a;if(Array.isArray(a))return a.map((x,i)=>merge(x,b[i]));if(a&&typeof a==='object'){const o={...a};for(const k in b)o[k]=merge(a[k],b[k]);return o}return b};
  let lang='en';try{lang=localStorage.getItem('sl-lang')==='zh'?'zh':'en'}catch(e){}
  window.SL_LANG=()=>lang;
  window.T=(en,zh)=>lang==='zh'&&zh!=null?zh:en;
  window.setSiteLang=l=>{lang=l==='zh'?'zh':'en';try{localStorage.setItem('sl-lang',lang)}catch(e){}
    const src=JSON.parse(JSON.stringify(BASE));for(const k in src)SITE[k]=lang==='zh'?merge(src[k],SITE_ZH[k]):src[k];
    document.documentElement.lang=lang==='zh'?'zh-Hans':'en'};
  setSiteLang(lang);
})();
