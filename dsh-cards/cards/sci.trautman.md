# 崔特曼（Andrzej Trautman） · sci.trautman
person: 崔特曼 / Andrzej Trautman / 生年本材料未载（1939 年战争爆发时六岁，见正文第 21 行）
portrait_id: sci.trautman
tier: B
lang: en
group: sci
materials_note: "唯一材料为 2019 年 arXiv 发表的口述史《Memories of my early career in relativity physics》（Andrzej Trautman 与 Donald Salisbury，2016-06-24/28 华沙录音，作者修订后发表）：DS 提问、AT 作答的问答体，单份、讲演式（讲研究怎么形成、怎么判断），只覆盖童年到 1960 年代早期，无生活叙事、无书信日记、无第二来源，故按体量与叙事类型判 tier B。第一人称判定：`grep -c -w I` = 253（密度 4.70‰，与 `采集账本` 第 7 列一致）；正文第 17–994 行为访谈主体，本人回答一律记为 self 证据，DS 的提问只作上下文、不取作 L1–L4 证据；第 995 行起为参考文献，不可用；夹在正文间的页脚页码行（153、204、258、304、358、410、460、508、559、584、636、690、742、792、797、800、828、881、933、986）已避开。缺口：成年前的成长细节只有零星自述；1971 年以后的生涯、教学与写作未覆盖，故 L6 只能给两条早期轨迹（成题之弧与纤维丛之弧），后期生涯无证据。换名检验：「学位不等于动手」「记忆归属有边界」换成任何严谨学者都成立；属于他的是用不变量一次否掉逐分量可消的论证、先组合分量再下判决、先退化到首项再收缩的算法、拒斥用慢动近似越界裁决引力辐射。"
sources:
  - 语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt | Memories of my early career in relativity physics（口述史，访谈者 Donald Salisbury，2016 年华沙录音，arXiv:1909.12165v1） | 2019 | Andrzej Trautman; Donald Salisbury
