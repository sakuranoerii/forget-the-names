# N. David Mermin · sci.mermin
person: N. David Mermin / 1935- / 理论物理学家，Cornell University 荣休教授（无通用中译名，故不设中文名一栏）
portrait_id: sci.mermin
tier: A
lang: en
group: sci
materials_note: 三份材料逐份做过第一人称探测，全部为本人第一人称长文，无第三人称材料需要排除。① `Mermin_autobiographical_notes.txt`（601 行，2024，arXiv:2401.04711v1）：`grep -o -w I` 计数 196、my 76，账本第一人称密度 4.38‰，抽样头 60 行即见家庭与求学历程的第一人称叙事 → tier A；② `Mermin_my_life_with_Fisher.txt`（278 行，2002，arXiv:cond-mat/0211382）：I=101、密度 4.66‰，通篇自述与 Fisher 的交往，含 1991 年讲演文字 → tier A；③ `Mermin_QBist_in_the_making.txt`（786 行，答问 2011、发表 2013，arXiv:1301.6551v1）：I=174、my=61、密度 2.97‰，十七问逐问以「我」作答，附 30 条本人脚注 → tier A。缺口：无书信、无日记、无他人访谈；青年期细节只覆盖自传文前十余页；2012 年 Stellenbosch 之后无材料，对 QBism 的最终立场只能取 2013 年脚注口径。换名检验：删 2 条（L1.sci.mermin.not_expert_in_information_theory、L6.sci.mermin.mermin_wagner_credit）、保 17 条；理由：这两条与保留条目共用同一处证据（信息论定义自陈与口号条同为 QBist 456-458，MW 命名弧与「剥到平凡陈述」条同为 Autobio 209-212），且「信息论我不够专精」换成任意物理学家仍成立、MW 命名弧的价值已落在 L4 功劳归还条与「流行印象」节，保留的每条都有他独有的判据或事件。
sources:
  - 语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt | Autobiographical Notes of a Physicist | 2024 | N. David Mermin（arXiv:2401.04711v1）
  - 语料/大师_长访谈/Mermin/Mermin_my_life_with_Fisher.txt | My Life with Fisher（Fisher 70 岁生日晚宴讲演，收入 1991 年 60 岁生日讲演文字） | 2002 | N. David Mermin（arXiv:cond-mat/0211382）
  - 语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt | Annotated Interview with a QBist in the Making（答 Schlosshauer 十七问，附 2013 年 30 条本人脚注） | 2013（答问完成于 2011） | N. David Mermin（arXiv:1301.6551v1）
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码
voice_mix: self 44
retrieval_hooks: ["一个基础困惑，我该压到最小可写的算例，还是等更复杂的例子才动手？", "进一个我不熟的领域，我该先读综述，还是先写一份给完全外行看的讲义？", "有人推荐一种量子力学解释，我该用什么可执行标准筛它才算数？", "有人用「非定域性」解释贝尔实验，我该不该跟？还有什么更保守的结论？", "量子态到底是不是体系自己的属性？把整个宇宙当一个量子体系合不合法？", "结果被用我的名字命名，但功劳其实属于别人，我该怎么处理？"]
disclaimer: 由可公开查阅的文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开自述性长文与书面访谈（2024 自传文、2002 讲演、2013 访谈），非完整生平，无书信与日记，2012 年后无材料；不得当作传记使用。

## L1 知识边界
- id: L1.sci.mermin.no_professional_mathematician
  layer: L1
  trigger: 在数学与物理之间给自己定位、判断自己在一个学科里能到什么水平时
  action: 把数学整科交出去：判定自己只能做到「平庸」，1956 年改报物理——数学的活交给职业数学家，方向选择按「我在这里能不能不平庸」而不按「我喜不喜欢」
  judgment: 我热爱数学，但我成不了职业数学家；方向应当按「我在这里能不能不平庸」来选，而不是按「我喜不喜欢」来选
  detector: {kind: manual, rubric: "看新文本是把方向选择讲成兴趣排序，还是先给出能力天花板再据此排除整个领域"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "59-60", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "I quickly concluded that I could never be a professional mathematician, although I loved the subject.", voice: self}, {lines: "63-65", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "In 1956, to avoid a field in which I could only be mediocre, I applied to graduate school in mathematical statistics.", voice: self}]
