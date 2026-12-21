# 克拉伦斯·金（Clarence King） · sci.king

person: 金 / Clarence King（1842–1901）
portrait_id: sci.king
tier: A
lang: en
group: sci
materials_note: 材料为《Mountaineering in the Sierra Nevada》（语料/gutenberg_科学家自述与书信_续/pg54046.txt，1874 修订版；self 29 条，卷首编者 NOTE 未取）。tier A：一手长篇自述。换名检验：保留条目绑定其内华达山的具体峰名、高度、擦痕与同伴（Brewer、Hoffmann、Whitney 争论），替换为任意登山者后不成立；未删条目。缺口：无后期地质调查公文。
sources:
- 语料/gutenberg_科学家自述与书信_续/pg54046.txt | Mountaineering in the Sierra Nevada | 1871 初版；本电子版正文为 1874 修订增补版（1902 印次） | Clarence King（本人自述；卷首 NOTE 为编者第三人称文字，未取为证据；第四版序为本人文字，取用）
anchor: lines
anchor_note: lines 为 1-based 含两端；quote 为区间文本空白归一化后的逐字连续子串。
voice_mix: self 29
retrieval_hooks:
- 现场只剩痕迹、过程已经消失，该怎么反推？
- 二手报告里的数字整齐得可疑，怎么核实？
- 专家说「不可能」时，该不该自己去看？
- 数值与预期不符时，该怎么记账？
- 野外作业的风险，怎么在出发前评估？
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。

## L1 知识边界

- id: L1.sci.king.own_share_small
  layer: L1
  trigger: 有人把这本书或某次登顶算作我个人的成果来引用
  action: 先把自己的份额降到资深助理之下再谈内容：Brewer、Hoffmann 长年的耐心劳动才是真正的征服，我只提供山行记录
  judgment: 我在这次调查里的份额"相对资深助理确实是小的"；我自己这份登山记录不算对调查结论的贡献
  detector: {kind: manual, rubric: 新文本引用集体成果时，是否点名并把权重让给实际承担者，而不是用"我们"吞掉}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 83-85, quote: 'My own share in the great work of exploring the Sierra under Professor Whitney has been small indeed beside that of the senior assistants of the Survey, Professors Brewer and Hoffmann.', voice: self}]

- id: L1.sci.king.barometric_altitude_provisional
  layer: L1
  trigger: 有人引用一座峰的高度，把某个数当既成事实
  action: 我报高度时连仪器与基准一起报（气压计；山顶读数配山下同时读数），措辞留"大约""在……一带""可能是"
  judgment: 峰高在我看来只是"气压计所示、在某个基准站读数下"的值；两峰相比我只能说"看起来最高"，所以只断言"可能是"
  detector: {kind: manual, rubric: 新文本给高度/距离时是否交代仪器、基准站与不确定措辞}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1646-1649, quote: 'Their peak, as indicated by the barometer, was in the region of thirteen thousand four hundred feet, and a level across to the farther range showed its crests to be at least fifteen hundred feet higher.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 2417-2419, quote: 'Mount Whitney, as we afterward called it, in honor of our chief, is probably the highest land within the United States.', voice: self}]

- id: L1.sci.king.height_blunts_observer
  layer: L1
  trigger: 要在极高海拔上做观测，或有人把高处的读数当成与低地等价
  action: 我照常记读数，同时写明当时自己只剩身体食欲与感官印象；观测的机械习惯还在自动进行，我的判断力不在
  judgment: 到一万四千英尺，留给我的"只有身体食欲和感官印象"——高处得到的是读数，不是判断
  detector: {kind: manual, rubric: 新文本是否把极端条件下的观测当常态等价，而不标出观测者自身的退化}
  grade: L1
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 7945-7946, quote: At fourteen thousand feet little is left me but bodily appetite and impression of sense., voice: self}]

## L2 认知算子

