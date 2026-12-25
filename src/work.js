/* Selected Work chapter. The content follows Sylvia's résumé (December 2026).
   Index: two groups of entries. Each entry opens its own page: key figures, then what she did.
   Every string is [English, 中文]. Chinese wraps word by word (seg) so no word breaks across lines. */
(function(){
  const GROUPS=[
    {id:'intern',t:['Internships','实习经历']},
    {id:'own',t:['Leadership & Ventures','创业与组织实践']}
  ];
  const TITLE=['True Knowing Comes from Doing','实践出真知'];
  const DEK=['Understanding how value is created, and considering, in turn, how to create it.','理解价值如何被创造，并从中思考如何创造价值。'];
  const SH=['Shanghai','上海'],BJ=['Beijing','北京'],LA=['Los Angeles','洛杉矶'];
  /* stats: [figure en, figure zh, caption]; artists: [name, caption], shown above the stats; points: [label, text] */
  const WORK=[
    {group:'intern',slug:'tiktok',title:['TikTok Gaming LIVE','TikTok Gaming LIVE'],role:['Product Intern, Growth Strategy & Operations','产品实习生（增长策略与运营）'],place:LA,date:'2026.02 – 2026.12',
      stats:[['20+','20+',['creator growth campaigns launched and reviewed','主播增长活动（场）']],['~97%','约 97%',['of campaigns hit their core business goal','活动达成核心业务目标']],['~32%','约 32%',['growth in daily streaming time among less-active creators','低活跃主播日均直播时长增长']]],
      points:[
        [['Growth strategy','增长策略'],['Launched and reviewed 20+ growth campaigns for gaming creators in the US and Canada; about 97% hit their core business goal. From my fourth month I designed campaign strategy independently, adjusting incentives to how different types of creators signed up and completed tasks.','负责 20+ 场美国及加拿大游戏主播增长活动的上线与复盘，约 97% 的活动达成核心业务目标。自实习第四个月起独立制定活动策略，根据不同类型主播的报名和任务完成情况调整激励方案。']],
        [['Creator incentives','主播激励'],['Helped design tiered rewards and wrote the campaign rules. For creators who rarely went live, the team raised the daily qualifying threshold from 60 to 90 minutes; average daily streaming time in that group grew by about 32% during the campaign.','参与设计分组奖励方案并撰写活动规则。针对平时较少开播的主播，团队将每日直播达标门槛从 60 分钟调至 90 分钟。活动期间，该组主播的日均直播时长增长约 32%。']],
        [['AI operations tools','AI 运营工具'],['Proposed automated campaign setup, co-wrote the product requirements document and took part in the pilot. A campaign used to take about 8–9 hours to build by hand; in the pilot, AI drafted the key visual, the task and leaderboard configuration and the promotional copy in 7–16 minutes, and operators then completed, checked and published it. From the trial I brought engineering requests for locked layouts, editable assets and copy that varies by participation status.','提出活动自动配置需求，协同编写产品需求文档并参与上线试点。单场活动原需人工搭建约 8–9 小时，试点中 AI 用 7–16 分钟生成主视觉、任务与榜单配置草稿及推广文案，再由运营补充配置、验收并发布。根据试用结果，向研发提出锁定版式、支持素材编辑及按参与状态区分推广文案等需求。']],
        [['Commercial exploration','商业化探索'],['Helped prepare TikTok’s first large-scale creator gala for gaming LIVE in North America, co-planning the event format and the online competition. Mapped sponsorship benefits across platform traffic, virtual gifts and on-site activities, built a framework for evaluating brand partnerships, and ran offline project management and the university partnership plan.','参与筹办 TikTok 北美游戏直播首届大型创作者盛典，协同策划活动形式与线上赛制。梳理平台流量、虚拟礼物及线下活动的赞助权益，搭建品牌合作评审框架，负责线下项目管理与高校合作方案制定。']]]},
    {group:'intern',slug:'ey-parthenon',title:['EY-Parthenon','安永博智隆 EY-Parthenon'],role:['Strategy Consulting Intern, Advanced Manufacturing','战略咨询实习生，先进制造组'],place:SH,date:'2025.07 – 2025.10',
      stats:[['40+','40+',['markets compared','对比的海外市场']],['8','8',['priority markets shortlisted','筛选出的优先市场']],['20+','20+',['expert interviews written up','专家访谈纪要（份）']]],
      points:[
        [['Market selection','市场筛选'],['Advised a leading Chinese motorcycle maker on overseas expansion as it moved from contract manufacturing to its own brand. Compared sales, trade, channels and regulation across 40+ markets in Europe, Southeast Asia and beyond, and helped shortlist 8 priority markets and their order of entry for three product lines: electric motorcycles, petrol motorcycles and all-terrain vehicles.','为中国头部摩托车企业从代工转向自有品牌制定海外扩张建议。比较欧洲、东南亚等 40 余个市场的销量、进出口、渠道及法规，围绕电动摩托车、燃油摩托车和全地形车三条产品线，协助筛选 8 个优先市场并规划进入顺序。']],
        [['Competitive analysis','竞争分析'],['Benchmarked market share and positioning against Polaris, Yamaha, Honda and Chinese manufacturers, and analysed category opportunities and ways to differentiate in each market. The findings went into the client’s board materials.','对标 Polaris、Yamaha、Honda 及国内厂商的市场份额与产品定位，分析不同市场的品类机会及差异化方向，研究结论纳入客户董事会汇报材料。']],
        [['Investment assessment','投资评估'],['Worked through import duties, VAT and rules of origin and compared local assembly costs by country, supporting the team’s recommendation of 3 candidate countries for completely knocked-down (CKD) assembly.','梳理进口关税、增值税与原产地规则，比较不同国家的本地组装成本，为项目组推荐 3 个全散件组装（CKD）候选国提供依据。']],
        [['Expert interviews','专家访谈'],['Helped design the interview guide, reached out to dealers and policy advisers in China and abroad, and wrote up 20+ interviews to cross-check market growth and channel-entry assumptions. Key findings went into the decision memo for the client’s investment committee.','参与设计访谈提纲，约访海内外经销商及政策顾问，整理 20 余份访谈纪要，交叉验证市场增速与渠道进入假设。关键发现纳入客户投委会决策备忘录。']]]},
    {group:'intern',slug:'rednote',title:['Xiaohongshu (RedNote)','小红书'],role:['Commercial Strategy Intern','商业化策略实习生'],place:SH,date:'2024.06 – 2024.08',
      points:[
        [['Industry research','行业研究'],['Tracked 50+ trending food and beverage keywords and the content performance of 8 leading brands every month, comparing audience preferences and engagement across topics to find what high-engagement posts had in common.','每月跟踪 50 余个餐饮热门关键词及 8 个头部品牌的内容表现，比较不同选题的用户偏好及互动反馈，提炼高互动内容的共性。']],
        [['Content strategy','内容策略'],['Wrote content strategy briefs for clients including KFC and McDonald’s, turning industry findings into topic recommendations. Tracked key metrics weekly, tested hypotheses against campaign performance and adjusted the content direction.','为肯德基、麦当劳等客户撰写内容策略简报，将行业发现转化为选题建议。按周追踪关键指标，结合投放表现验证假设并调整内容方向。']]]},
    {group:'intern',slug:'tom-ford',title:['TOM FORD Beauty','TOM FORD Beauty'],org:['Estée Lauder Companies','雅诗兰黛集团'],role:['Product & Marketing Strategy Intern, Fragrance','产品与市场策略实习生，香水组'],place:SH,date:'2023.11 – 2024.06',
      stats:[['3','3',['fragrance launches led independently in Greater China','独立负责上市推广的香水（款）']],['¥30M+','3,000 万+',['sales across 4 campaigns, online and offline','4 场营销活动销售额（元）']],['+12%','+12%',['click-through rate after shifting the creator budget','调整达人预算后的点击率']]],
      points:[
        [['Launch strategy','上市策略'],['Independently led the Greater China launch marketing of 3 fragrances: Rose Prick, Oud Minérale and Vanilla Sex. Also supported the relaunch of 3 classics, including White Suede and Oud Wood, and the launch preparation of 2 body care lines.','独立负责荆刺玫瑰、海洋乌木及禁忌香草 3 款香水的大中华区上市推广。另参与白麝香、珍华乌木等 3 款经典香氛的再推广及 2 个身体护理系列的上市筹备。']],
        [['Integrated marketing','整合营销'],['Independently led localised communications and media strategy for Vanilla Sex in Greater China. Drew out selling points from the global positioning and local needs, then built a ¥1.2 million media plan across brand advertising, creators and search, based on the cost of reach and engagement in each channel.','独立负责禁忌香草在大中华区的本土化传播与媒介策略。结合全球品牌定位与本地传播要求提炼产品卖点，按各渠道的曝光与互动成本，制定覆盖品牌广告、达人营销及搜索广告的 120 万元投放方案。']],
        [['Creator marketing','达人投放'],['Screened 800+ creators and brought 600+ posts to publication, with up to 21,500 engagements on a single post and a cost per engagement as low as ¥1.2.','筛选 800 余名达人，推动发布 600 余篇内容，单篇互动最高 2.15 万次，CPE 低至 1.2 元。']],
        [['Consumer insight','消费者洞察'],['Worked on the China debut of the White Suede body care line (total budget ¥20 million). E-commerce and social search data showed that men made up 31% and 27% of Chanel and Dior hand cream buyers, but only about 1% for body lotion and shower gel. Read alongside purchase timing, this pointed to men buying gifts, and led to a new male-targeted campaign for the hand cream.','参与总预算 2,000 万元的白麝香身体护理系列中国首发。分析电商客群与社媒搜索数据，发现 Chanel、Dior 护手霜男性买家占比分别为 31%、27%，而身体乳和沐浴露仅约 1%。结合购买时点识别男性礼赠需求，推动护手霜新增男性定向投放。']],
        [['Pricing','产品定价'],['Benchmarked hand cream, body lotion and shower gel from 4 brands on price per millilitre and on the gap to fragrances in the same line. Combined this with willingness to pay, cost and expected gross margin to help set price bands and bundle prices.','对标 4 个品牌的护手霜、身体乳和沐浴露，比较每毫升售价及其与同系列香水的价差，结合消费者支付意愿、成本和预期毛利率，参与制定单品价格带与套装定价方案。']],
        [['Business analysis','经营分析'],['Tracked sales, inventory and channel sell-through by product line and independently produced the daily and weekly reports. Compared the scent profiles, price bands and reviews of 8 competing products and, with past sales and category rankings, contributed to new-product sales forecasts and portfolio planning.','跟踪各产品线的销量、库存与渠道动销，独立编制经营日报和周报。对比 8 款竞品的香调、价格带与消费者评价，结合历史销量及品类排名，参与新品销量预测和产品组合规划。']],
        [['Marketing growth','营销增长'],['Worked on 4 core campaigns with combined online and offline sales of over ¥30 million. After analysing short-video and livestream performance, moved 20% of the budget to better-performing creators; click-through rate rose 12% on the next release.','参与 4 场核心营销活动，项目线上线下销售额合计超 3,000 万元。分析短视频与直播投放表现，将 20% 的预算转向表现更好的达人，下一次发布的点击率提升 12%。']]]},
    {group:'intern',slug:'kfc',title:['KFC','肯德基'],org:['Yum China','百胜中国'],role:['Marketing Strategy Intern, Delivery','市场策略实习生，宅急送'],place:SH,date:'2023.04 – 2023.11',
      stats:[['+50%','+50%',['menu-to-cart conversion in the pilot','试点期间菜单访问至加购转化率']],['+24%','+24%',['people joining group orders','拼单参与人数']],['+17%','+17%',['late-night delivery volume','夜间外送量']]],
      points:[
        [['Business analysis','经营分析'],['Tracked delivery sales, order volume, sales mix, average order value and new-product order rates in daily and weekly reports, made strategy recommendations to headquarters, and completed 20+ project reviews.','跟踪宅急送销售额、订单量、销售占比、客单价及新品订单千次率，制作经营日报及周报，向总部提交策略建议，累计完成 20 余份项目复盘报告。']],
        [['Product diagnosis','产品诊断'],['Conversion on Group Delivery (拼团送) stayed low even after its entry point was improved. I broke down the app and mini-program funnel from browsing and choosing to cart and payment, and found that most users left before adding to cart. A survey of 50 consumers and a 5-person focus group, which I initiated, showed that the large set meals did not suit everyday solo dining.','「拼团送」入口优化后成交率仍低，拆解 App 和小程序从菜单浏览、商品选配到加购、支付的转化漏斗，定位主要流失环节为加购。主动调研 50 名消费者并组织 5 人焦点小组访谈，发现原有大份套餐难以满足日常单人用餐需求。']],
        [['Growth strategy','增长策略'],['Order addresses, group-order rates and ordering times revealed a need on campuses and in office buildings to order individually and deliver together. Proposed turning community group buying into low-price shared orders, rebuilt the menu and introduced solo meals from ¥14.9. During the pilot in 2 first-tier and 2 second-tier cities, menu-to-cart conversion rose 50%, late-night delivery volume 17% and group-order participation 24%.','分析订单地址、拼单发起率及下单时段，识别高校和办公楼用户独立点餐、合并配送的需求。提出将社区团购转为低价拼单，重构菜单并推出 14.9 元起的单人套餐。在 2 个一线及 2 个二线城市试点期间，菜单访问至加购转化率提升 50%，夜间外送量提升 17%，拼单参与人数提升 24%。']],
        [['Pricing','产品定价'],['Independently planned and priced the limited menu for Rainy Day Delivery (雨天送), a partnership with Moji Weather. Set the price band first, then combined products with different margins and volumes within food-cost and discount limits. All of the roughly 7 set meals, each with 2–5 items, were approved and launched, and I adjusted the menu monthly by sales mix.','独立负责肯德基与墨迹天气合作的「雨天送」限定菜单规划及定价。先确定价格带，再根据食品成本率、折扣上限和单品千次率，搭配不同毛利及销量的产品。设计约 7 款含 2–5 件单品的套餐，全部获批上线，按销售占比每月调整菜单。']],
        [['Integrated marketing','整合营销'],['Worked on campaigns including Crazy Thursday (疯狂星期四) and 疯狂老友季, handling delivery set meals, in-app ad placements and tracking, and judging results by impressions, order conversion and return on investment per item.','参与「疯狂星期四」「疯狂老友季」等活动，负责外送套餐配置、广告资源位投放及效果跟踪，结合曝光量、订单转化和单品投资回报率评估投放表现。']]]},
    {group:'intern',slug:'youdao',title:['NetEase Youdao','网易有道'],role:['Product Strategy Intern, AI Hardware','产品策略实习生，AI 智能硬件'],place:BJ,date:'2022.02 – 2022.10',
      points:[
        [['Product launches','新品上市'],['Independently led launch marketing for the Youdao electronic word card M3 (有道电子单词卡 M3) and 有道小学宝. Worked out the core selling points with R&D and product, and coordinated agencies to deliver 100+ assets with more than 300,000 impressions in total.','独立负责有道电子单词卡 M3 和有道小学宝的上市推广，与研发及产品团队提炼核心卖点，协调代理商交付 100 余份素材，累计曝光超 30 万次。']],
        [['Competitor research','竞品研究'],['Collected competitors’ social media content, user discussions and e-commerce reviews, used word-frequency analysis to surface their selling points and what users cared about, and wrote 8 competitor sentiment reports.','采集竞品社媒投放内容、用户讨论及电商评价，通过词频分析提炼竞品卖点及用户关注点，累计撰写 8 份竞品舆情分析报告。']],
        [['User insight','用户洞察'],['Took part in 4 rounds of consumer follow-ups and research, designed 3 questionnaires and mapped pain points through in-person and video interviews. This helped the team adjust positioning and feature messaging, and marketing conversion improved by more than 20%.','参与 4 轮消费者回访与调研，设计 3 份问卷，通过线下及视频访谈梳理使用痛点，支持团队调整产品定位及功能卖点，营销转化效率提升 20% 以上。']]]},
    {group:'intern',slug:'netease-music',title:['NetEase Cloud Music','网易云音乐'],role:['Artist Marketing Intern, Musician Training Programme','音乐人营销实习生，音乐人训练班'],place:BJ,date:'2021.11 – 2022.01',
      points:[
        [['Account growth','账号运营'],['Helped build the training programme’s Douyin accounts from scratch, planning short-video topics and writing 10+ scripts. The accounts gained more than 10,000 followers during that time, and the top video passed 10,000 likes.','协助从零搭建音乐人训练班抖音账号矩阵，策划短视频选题并撰写 10 余条脚本。运营期间新增粉丝 1 万余人，单条视频最高获赞逾 1 万。']],
        [['Music promotion','音乐推广'],['Supported the promotion of a White Day album and LOOK livestreams, writing 10+ pieces of social copy.','参与白色情人节专辑与 LOOK 直播宣发，撰写社媒推广文案 10 余条。']]]},

    {group:'own',slug:'soula',title:['SouLA A Cappella','SouLA A Cappella'],org:['UCLA','UCLA'],role:['President','社团主席'],place:LA,date:['2024.09 – Present','2024.09 – 至今'],more:['#/music',['Hear it in Music','去音乐板块听']],
      artists:[[['Tia Ray','袁娅维'],['sang together at our UCLA pop-up','UCLA 快闪同台演唱']],[['Wang Leehom','王力宏'],['North America tour promotion','北美巡演推广合作']],[['Waa Wei','魏如萱'],['reposted our cover of her song','原唱转发翻唱作品']],[['Qin Fanqi','秦凡淇'],['liked and commented on our cover','原唱评论点赞翻唱']]],
      stats:[['210K+','21 万+',['followers across platforms within a year','全平台粉丝，一年内']],['2,700+','2,700+',['total audience across three shows','三场演出观众人次']],['+333%','+333%',['annual revenue, year on year','年营收同比增长']]],
      points:[
        [['Content growth','内容增长'],['Started the group’s first social media accounts and led the team running them on Douyin, Xiaohongshu, Bilibili and YouTube, with 60+ music videos published. Passed 100,000 followers in half a year and 210,000 across platforms within a year, with 5 million likes. One cover was reposted by its original singer, Waa Wei (魏如萱).','发起并带队运营乐团首批社交媒体账号，覆盖抖音、小红书、B 站及 YouTube，累计发布 60 余条音乐视频。半年内粉丝突破 10 万，一年内全平台粉丝超 21 万，累计获赞 500 万次。翻唱作品获原唱魏如萱转发。']],
        [['Team leadership','团队管理'],['Defined recruiting, rehearsal and performance roles with the leadership team, and invited new and returning members to revise the group’s rules together. Led song selection discussions and worked with the music director on arrangements and rehearsals, so that members’ different tastes found their way into the repertoire.','与管理团队明确招新、排练和演出分工，邀请新老成员共同修订社团制度。组织成员讨论选曲，与音乐总监协调编曲和排练安排，让不同成员的音乐偏好融入曲目设计。']],
        [['Show production','演出统筹'],['Produce 3 shows a year, planning backwards from show day, appointing the stage director and settling the costumes. Two free concerts drew 200+ and 500+ people; with the UCLA CSSA Lunar New Year Gala, which had an audience of over 2,000, the three reached 2,700+.','每年统筹 3 场演出，倒排筹备进度，选任舞台总监并确定服装方案。两场免费专场分别吸引 200 余人和 500 余人，另参演 UCLA 中国学生学者联合会春晚，观众超 2,000 人，三场合计 2,700 余人次。']],
        [['Artist collaboration','艺人合作'],['Co-hosted a pop-up at UCLA with Tia Ray (袁娅维) and sang with her on stage. We arranged and rehearsed in 3 days, drew a crowd of 400+, and the video spread widely on social media.','与袁娅维在 UCLA 共同举办线下快闪并同台演唱。团队在 3 天内完成编曲与排练，现场吸引 400 余名观众，演出视频在社交媒体上广泛传播。']],
        [['Commercial strategy','商业化策略'],['Built the group’s commercial model from zero, with three revenue streams: artist promotion, brand advertising and sheet music. Led business development, negotiation and planning for Wang Leehom’s North America tour promotion, a single deal worth US$3,000 that helped annual revenue grow 333% year on year. Also secured more than US$2,000 in sponsorship for the annual concert.','从零搭建社团商业化体系，开拓艺人推广、品牌广告及曲谱销售三类营收渠道。主导王力宏北美巡演商务拓展、合作洽谈及方案制定，单笔创收 3,000 美元，推动社团年营收同比增长 333%。另为年度音乐会争取逾 2,000 美元赞助。']]]},
    {group:'own',slug:'flustra',title:['Flustra LLC','Flustra LLC 福禄思创'],role:['Brand Strategy Consultant, part-time','品牌战略顾问（兼职）'],place:['Los Angeles / New York','洛杉矶 / 纽约'],date:'2025.04 – 2025.08',
      points:[
        [['Brand positioning','品牌定位'],['Set the US direct-to-consumer (DTC) strategy for a cross-border brand that had relied on Amazon, defining its positioning as a designer label, its target customers and its core selling points. The brand plan was used for its New York Fashion Week launch and PR.','为依赖亚马逊销售的跨境品牌制定美国市场直营（DTC）转型策略，明确设计师品牌定位、目标客群与核心卖点。品牌方案用于纽约时装周发布及公关传播。']],
        [['Budget allocation','预算配置'],['Built a media return model for a ¥300,000 US launch budget, comparing paid social, streaming and offline fashion events, and shifted spend towards channels with an expected return of about 2 times the Amazon benchmark.','针对人民币 30 万元的美国首发预算，搭建媒介投资回报测算模型，比较付费社媒、流媒体及线下时装活动，将预算向预期回报约为亚马逊基准 2 倍的渠道倾斜。']],
        [['Launch coordination','上市统筹'],['Coordinated teams in China and the US on the brand website, New York Fashion Week events, North American PR and social media, keeping the brand’s voice and release timing consistent across channels.','协调中美团队推进品牌官网搭建、纽约时装周活动、北美媒体公关及社媒发布，统一各渠道的品牌表达与发布节奏。']]]},
    {group:'own',slug:'studio',title:['Physician Brand & Studio','医生个人品牌与工作室'],role:['Founder, Business Operations','创始人，负责商业运营'],place:['Inner Mongolia','内蒙古'],date:'2024.08 – 2026.02',
      points:[
        [['Market judgement','市场判断'],['It began with noticing that local residents kept going to the same doctor for advice. I identified the gap between local demand for professional care and the supply of doctors people trust, and designed the studio’s services and business model around the doctor’s personal brand.','从本地居民持续向同一位医生咨询的现象出发，识别当地专业服务需求与可信赖医生供给之间的缺口，围绕医生个人品牌设计工作室的服务与经营模式。']],
        [['Operations','经营管理'],['Set service prices and marketing strategy, opened offline customer channels, and tracked payment and repeat visits. The studio has served clients 200+ times, reached positive cash flow in its first year and built steady repeat business.','制定服务价格和营销策略，拓展线下获客渠道，跟踪付费与复购情况。工作室累计服务 200 余人次，首年实现正向现金流并形成稳定复购。']]]},
    {group:'own',slug:'photography',title:['Independent Photography','独立摄影'],role:['Freelance Photographer','自由摄影师'],place:null,date:['2024.01 – Present','2024.01 – 至今'],more:['#/lens',['See the photographs','去摄影板块看作品']],
      points:[
        [['Shoots','摄影项目'],['Planned 70+ shoots across fashion, events, portraits and professional headshots, setting the visual style and the shooting plan around what each client needed.','为时尚、活动、人像及职业形象照等不同拍摄需求策划 70 余套拍摄方案，结合客户需求确定视觉风格及拍摄安排。']]]}
  ];

  /* names and terms the browser's word segmenter gets wrong; they must never split across lines. Longest first. */
  const KEEP=['并从中','出真知','秦凡淇','翻唱','巡演','疯狂星期四','疯狂老友季','有道小学宝','安永博智隆','网易云音乐','白色情人节','荆刺玫瑰','海洋乌木','禁忌香草','珍华乌木','墨迹天气','福禄思创','雅诗兰黛','百胜中国','网易有道','全地形车','大中华区','第四个月','候选国','单场活动','复盘报告','小红书','袁娅维','王力宏','魏如萱','白麝香','肯德基','麦当劳','宅急送','拼团送','雨天送','单词卡','音乐人','训练班','内蒙古','洛杉矶','实习生','摄影师','创始人','工作室','千次率','客单价','价格带','毛利率','成本率','回报率','点击率','转化率','护手霜','身体乳','沐浴露','经销商','投委会','董事会','备忘录','摩托车','原产地','增值税','小程序','主视觉','时装周','流媒体','亚马逊','形象照','全平台','香水组','制造组','联合会','现金流','再推广','低活跃','商业化','创作者','东南亚','差异化','全散件','海内外','关键词','销售额','消费者','产品线','短视频','订单量','优化后','成交率','发起率','办公楼','资源位','曝光量','关注点','情人节','音乐会','设计师','人民币','同一位','一年内','半年内','项目组','同系列','可信赖','下一次','下一段','加购','拼单','团购','达人','选题','社媒','竞品','词频','舆情','卖点','复盘','榜单','开播','编曲','曲谱','招新','选曲','快闪','获客','复购','营收','创收','获赞','占比','低至','动销','主播','日均','时长','较少','达标','调至','该组','文档','试点','单场','筹办','首届','赛制','线下','线上','电动','对标','品类','组装','访谈','约访','增速','按周','营销','香氛','单篇','首发','电商','客群','买家','时点','礼赠','价差','单品','单价','香调','外送','选配','调研','大份','单人','时段','点餐','转为','重构','二线','一线','获批','回访','问卷','账号','抖音','宣发','板块','三场','两场','同比','带队','乐团','首批','原唱','新老','倒排','选任','专场','参演','春晚','同台','三类','单笔','跨境','测算','付费','官网','首年','再由','人次','余人','余份','余条','余篇','余名','余套','余个','万元','万次','时装','下单','仅约','约为','及其','更好','客户','预算','美元','先进','广告','目标','竞争','需求','上市','上线','全部','最高','单条'];
  const zh=()=>SL_LANG()==='zh';
  /* numbers stay with their unit, ranges stay whole */
  const tie=t=>t.replace(/(\d)–(\d)/g,'$1\u2060–\u2060$2').replace(/([\d+%]) (?=[a-z\u4e00-\u9fff])/g,'$1\u00a0');
  const L=p=>{const t=tie(Array.isArray(p)?T(p[0],p[1]):p);return KEEP.reduce((a,w)=>a.split(w).join([...w].join('\u2060')),t)};
  const S=p=>seg(L(p));
  const orgRole=w=>[w.org,w.role].filter(Boolean).map(S).join(' <span class="wk-dot">·</span> ');
  const nb=t=>`<span class="nw">${esc(L(t))}</span>`;
  const when=w=>[w.place&&nb(w.place),nb(w.date)].filter(Boolean);

  /* The two tabs: beside the text on wide screens, a sticky row under the header on narrow ones.
     On the index they scroll to a part and follow the reader; on an entry they show its part and lead back to it. */
  let jump=null;
  const tabs=on=>`<nav class="wk-tabs" aria-label="${T('Parts of this chapter','本章的两个部分')}"><div>${GROUPS.map(g=>`<button type="button" data-g="${g.id}"${g.id===on?' aria-current="true"':''}>${nb(g.t)}</button>`).join('')}</div></nav>`;
  function bindTabs(live){
    const nav=main.querySelector('.wk-tabs'),rh=main.querySelector('.rh'),btns=[...nav.querySelectorAll('button')];
    const parts=GROUPS.map(g=>document.getElementById('wk-'+g.id));
    const wide=matchMedia('(min-width:1120px)');
    const size=()=>nav.style.setProperty('--rh',rh.offsetHeight+'px');
    const mark=id=>btns.forEach(b=>b.dataset.g===id?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
    const go=(id,smooth)=>{const el=document.getElementById('wk-'+id);if(!el)return;
      const off=rh.offsetHeight+(wide.matches?0:nav.offsetHeight)+28;
      window.scrollTo({top:el.getBoundingClientRect().top+scrollY-off,behavior:smooth&&!reduceQuery.matches?'smooth':'auto'})};
    const spy=()=>{const end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
      let k=0;parts.forEach((el,i)=>{if(el.getBoundingClientRect().top<=innerHeight*.45)k=i});
      mark(GROUPS[end&&scrollY>0?GROUPS.length-1:k].id)};
    const ac=new AbortController(),on=(t,f)=>addEventListener(t,()=>nav.isConnected?f():ac.abort(),{passive:true,signal:ac.signal});
    btns.forEach(b=>b.addEventListener('click',()=>{if(live)go(b.dataset.g,true);else{jump=b.dataset.g;location.hash='#/work'}}));
    size();on('resize',size);
    if(!live)return;
    on('scroll',spy);on('resize',spy);
    if(jump){const id=jump;jump=null;requestAnimationFrame(()=>{go(id);spy()})}
  }
  function index(){
    chapter('work',{title:T(TITLE[0],TITLE[1]),dekHtml:`<p class="cdek dev">${S(DEK)}</p>`,body:`${tabs('intern')}<div class="col wk">${GROUPS.map((g,i)=>`<section class="wk-part" id="wk-${g.id}"><h2 class="sh dev">${['I','II'][i]}. ${S(g.t)}</h2><ol class="entries">${WORK.filter(w=>w.group===g.id).map(w=>`<li class="dev"><a href="#/work/${w.slug}"><b>${S(w.title)}</b><i>${orgRole(w)}</i><span>${when(w).reverse().join('')}</span></a></li>`).join('')}</ol></section>`).join('')}${endcat}</div>`});
    main.querySelector('.chead h1').innerHTML=S(TITLE);
    bindTabs(true);
  }
  function detail(w){
    const n=WORK.indexOf(w),next=WORK[(n+1)%WORK.length],last=w.points.length-1;
    chapter('work',{title:T(w.title[0],w.title[1]),dekHtml:`<p class="cdek dev">${orgRole(w)}</p><p class="wk-meta dev">${when(w).join(' <span class="wk-dot">·</span> ')}</p>`,sub:String(n+1),back:['#/work',T('All selected work','全部经历')],
      body:`${tabs(w.group)}<div class="col wk">${w.artists?`<div class="mu-stats wk-artists dev" role="group" aria-label="${T('Artists','合作与互动艺人')}">${w.artists.map(a=>`<div class="mu-stat"><b>${nb(a[0])}</b><span>${S(a[1])}</span></div>`).join('')}</div>`:''}${w.stats?`<div class="mu-stats wk-stats dev">${w.stats.map(s=>`<div class="mu-stat"><b>${esc(T(s[0],s[1]))}</b><span>${S(s[2])}</span></div>`).join('')}</div>`:''}
      <div class="wk-points">${w.points.map((p,i)=>`<section class="dev"><h2>${S(p[0])}</h2><p>${S(p[1])}${i===last?FIN:''}</p></section>`).join('')}</div>
      ${w.more?`<p class="aside-link wk-more dev"><a href="${w.more[0]}">${S(w.more[1])} →</a></p>`:''}
      <nav class="wk-next dev" aria-label="${T('Next experience','下一段经历')}"><a href="#/work/${next.slug}"><small>${T('Next','下一段')}</small><span>${S(next.title)} →</span></a></nav></div>`});
    const h=main.querySelector('.chead h1');if(h)h.innerHTML=S(w.title);
    nobr(main.querySelector('.chead'));
    bindTabs(false);
  }
  function render(slug){
    if(!slug)return index();
    const w=WORK.find(x=>x.slug===slug);
    w?detail(w):bookNotFound();
  }
  window.SylWork={render};
})();