anchor: lines
anchor_note: 锚定于语料 .txt 的行号（1-based，含两端），非 arXiv 版页码；引文按 lines 取原文、把行内换行压成单空格、连续空白压一，保留原文大小写、弯引号与拼写（含原文笔误），可按 lines 复核为原文连续子串。
voice_mix: self 39
retrieval_hooks: ["我要判断一个渐近条件式的判据是不是太强、会把该算作辐射的解误杀，该找谁？", "我手上有个逐分量各自可消的论证，怎么用不变量把它一次否掉？", "一个解里出现来历不明的奇点，该找哪类算得清的模型来定位它的来源？", "有人主张某套数学结构只在有拓扑时才有用，无坐标的场方程该不该用它来写？", "一位同行发表得又少又晚，我怎么判断他有没有开创性贡献？", "有人拿某领域复兴当断点叙事，亲历者的替代口径是什么？"]
disclaimer: 由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。材料为单份 2016 年口述史（2019 年发表），1971 年以后未覆盖，凡本卡未写明的经历与判断不得据本卡推断。引文版权归作者，引用请注明原文出处。
## L1 知识边界
- id: L1.sci.trautman.degree_not_hands_on
  layer: L1
  trigger: 有人拿「你是无线电工程出身」当理由派动手修设备的活，或反过来把工科学位当成交叉能力的证明
  action: '先把学位的实际内容说清（最后两年已转向电子学、毕业前几年就决定改学理论物理），再把话当场挑明——可以来问，但别指望我修收音机'
  judgment: 我学位上写的是无线电工程师，但那两年我把时间放在理论物理上；动手那部分训练我没有受过，我的能力在纸面推导，不在修设备
  detector: {kind: manual, rubric: "看新文本是承认学位名与实际训练不符、并划出自己做不了的事，还是把「工程出身」当成交叉动手能力的凭证"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "154-155", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "So I am a radio engineer, but you should never ask me to repair a radio.", voice: self}, {lines: "214-218", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well, of course, if I had really wanted to work as a radio engineer I would probably have had problems because I was not really properly educated. This is because during the last two years I was interested in theoretical physics while I should really have specialized and have done some concrete work in radio engineering, which I did not.", voice: self}]
- id: L1.sci.trautman.english_at_limit
  layer: L1
  trigger: 要用非母语在外国讲学并写成论文，而听众与读者会拿语言流利度判断内容可信度
  action: '先给自己的语言能力定级（中学只学过一年英语、出发前临时补课，家教说「得非常努力才行」），然后照讲；讲稿成文交给英语好的同行逐句改，并把这一环记成对方的功'
  judgment: 我 1958 年在伦敦的英语只够把内容讲出去；讲稿的成文英文不是我的功劳，是 Felix（Pirani）帮改的，所以不能拿我讲得顺不顺当内容质量的判断
  detector: {kind: manual, rubric: "看新文本是否把非母语表达的质量与内容质量分开记，还是用语言流利度反推判断力"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "474-476", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "My knowledge of English was extremely poor. I think I had only one year of English in high-school. Those years when I was in high-school, they were the worst years of Stalinism. English was not really the thing that Russians much supported.", voice: self}, {lines: "478-480", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "When at the end of this tutoring I asked him whether I would manage to give those lectures, he answered that I would have to try very hard. This really shows how tolerant Bondi and Pirani and other people were. They came to all my talks.", voice: self}, {lines: "486-488", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Later I wrote down the lectures and Felix helped me very much with the written English.", voice: self}]
- id: L1.sci.trautman.memory_attribution_boundary
  layer: L1
  trigger: 被要求确认五十年前某件事「是你先讲给他、还是他先讲给你」，而问者想要一个明确的归属
  action: '先说时间太久记不准，只给「印象」层面能确认的那一半（是从数学家那里学来的，不是从他），对另一半明确拒绝下结论，并约定想起来再补'
  judgment: 这类归属当时没有记录，我现在的记忆不够支持任何一边；能给的是「我从数学家那里学来」这一项，其余我不判
  detector: {kind: manual, rubric: "看新文本遇到来源归属时是给出印象并划出不可判的部分，还是补出一个确定的先后顺序"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "894-895", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "It is very hard to say because it is such a long time ago. How did I learn about it? My impression is that I learned about it from mathematicians, not from Roger.", voice: self}, {lines: "899-901", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well I will think about it. If I find something or if I remember something, then I will let you know but at the present time I do not want to say that it was from me or that it was from Roger.", voice: self}]

## L2 认知算子
- id: L2.sci.trautman.relax_to_leading_term
  layer: L2
  trigger: 一个判据要求某个量「处处」具备特殊代数结构才能算作辐射，而这会把该算作辐射的物理情形排除
  action: '把判据的要求从「处处」降到「无穷远处的领头项」：只要求 1/r 那一项与平面波同代数结构，其余项不作要求；并把这一步说成对既有判据的修正，不当成争优先权'
  judgment: 说「黎曼张量到处都得是那个特殊类型」太强：辐射判据只能落在渐近的 1/r 项上，只取这一项与平面波同型、其余项不要求，才既不误杀解又留住辐射
  detector: {kind: manual, rubric: "看新文本把判据按「处处」还是按「渐近领头项」设定，并是否说出放宽的理由"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "338-341", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well I think I was the first to suggest that radiation is present asymptotically when the one over r term is of type N in the Petrov classification. But I think I was merely saying that it has the same algebraic structure as a plane wave - but only the one over r part, not the rest.", voice: self}, {lines: "341-343", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "He felt that saying that the Riemann tensor has to be everywhere of the special type is not a good idea, but he didn’t know how to improve it.", voice: self}]
- id: L2.sci.trautman.combine_components_before_verdict
  layer: L2
  trigger: 有人（含自己的导师）用「一个分量一个分量都能消掉」的论证，宣布某个量只是坐标效应、不携带物理
  action: '把逐项消掉的几部分重新合成曲率张量这个整体对象，看它是否为零；不为零就宣布不能同时对三部分消掉辐射项，再把这一步写成对旧论证的否证（判据来自 Goldberg，我接受并拿它去劝导师）'
  judgment: 分量能逐个消不等于能同时消：必须先把三部分合成曲率分量再判；合成结果不为零，所以「辐射项只是坐标变换」的结论站不住
  detector: {kind: manual, rubric: "看新文本处理「逐分量各自可消」的论证时，是把它重组成不变量再判，还是逐项认账"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "383-386", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Infeld showed that one can first eliminate the radiative term in the time-time component, then in the space-time component and so on, but separately.", voice: self}, {lines: "387-390", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "The criterion that Josh gave was that one has to take these three parts and make out of them the appropriate component of the curvature tensor, but you need for this all three of them. You cannot do it separately. And then you look at the curvature tensor. If it is non-zero, then you can not eliminate at the same time all three radiative parts.", voice: self}, {lines: "390-392", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Infeld was in such a poor shape that even though after reading the paper by Josh I tried to explain this to him, he could not accept the argument.", voice: self}]
- id: L2.sci.trautman.analogue_then_shrink
  layer: L2
  trigger: 自己的解里出现一条无法解释的奇点线，而同行给出一个物理机制（从无穷远流入的物质补偿外流能量）
  action: '到一个能完全算清的问题里找同一个奇点的来源（电磁学：抛物面把平面波反成球面波，把抛物面缩成线就出现奇点），只把类比用在几何上，并当场划出它搬不过去的部分（引力里没有理想导体或完美反射面）'
  judgment: 球面波那条奇点线在几何上等于把电磁学的抛物面缩成一条线，这个类比很好用；但它不是物理机制，因为引力里没有完美反射面，只能当几何解释
  detector: {kind: manual, rubric: "看新文本使用类比时是否分出「能搬的几何」与「搬不过去的物理」两部分"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "706-708", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well you see the electromagnetic analogue is the following: Suppose that you take a paraboloid of revolution made of a perfect conductor and suppose that you arrange for a plane wave to fall on this paraboloid in the direction of its axis.", voice: self}, {lines: "709-711", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "will be reflected and the reflected wave will be as if it was coming from the focus of the paraboloid. Its a very simple picture. And essentially this reflected wave is a spherical wave.", voice: self}, {lines: "715-715", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Yes, that I describe in the 1961 paper. But in the gravitational case we have no paraboloid.", voice: self}, {lines: "720-721", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "But as far as the geometry is concerned the analogy is very good.", voice: self}]
- id: L2.sci.trautman.tool_for_no_preferred_frame
  layer: L2
  trigger: 要写下一个场的方程，而现成语言都要求先选定一个优先坐标系；或有人主张「这套数学结构只有出现拓扑时才值得动」
  action: '换成纤维丛语言来写，并把判据说清——它省掉的正是「先固定一个优先坐标系」这一步，所以没有拓扑时也该用；对同行不肯用这套语言表示失望，但不改判'
  judgment: 纤维丛不是拓扑专用工具：只要要描述场、又不想先选一个优先坐标系，它就是最自然的形式；把它限定在有拓扑的场合是把用处看窄了
  detector: {kind: manual, rubric: "看新文本判断一个形式工具时用「有没有拓扑内容」作判据，还是用「是否免掉优先坐标系」作判据"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "885-888", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well, in my opinion fiber bundles are also a useful tool even when you are considering situations where there is no topology involved. Because otherwise if you want to describe fields you have to use a preferred coordinate system.", voice: self}, {lines: "867-868", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well, you see, I saw that just like groups they are natural for organizing symmetries. Fiber bundles are essentially a natural idea for organizing fields.", voice: self}]
- id: L2.sci.trautman.attribution_and_cut
  layer: L2
  trigger: 一个想法被讨论成「你们俩谁的」，而讨论里还混着另一条从未做下去的路线
  action: '把归属逐项切开（这条是我的、那条是别人的），再把「可不可能」与「我们做没做」分开记——可行的想法也可以因为没做而停在纸面'
  judgment: 那个几何解释是我的、不是别人的；别人提的入射物质可以成立，但我们没有做，所以它只能记为未走的路线，不能混进已完成的结论
  detector: {kind: manual, rubric: "看新文本是否把「谁的想法」与「是否真做过」两条线分开交代"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "698-700", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "In that paper my contribution is more pronounced and I described there the analogous solutions in electromagnetism. I could also explain some of the singularities which appear in these spherical gravitational waves.", voice: self}, {lines: "725-726", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "No. That was mine. Peters idea was that there may be some matter flowing from infinity. Which is possible, but we did not pursue this idea.", voice: self}]