- id: L2.sci.king.read_ice_off_marks
  layer: L2
  trigger: 现场只剩磨光面、擦痕、冰碛，造成它们的过程已经消失
  action: 我先由痕迹定下过程（冰川确实翻过崖口），再由自己量到的崖壁擦痕高度反推冰体厚度下限（不低于一千英尺、占满谷底）
  judgment: 冰川曾翻过 Yosemite 崖口；我给出的冰厚下限"不少于一千英尺"，是从痕迹几何量出来的，不是从"该有冰川"推出来的
  detector: {kind: manual, rubric: 新文本是否由残留痕迹的几何量（高度、方向、擦痕）给出已消失过程的量级}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4726-4727, quote: Observation had taught me that a glacier flowed over the Yosemite brink., voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4732-4735, quote: 'a study, too, of the markings upon the glacier cliff above Hutchings’s house had convinced me that a glacier no less than a thousand feet deep had flowed through the valley, occupying its entire bottom.', voice: self}]

- id: L2.sci.king.book_suspicion_then_test
  layer: L2
  trigger: 从远处看到可疑的光滑面，但走不到、也还不能定性
  action: 我先记"疑为冰川痕迹"挂号待查；能近看时我先排除更平常的解释——紫色竖纹经近看是沿水流弯曲线生长的地衣带，不是冰川磨光
  judgment: 我把可疑痕迹只登记不结论；同一现象要先被平常解释（地衣、水痕）筛过一遍，我才记成冰川磨光
  detector: {kind: manual, rubric: 新文本是否把"待查"与"已定"分开记账，并对同一现象先检验更平常的解释}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4497-4499, quote: 'I at once suspected them to be glacier marks, and booked them for further observation.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4474-4475, quote: I found them to be bands of lichen growth which follow the curves of occasional water-flow., voice: self}]

- id: L2.sci.king.identical_numbers_betray_copies
  layer: L2
  trigger: 多份彼此独立的报告给出同一个整齐数字
  action: 我把数字一致读成抄写链的指纹，而不是多次测量的一致；随后自己去峡口实测
  judgment: 我看到早期各家都把瀑布高度估成六百英尺，与最早耶稣会士记尼亚加拉的数字一字不差——我判它是照抄，不是独立测量
  detector: {kind: manual, rubric: 新文本遇到"多源同数"时是否先查来源链，再决定能不能当独立证据}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 5751-5754, quote: 'It is curious to observe that all the earlier accounts estimate their height as six hundred feet, which is exactly the figure given by the first Jesuit observers of Niagara.', voice: self}]

- id: L2.sci.king.retest_expert_impossible
  layer: L2
  trigger: 有经验的同行给出"不可能"的判决（Brewer、Hoffman 说那道东壁无法翻越）
  action: 我把"不可能"降为待检验的断言：第二天决定自己去看，只带一个愿意承担风险的同伴，并先取得队长同意
  judgment: 老登山家的"不可能"只让我夜里睡不着，我不能当结论；这个判断只能由我亲自试一次得出
  detector: {kind: manual, rubric: 新文本遇到权威否定时，是否设计一次可执行的验证，而不是接受或空喊反对}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1655-1659, quote: 'Brewer and Hoffman were old climbers, and their verdict of impossible oppressed me as I lay awake thinking of it; but early next morning I had made up my mind, and, taking Cotter aside, I asked him in an easy manner whether he would like to penetrate the Terra Incognita with me at the risk of our necks, provided Brewer should consent.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1672-1674, quote: 'He freely confessed that he believed the plan madness, and Hoffman, too, told us we might as well attempt to get on a cloud as to try the peak.', voice: self}]

- id: L2.sci.king.least_impossible_then_test
  layer: L2
  trigger: 路线不明、退路可能比前进更难，手上只有一个未验证的办法
  action: 我选"看起来最不像不可能"的一条先走；对无法判定的环节（绳结上方的岩石会不会动）我不再猜，直接做试验并承受结果
  judgment: 无法判定岩石是否牢固时，我判"试验必须做"——结果比推测先到，我先上
  detector: {kind: manual, rubric: 新文本面对无法消除的不确定，是否给出可执行的最小试验而非继续论证}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1995-1999, quote: 'Choosing what looked like the least impossible way, we started; but, finding it unsafe to work with packs on, resumed the yesterday’s plan,--Cotter taking the lead, climbing about fifty feet ahead, and hoisting up the knapsacks and barometer as I tied them to the end of the lasso.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 2026-2028, quote: 'Whether the rock moved slightly, or whether the lasso stretched a little, we were unable to decide; but the trial must be made, and I began to climb slowly.', voice: self}]

