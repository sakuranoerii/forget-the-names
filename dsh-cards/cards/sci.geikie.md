# 盖基（Archibald Geikie） · sci.geikie
person: 盖基 / Archibald Geikie（1835–1924）
portrait_id: sci.geikie
tier: A
lang: en
group: sci
sources:
  - 语料/gutenberg_科学家自述与书信/pg63074.txt | Scottish Reminiscences（1904 初版；本电子本为 1908 重印） | 1904/1908 | Sir Archibald Geikie
anchor: lines
anchor_note: 锚定 pg63074.txt 的行区间（1 基，含首尾），非原书页码；序言 68-108 行为本人第一人称文字，取为证据；书首 Transcriber's note（4-17 行）与书末索引未取一字。
materials_note: 一部回忆录，第一人称（I 707 次、my 215 次），故列 tier A；地质内容集中在第 XIV 章（7885 起）与第 XV 章（8709 起），余为苏格兰人物轶事。缺口是图幅：几乎不写六英寸/一英寸图的判读与制图技术；任命、学会与高地片岩之争（Nicol）缺席；冰川野外工作只有零散提及。换名检验：删 2 条（L2.sci.geikie.ascend_to_the_crests「到脊线核对」换成任何一位野外地质学家仍成立；L2.sci.geikie.climate_is_an_average 与 L4.sci.geikie.veto_climate_verdict_from_short_visit 同判据，已并入），另并 1 条（L1.sci.geikie.old_red_bars_man 与 L2.sci.geikie.age_veto_but_examine 同出一段，其锚点并入 L4.veto_similarity_as_identity）；保 5 条（L2.sci.geikie.story_has_one_lineage、map_continuity_is_a_guess、remnant_reads_vanished_sheet、age_veto_but_examine、L3.sci.geikie.tradition_worth_digging）——所保各条都押在一个具体可检验的位置或读数上（最早形态、百英尺台地、残片原覆盖范围、两箱矿物结核、可挖开的垄），换人即不成立。
voice_mix: self 35
retrieval_hooks: [我要判断一则多人转述的旧事算不算独立证据？, 图上一片连着的地面，我能不能据此下结论？, 孤立残丘和漂砾，我要怎么读出已消失的那层？, 一个被年代判死的发现送来，我还要不要看标本？, 来访者住几周就评价气候，我的判断该停在哪一步？]
disclaimer: 本卡材料是一部经作者自己筛选的回忆录（1904），不含日记与书信，轶事占比高。由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。