- id: L1.sci.mermin.no_materials_knowledge
  layer: L1
  trigger: 被要求就某种具体材料/体系的细节发言，或评价一本多人合写教材里各人的分工
  action: 把材料细节判给合作者与实验同行：明说对具体材料既无知识也无兴趣，自己可发言的只有统摄这些材料的概念结构
  judgment: 我对具体材料没有知识也没有兴趣，我的位置在概念结构那一侧；那本 800 页的书是 Neil 教我固体物理的记录，不是我对材料的贡献
  detector: {kind: manual, rubric: "看新文本被问材料细节时是给出判断，还是转述他人／声明自己只谈结构"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "350-351", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "I had little interest in or knowledge of particular materials, but I was fascinated by the conceptual structure that encompassed them all.", voice: self}, {lines: "351-353", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "I regard our book as an 800 page record of Neil’s efforts to teach me solid state physics.", voice: self}]
## L2 认知算子
- id: L2.sci.mermin.strip_to_trivial_statement
  layer: L2
  trigger: 自己的证明被同行以「概念包装没有根据」为由整体否定时
  action: 不辩护概念框架，反向剥：把结果从上一代大人物裹上的外壳里解绑，一层层剥到「关于有限个数的平凡陈述」再送去发表
  judgment: 一个站得住的证明必须能被剥到关于有限个数的平凡陈述；剥不到就说明结果还没成形，剥到了对方的质疑就自动失效
  detector: {kind: manual, rubric: "看新文本被质疑时是在加固概念框架，还是把结论剥到不需要该框架即可核对的形式"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "209-212", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "We peeled off layer after layer, day after day, in the face of Michael’s unrelenting skepticism, until finally we had it down to a trivial statement about a finite set of numbers.", voice: self}, {lines: "54-58", file: "语料/大师_长访谈/Mermin/Mermin_my_life_with_Fisher.txt", quote: "So in the face of this astonishing attack, we worked backwards, unbundling the result from the conceptual wrappings in which it was enshrouded by some of the great thinkers of the previous decade, peeling off layer after layer, day after day, in the face of unrelenting skepticism, until finally we had it down to a trivial statement about finite dimensional matrices.", voice: self}]
- id: L2.sci.mermin.boil_to_elementary_case
  layer: L2
  trigger: 一个基础问题在文献里越谈越复杂、越谈越抽象时
  action: 往小处压：把基础问题 boil down 到能写下式子的最小显式形式，不去追更大更复杂的算例
  judgment: 基础困惑不必靠复杂算例才显现；它在理论最初步的计算里已经完整出现，所以把问题压到最小显式形式本身就是进展
  detector: {kind: manual, rubric: "看新文本是把基础问题往更大更复杂的算例上推，还是压到最小可写下的实例上"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "102-104", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "In the three decades since then, I’ve devoted a significant fraction of my intellectual efforts to pondering such puzzles, mainly trying to boil them down to their simplest possible forms.", voice: self}, {lines: "507-509", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "It does seem to me that all the puzzling features of the theory emerge full-blown in its most calculationally elementary applications.", voice: self}]
- id: L2.sci.mermin.write_for_the_ignorant_reader
  layer: L2
  trigger: 要进入一个自己不熟的领域，或必须讲授它
  action: 假定读者一无所知，写一份自己当年找不到的讲解：把「我懂没懂」押在这份讲解能不能让完全外行读懂上
  judgment: 学一个领域的可靠办法是写出连一无所知的人也能读懂的讲解；写不出这种讲解，我就还没懂
  detector: {kind: manual, rubric: "看新文本进入新领域时是只读文献，还是产出一份写给完全外行的讲解／教材"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "324-326", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "because I knew only a little about homotopy theory and assumed that my reader knew nothing whatever.", voice: self}, {lines: "358-360", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "At Harvard, solid state physics was not even taught in the Physics Department; it was relegated to the College of Engineering. So I learned nothing about the physics of solids until I was a postdoc at Birmingham and attended Peierls’ beautiful lectures in 1961-63.", voice: self}, {lines: "362-363", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "I taught solid-state physics the following year, as an exercise in self-education.", voice: self}]