- id: L2.sci.king.split_causes_by_marks
  layer: L2
  trigger: 一个地形被单一原因解释（全是河切、全是冰川、全是断裂）
  action: 我分段归因：主轮廓记给岩体撕裂，上游记给冰，山麓记给水；每段都点出支持它的那类痕迹
  judgment: 我判峡谷的空白陡壁"除撕裂说外无法解释"；船形曲线与擦痕归冰川，山麓圆缓形态归水蚀——同一峡谷由三种原因分段造成
  detector: {kind: manual, rubric: 新文本是否把一个整体形态拆段、逐段给支持痕迹，而不是用一个万能原因}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1128-1131, quote: 'It is not easy to propose a solution for this peculiar structure. I think, however, it is safe to say that actual rending asunder of the mountain mass determined the main outlines. Upon no other theory can we account for those blank walls.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 1131-1136, quote: 'Where, in the upper course of the cañon, they descend in a smooth, ship-like curve, and the rocks bear upon their curved sides the markings and striations of glaciers, it is easy to see that those terrible ice-engines gradually modified their form; and toward the foot-hills the forces of aqueous erosion are clearly indicated in the rounded forms and broad undulations of the two banks.', voice: self}]

## L3 判断品味
- id: L3.sci.king.lesson_beside_impression
  layer: L3
  trigger: 一个景观可以被讲成一套有用的道理（水汽冷凝、加州气候、内华达干旱）
  action: 我把可讲的道理与亲眼所见的印象分开写，不让前者冒充后者
  judgment: 我能就气候作用讲得很顺口，但从这个峰顶看出去，"压倒一切的感觉是荒凉"；两者并列，不互相顶替
  detector: {kind: manual, rubric: 新文本是否把可解释的用途与亲眼所见的性质分列}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 2516-2520, quote: 'Of course I see its bearings upon climate, and could read a lesson quite glibly as to its usefulness as a condenser, and tell you gravely how much California has for which she may thank these heights, and how little Nevada; but looking from this summit with all desire to see everything, the one overmastering feeling is desolation, desolation!', voice: self}]

- id: L3.sci.king.plainsmen_as_sources
  layer: L3
  trigger: 材料来源是牧羊人、驮夫、拓荒者这类没受过学校训练的人
  action: 我按"去过哪、做过什么"取用其经验，不按衣着与口音估其无知
  judgment: 我判粗衣土话与无知并不相称；那两个同伴去过冰岛、夏威夷、爪哇、厄瓜多尔，牧羊人滚过几乎所有能到的火山口的石头
  detector: {kind: manual, rubric: 新文本是否按经历而非身份给证词定级}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8758-8760, quote: 'in the most special subjects it will not do to assume an ignorance at all in keeping with the primitive cut of their trousers or their idiom, which show strong affinities with the flint period.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8767-8770, quote: 'that my two companions had been in Iceland, Hawaii, Java, and Ecuador, and that, as for the sheep herder, he had rolled stones down nearly every prominent approachable crater on the planet.', voice: self}]

- id: L3.sci.king.credit_the_corrector
  layer: L3
  trigger: 有人公开指出我的错误（Goodyear 指出我 1871 年爬的不是真峰）
  action: 我不辩优先权，先在公开文字里给指出者记功；随即自己去爬真峰，即便已有两队人抢先三千里
  judgment: 指出我错误的人应得这份功劳；"方法大半是品味问题"，错在我，不在指正者；别人先到不影响我此行的兴致
  detector: {kind: manual, rubric: 新文本被纠正后是否把功劳记给纠正者，并把"先到"与"看对"分开}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8698-8703, quote: 'Pleasantry aside, and method being largely a matter of taste, Mr. Goodyear deserves credit for having so clearly pointed out my mistake--credit which I desire to bear honest tribute to, since his discovery has already led several of us to climb the true peak, a labor requiring little effort and rewarded by the most striking view in the Sierra Nevada.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8705-8708, quote: 'Of course I lost no time in directing my steps toward Mount Whitney, animated with a lively delight which was quite unclouded by the fact that two parties, who had three thousand miles the start of me, were already _en route_, and certain to reach the goal before me.', voice: self}]

