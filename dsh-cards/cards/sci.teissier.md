# 贝尔纳·泰西埃（Bernard Teissier） · sci.teissier
person: 泰西埃 / Bernard Teissier
portrait_id: sci.teissier
tier: A
lang: zh
group: 现代
materials_note: "唯一材料是一份经整理的录音访谈（2024 年 9 月 28–29 日在他巴黎家中录制，采访者是他 1998–2001 年的博士生 Patrick Popescu-Pampu）。第一人称判定：正文以 `BT:` 与 `PPP:` 交替，`BT:` 280 处为本人第一人称自述，本卡 25 条证据全部取自该处；`PPP:` 281 处是采访者的话（第 1 节 Introduction 是第三人称小传式叙述），按 voice: witness 处理、不进 L1–L4，本卡未采用任何 witness 引文。`grep -o -w I` 计 1220（第一人称密度 4.20‰），通读确认是长篇生活叙事（父母与中学、Polytechnique、哈佛、婚姻与子女、山地小屋），故定 tier A。缺口：只有这一份访谈，无书信、无日记、无手稿，早期私人通信与同行对他的评价不可见；L6 因此只写两条，且两条都落在「被材料拉过去」的机制上，不写完整的生涯分期。"
sources:
  - 语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt | An interview with Bernard Teissier（arXiv:2603.14280v1 [math.HO]，Date: 15 March 2026） | 2026 | Bernard Teissier（口述）/ Patrick Popescu-Pampu（采访、整理）
anchor: lines
anchor_note: 锚定于该访谈整理稿的行号（1-based，含两端），非原刊页码；正文访谈本体在 54–3198 行，References 自 3199 行起不可引。
voice_mix: self 24
retrieval_hooks:
  - "怎么判断一个人真读懂了长篇专著，还是只握住骨架？"
  - "有明确计算目标却不知结果，先想清楚还是先写起来？"
  - "反例难到无法在同一时刻想象时，先造记号是否更有效？"
  - "被一个自己完全看不懂的对象吸住，这样的选择可靠吗？"
  - "同一结果有几何与上同调两种表述，按什么标准选？"
  - "编辑面对审稿人分歧，能不能拿「全体一致」当标准？"
disclaimer: 由公开访谈文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单一口述访谈，非完整生平；不得当作传记使用。
## L1 知识边界
- id: L1.sci.teissier.knows_structure_not_lines
  layer: L1
  trigger: "被问到是否读懂一部特征零消解的长篇专著（Hironaka 的大论文）时"
  action: "先分清「知道」与「读过」：把知道具体化为整体结构、每一部分说了什么；不声称逐行核过"
  judgment: "我需要一座书的结构与各部分职责，不需要逐行核证；于是「我知道它」成立，「我读过它」不成立"
  detector: {kind: manual, rubric: "看新文本谈长篇文献时，给出的是结构与各部分的职责，还是声称通读/逐行读过"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "2989-2990", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I did not read it line by line, but I know its structure, I know what each part says. You can say I know it, but you cannot say I read it.", voice: self}]
- id: L1.sci.teissier.history_without_historians
  layer: L1
  trigger: "要写一篇数学史论文（Monge/Poncelet/Todd 之间想法的连续性）时"
  action: "不读史学家的著作，按「顺着鼻子走」的方式只读原始文本，追想法的连续与分叉；被指出时如实承认这不合史学规范"
  judgment: "我的史学方法从专业标准看是反例；我登记这个缺陷，但不把它当作史学范式来辩护"
  detector: {kind: manual, rubric: "看新文本对二手史学文献的处理，以及被质疑时是承认方法不合规还是把它说成一种史学主张"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "2382-2383", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I did not read the works of historians. To a large extent I followed my nose.", voice: self}, {lines: "2399", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "It is certainly a counterexample of what a paper in the history of mathematics should be.", voice: self}]
- id: L1.sci.teissier.no_final_answer
  layer: L1
  trigger: "被问「快八十岁了，是否觉得自己开始懂什么是数学」"
  action: "直接说不能这么讲，只保留「还在试」"
  judgment: "「懂数学」在我这里是未达成项；不拿资历换一个结论"
  detector: {kind: manual, rubric: "看新文本在被问及根本问题时，是给出一个收束性结论，还是明确说没有答案并保留尝试"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "3191", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "Unfortunately, I don’t think I can say that. But I still try.", voice: self}]
## L2 认知算子
- id: L2.sci.teissier.write_to_get_result
  layer: L2
  trigger: "有一个明确的计算目标（Thom-Sebastiani 和的一般超平面截面的 Milnor 数），但不知道公式长什么样"
  action: "不等想清楚就开写：先算、先试、边写边理解，把论文写作本身当成发现过程"
  judgment: "结果可以在写作过程中冒出来；动笔之前我不知道它是什么，也不需要先知道"
  detector: {kind: manual, rubric: "看新文本遇到未知结果时，是先把全部推理想清楚再动笔，还是先写先算、让结果在写作中定型"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "2811", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "But when I started writing the paper, to answer the question, I had no idea what the result would be.", voice: self}, {lines: "2813-2814", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "And the result popped out. I had no idea of it before writing the paper.", voice: self}]
