/* Editable content. Only approved facts and explicit draft placeholders. */
const SITE = {
  name:'Sylvia Liu', email:'sylvialiu030@g.ucla.edu', linkedin:'https://www.linkedin.com/in/sylvialiu030/', instagram:'sylusoon',
  // Add an approved image URL to previewAsset to bring photography into the map.
  sections:[
    {id:'about',label:'About',num:'01',subtitle:'An ongoing exploration.',role:'North star',desktop:[49,47],mobile:[49,42],size:1.25,relations:['work','soula','lens','curiosities','connect']},
    {id:'work',label:'Selected Work',num:'02',subtitle:'Understanding how value is created.',role:'Build / understand',desktop:[75,19],mobile:[75,13],size:1,relations:['about','soula']},
    {id:'soula',label:'SouLA A Cappella',num:'03',subtitle:'Creating something together.',role:'Create / connect',desktop:[81,60],mobile:[77,57],size:.96,relations:['about','work','lens']},
    {id:'lens',label:'Through My Lens',num:'04',subtitle:'Learning to see.',role:'Observe / feel',desktop:[23,70],mobile:[25,67],size:1.03,relations:['about','curiosities','soula']},
    {id:'curiosities',label:'Curiosities',num:'05',subtitle:'Still unfolding.',role:'Uncharted',desktop:[20,24],mobile:[22,17],size:.79,relations:['about','lens'],status:'placeholder'},
    {id:'connect',label:'Connect',num:'06',subtitle:'Perhaps our paths will cross.',role:'Open harbor',desktop:[58,85],mobile:[55,91],size:.72,relations:['about']}
  ],
  about:{intro:'Between reason and imagination.', paragraphs:["Born in China and raised between Beijing’s towering steel forests and Inner Mongolia’s boundless grasslands. The vast horizons of the prairie taught me to explore outward, while the city’s vertical landscape inspired me to reach upward.","My journey has taken me from mainland China to Hong Kong, Ohio, North Carolina, Ann Arbor, and California. Currently based in Los Angeles, I remain open to wherever opportunity calls.","I began with marketing, exploring the intersection of art and commerce. Over time, I came to realize that a major need not define a career, and that the role of marketing in commercial decisions varies across industries. I continue to seek work that brings analytical rigor and creative imagination together.","I value genuine human connection, curiosity about the world, and the courage to take thoughtful risks. Working backward from my ultimate goal, I hope to leave a creative and meaningful impact on the world."]},
  journey:[{title:'Beijing / Inner Mongolia',text:'Two landscapes, two ways of looking at possibility.'},{title:'Across cultures',text:'Mainland China → Hong Kong → Ohio → North Carolina → Ann Arbor → California.'},{title:'Marketing',text:'From a starting point in communication to exploring how creativity and commercial decisions meet.'},{title:'Strategy / Product',text:'A continuing exploration across industries and disciplines. The specific transitions are to be completed.'}],
  work:[{slug:'tiktok',title:'TikTok US LIVE Gaming',category:'Product & growth',status:'Details forthcoming'},{slug:'ey-parthenon',title:'EY-Parthenon',category:'Strategy & research',status:'Case pending review'},{slug:'venture',title:'Independent venture',category:'Entrepreneurship',status:'Case pending review'},{slug:'other',title:'Other selected experiences',category:'Product / commerce',status:'Selection pending'}],
  // Add approved photo series: {slug,title,intro,images:[{src,alt,caption}]}. No borrowed art.
  photos:[],
  soula:{footnote:'Ways of seeing. Ways of singing.',headline:'210,000',metric:'Social media audience in one year.',sections:[{title:'Growth & leadership',text:'The story behind the growth, creative decisions and team-building is to be added.'},{title:'Creative work',text:'Selected performances and recordings will appear here once approved.'},{title:'Community & partnerships',text:'Stories of collaboration and shared creation, to be added.'}]}
};
window.SITE = SITE;