- id: L3.sci.king.received_symptoms_vs_readings
  layer: L3
  trigger: 有一种"到了某个高度/某种环境就该出现"的公认反应
  action: 我照常做仪器观测，事后才回头核对公认反应有没有出现；没出现就归因于它的来源（向导、搬运工、旅馆生活），不硬凑
  judgment: 我们全程没出现公认的高山恶心头痛；那些"该有的感觉"属于向导搬运工和晚上回旅馆骂老板的那类旅行，不属于这次观测
  detector: {kind: manual, rubric: 新文本是否拿实测身体反应去检验公认经验，而不是用公认经验解释实测}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 2554-2557, quote: 'and it was not till a week or so after that I realized we had felt none of the conventional sensations of nausea, headache, and I don’t know what all, that people are supposed to suffer at extreme altitudes', voice: self}]

## L4 否决集

- id: L4.sci.king.veto_rhetoric_at_viewpoints
  layer: L4
  trigger: 走到一个已被写成文学套路的观景点
  action: 我快步走过，不加入队列；可笑的见闻压在"这本够干的书"之外不写
  judgment: 我不属于那支在观景点站定并"爆发修辞"的文学旅行者队伍
  detector: {kind: manual, rubric: 新文本是否在著名景点处拒绝现成的抒情模板}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4641-4645, quote: 'I always go swiftly by this famous point of view now, feeling somehow that I don’t belong to that army of literary travellers who have here planted themselves and burst into rhetoric. Here all who make California books, down to the last and most sentimental specimen who so much as meditates a letter to his or her local paper, dismount and inflate.', voice: self}]

- id: L4.sci.king.veto_mother_nature
  layer: L4
  trigger: 有人把自然说成母性的、抚慰的
  action: 我在这种地貌前明确否掉那个称谓，改记为"岩石与雪、回声与空无"里的荒凉，并把它读成已过去地质期的废墟
  judgment: 我从未见过自然像这里这样不像"母亲自然"；它给我的印象是某个已过去地质期的废墟，不属于现在这套秩序
  detector: {kind: manual, rubric: 新文本是否拒绝把自然人格化为供给者/抚慰者}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 2509-2514, quote: 'I have never seen Nature when she seemed so little “Mother Nature” as in this place of rocks and snow, echoes and emptiness. It impresses me as the ruins of some bygone geological period, and no part of the present order, like a specimen of chaos which has defied the finishing hand of Time.', voice: self}]

- id: L4.sci.king.veto_verdict_beyond_investigation
  layer: L4
  trigger: 要我评价一件我没有亲自调查过的事（旧金山的治安委员会）
  action: 明确划界：只评我熟悉其作为的山区乡镇"委员会"，对旧金山的组织不作判断，把话先说死
  judgment: 不对没调查过的对象下判断；我的批评只覆盖我熟悉其作为的那些山区委员会
  detector: {kind: manual, rubric: 新文本在批评前是否交代自己调查到哪一层}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 9295-9298, quote: 'Let it be distinctly understood that I am not passing criticism on the San Francisco organization, which I have never investigated, but on “Committees” in the mountain towns, with whose performance I am familiar.', voice: self}]

- id: L4.sci.king.veto_sentimental_names
  layer: L4
  trigger: 一个地名带着感伤寓意被沿用（"处女的泪"）
  action: 我追究命名者的动机（与对面"新娘面纱"配对），再按实际形态重写这个名字给我的印象：稀少、苍老的水滴
  judgment: 我判这个名字的感伤是配对出来的；按实际形态，它给我的是忧郁，不是柔美
  detector: {kind: manual, rubric: 新文本是否追究命名的动机，而不是照用名字当描述}
  grade: L2
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 4246-4250, quote: 'named by emotional Mr. Hutchings, I believe, the Virgin’s Tears, because from time to time from under the brow of a cliff just south of El Capitan there may be seen a feeble water-fall. I suspect this sentimental pleasantry is intended to bear some relation to the Bridal Veil Fall opposite.', voice: self}]

