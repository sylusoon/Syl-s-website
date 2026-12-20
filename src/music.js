/* Music chapter: SouLA A Cappella. Bilingual copy lives here so the page can grow on its own.
   Every string is [English, 中文]. Chinese text is wrapped word by word (seg) so no word breaks across lines. */
(function(){
  const HANDLE='soulaacappella';
  const C={
    epi:['We write with nothing but the human voice,<br>music that belongs to the soul.','我们以纯粹的人声为笔，<br>书写属于灵魂的乐章。'],
    stageCap:['SouLA 13.0 on the Lunar New Year Gala stage (showing off)','13.0 的马年春晚舞台（炫耀中）'],
    tag:['UCLA · Since 2013 · Now in its 14.0 version','UCLA · 成立于 2013 · 至今已发展至 14.0 Ver.'],
    about:[
      ['SouLA A Cappella was founded in Los Angeles in 2013. It is the largest Chinese‑language a cappella group at UCLA, and the only one of its kind.','SouLA A Cappella 成立于 2013 年的洛杉矶，是 UCLA 规模最大且独一无二的华语人声乐团。'],
      ['We love life and we sing in earnest. Music gives love one of its shapes: bonds built on resonating harmony, and even more on every moment we spend supporting each other.','我们热爱生活，认真歌唱。音乐帮助我们构筑了爱的某种形态——羁绊建立在对于和声的共鸣之中，更建立在彼此支持与陪伴的每个瞬间里。'],
      ['Mandarin, English, Japanese, Korean; C-pop, K-pop, J-pop, Chinese opera, jazz, rap and musical theatre. Every member brings their own taste, so our style keeps changing and keeps widening. A cappella is how we sense the world and interpret it.','从华语、英语到日语、韩语，从 C-pop、K-pop、J-pop 到戏曲、爵士、说唱、音乐剧，融入了每位成员的喜好之后，我们的风格不断变化、涉猎极广。阿卡贝拉是我们用以感知与诠释世界的独特方式。']
    ],
    stats:[
      ['100K+','10W+','Followers across platforms, built from zero in six months','半年内从 0 做到的全平台粉丝'],
      ['US$3,000','US$3,000','Paid promotion for Wang Leehom’s North America tour, December 2026','王力宏北美巡演推广合作 · 2026.12'],
      ['2,000','2000','Seats at our biggest stage of the year','每年最大舞台的观众人数']
    ],
    doneH:['What SouLA has done','SouLA 做过的事'],
    done:[
      ['Wang Leehom’s North America tour','王力宏北美巡演推广','December 2026','2026.12','SouLA was hired to promote Wang Leehom’s North America tour, a paid partnership worth US$3,000.','SouLA 接下了王力宏北美巡演的推广合作，收入 3000 美元。'],
      ['From 0 to 100K+','从 0 到 10W+ 粉丝群体','13.0','13.0','In six months we grew our accounts on every platform, at home and abroad, from zero to more than 100,000 followers, making SouLA one of the most influential Chinese student groups at UCLA. Your voice is heard across the ocean too.','半年时间，我们将海内外全平台自媒体账号从 0 做到 10W+ followers，成为 UCLA 最具影响力的华人社团之一。你的歌声在大洋彼岸同样有人聆听。'],
      ['A flash mob with Tia Ray','与袁娅维同台快闪','Bruin Plaza','Bruin Plaza','We shared a pop-up stage on campus with Tia Ray (袁娅维), one of the leading voices in Chinese pop. Arranged, rehearsed and memorised in three days; it would not have worked without every single member.','与华语乐坛一线歌手袁娅维在校园内同台快闪演出，3 天内编曲、排练并背谱，缺少任何一位成员都无法让舞台效果如此完美地实现。'],
      ['Reposted by Waa Wei','作品被魏如萱亲自转发','Cover','Cover','After Waa Wei (魏如萱) reposted our cover of her song, the group chat did not stop cheering for a long time.','cover 作品被原唱魏如萱亲自转发之后，群聊内叽叽喳喳的欢呼声此起彼伏。']
    ],
    art:[
      ['A cappella is an art of collaboration.','阿卡贝拉是一门合作的艺术。','Its magic lies in listening to each other and giving yourself fully. Every part plays an essential role in the melody, and at the same time tunes every other part. It asks for a great deal of practice as one body; every minute of rehearsal counts. Until you have felt it, you cannot imagine how wonderfully it connects people.','无伴奏人声合唱的魅力在于互相倾听，全心配合。任何声部都在旋律中扮演着不可或缺的重要角色，同时也作为其他声部的校准器存在着。它要求以集体为单位的大量练习，花在排练上的时间每一刻钟都作数。在亲身体会之前，你无法想象它能够以怎样奇妙的一种方式使人与人之间产生链接。'],
      ['Lifelong friends.','Lifelong Friends.','We take the work seriously and each other sincerely. At every show, the front row is saved for SouLA alumni. Beyond weekly rehearsals we learn from each other, share many meals, celebrate birthdays and holidays, and pull all-nighters in the library. SouLA has never been just an a cappella club; it is a group of friends who keep holding each other up, for a long, long time.','我们以严肃的态度对待作品，但更以真诚的心境彼此相待。每年的不同舞台，观众席第一排都一定会留给已毕业的 SouLA 老成员们。除开每周固定见面的排练之外，我们互相学习，彼此陪伴，一起吃许多顿饭，一起庆祝生日与节日，一起熬夜泡图书馆。SouLA 从来都不只是一个阿卡社团，更是一群长长久久相互支持的朋友。']
    ],
    quote:['Diverse members make diverse work;<br>diverse work answers a diverse world.','多元的团员构成多元的作品，<br>多元的作品回应多元的世界。'],
    backCap:['The cutest backstage photo in the universe (showing off) (still showing off). Shot by Sylvia Liu','全宇宙最可爱的后台照（炫耀中）（持续炫耀中）shot by Sylvia Liu'],
    findH:['Find SouLA','找到 SouLA'],
    platforms:[['Instagram','Instagram','https://www.instagram.com/'+HANDLE+'/'],['YouTube','YouTube','https://www.youtube.com/@'+HANDLE],['Xiaohongshu','小红书'],['Douyin','抖音'],['Bilibili','B站'],['WeChat Channels','微信视频号'],['WeChat Official Account','公众号']],
    mail:['Collaborations','合作与咨询','soulaacappella@gmail.com']
  };
  const INTRO=[
    ['Making music is a core part of the value of the product called “Sylvia Liu”. I love the timbre of many instruments, but singing is what I do best: the human voice will always be the living instrument I play most naturally. I can’t simply call it a “hobby”. Ever since I was little, I have known I must live a life surrounded by music, as irreplaceable as salt is to cooking, as necessary as sodium ions are to keeping a body running.','音乐方面的创造是“Sylvia Liu”这一产品的重要价值。我钟爱许多乐器的音色，但最擅长唱歌，人的嗓音永远是我最得心应手的生物乐器。我无法将其简单地称之为“爱好”，而是自幼时起就知道自己必须过一种被音乐包围的生活。就像盐之于烹饪的不可替代性，如同钠离子对于人体维持正常运作的必要性。'],
    ['The way a workaholic plays music is to run her a cappella group like a startup:','工作狂玩音乐的方式，是将自己的阿卡贝拉社团当成一家Startup来运作：']
  ];
  const L=p=>T(p[0],p[1]);
  /* Chinese segmentation that keeps <br> and simple tags intact */
  const S=t=>t.split(/(<[^>]+>)/).map(x=>x.startsWith('<')?x:seg(x)).join('');
  const photo=(src,w,h,alt,cap,cls='')=>`<figure class="mu-photo ${cls} dev"><img decoding="async" src="${src}" width="${w}" height="${h}" alt="${esc(alt)}"><figcaption>${S(cap)}</figcaption></figure>`;

  function render(){
    const stats=C.stats.map(s=>`<div class="mu-stat"><b>${esc(T(s[0],s[1]))}</b><span>${seg(T(s[2],s[3]))}</span></div>`).join('');
    const done=C.done.map(d=>`<li><div class="mu-dh"><b>${seg(T(d[0],d[1]))}</b><i>${esc(T(d[2],d[3]))}</i></div><p>${seg(T(d[4],d[5]))}</p></li>`).join('');
    const art=C.art.map(a=>`<p><b>${seg(T(a[0],a[1]))}</b> ${seg(T(a[2],a[3]))}</p>`).join('');
    const plats=C.platforms.map(p=>{const n=esc(T(p[0],p[1]));return p[2]?`<a href="${esc(p[2])}" target="_blank" rel="noopener noreferrer">${n}</a>`:`<span>${n}</span>`}).join(' <span class="mu-sep" aria-hidden="true">/</span> ');
    chapter('music',{title:T('The salt and punctuation of my life','我生活的盐与标点'),dek:T('Even a workaholic has to play music :D','工作狂也要玩音乐 :D'),body:`${window.SylTaste?SylTaste.markup():''}<div class="col mu">
      <p class="mu-epi dev">${S(L(C.epi))}</p>
      ${photo('photos/music/stage.webp',1080,695,T('SouLA A Cappella on stage, arms raised, under the SouLA logo','SouLA A Cappella 在舞台上举手谢幕，背后是 SouLA 标志'),L(C.stageCap),'wide')}
      <h2 class="sh dev">SouLA A Cappella</h2>
      <p class="mu-tag dev">${S(L(C.tag))}</p>
      <div class="prose mu-prose dev">${C.about.map(p=>`<p>${seg(L(p))}</p>`).join('')}</div>
      <div class="mu-stats dev">${stats}</div>
      <h2 class="sh dev">${esc(L(C.doneH))}</h2>
      <ol class="mu-done dev">${done}</ol>
      <blockquote class="mu-quote dev">${S(L(C.quote))}</blockquote>
      <div class="run mu-run dev">${art}</div>
      ${photo('photos/music/backstage.webp',780,518,T('SouLA members crowding together backstage, laughing and making peace signs','SouLA 成员在后台挤在一起大笑比耶'),L(C.backCap))}
      <h2 class="sh dev">${esc(L(C.findH))}</h2>
      <p class="mu-handle dev"><span>@${HANDLE}</span></p>
      <p class="mu-plats dev">${plats}</p>
      <p class="mu-mail dev">${seg(T(C.mail[0],C.mail[1]))}${T(': ','：')}<a href="mailto:${C.mail[2]}">${C.mail[2]}</a></p>
      ${endcat}
    </div>`});
    const h=main.querySelector('.chead h1');if(h)h.innerHTML=seg(h.textContent);
    const rt=main.querySelector('.tt-right');if(rt)rt.innerHTML=`<div class="mu-intro">${INTRO.map(p=>`<p>${seg(L(p))}</p>`).join('')}</div>`;
    window.SylTaste?.mount(main);
  }
  window.SylMusic={render,HANDLE};
})();