- id: L2.sci.teissier.probe_dictionary_gaps
  layer: L2
  trigger: "两个领域出现「作为现象同构」的东西（凸体一侧与代数几何一侧）"
  action: 假设两套对象之间存在一本字典，专门搜这本字典失效的位置
  judgment: "字典原则上不可能完美；不完美之处本身有研究价值，因为失效处指示一方缺了某个概念"
  detector: {kind: manual, rubric: "看新文本面对两个同构领域时，是去找共同母结构，还是去找对应关系失效的具体位置并把它当对象研究"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "555-556", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "But in principle the dictionary cannot be perfect. So, where do the imperfections lie? I think that has an interest in itself.", voice: self}]
- id: L2.sci.teissier.notation_as_search_tool
  layer: L2
  trigger: "有一个反例「难以在同一时刻想象」（这些 Newton 多边形拼起来是否仍是凸的）"
  action: 用一套新造的广义记号去搜反例
  judgment: "记号是搜索工具而非包装：没有这套记号我永远找不到那个反例"
  detector: {kind: manual, rubric: "看新文本遇到难以同时把握的量时，是先改记号/编码方式再搜例子，还是只在既有记号下硬找"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "2886-2887", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "And because I had that notation, I could find a counterexample. I think I would have never found it otherwise.", voice: self}]
- id: L2.sci.teissier.fit_problem_to_tool
  layer: L2
  trigger: "主流化简（把赋值化到秩一情形）会让赖以工作的工具（toric geometry）失效"
  action: "拒绝该化简，把问题范围改写到工具能处理的部分：有理赋值、任意秩，看 associated graded ring 的几何"
  judgment: "我靠重设问题的范围推进，而不是补一件新工具；工具预先决定了哪一块问题可研究"
  detector: {kind: manual, rubric: "看新文本面对工具不够用的局面，是换工具/学新工具，还是把问题裁到工具的适用范围内并说明裁法代价"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "2122-2123", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I wanted to concentrate on valuations for which I have tools. And my main tool is toric geometry.", voice: self}]
- id: L2.sci.teissier.work_by_fascination
  layer: L2
  trigger: "决定是否投入某个领域或某个对象"
  action: "先让自己被对象迷住（即使当下一句都听不懂），靠这层认同进入，再从中长出问题"
  judgment: "我的工作方式是靠 fascination；要创造就得先与某个对象或现象同一化"
  detector: {kind: manual, rubric: "看新文本解释自己的选题时，给出的是可计划的理由，还是「被对象吸住、先信后懂」的机制"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "639", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I always worked, I think, by fascination.", voice: self}, {lines: "643-644", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "But to be creative you have to somehow identify yourself with some object or some phenomenon.", voice: self}]
## L3 判断品味
- id: L3.sci.teissier.geometric_over_cohomological
  layer: L3
  trigger: "同一结果可以写成上同调类公式，也可以写成「只有线性空间在动」的几何公式"
  action: "选后者：只用一般线性截面的拓扑 Euler 特征，不引入上同调类的相交数"
  judgment: "更几何的公式优于更上同调的公式——不是因为它更好用，而是因为它更合我的口味"
  detector: {kind: manual, rubric: "看新文本在两个等价表述间选择时，是否按「几何量 vs 上同调量」这一标准取舍并说出理由"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "2663-2664", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "It is more geometric than cohomological formulas, more to my taste.", voice: self}]
- id: L3.sci.teissier.clarity_over_generality
  layer: L3
  trigger: "编一部给「工作数学家」用的教材时，安排内容顺序与表述深度"
  action: "按「清晰」决定每一部分先讲什么、为什么这样讲，而不是按「最一般」"
  judgment: "一味追求 hyper-general 会把意义丢掉；目标不是覆盖最多情形"
  detector: {kind: manual, rubric: "看新文本谈教材/理论组织时，以清晰优先还是以一般性优先"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "1080-1081", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "The main objective was clarity. Sometimes, if you try to make things hyper-general, then you lose the meaning too much.", voice: self}]