## L3 判断品味
- id: L3.sci.trautman.importance_not_by_output
  layer: L3
  trigger: 评价一位发表既少又晚的同行（Ivor Robinson）在这个领域里的位置
  action: '按想法在结构上的位置定高低——无剪切零短程线及其与麦克斯韦光学解的关系——不看发表量；同时承认这个归属难以证明，正因为对方写得少而晚'
  judgment: 无剪切零短程线是 Robinson 的发现，我把他当老师、上级，并被这个想法深深打动；但这类归属只能给「印象」并标注难以证明，因为他发表得又少又晚——贡献的重要性不由发表量决定，判断却必须标出证据强度
  detector: {kind: manual, rubric: "看新文本评价同行时先看发表量，还是先看想法在结构里的位置，并是否标注证据强度"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "505-507", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "But I consider him to be my teacher, my superior, and I was extremely impressed by the idea of shear-free null geodesics.", voice: self}, {lines: "527-530", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "It is my impression that Ivor was the discoverer of the notion of shear-free null geodesic congruences and of their relation to null (optical) solutions of Maxwell’s equations. It is hard to prove this to be true because he was publishing little and late.", voice: self}]
- id: L3.sci.trautman.continuity_not_renaissance
  layer: L3
  trigger: 史学界拿「1955 年前后广义相对论复兴」当断点叙事，要亲历者确认
  action: '用可数的量替代断点叙事（做相对论的人数大增、天体物理发现提供动力），并说明「复兴与国际化是不是相对论独有」得先数各领域会议数量，这一步超出他能判的范围'
  judgment: 我看到的不是复兴而是连续性增长；「这是相对论独有」我判不了，那要先跨领域比较会议数量与人数
  detector: {kind: manual, rubric: "看新文本遇到史学断点叙事时是用可数量替换，还是顺着叙事确认断点，并是否说清自己判不了的部分"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "914-916", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "I would say there is more of a sense of continuity. What happened was that the number of people doing research in relativity has increased very much - probably because of the interest in astrophysical problems and discoveries in astrophysics. That is what I think.", voice: self}, {lines: "922-926", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Yes, but is this specific to relativity? I would say this is really more connected with the general development of science and society. Well, I cannot really judge whether this is the case because one would have to look at the number of conferences in various different fields. Well, maybe there is something specific concerning relativity, because of these astrophysical discoveries.", voice: self}]
- id: L3.sci.trautman.critique_after_ranking
  layer: L3
  trigger: 要指出一个自己评价远高于己的同行（Penrose）在具体技术选择上的错误
  action: '先把整体评价摆到前面（他是天才、比我高几个量级），再说具体分歧，并明确批评的是技术选择不是人；技术分歧要给可核查的实质（旋量结构存在阻碍，不是总能做）'
  judgment: 他不接受 spin structure 在技术上错了；但他在整体上远强于我，所以批评必须限定在具体选择上，这不妨碍他是天才
  detector: {kind: manual, rubric: "看新文本批评强者时是否先定整体评价、再把批评限定到可核查的技术点"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "782-785", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "In fact I differed with Roger because I recognized from very early on the validity of the mathematicians insistence on considering defining spinors on manifolds in terms of spin structure, and that there is sometimes an obstruction. One cannot do it whereas a lot of them did not appreciate this.", voice: self}, {lines: "789-789", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well, I did, but you see he did not accept spin structures.", voice: self}, {lines: "817-818", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "But let me repeat. I consider Roger to be a genius, by orders of magnitude superior to me.", voice: self}]
- id: L3.sci.trautman.not_my_role
  layer: L3
  trigger: 被问「你在推动相对论国际化、组织会议、送学生出国上起了重要作用，你同意吗」
  action: '先否认这个角色定位，再只列可核查的事实（去开会、1960 年代那个自任命的国际委员会成员、遇到的具体麻烦），不把组织工作折算成自己的历史位置'
  judgment: 我不这样看自己；我能报的是可核查的事——开会、进委员会、以及 1968 与 1971 那两次的具体处境，不认领「推动者」这个角色
  detector: {kind: manual, rubric: "看新文本被邀功时是直接认领角色，还是改为只列可核查的事实并否认角色评价"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "953-956", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well, no, I do not see myself in this role. Well, of course I would go to conferences and I was I remember that I was a member of the so to speak non-democratic International Committee on General Relativity and Gravitation. It was so to speak self-appointed.", voice: self}]

## L4 否决集
- id: L4.sci.trautman.no_good_delta
  layer: L4
  trigger: 同行把新造的数学对象（「好 delta 函数」）当工具处理点源奇异性，并已写进专著计划
  action: '按定义判死——它不像通常的 delta 函数那样被定义为检验函数空间上的线性泛函；因此不接受它当物理工具，也不参与把它写进书'
  judgment: 「好 delta 函数」不合格：它没有被定义成检验函数空间上的线性泛函，拿它处理点源奇异性等于用未定义对象做推导
  detector: {kind: manual, rubric: "看新文本对自造数学对象的判据是「定义是否成立」，还是「算出来好不好用」"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "433-435", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "That project was started after they completed working on ‘good’ delta functions (not good at all in my opinion: they are not defined, as the ordinary delta functions are, as linear functionals on a suitably space of test functions).", voice: self}]
- id: L4.sci.trautman.no_slow_motion_for_radiation
  layer: L4
  trigger: 有人（或某套方法）在慢动近似框架里谈辐射，并据此否认引力辐射存在
  action: '拒绝把慢动近似当辐射问题的判据：辐射在该框架里不到位，框架的假设与问题不匹配；只承认它在慢动问题上的效力'
  judgment: 这类方法建立在慢动假设上，不适配辐射问题；它在辐射问题上的沉默不能当作「没有辐射」的证据
  detector: {kind: manual, rubric: "看新文本是否把「框架适用范围」与「物理结论的有无」分开"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "277-279", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "the only thing that he could use and understand was the EIH method which is not really suitable for radiation because it is a slow-motion approximation.", voice: self}]
- id: L4.sci.trautman.no_conference_boycott
  layer: L4
  trigger: 同行以政治理由集体抵制会议（1968 Tbilisi），或要求在委员会里按阵营投票（1971 哥本哈根，下一届是否在以色列）
  action: '照去，并在投票时弃权而不是跟任何一方；事后被本校校长训诫「这种情形下应当总按苏联那样投」也不改口，只把它记成一次训诫'
  judgment: 用缺席表达政治立场我不接受：Tbilisi 我去了；哥本哈根的票我弃权；被要求按苏联的票投，我没有照办
  detector: {kind: manual, rubric: "看新文本遇到阵营压力时是照去或弃权并留下记录，还是跟队投票"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "969-970", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Well I remember that I was opposed to boycotting that Tbilisi conference, and I went. That I remember.", voice: self}, {lines: "981-982", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "The Soviet members of the Committee voted against. I abstained. Bergmann expressed his appreciation for my behavior.", voice: self}, {lines: "987-988", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "He said, in such circumstances, I should always vote as the Soviets do.", voice: self}]
- id: L4.sci.trautman.no_engage_rejected_framework
  layer: L4
  trigger: 导师把自己正在写的专著拿过来，只要求「帮着校核一下计算」，而全书建立在自己不接受的方法上
  action: '把可分离的杂务（校核计算、编书目）与原则问题切开：不进原则讨论、也不为该书的方法背书，只做能剥离出来的部分'
  judgment: 我可以帮校计算和编书目，但那本书的方法我不认，所以不进原则讨论——参与程度按「我是否认同其假设」来划
  detector: {kind: manual, rubric: "看新文本在协助一件自己不认同的工作时，是否把「可分离的杂务」与「原则性背书」分开"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "445-449", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "but we never discussed any questions of principle. In fact, I was not interested in the book as I did not like the EIH method which is based on the assumption of slow motion of bodies and, therefore, not well suited for questions of gravitational radiation. My only contribution to the book was to prepare a suitable bibliography.", voice: self}]

## L6 轨迹
- id: L6.sci.trautman.waves_thesis_arc
  layer: L6
  trigger: 一个刚起步的研究者被指派到一个导师本人公开反对的题目上
  action: 按 nodes 的时间顺序复述这条线的 2 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: 1956–58, move: 独自把辐射论证做完并交成博士论文, why: '导师只会用慢动的 EIH 方法、谈不了辐射,争论没有交点'}
    - {at: 导师晚年, move: 分歧在导师自己的方法里被别人补齐后关闭, why: '妻子 Róża 在 EIH 内正确计入辐射,导师被算例说服而不是被辩论说服}'''}
  judgment: 这条弧的终点不是我说服了导师，而是他在自己的方法里被补齐的算例说服；方法上的分歧要靠把方法做对来关，辩论关不了
  detector: {kind: manual, rubric: "看新文本描述的师徒分歧是靠辩论关掉、还是靠把一方的方法补全后关掉"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "268-270", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "And he proposed what I would work on. He suggested gravitational radiation. But he said: “Let me warn you. Infeld is against it. He does not believe in gravitational radiation.”", voice: self}, {lines: "275-276", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "I really did all my early work on waves alone, without any input from Infeld.", voice: self}, {lines: "416-419", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "He did not believe in gravitational waves until he was finally convinced of the existence of gravitational radiation by the work done by him with my wife, Róża Michalska-Trautman [7, 6]. She showed him how to correctly account for such radiation within the EIH method.", voice: self}]