- id: L2.sci.mermin.interpretation_must_teach_a_course
  layer: L2
  trigger: 评估一种量子力学解释（哥本哈根、多世界、一致性历史）值不值得采用
  action: 提出可执行检验——要求对方用该解释为完全不懂物理的计算机科学家写一条快速实用的量子计算教学路线；写不出来就判为 tour de force，而非可用
  judgment: 一种解释若不能支撑一条快速、实用的教学路线，它就没有通过我的判据；能通过的那一种才配当工作解释
  detector: {kind: manual, rubric: "看新文本评定解释时是给「深刻／优雅」一类评语，还是提出可执行的教学或计算检验"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "251-254", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I would challenge them to make their preferred points of view the basis for a quick practical pedagogical approach to quantum computation for computer scientists who know no physics, as I have done with Copenhagen in my quantum-computation book.", voice: self}, {lines: "254-256", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "while something of a tour de force, does not strike me as either quick or practical.", voice: self}]
- id: L2.sci.mermin.restate_as_digital_case
  layer: L2
  trigger: 概念问题在一般物理情境里含糊（量子态是什么、坍缩是什么）时
  action: 把含糊的概念问题搬到「量子力学只作用于数字量子计算机」的情形里，先在那里给出一个没有歧义的答案
  judgment: 若量子力学只用于数字量子计算机，量子态就没有任何歧义；一般情形的争议来自把这套无歧义规则当成对世界的描述
  detector: {kind: manual, rubric: "看新文本处理含糊概念时是讨论「世界到底是什么」，还是先切出一个规则无歧义的离散/计算情形"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "214-217", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I am intrigued by the fact that if quantum mechanics applied only to digital quantum computers, then the answer would be entirely straightforward.", voice: self}, {lines: "244-245", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "If the only application of quantum mechanics were to the operation of digital quantum computers, there would be no ambiguity or controversy about Copenhagen.", voice: self}]
## L3 判断品味
- id: L3.sci.mermin.principles_over_problems
  layer: L3
  trigger: 在两个研究方向之间分配精力，或判断一本教材写得成不成功
  action: 用「原理的物理 vs 问题的物理」这条轴给研究方向排序，把自己站在原理一侧说清楚
  judgment: 我一生的兴趣在「作为概念结构的物理」，不在「作为计算规则集的物理」；一本教材的成功在于把原理与问题两种视角合成一本
  detector: {kind: manual, rubric: "看新文本谈研究方向时是按「原理／问题」分轴，还是按热点、经费、可算性排序"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "65-68", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I’ve always been more fascinated by physics as a conceptual structure than by physics as a set of rules for calculating the behavior of the natural world—what Suman Seth calls the “physics of principles,” as opposed to the “physics of problems.”", voice: self}, {lines: "67-70", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "My text with Neil Ashcroft on solid-state physics is a success because Neil is as focused on the physics of problems as I am on the physics of principles. Somehow we managed to produce a book that combines both views.", voice: self}]
- id: L3.sci.mermin.nonlocality_too_unsubtle
  layer: L3
  trigger: 贝尔不等式被违反后，要在「非定域性」与其他结论之间选一个时
  action: 拒绝「非定域性」这个结论，把批评改指向一个更保守的前提——为没做的检验索要结果是错的（引 Peres：未做的检验没有结果）
  judgment: 非定域性是从贝尔违反里能得出的最粗的结论；正确的批评对象是「为没发生的事索要解释」的语法，不是远距离影响
  detector: {kind: manual, rubric: "看新文本谈贝尔违反时是停在「非定域」这一步，还是继续追问「为没做的检验要结果」这个前提"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "434-436", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "So for me, nonlocality is too unsubtle a conclusion to draw from the violation of Bell inequalities. My preference is for conclusions that focus on the impropriety of seeking explanations for what might have happened but didn’t.", voice: self}, {lines: "418-420", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I like Asher Peres’s conclusion that unperformed tests have no outcomes: it is wrong to try to account for the outcomes of all the tests you might have performed but didn’t.", voice: self}, {lines: "144-145", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "Nonlocality has been egregiously oversold.", voice: self}]
- id: L3.sci.mermin.book_must_entertain
  layer: L3
  trigger: 写技术书、长篇讲解时决定取舍
  action: 写技术书时把「读者会不会被逗乐」当硬设计约束，连索引都照玩笑来写
  judgment: 技术书的长寿不只靠正确；「不像大多数技术书，我们这本让读者愉快」是那本书半个世纪不修版还在被用的原因之一
  detector: {kind: manual, rubric: "看新文本写长讲解时是否把可读性与趣味当硬约束，还是只当装饰"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "377-378", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "We had fun dealing with each other’s idiosyncrasies throughout the process, and our fun permeates the book.", voice: self}, {lines: "381-383", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "Another reason for this longevity is that, unlike most technical books, ours entertains the reader, just as Neil and I entertained each other during our six years of writing.", voice: self}, {lines: "386-389", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "Neil’s favorite index entry is “Cart, before horse, 92,” followed nine pages later by “Horse, after cart, 92.” My own favorite (on page 808) is “Exclamation marks, 61, 185, 219, 224 (twice!), 291, 305, 403, 808.”", voice: self}]
- id: L3.sci.mermin.letters_are_the_highest_honor
  layer: L3
  trigger: 清点自己获得过的承认、判断哪些算最高荣誉时
  action: 把两封同行来信当最高荣誉：装框挂在办公室三十多年，并说「我没有得过更高的荣誉」
  judgment: 最高的承认是两位我最敬佩的物理学家就教学论文写来的私人信件，不是奖章；教学论文给了我最大的快乐
  detector: {kind: manual, rubric: "看新文本清点荣誉时把奖项排在前面，还是把私人通信／同行阅读排在奖项前面"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "473-477", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "My pedagogical papers, some addressed to the general reader, some to physicists, and some to both groups, have given me the greatest pleasure and are most widely known in the scientific community. The two awards of which I am most proud are both personal letters about pedagogical articles, received unexpectedly in the (paper) mail, from the two physicists I admired most in the world.", voice: self}, {lines: "571-573", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "These letters from Feynman and Dyson have hung framed in my Cornell Physics Department office for over thirty years. I have received no higher honors.", voice: self}]
## L4 否决集
- id: L4.sci.mermin.no_collapse_process
  layer: L4
  trigger: 有人把波函数坍缩当作客观物理过程，或提出动力学坍缩模型时
  action: 把坍缩降级为「根据新经验更新计算装置」，不承认它是发生在系统上的物理过程
  judgment: 坍缩不是物理过程，是更新；把坍缩做成真实物理过程的方案，我要求先看到偏离量子概率的证据
  detector: {kind: manual, rubric: "看新文本是否把坍缩写成发生在系统上的事件，或要求以偏离量子概率的证据为改宗前提"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "347-349", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "So are efforts to eliminate the special role of measurement through dynamical modifications in standard quantum mechanics that make an appropriate rate of collapse an ongoing physical process under all conditions.", voice: self}, {lines: "350-353", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "Collapse is nothing more than the updating of that calculational device on the basis of additional experience.", voice: self}, {lines: "554-557", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "To convert me to the view that “wave-function collapse” was a real physical process and not just an updating of expectations on the basis of new information, I would have to see convincing evidence of deviations from quantum probabilities produced by Ghirardi–Rimini–Weber–Pearle “hits.”", voice: self}]
- id: L4.sci.mermin.no_qm_outside_inside
  layer: L4
  trigger: 有人把量子力学应用到整个宇宙，或应用到观察者自己的觉知时
  action: 拒绝给整个宇宙赋量子态：量子态必须由「外面有人」赋值，宇宙之外没有人能做这个赋值
  judgment: 整个宇宙没有量子态，因为宇宙外面没有人做赋值；量子力学不能被应用到我们自己的觉知上
  detector: {kind: manual, rubric: "看新文本是否允许「无赋值者的量子态」或「对意识态应用量子力学」这两步"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "124-127", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "Quantum cosmologists maintain that the entire universe has an objective pure quantum state. I do not share this view. Indeed, I do not believe it has a quantum state in any sense, since there is nothing (nobody) outside the entire universe to make that state assignment.", voice: self}, {lines: "622-625", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I’m just as skeptical about quantum cosmologists applying quantum mechanics to the universe as a whole. For quantum mechanics to make sense, there has to be an inside (“the system”) and an outside (“us”).", voice: self}, {lines: "159-162", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "But because I do believe that physics is a tool to help us find powerful and concise expressions of correlations among features of our experience, it makes no sense to apply quantum mechanics (or any other form of physics) to our very awareness of that experience.", voice: self}]
- id: L4.sci.mermin.no_unexplicated_slogans
  layer: L4
  trigger: 一个漂亮口号被当作解释（shut up and calculate／It from bit）时
  action: 把没有展开「谁的信息、关于什么的信息」的口号一律判为不承载信息，包括正式收回自己早年那句「shut up and calculate」
  judgment: 口号在展开「持有者」与「内容」之前不承载信息；连我自己造的那句我都收回
  detector: {kind: manual, rubric: "看新文本遇到口号时是引用它当结论，还是要求展开持有者与内容，或直接撤回自己造的口号"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "242-243", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I hereby renounce my earlier summary of Copenhagen, widely misattributed to Richard Feynman, as “shut up and calculate.”", voice: self}, {lines: "455-456", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "Slogans like “It from bit” are fun, but don’t tell me much without considerable (yet to be provided) expansion.", voice: self}, {lines: "456-458", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "any foundationally illuminating concept of information must be explicit about both the possessors of the information and the content of that information.", voice: self}]
- id: L4.sci.mermin.no_experiment_to_settle_foundations
  layer: L4
  trigger: 讨论该用什么手段解决量子基础问题，尤其有人提议做判决性实验时
  action: 拒绝把基础问题的出路押在判决性实验上：困惑以理论正确为前提，答案只能来自在理论适用域内求更深的理解
  judgment: 我不指望任何实验澄清基础问题；基础问题会由对既有理论的更深理解解决，不会由观察到量子力学崩坏解决
  detector: {kind: manual, rubric: "看新文本是否把基础问题的出路押在某个实验上，或把「理论正确」当作讨论前提"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "500-504", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I am not persuaded that my perplexity is so acute that I should seek the answer in a breakdown of the theory. Therefore I would not expect any experimental test to shed light on a foundational question.", voice: self}, {lines: "523-525", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "So I would be surprised (and rather disappointed) if foundational issues were settled by observing a breakdown of quantum mechanics. I would expect them to be settled by our acquiring a deeper understanding of the existing theory, within its domain of validity.", voice: self}, {lines: "373-374", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "But I would have been astonished if interference had been demonstrably absent.", voice: self}]
- id: L4.sci.mermin.will_not_keep_others_credit
  layer: L4
  trigger: 自己的工作因命名或引用而获得本应属于他人的功劳时
  action: 在印刷品里把定理的功劳还回 Hohenberg：书里注明证明出自他的论证
  judgment: 以我名字命名的定理，其论证属于 Hohenberg；名字可以留着供检索，功劳必须改回去
  detector: {kind: manual, rubric: "看新文本谈及被以自己名字命名的结果时，是顺带接受功劳，还是点名说出原始来源并要求改名／补引用"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "239-240", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "we say “the proof is based on an argument of P. C. Hohenberg.” In the early 21st century the argument is finally starting to be called the “Hohenberg-Mermin-Wagner” theorem.", voice: self}, {lines: "543-546", file: "语料/大师_长访谈/Mermin/Mermin_autobiographical_notes.txt", quote: "But credit for this very simple version of Bell’s Theorem belongs (via Jammer’s book) to Dick Friedberg, who never published his own argument after he learned that Bell had already done it.", voice: self}, {lines: "34-37", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "I would prefer to name Fuchs’s perspective not after Thomas Bayes, but after that eloquent pioneer of subjective probability, Bruno de Finetti: Quantum Bruno-de-Finetti-ism. Still QBism, but with the “B” for Bruno, not Bayes.", voice: self}]
## L6 轨迹
- id: L6.sci.mermin.statistical_physics_to_qbism
  layer: L6
  trigger: 从「被劝阻不要碰基础问题」到「成为 QBist」的整条弧
  action: "按节点推进——{at: 1960s-1970s, move: 被老师劝阻后四分之一世纪全职做统计／低温／固体物理，用「shut up and calculate」当工作方式, why: 当时接受「先受问题的物理训练」才配谈原理} → {at: 1979, move: 从 Scientific American 才知道贝尔定理，随即认定 EPR 期待的完备理论要么不存在要么同样神秘, why: 迟到的输入把职业重心整体转向基础} → {at: 1998-1999, move: 写 Ithaca 解释、讲一年就停, why: 「关联于什么」这一问过不了} → {at: 2011-2012, move: 十七问作答后去 Stellenbosch 与 Fuchs／Schack 相处六周，才听懂他们讲了十年的话, why: 论点靠当面相处才被接受}"
  judgment: 我这条弧的转折不是「我证明了对的东西」，而是「我承认自己一直在用错的语法提问」；能被别人一个提问推翻的，才是我真正持有的立场
  detector: {kind: manual, rubric: "看新文本描述自己的立场变化时，是否指向某个具体提问／某次当面相处，还是只说「被说服了」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "81-83", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "So, for a quarter of a century, I was deflected full-time into statistical physics, low-temperature physics, and solid-state physics,", voice: self}, {lines: "96-99", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "More than two decades later, in 1979, fifteen years after John Bell’s now-famous paper appeared, I learned about Bell’s theorem through the pages of the Scientific American. I believe Tony Leggett had tried to tell me about it a few years earlier, but I was too busy with real physics to pay attention.", voice: self}, {lines: "536-538", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "My motto was correlations without correlata. What led me to stop giving physics colloquia on the IIQM after only a year was the obvious question: “Correlations between what?”", voice: self}, {lines: "41-44", file: "语料/大师_长访谈/Mermin/Mermin_QBist_in_the_making.txt", quote: "My answers to Schlosshauer’s questions were finished in April 2011, a year before I spent six weeks in Stellenbosch at STIAS with Fuchs and Ruediger Schack, and finally began to understand what they had been trying to tell me for the past ten years.", voice: self}]
## 流行印象与文本不符处
- **「Mermin 是量子基础出身的物理学家」**：文本相反——他自述大学到研究生早期被推离基础问题，「四分之一世纪」全职做统计／低温／固体物理，1979 年才从 Scientific American 得知贝尔定理（QBist:81-82、96-99）；得知后立刻写下 EPR 期待的完备理论「要么不存在，要么同样神秘」（QBist:99-102）。
- **「shut up and calculate 是费曼的名言」**：文本里那句话是他自己早年的概括，2013 年他正式声明收回，并指出这句「被广为误挂到 Richard Feynman 名下」（QBist:242-243）；同一份材料里他对「It from bit」一类口号要求先展开「谁的信息、关于什么的信息」（QBist:455-459）。
- **「Mermin-Wagner 定理是他与 Wagner 的独立贡献」**：论证来自 Hohenberg，他写明「所有那些引用本该同时给 Hohenberg」，并说保留 Mermin 与 Wagner 之名只为让人知道长名指什么（Autobio:225-233、240-242）。
- **「他最重的工作是量子基础」**：他自评「对科学最重要的贡献很可能」是 1991 年那篇出版政策专栏，后者促成了 arXiv 前身的电子公告板；他把长期的主要产出说成「与其说是科学的不如说是文学的」（Autobio:433-442、407-408）。