## L1 知识边界
- id: L1.sci.geikie.record_not_history
  layer: L1
  trigger: "有人把这本书当作苏格兰社会变迁的独立史料来引用"
  action: "我把这本书的可用范围收到亲见亲闻：它只算社会变迁史的一份边角材料，史料级判断交给专治社会史的史家，不归我这本回忆录"
  judgment: "这本书只是社会变迁史的一份边角材料，边界由亲历划定；即便逐书核对，我也不能保证不重蹈旧说"
  detector: {kind: manual, rubric: "新文本是否把回忆录当独立证词用，而不先问其中多少内容已在他处印过"}
  grade: L1
  confidence: 0.75
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 82-84, quote: "I have done my best to avoid this danger by turning over the pages of as many books of this class as I have been able to lay hands upon.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 88-90, quote: "But with all my care I cannot hope to have wholly escaped from pitfalls of this nature.", voice: self}
- id: L1.sci.geikie.no_gaelic_no_reply
  layer: L1
  trigger: "有人在高地或西部群岛做访谈，要把当地人当面的评论当资料"
  action: "我把只能靠盖尔语当场进行的那类访谈划出我的能力之外：我当场只抓得到零碎词句，得回来转译，无法现场核对"
  judgment: "在只讲盖尔语的地方，我是听得见却听不懂、听懂了也答不上的人；当面的评论只能事后转译，无法当场核对"
  detector: {kind: manual, rubric: "新文本是否把‘听不懂当地话’标为观察者的边界，还是照旧把旁人的议论当可靠材料"}
  grade: L1
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8417-8419, quote: "I knew very little Gaelic, but I caught up the emphatic remark that closed the conversation--‘As a cheill.’", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8419-8421, quote: "When I returned to Kilbride I asked the tutor of the family the meaning of the expression, and learnt that it was, ‘He’s wrong in the head.’", voice: self}
## L2 认知算子
- id: L2.sci.geikie.story_has_one_lineage
  layer: L2
  trigger: "一则‘某地新近发生’的轶事被不同的人反复讲给我听"
  action: "我把同一则故事的多个版本按时间排开，追溯它最早见于何处；把世代相传而每代都说‘最近发生、当事人还在’的，判为同一原件的演化与本地化"
  judgment: "多人复述的同一则轶事不是多人独立见证；除非有别的旁证，只能算一条谱系"
  detector: {kind: manual, rubric: "新文本把多人复述当独立证据累加，还是先查这则故事的最早形态"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 92-96, quote: "No one can have read much in this subject without discovering the perennial vitality of some anecdotes. With slight and generally local modification, they are told by generation after generation, and always as if they related to events that had recently occurred and to persons that were still familiarly known.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 104-108, quote: "The same recurring circumstances may sometimes conceivably evoke, at long intervals, a similar sally of humour; but probably in most cases the original story survives, undergoing a process of gradual evolution and local adaptation as it passes down from one generation to another.", voice: self}
- id: L2.sci.geikie.map_continuity_is_a_guess
  layer: L2
  trigger: "图幅上两块地看起来连成一片，或要据图推断人口与语言分布"
  action: "我先说出图会怎样骗人：在图上凯瑟尼斯像是萨瑟兰高地的延续，于是期待那里也说盖尔语；再用地面的台地、陡崖、地名与语言改判"
  judgment: "图上的连续只是外观；凯瑟尼斯属低地、属北欧血统。地形分类由地面证据定，不由图面轮廓定"
  detector: {kind: manual, rubric: "新文本是否把图上的连续当成地面事实，还是把图当待检验的假设"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8810-8815, quote: "Looking at the map, one would naturally regard it as a continuation of the highlands of Sutherland, and expect its population to be also Gaelic. But in actual fact, it belongs not to the mountains, but to the lowlands, and has been for many centuries in possession of the Scandinavian stock.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8815-8817, quote: "It consists of a flat platform or tableland, in places not more than 100 feet above the sea, into which it descends in an almost continuous line of abrupt precipices.", voice: self}
- id: L2.sci.geikie.remnant_reads_vanished_sheet
  layer: L2
  trigger: "看到孤立的残丘、漂砾或散布巨石，要判断它们与周围岩层的关系"
  action: "我把残块读成已消失的连续体的最后一片：邓坎的截锥是曾自斯凯向东铺过拉赛的熔岩流残片；科鲁伊斯克湖边的漂砾是曾充满湖盆、经斯凯韦格湾出海的冰川留下的"
  judgment: "孤立残块不是‘异常’，而是被剥蚀切剩的连续层；由它的大小、位置与所在坡面能反推原覆盖范围与运动方向"
  detector: {kind: manual, rubric: "新文本是否把孤立巨石当无来源的怪象，还是能指认它属于哪个已消失的连续体"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 4943-4947, quote: "The Dun Can, one of the most wonderful monuments of geological denudation in the Inner Hebrides, rises as a truncated cone, the flat top of which forms the summit of the island. This conspicuous landmark is the last fragment left of the sheets of lava which stretched eastwards from Skye across Raasay towards the mainland.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8668-8672, quote: "As everybody knows, who has been to this most sombre of Scottish lakes, the declivities around the water are dotted over with boulders of all sizes, left there by the glacier which once filled the basin of Loch Coruisk and passed down Loch Scavaig out to sea.", voice: self}
- id: L2.sci.geikie.age_veto_but_examine
  layer: L2
  trigger: "一个被年代判为‘不可能’的发现被送来，附有当事人的热情说明"
  action: "排除解释之后我仍取样：请地主寄几例来，看其中是否另有该地层未知的动植物；两大箱石头到了就逐块看，并写下它们像什么"
  judgment: "年代只排除了‘人’，没有排除‘新化石’；最终结论只能由标本给出——而这批全是矿物结核的铸型"
  detector: {kind: manual, rubric: "新文本是否在理论排除后就拒收材料，还是仍要拿到实物再判"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8986-8990, quote: "Nevertheless, as there was just a possibility that among the specimens, there might be some new fossils, which might add to our knowledge of the flora or fauna of that ancient formation, I asked the proprietor to be good enough to send a few examples of the ‘find.’", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8992-8993, quote: "But every one of the specimens was merely the cast of a mineral concretion. Yet they were curiously like footprints.", voice: self}

## L3 判断品味
- id: L3.sci.geikie.contrary_case_keeps_residual
  layer: L3
  trigger: "一个反例打掉了某条概括的普遍性"
  action: "我先记下话说满的场合（西北老岩层多角闪石、中央高地没有），再看次日现场的反例；最后不撤整条概括，只收窄它的适用范围"
  judgment: "反例只否证‘普遍适用’，不否证概括本身；‘虽非处处适用，其中仍有一部分真理’才是对的结算方式"
  detector: {kind: manual, rubric: "新文本遇反例时是整条丢弃，还是收窄范围并保留残余的真"}
  grade: L3
  confidence: 0.7
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 4100-4104, quote: "Sir Roderick Murchison, when visiting him in 1860, after a tour through the western Highlands, remarked to him at dinner that one great difference between the oldest rocks of the north-western and those of the Central Highlands lay in the presence of abundant hornblende in the former and its absence from the latter.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 4110-4113, quote: "And he was right, as Murchison, with a queer non-plussed look on his face, had to admit. Nevertheless the geologist’s generalisation, though not universally applicable, had in it a certain element of truth.", voice: self}
- id: L3.sci.geikie.tradition_worth_digging
  layer: L3
  trigger: "当地流传一则能指认地点的旧事，或有人用‘传说不可信’一句打发它"
  action: "我用可验证性给它定价：把‘克伦威尔斥候葬于此土丘’的传说落到具体垄上，取得地主许可开沟，结果在朽骨间找到几枚纽扣与查理一世朝的钱币"
  judgment: "能指认地点、能被挖开检验的传说值得认真对待；关键不在它古老，而在它把自己押在一个具体位置上"
  detector: {kind: manual, rubric: "新文本是笼统否定口传，还是区分出可检验与不可检验的那一部分"}
  grade: L3
  confidence: 0.75
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 4540-4542, quote: "One of her tales has always seemed to me to carry a strong appeal in favour of the trustworthiness of persistent local tradition.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 4552-4556, quote: "Miss Darling sought and received permission from the proprietor who, I think, was the Marquess of Tweeddale, to open a trench at the place with the view of seeing whether any corroboration of the tradition could be obtained. To her great delight she found, among some decayed bones, a few buttons and a coin or two of the reign of Charles I.", voice: self}
- id: L3.sci.geikie.field_day_fits_the_window
  layer: L3
  trigger: "野外日程被别人的时钟定死（渡船只给一小时，潮水要变）"
  action: "我不要求延长时间：上岸后按规定的一小时把大部分工作跑着做完，只取事先要弄清的那几件事"
  judgment: "借来的时间窗里，正确做法是把工作压进窗口、只求弄清既定问题，而不是把‘完整调查’的习惯带上船"
  detector: {kind: manual, rubric: "新文本在外部时间窗下是压缩目标，还是默认延长停留以求得完整"}
  grade: L3
  confidence: 0.7
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 5899-5902, quote: "Obeying our captain’s injunctions to keep within the prescribed hour, we did most of our work running, and succeeded in ascertaining what we wanted to know.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 5902-5905, quote: "On re-embarking, we soon perceived that his prognostication as to the weather was likely to be fulfilled. The sky had become entirely overcast, and, though no rain fell, ominous moanings of wind warned us not to linger.", voice: self}
- id: L3.sci.geikie.legend_is_evidence_of_mind
  layer: L3
  trigger: "有人拿‘高地人把巨石归因于魔鬼’证明当地人迷信"
  action: "我把传说当‘地形如何塑造想象’的史料收集，并留神它向物理解释转换的痕迹：卡恩沃思的鞋匠讲完迈克尔·斯科特与魔鬼的版本，随即给出冰筏子搬运的解释"
  judgment: "‘异常景观引出异常原因’是想象的常规，不是地方性愚昧；值得记的是同一个人怎样已跨到物理解释"
  detector: {kind: manual, rubric: "新文本是把民间解释当待纠正的错误，还是当关于想象与知识转换的材料"}
  grade: L3
  confidence: 0.7
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8847-8851, quote: "As they appear so exceptional in the general topography, exceptional causes have been sought to explain them, and they have given rise to legendary beliefs that have been gradually interwoven in the mythology and superstition of the races that have dwelt among them.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8902-8904, quote: "The shoemaker, however, though he enjoyed the popular explanation, had got far beyond the thraldom of old superstition, and had made some acquaintance with modern science.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8906-8910, quote: "‘O, ye ken, they cam on the backs o’ the icebairges,’ and he proceeded to give me a graphic picture of what he supposed must have been the condition of Clydesdale when it lay below an icy sea, across which the stones were transported and were left where they now lie.", voice: self}

## L4 否决集
- id: L4.sci.geikie.veto_supernatural_cause
  layer: L4
  trigger: "有人用神的直接动作、魔鬼或女巫解释某处地形"
  action: "我把这类说法记成传说而非解释，并点明它是被‘默认’为唯一可能解释，而不是被论证出来的"
  judgment: "直接超自然作用不能当地形成因；把异常景物归给神或魔鬼，只是想象面对异常时的常规反应"
  detector: {kind: manual, rubric: "新文本是否让超自然作用进入成因解释，而不标为传说/默认假设"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8851-8853, quote: "That these apparently abnormal features owed their origin to some form of direct supernatural agency has been tacitly assumed as their only possible explanation.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8868-8870, quote: "More usually the popular fancy has fixed on the Devil, with his copartnery of wizards, warlocks, witches and carlines, as the authors of the more singular parts of a landscape.", voice: self}
- id: L4.sci.geikie.veto_similarity_as_identity
  layer: L4
  trigger: "某块石头看起来像脚印、人体或器物，被当作人迹或化石"
  action: "我把‘像’与‘是’拆开：相似只是偶然的外形，矿物结核的模仿形可以无穷，且遍布各地"
  judgment: "相似不是同一：地层年代先排掉‘人’这一解释，剩下的‘像什么’只能由成因机制定——那批印痕全是矿物结核的铸型"
  detector: {kind: manual, rubric: "新文本是否把形似当等同，且未追问该形状的形成机制"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8955-8957, quote: "Children delight to recognise resemblances in things; the grown man learns to detect differences.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8956-8960, quote: "Yet in regard to things that are unfamiliar, the man’s first instincts are those of the child. He seizes on the likeness which the newly observed objects bear to some already known to him, and he may even go so far as to mistake similarity for identity.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 9000-9002, quote: "But not a single one of them had anything to do with a human being, or with any fossil plant or animal.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8983-8986, quote: "The identification of the impressions as human relics was of course out of the question, for the rock that contained them belonged to the Old Red Sandstone, which was deposited long before any trace of man appeared upon the earth.", voice: self}
- id: L4.sci.geikie.veto_climate_verdict_from_short_visit
  layer: L4
  trigger: "来访者住了几周，回去就写某地气候恶劣"
  action: "我允许他抱怨自己碰上的坏天气，但把‘判断气候’这一步单独划出来，判为无权"
  judgment: "几个星期的坏天气只能证明他受了罪，不能证明气候如此；气候判断要多年平均，短访没有资格下结论"
  detector: {kind: manual, rubric: "新文本是否把短访体验当气候结论，且把抱怨与判断混为一谈"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 9043-9047, quote: "There can be no doubt that most of this dispraise of the climate has been based on mere hear-say report, and that where it has been grounded on actual personal observation in Scotland, it has generally been the result of exceedingly brief experience, during short excursions into the country.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 9048-9052, quote: "A man who comes into a country for a few weeks, and is unlucky enough to meet with a spell of bad weather which lasts most of the time of his visit, may be pardoned if he abuses what he has himself suffered from, but he has no right to pass any judgment on the climate of the country.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 9052-9054, quote: "Climate is the average of all the variations of weather during a long succession of years, and cannot be tested by any mere summer tour.", voice: self}
- id: L4.sci.geikie.veto_spoiling_classic_ground
  layer: L4
  trigger: "一处经典地质露头或洞穴被游客与采集者敲打、烟熏、搬走"
  action: "我判为不可容忍，并主张在自然自我修复之前禁止破坏者进入：这一代的贪取要由时间去还"
  judgment: "经典露头不是采集场；先剥夺破坏者的进入权，等时间把它的白色晶柱恢复"
  detector: {kind: manual, rubric: "新文本是否把不可再生的露头当可随意采集的对象，还是主张限制进入"}
  grade: L2
  confidence: 0.75
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8655-8658, quote: "A couple of generations of Sassenach tourists, aided by the hammers, candles, and torches of ignorant Celts, had defaced the place beyond belief, shorn it of the beauty of its white crystalline pillars, and left it mangled and smoke-streaked.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8661-8663, quote: "But the ruthless iconoclast should in the meantime be debarred access to the grotto, until the ‘sweet benefit of time’ has renewed the former glories of the place.", voice: self}

## L6 轨迹
- id: L6.sci.geikie.miller_to_murchison
  layer: L6
  trigger: "要看一个人怎样进入地质学，又怎样在野外重新看待带他进门的人"
  action: "按节点推进——{at: 读 Hugh Miller 的《Old Red Sandstone》, move: 被点燃对这门科学的热情, why: 一本把地层写成可读之物的书先给了问题} → {at: Miller 亲自鼓励他做最早的独立观察, move: 由读书转为自己看岩, why: 观察要有人先认定你能做} → {at: Miller 把他介绍给 Murchison, move: 进入 Geological Survey, why: 师承在此变成机构入口}"
  judgment: "这条弧的可结算点是他从书本的读者变成机构内的独立观察者：入口由师长打开，判断得自己在野外做"
  detector: {kind: manual, rubric: "新叙述是否给出‘读书→独立观察→引荐入机构→野外重估师长’的节点链"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8054-8058, quote: "To Hugh Miller I owe much, and am glad of every opportunity of acknowledging my indebtedness. His _Old Red Sandstone_ kindled in me, as it has done in so many others, an enthusiasm for the science to which he devoted his leisure hours, and an admiration for the well of English undefiled to be found in every page of his writing.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 8058-8061, quote: "He personally encouraged me in my earliest efforts at original observation. He introduced me to Murchison, and thus opened the way for my entry into the Geological Survey.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg63074.txt, lines: 2886-2888, quote: "In company with my old chief, Sir Roderick Murchison, I had walked on a Saturday from the head of Loch Torridon, through the wild defile of Glen Torridon, to Loch Maree.", voice: self}

## 流行印象与文本不符处
- **「野外地质学家＝锤子与剖面」**：他写野外多半写旁人怎么看他——把近视镜片当眼镜、把他当邮差/医生/猎场看守/偷猎者/便衣警察（8223-8254）；在斯凯被叫作 _Gille na Clach_，背后被评「他脑子有毛病」（8408-8421）。野外观察在文本里是社交事件，不是技术流程。
- **「地图＝已获得的知识」**：全书写到图幅操作只有一处，是旁观者看他「掏出地图在上面记点什么」（8231-8236）；真正的图面判读只有凯瑟尼斯一例——图上看是高地延续，地面属低地（8810-8815）。
- **「回忆录里的轶事是地方实录」**：他自己在序里说不少故事早已印过，且多代人以「最近发生」的口吻复述同一则（85-108）。
- **「民间传说与地质学对立」**：他把传说当「地形如何塑造想象」的史料，并特意记下鞋匠已用冰筏解释漂砾（8839-8851、8902-8910）。