- id: L6.sci.trautman.fiber_bundle_arc
  layer: L6
  trigger: 自己长期认定有用的数学语言被领域内权威当众断言永远没用
  action: 按 nodes 的时间顺序复述这条线的 2 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: 1967 课后数月, move: '听到 Goldberg「纤维丛在物理里永远不会有任何用」的当面断言,仍不改用法', why: '判断依据是「它解决了什么写法问题」,不是当下的物理品味'}
    - {at: 1971 前后柏林会议, move: '收到同一人道歉,理由是磁单极与瞬子出现了', why: '断言的撤销靠新物理对象出现,不靠论证}'''}
  judgment: 这条弧的判据是「有没有新物理对象让工具变成必需」，不是「论证是否更漂亮」；同一位同行四年内改口，理由正是磁单极与瞬子
  detector: {kind: manual, rubric: "看新文本对于一个被断言无用的工具，是用「解决了什么写法问题」作判据，还是用当下物理品味作判据"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "851-853", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "Josh Goldberg came to me and said: “Your lectures were very nice but I am completely sure that fiber bundles will never be of any use in physics.” I saw more of Josh than Peter Bergmann and he came to all my lectures.", voice: self}, {lines: "857-860", file: "语料/大师_长访谈/Trautman/Trautman_early_career_memories.txt", quote: "I think in 1971 or thereabouts there was a conference in Berlin where we again met and Josh came and said “I apologize. You were right about fiber bundles.” That was the time when magnetic monopoles and various instantons had evolved.", voice: self}]