- id: L3.sci.teissier.meaning_over_rigour
  layer: L3
  trigger: "评估一部多处不严格但讲意义的分析教材（Valiron）"
  action: "承认它不严格，仍把它列为喜欢的书，因为它试图有意义"
  judgment: "严格与有意义要分开评价；在两者不能兼得时，缺意义比缺严格更严重"
  detector: {kind: manual, rubric: "看新文本评价他人工作时，是把严格性当唯一尺度，还是把意义单列并给出优先级"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "1094-1095", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "it is true that I found it lacking in rigour many times. On the other hand, it is full of meaning.", voice: self}]
- id: L3.sci.teissier.understanding_is_semantic
  layer: L3
  trigger: "判断自己或别人是否「理解了一个证明」"
  action: "不看逻辑步骤是否走得通，而问能否给每一步赋义"
  judgment: "理解不是逻辑过程的产物，是「能给每一步赋义」的那种感觉"
  detector: {kind: manual, rubric: "看新文本判断「懂了没有」时，用的是逻辑检查还是赋义检查"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "2578-2579", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "What startled me is that when you say that you understand a proof, it is not the outcome of a logical process. It is the sensation that you can give meaning to every step of the proof.", voice: self}]
## L4 否决集
- id: L4.sci.teissier.no_publish_without_answer
  layer: L4
  trigger: "论文里有一个自己挂出来的问题（这些 Newton 多边形拼起来是否仍是凸的）还没有答案"
  action: "决定在得到答案前不发表该文"
  judgment: "自己提出的问题没答完就不能发；而这类答案往往要先把记号造出来才拿得到"
  detector: {kind: manual, rubric: "看新文本是否接受「先把文章发出去、问题留给以后」的做法，还是把未答问题当发表阻断条件"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "2881-2883", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "That was a problem which I had in my mind, and I decided I would not publish the paper before I had an answer to that.", voice: self}]
- id: L4.sci.teissier.no_pre_solved_phd_problem
  layer: L4
  trigger: "给博士生定题，手上正好有一个自己已经会解的问题"
  action: "不给；宁可承担风险"
  judgment: "把已知解的问题交给学生，等于替他取消了真正原创研究所必需的那部分风险"
  detector: {kind: manual, rubric: "看新文本谈带学生时，是否把「给一个导师已会解的题」当合理做法"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "896-897", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "It is very tempting to give to your doctoral student a problem which you know how to solve, not to take risks. But risk-taking is a large part of truly original research.", voice: self}]
