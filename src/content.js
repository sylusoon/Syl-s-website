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
  about:{intro:'Between reason and imagination.', paragraphs:["Born in China, I grew up between Beijing's towering steel jungle and the boundless grasslands of Inner Mongolia. The vast open plains gave me the courage to explore lateral boundaries and leap onto horseback; the city's vertical skyline sparked my curiosity to climb upward and dig deeper.", "My education began in mainland China. Four transfers, each with a perfect GPA, took me through Hong Kong, Ohio, North Carolina, and Ann Arbor before landing in California. I'm currently based in Los Angeles, and my future belongs to any corner of the world where opportunity calls.", "So far, my background has centered on product strategy, which I believe is where art meets commerce and inspiration takes shape. Curiosity and a hunger to learn drive me to move fast and pick up the playbooks of different industries through hands-on work. That's why my internships span consulting, fashion, luxury, digital products, consumer and retail, tech, manufacturing, media, and music. Behind all of these experiences, I can feel them honing the same core abilities: the initiative to solve problems, the decisiveness to make calls, empathy for markets and collaborators, the capacity for deep thinking, and the resilience that comes from believing I will get there.", "I love connecting with people and am convinced I can learn something from anyone. Yet solitude brings me just as much peace and joy. Music, photography, and writing have been my companions for years, and I enjoy creating professional-quality work in them as an amateur.", "Working backward from my end goal, I hope to do all I can to leave a meaningful mark on the world through creating. I treat my life as a product worth building over the long term, and I plan to set out on more adventures that give \"Sylvia Liu\" a compelling brand story, always exploring how to create both economic and social value. Starting from this very second."]},
  journey:[{place:'Hong Kong',when:'Freshman',text:'CUHK',side:'r'},{place:'Ohio',when:'Freshman',text:'OSU',side:'l'},{place:'North Carolina',when:'Sophomore',text:'UNC',side:'r'},{place:'Ann Arbor, Michigan',when:'Sophomore',text:'UMich',side:'l'}],
  work:[{group:'intern',slug:'tiktok',title:'TikTok US LIVE Gaming',category:'Product & growth',status:'Details forthcoming'},{group:'intern',slug:'ey-parthenon',title:'EY-Parthenon',category:'Strategy & research',status:'Case pending review'},{group:'own',slug:'venture',title:'Independent venture',category:'Entrepreneurship',status:'Case pending review'},{group:'own',slug:'other',title:'Other selected experiences',category:'Product / commerce',status:'Selection pending'}],
  // Photo series, newest roll first. Images live in photos/lens/<slug>/NN-960.webp and NN-2000.webp.
  // {slug,date,place,placeZh,tags:[street|fashion|film|digital|portrait|travel],cover,title,titleZh,dek,dekZh,intro,introZh,gear,images:[{n,zh:'中文标签',x:'exposure',w,h,alt}]}.
  // Optional hang:['hero','right','left','pair','small','wide',...] sets how each photo is hung on the series page. No borrowed art.
  /* Untitled photographs, hung together below the series and ordered by colour. Add {n,w,h,alt} in colour order. */
  lensLoose:{slug:'loose',title:'',titleZh:'',images:[
    {n:'01',w:4096,h:3072,alt:'Film strips hung against the light'},
    {n:'02',w:4352,h:3264,alt:'A gallery hung with red textiles'},
    {n:'03',w:4352,h:3264,alt:'A jewellery shop, a woman in a black dress'},
    {n:'04',w:3251,h:2508,alt:'A bookshop lit by tall arched windows'},
    {n:'05',w:4352,h:3264,alt:'A record shop, a woman browsing by the window'},
    {n:'06',w:2272,h:1496,alt:'An open kitchen counter at night'},
    {n:'07',w:2272,h:1496,alt:'A child at a table, a red bowl in front'},
    {n:'08',w:3072,h:2304,alt:'A scatter of buttons'},
    {n:'09',w:2267,h:1503,alt:'An orange and white cat on a desk'},
    {n:'10',w:2268,h:1506,alt:'A cat watching from a window'},
    {n:'11',w:2272,h:1496,alt:'A white-tiled kitchen, a cook at work'},
    {n:'12',w:4096,h:3075,alt:'A visitor looking at paintings in a gallery'},
    {n:'13',w:3072,h:2304,alt:'A frosted window, its frame in shadow'},
    {n:'14',w:4352,h:3264,alt:'Stairs down to a crosswalk'},
    {n:'15',w:2730,h:1820,alt:'A rider galloping across sand'},
    {n:'16',w:6192,h:4128,alt:'Riders in smoke below a green hill'},
    {n:'17',w:2730,h:1820,alt:'Horses under heavy cloud'},
    {n:'18',w:2730,h:1820,alt:'Horses crossing a grassland'},
    {n:'19',w:2730,h:1820,alt:'A grassland road and a red-brick hut'},
    {n:'20',w:5903,h:3935,alt:'A horse grazing in a green meadow'},
    {n:'21',w:6192,h:4128,alt:'A cow at the edge of a muddy stream'},
    {n:'22',w:3264,h:4352,alt:'A tree over a yellow wall, a passer-by'},
    {n:'23',w:3072,h:2304,alt:'Fern leaves against a pale sky'},
    {n:'24',w:4352,h:3264,alt:'Sunlit leaves overhead'},
    {n:'25',w:4177,h:3133,alt:'A shadow with a camera on bright grass'},
    {n:'26',w:3072,h:2304,alt:'Monstera leaves and towers in rain'},
    {n:'27',w:4175,h:3131,alt:'A man watering a garden'},
    {n:'28',w:4352,h:3264,alt:'A garden seen through a wide window'},
    {n:'29',w:3072,h:4096,alt:'Vines through a window grille'},
    {n:'30',w:4272,h:3204,alt:'A colonnade opening onto a green garden'},
    {n:'31',w:4352,h:3264,alt:'Through an iron gate, a woman and a child in a garden'},
    {n:'32',w:4096,h:3072,alt:'A green wall, a lit shop through a window'},
    {n:'33',w:2736,h:1824,alt:'Dark trees through wet glass'},
    {n:'34',w:3072,h:2304,alt:'A figure on a stair under trees'},
    {n:'35',w:4352,h:3264,alt:'Rain on a window, towers above'},
    {n:'36',w:4352,h:3264,alt:'The Oriental Pearl Tower through glass'},
    {n:'37',w:4194,h:3145,alt:'A footbridge between old buildings'},
    {n:'38',w:4352,h:3264,alt:'A narrow alley at dusk, a red sign'},
    {n:'39',w:4352,h:3264,alt:'A dark doorway onto the street'},
    {n:'40',w:3242,h:2508,alt:'A dark gallery, two visitors'}]},
  photos:[{slug:'la-march',date:'12.12.2026',place:'Los Angeles',placeZh:'洛杉矶',tags:['street','digital'],cover:2,title:'We Are All Jacky',titleZh:'我们都是 Jacky',dek:'Street photography · Los Angeles · 12.12.2026',dekZh:'扫街 · 洛杉矶 · 12.12.2026',intro:'On 12.12.2026 I joined the march in Los Angeles for Jacky Liang, and photographed the street as it moved.',introZh:'12.12.2026，我参与了洛杉矶为 Jacky Liang 发起的游行，一路走，一路扫街。',gear:'Ricoh GR IV · Fujifilm X-T5',images:[
    {n:'01',zh:'游行的人群挤在一起，标语高举，最前面有个被抱着的孩子。',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 250',w:960,h:640,alt:"Marchers pressed together with signs raised, a small child carried at the front."},
    {n:'02',zh:'示威者站成一排，标语写着“团结反对针对亚裔的暴力”和“我们需要全面的解决方案，而不是种族主义的替罪羊”。',x:'GR IV · 28mm · f/2.8 · 1/1250 · ISO 320',w:960,h:640,alt:"Demonstrators line a ledge with signs reading “United against Asian violence” and “We need holistic solutions, not racist scapegoating.”"},
    {n:'03',zh:'一个男人把标语举过人群：“我们都是 Jacky，拒绝暴力。”',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"A man lifts a sign over the crowd: “We are Jacky. No violence.”"},
    {n:'04',zh:'穿红衣服的男人拿着标语：“让罪犯承担责任，我们应该拥有安全的社区。”',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:640,h:960,alt:"A man in red holds a sign: “Hold criminals accountable. We deserve safe communities.”"},
    {n:'05',zh:'晴空下的人群，标语写着“我们都是 Jacky”和“亚裔的命也是命”。',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"A crowd under a clear sky, signs reading “We are all Jacky” and “Asian lives matter.”"},
    {n:'06',zh:'一个男人在市中心的树和高楼之间高举标语。',x:'GR IV · 28mm · f/2.8 · 1/1250 · ISO 320',w:960,h:640,alt:"A man holds a sign high among the trees and towers downtown."},
    {n:'07',zh:'美国国旗在人群上方飘扬，后面是洛杉矶市政厅。',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 100',w:960,h:640,alt:"An American flag flies over the crowd, Los Angeles City Hall behind it."},
    {n:'08',zh:'“所有人的社区安全”和“为 Jacky 讨公道”的标语在人群上方升起。',x:'GR IV · 28mm · f/2.8 · 1/2500 · ISO 125',w:960,h:640,alt:"Signs reading “Community safety for all” and “Justice for Jacky” rise over the crowd."},
    {n:'09',zh:'美国国旗之间的一块“停止仇恨亚裔”标语。',x:'X-T5 · 24mm · f/5.6 · 1/500 · ISO 160',w:960,h:640,alt:"A “Stop Asian hate” sign among American flags."},
    {n:'10',zh:'一只举向天空的拳头，远处是市政厅。',x:'X-T5 · 24mm · f/5.6 · 1/950 · ISO 160',w:960,h:640,alt:"A raised fist against the sky, City Hall in the distance."},
    {n:'11',zh:'市政厅附近，一块关于仁慈与残忍的手写标语。',x:'X-T5 · 25mm · f/5.6 · 1/420 · ISO 160',w:960,h:640,alt:"A handwritten sign about mercy and cruelty, held up near City Hall."}]},
  {slug:'garden',date:'2.23.2025',place:'',placeZh:'',tags:['portrait'],cover:5,title:'Aloeswood Incense: The First Brazier',titleZh:'第一炉香',dek:'Portraits · 2.23.2025',dekZh:'人像 · 2.23.2025',intro:'Portraits I took of a friend in a qipao, in a Chinese garden. Mostly black and white, with a few frames in color at the end.',introZh:'我给朋友拍的一组人像，她穿着旗袍，在一座中式园林里。大部分是黑白，最后几张是彩色。',gear:'Ricoh GR II · Fujifilm X-T5',images:[
    {n:'01',zh:"她穿着黑色旗袍站在圆形月洞门旁，地上落着花格窗的影子。",x:'',w:670,h:960,alt:"Full length, she stands in a black qipao beside a round moon gate, latticed shadows on the floor."},
    {n:'02',zh:"她坐在亭子里，越过栏杆望向光里。",x:'',w:960,h:635,alt:"Seated in a pavilion, she looks out past the railing into the light."},
    {n:'03',zh:"她倚着栏杆托着下巴，两侧是深色的柱子。",x:'',w:960,h:720,alt:"She leans on the railing, chin on her hand, framed by dark pillars."},
    {n:'04',zh:"同一个位置，她的目光转向镜头。",x:'',w:960,h:720,alt:"The same seat, her gaze turned toward the camera."},
    {n:'05',zh:"竹帘下，她一只手搭在窗框上，身后是湖和亭台。",x:'',w:960,h:761,alt:"Under a bamboo blind, one arm raised against the frame, the lake and pavilions behind."},
    {n:'06',zh:"近景，她一只手扶着鬓角，侧光落在脸上。",x:'',w:640,h:960,alt:"Close, a hand at her temple, side light on her face."},
    {n:'07',zh:"她在月洞门里的全身，脚下是花格的影子。",x:'',w:617,h:960,alt:"Full length in the moon gate, shadows of the lattice at her feet."},
    {n:'08',zh:"在枝叶间的侧脸，抬头望着。",x:'',w:603,h:960,alt:"In profile among the leaves, looking up."},
    {n:'09',zh:"彩色：她在浅色窗边侧过身，前景是叶子。",x:'X-T5 · 83mm · f/22 · 1/125 · ISO 12800',w:960,h:890,alt:"Color: she turns away beside a pale window, leaves in the foreground."},
    {n:'10',zh:"彩色：她靠在亭子里，手扶着头发，光从树间透过来。",x:'GR II · 28mm · f/2.8 · 1/80 · ISO 100',w:720,h:960,alt:"Color: leaning in the pavilion, a hand in her hair, light through the trees."},
    {n:'11',zh:"彩色：她半身在柏树的阴影里，抬眼看向光。",x:'',w:640,h:960,alt:"Color: half in shade among the cypress, eyes lifted to the light."},
    {n:'12',zh:"彩色：柏树荫下的侧脸，一道光划过脸上。",x:'',w:640,h:960,alt:"Color: profile in the cypress shade, a line of light across her face."}]}],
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
    "生在中国，在北京高耸的钢铁丛林与内蒙古无垠的草原之间长大。原野的天地宽广，天然地滋养了我探索横向边界、敢于跃上马背的勇气；城市的垂直天际线，则点燃了我纵向攀登、纵深求索的好奇心。",
    "求学之路始于中国内地。四次满绩转学，途经香港、俄亥俄、北卡罗来纳、安娜堡，最终来到加州。目前定居于洛杉矶，未来则属于世界上任何一个机遇召唤的角落。",
    "此前，我的背景侧重于产品策略——我相信此处是艺术与商业交汇的灵感交点。好奇心与求知欲驱使着我争分夺秒地快速行动，以从实践中学习不同行业的方法论。因此，我的实习经历横跨咨询、时尚、奢侈品、数字产品、消费零售、科技、制造、媒体及音乐行业。而在一切经历的背后，我能够感知到，它们都在锤炼同一套底层能力：主动解决问题的能动性，果断决策的魄力，对市场与协作者的共情，深度思考的能力，以及坚信自己终将抵达的韧性。",
    "热衷与人交流，并确信能够从任何人身上学到更多。而独处同样让我感到平静与快乐。音乐、摄影与写作是我多年的玩伴。我享受以爱好者的身份，呈现出专业水准的作品。",
    "从终极目标倒推，我希望尽我所能地以创造的方式为这世界留下一些有意义的影响。将人生当作一个需要用心长线经营的产品，计划踏上更多冒险，为\"Sylvia Liu\"创造足够动人的品牌故事，持续探索如何同时创造经济价值与社会价值。从眼下这一秒开始。"]},
  journey:[
    {place:'香港',when:'Freshman',text:'CUHK'},
    {place:'俄亥俄',when:'Freshman',text:'OSU'},
    {place:'北卡罗来纳',when:'Sophomore',text:'UNC'},
    {place:'密歇根 · 安娜堡',when:'Sophomore',text:'UMich'}],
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