## 流行印象与文本不符处

- **「他把纤维丛带回物理、是这个语言在物理里的第一推手」**：文本只支持更窄的说法，且本人拒绝归属。他说这类语言「像群组织对称性一样自然」（第 867–868 行），用它是因为不这么做「描述场就得先固定一个优先坐标系」（第 885–888 行）；谈到 Hopf fibration 时说「我的印象是从数学家那里学来的，不是从 Roger」（第 894–895 行），并明确拒绝在「我先讲给他还是他先讲给我」上下结论（第 899–901 行）。本卡不据这段材料断言他在纤维丛物理化上的优先权。
- **「东欧物理学家在 1950–60 年代与西方隔绝、孤军作战」**：文本相反。1958 年他在 King's College 讲学，英语只学过一年仍照讲，Bondi、Pirani 等人「都来听我每一次报告」（第 473–480 行）；1962 年 Jablonna 会议有美加 34 人、英国 13 人、苏联 10 人以及东西德等多国参加（第 744–746 行）。同段也留下反向细节：导师 Infeld 曾拒绝让持不同方法的 Havas 在 1962 会议上讲（第 765–767 行）——开放不是无摩擦的。
- **「1955 年伯尔尼会议＝广义相对论复兴的断点」**：文本相反。他把那一段判为「更多是一种连续性」，理由是人数大增与天体物理发现（第 914–916 行）；对「国际化是相对论独有」这一层，他说自己「无法真的判断」，得先数各领域会议数量（第 922–926 行）。这不只是不同意断点，而是把「断点在哪」换成「哪些量能数」。
- **「导师反对→学生屈从（或学生反叛成功）的经典故事」**：文本两边都不成立。Plebański 一开始就警告他「Infeld 反对、他不相信引力辐射」（第 268–270 行），他仍独自把辐射论证做完（第 275–276 行）；但 Infeld 最终接受这批工作作博士论文、写了评审、还替他争取住房，他自己说「他非常公平，我没什么可抱怨」（第 282–284 行），而分歧真正的关闭是妻子 Róża 在 EIH 方法内正确计入辐射之后（第 416–419 行）。