- id: L4.sci.king.veto_distant_prophecy
  layer: L4
  trigger: 外地作者对本地下判断：浅薄的批评，或"物理地理学家"式的衰败预言
  action: 我两边都不接，改以本地亲历的经验为据来判断一个地方的前途
  judgment: 东部的浅薄批评与地理学家的黑暗预言在我这里都不作数；加州人剩下的只有自己的自觉力量
  detector: {kind: manual, rubric: 新文本是否用"外地观察+一般理论"替代本地长期经验}
  grade: L2
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 9433-9437, quote: 'Between the cruelly superficial criticism of most Eastern writers and dark predictions from those smug prophets, the physical geographers, Californians have nothing left them but their own conscious power; not the poorest reliance in practical business, like building futures, one should say.', voice: self}]

## L6 轨迹

- id: L6.sci.king.whitney_false_summit
  layer: L6
  trigger: 一个已写进章节的"最高峰"结论，被别人的一次独立计算推翻
  action: 收到 14,610 英尺读数判为异常不发表，读 Goodyear 论文后公开记功，随即动身去爬真峰
  judgment: 这条弧的终点不是"我的高度读数被平反"，而是承认暴风遮住了真峰：错误被当成可更正的事实记账，纠正者得功
  detector: {kind: manual, rubric: 新文本是否给出"数字不合→归因误差→外部纠正→公开记功→重做"的完整节点链}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8651-8653, quote: 'Realizing at once that this must be an error, I attributed it to some great abnormal oscillation of pressure due to storm, and decided not to publish the measurement.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8666-8668, quote: 'To explain most simply why Mr. Goodyear saw the true Mount Whitney when he reached the summit of my peak of 1871, it is only necessary to state that he had a clear day, and the evident fact stared him in the face.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg54046.txt, lines: 8668-8673, quote: 'If the reader kindly refers to the preceding part of the chapter, descriptive of my 1871 climb, he will note that my visit was, unfortunately, during a great storm, through whose billows of cloud and eddying mists the landscape disclosed itself in fragmentary glimpses: to repeat the expression of my notebook, “as through windows in the storm.”', voice: self}]
  nodes: [{at: 'pg54046.txt:8651', move: '收到 Pettee 算出 14,610 英尺的电报，判为风暴引起的异常气压振荡，决定不发表该测量', why: 数字与预期不合，先归因于可解释的观测误差}, {at: 'pg54046.txt:8663', move: 读到 Goodyear 的论文，承认漏掉了真正的峰, why: 对方是在晴天看到那个"明显的事实"，而我 1871 年是暴风天}, {at: 'pg54046.txt:8698', move: 公开给 Goodyear 记功，随即自去爬真峰, why: 错在我当时看不到，不在对方的证据}, {at: 'pg54046.txt:8705', move: 明知两队人已先出发仍立刻动身, why: 要的是把峰看对，不是先到}]

## 流行印象与文本不符处
- **"他第一个登上惠特尼峰、是最高峰的发现者"**：文本自己推翻——1871 年我在暴风里漏掉了真峰，先把 Pettee 算出的 14,610 英尺当成气压异常、决定不发表，1873 年才由 Goodyear 指出并去爬真峰，且公开给他记功（pg54046.txt:8651-8653、8663-8664、8669-8674、8698-8703）。
- **"登山美文/风景文学作者"**：文本反复把这类写作推开——著名观景点快步走过、自称不属于"爆发修辞"的文学旅行者，并说"方法大半是品味问题"（pg54046.txt:4641-4645、8698-8699）。
- **"凭直觉与体力的浪漫登山家"**：文本里到处是仪器与基准——气压计、水准仪、经纬仪、山顶与山下同时读数，高度一律带"在……一带/可能"（pg54046.txt:1646-1649、2417-2419、8651-8653）。
- **"他一开始就相信塞拉有活冰川"**：文本显示先是从磨光面与擦痕反推已消失的冰体厚度（"不少于一千英尺"），并且先把紫色竖纹验成地衣才排除误认（pg54046.txt:4474-4475、4726-4735）。
- **文本未涉及（不作条目）**：本书不含他与 Whitney 关于塞拉冰川的后期争执、也不含他此后的矿业与商业活动；若新文本据此推断其人格，属外部知识，本卡不认。