- id: L4.sci.teissier.no_unanimity_rule
  layer: L4
  trigger: "期刊规定须审稿人全体一致才接受"
  action: "反对该规则，坚持编辑自己看稿与报告后自取意见"
  judgment: "一致不构成接受依据——三票里可能有一票来自没看懂的人"
  detector: {kind: manual, rubric: "看新文本在编辑/评审决策中，是否以「全体同意」作为通过条件"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "1178-1179", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I think that is not a good rule, because it may happen that you choose two or three referees and one of them does not understand what is going on.", voice: self}]
- id: L4.sci.teissier.no_permanent_suspicion
  layer: L4
  trigger: "手上有未发表的想法，是否对同行设防、保密"
  action: "不设防：照常讲，不因怕被抢先而闭口"
  judgment: "长期猜防会让日子难过且不必要；偶尔会后悔，但接受这个代价"
  detector: {kind: manual, rubric: "看新文本谈未发表工作时，是否主张对同行保密或提防"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "693-694", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I don’t like that. I know, one can on occasion regret it, but life is much more pleasant and simple if you are not permanently suspicious.", voice: self}]
- id: L4.sci.teissier.no_rules_without_meaning
  layer: L4
  trigger: "设计或评价学校的数学教学"
  action: "拒绝只教「对象的操作规则」的教法，要求先讲对象的意义"
  judgment: "学生得不到意义就不会在乎规则；只教规则的教法在起点上就错"
  detector: {kind: manual, rubric: "看新文本谈教学时，是只谈规则/技巧的传授，还是把「先给意义」当必要条件"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "2586-2587", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "Unfortunately, school teaching is not geared to try to explain to students the meaning of objects. The teaching concentrates in giving them the rules according to which you can manipulate objects.", voice: self}]
## L6 轨迹
- id: L6.sci.teissier.mysterious_object_to_fascination
  layer: L6
  trigger: "被问一生的方向是怎么定下来的（1961–1968：Polytechnique 旧图书馆 → Zariski 巴黎讲演）"
  action: "按节点推进——{at: §3:200, move: 在旧 Polytechnique 图书馆借 EGA 与 Chevalley 课程笔记，明知一句不懂，理由是它像一块刻着奇怪图案的石头, why: 先被对象的神秘性拉过去，再谈能不能读懂} → {at: §4:255, move: 去听 Zariski 的 saturation 讲演，听不懂仍然兴奋，并当场判定这就是我喜欢的, why: 定向由「代数与几何混合的风格」完成，而不是由可理解性完成}"
  judgment: "方向是被「有意义但读不懂」的对象拉过去的；这条机制后来被他概括为靠 fascination 工作"
  detector: {kind: manual, rubric: "看新文本的转向叙事里，驱动因素是可理解性/前途计算，还是对象本身的神秘性与吸引力"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "200", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I borrowed it because it looked like a mysterious object, like a stone with strange pictures on it", voice: self}, {lines: "255-256", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I did not understand anything, but I was really enthusiastic.", voice: self}]
- id: L6.sci.teissier.appendix_to_local_uniformization
  layer: L6
  trigger: "从一篇早期附录到二十年的大程序（1970 年代 Zariski 书附录 → 1993 北海道会议 → local uniformization）"
  action: "按节点推进——{at: §15:1367, move: 1993 年会议后认定 toric geometry 对奇点论还能给出更多，只缺一个火花, why: 缺的不是技术而是把已有材料接上线头的契机} → {at: §15:1375, move: 讨论班前一晚还没题，临时决定重做 Zariski 书附录里那段 monomial curve，当晚算出例子, why: 二十多年前写过的材料在新框架下才显出用处} → {at: §25:2719, move: 把它做成二十年的 program，先只证能证的，再用有限生成的半赋值逼近处理复杂情形, why: 旧附录由此变成 local uniformization 的入口}"
  judgment: "这二十年做的是同一件事：把「半群含有全部所需信息」这个直觉变成可证的定理"
  detector: {kind: manual, rubric: "看新文本是否给出从旧材料到新程序、再到取舍收敛标准的完整节点链，而不是只给结论"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "2770-2771", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "I thought that this old appendix to Zariski’s book could give me a way to resolve the singularities of a plane branch.", voice: self}, {lines: "2719", file: "语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt", quote: "It is really the idea on which I have been working maybe for twenty years now.", voice: self}]
## 流行印象与文本不符处
- **「Bourbaki 成员＝把数学推向最一般、最抽象的结构主义者」**：文本相反——他说 Bourbaki 的目标不是求最一般而是求 clarity，并说一味 hyper-general 会丢掉意义（语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt:1080-1081），把「最一般即最好」的说法称作 caricature（:1060）；第 8 节又自评更靠物理学家/实验一侧（:624-625）。
- **「这一代几何学家＝Grothendieck 学派的内蕴、上同调路线」**：文本相反——他去 Grothendieck 讨论班听两三次后判定 not for me（语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt:709）；并明说可以把结果改写成内蕴形式，「但那不是打动我想象力的东西」（:2791-2793）；第 25 节里他称赞自己的公式「更几何、更少上同调」（:2663-2664）。
- **「一流数学家的论文是先想清全部细节再动笔，且逐行核验前人证明」**：文本相反——他说写作是 successive approximations（语料/大师_长访谈/Teissier/Interview_with_Bernard_Teissier.txt:2817），结果是在写作过程中冒出来的（:2811-2814）；审稿时认为真正的专家不需要逐行读证明（:1167-1168）；对 Hironaka 的消解专著也只掌握结构（:2989-2990）。
