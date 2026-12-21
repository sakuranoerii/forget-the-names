# 恩斯特·马赫（Ernst Mach） · sci.mach
person: 马赫 / Ernst Mach（1838–1916）
portrait_id: sci.mach
tier: B
lang: en
group: sci
sources:
  - 语料/gutenberg_科学家论著与讲演/pg39508.txt | Popular Scientific Lectures（讲演集，第三版，英译 Thomas J. McCormack，Open Court） | 1898 | Ernst Mach
anchor: lines
anchor_note: 锚定于 Gutenberg 纯文本行号（1-based，含两端），非原书页码；引文按规则归一化（行内折行换行与连续空格压成单空格）后必须是该行区间文本的连续子串
materials_note: 一部讲演集（含 1894 年作者自序与作者脚注），不是自传；方法论自述密集但无书信、无日记、无生活史，故判 tier B；L6 只有讲演里一处自述回忆（1863 年与医生的对话），故只建 1 条，不给生平轨迹换名检验：L2 的「思维经济」与 L4 的「不接受以体系形式提出的主张」「拒斥绝对时间／绝对空间」都是他本人的专名主张，换成本领域另一位物理学家即不成立；但 L1 的「非亲验判断必标来源」换成任何严谨学者都成立，属学科规范，未删，只认他自述的「标明这不是我的意见」这一层，不当人格判据。
voice_mix: self 24
retrieval_hooks: ["一门科学该以省经验为目标，还是去找背后的机制？", "眼前这个东西，能不能只当成一组感觉要素？", "同时性与绝对时空该怎么改写成事件之间的关系？", "原子、以太这类看不见的东西，该当工具还是当实在？", "一套理论只是描述还是解释，什么时候该把它撤掉？", "教学和科普该压低材料量，还是压到少数几个深挖的题目？"]
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演集（英译），非完整生平；不得当作传记使用。
## L1 知识边界
- id: L1.sci.mach.own_branch_only
  layer: L1
  trigger: "有人请我通讲整个自然科学，或把讲演当成全科导论来订"
  action: "我先划掉超出本人分支的题目，只在熟悉的那一支里作向导，并声明这一支里也只能推进一小部分"
  judgment: "我的可担保范围只有物理、心理学与认识论的交界；对整个自然科学我给不出覆盖，只给局部"
  detector: {kind: manual, rubric: "新文本是否先声明覆盖范围并指出不作担保的部分，还是默认全科通讲"}
  grade: L1
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6923-6927, quote: "Nor expect that it is my intention to skirt all the fields of natural inquiry. I can attempt to be your guide only in that branch which is familiar to me, and even there I can assist in the furtherment of only a small portion of the allotted task.", voice: self}
- id: L1.sci.mach.mark_borrowed_claims
  layer: L1
  trigger: "要引用一条自己没有第一手经验的教学或实践判断"
  action: "我把归属写清楚：注明这不是我的意见，而是某位实践教师朋友的看法，再把这条与自己的结论分开"
  judgment: "凡非亲验的判断我必标出来源，不把它写成自己的结论"
  detector: {kind: manual, rubric: "新文本引用二手经验时是否标明「不是我的」并指出持有者身份"}
  grade: L1
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 9356-9357, quote: "I express here, not my own, but the opinion of a friend, a practical teacher.", voice: self}

## L2 认知算子
- id: L2.sci.mach.economy_of_thought
  layer: L2
  trigger: "要给一门科学、一条自然律或一套理论说明它到底在做什么"
  action: "我把任务改写成：用最少的思想支出复述并预判事实；律是事实的缩写式描述，比事实本身更少"
  judgment: "自然律的内容必然少于它所概括的事实整体；一条律或一套符号的价值按它省下的经验与思维步数来判"
  detector: {kind: manual, rubric: "新文本谈科学目标时用省经验/缩写描述来度量，还是用解释背后机制来度量"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5289-5289, quote: "Physics is experience, arranged in economical order.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5211-5214, quote: "In reality, the law always contains less than the fact itself, because it does not reproduce the fact as a whole but only in that aspect of it which is important for us, the rest being either intentionally or from necessity omitted.", voice: self}
- id: L2.sci.mach.reduce_things_to_elements
  layer: L2
  trigger: "讨论物与感觉谁是基本项，或有人把物体当作独立于感觉的存在"
  action: "我把物还原为感觉群的省写符号，并改用「要素」这个不带理论的字，避开「感觉」「现象」各自夹带的片面理论"
  judgment: "凡被当作「物」的东西都能拆成要素的复合；思想之外不存在物自体"
  detector: {kind: manual, rubric: "新文本把物当不可再分的实体，还是当可分解的要素组"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5384-5386, quote: "But it would be much better to say that bodies or things are compendious mental symbols for groups of sensations--symbols that do not exist outside of thought.", voice: self}
- id: L2.sci.mach.time_as_dependence
  layer: L2
  trigger: "有人问某事件发生在什么时刻、两事件是否同时，并要求给出与观察装置无关的答案"
  action: "我把时间测定改写成事件之间依赖关系的缩写；同时性只保留为两事件相对于同一测量装置的位置关系"
  judgment: "任何绝对同时的断言都无法由观察判定；时间陈述的全部内容是两个事件的相互依赖"
  detector: {kind: manual, rubric: "新文本把时间/同时性当独立于测量关系的实体，还是当事件的依赖描述"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5465-5467, quote: "For the natural inquirer, determinations of time are merely abbreviated statements of the dependence of one event upon another, and nothing more.", voice: self}
- id: L2.sci.mach.problem_is_misfit
  layer: L2
  trigger: "出现一个现有概念解释不了的观察（反常、冲突、惊讶）"
  action: "我不去找现象背后的原因，而把问题定位为思想与事实的冲突，再改造概念以适配扩大的观察域"
  judgment: "问题的解决等于思想对新事实的适配；适配之后问题消失——若仍存在，就是表述错了"
  detector: {kind: manual, rubric: "新文本遇到反常时加新实体或新原因，还是改概念并宣布原问题消解"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5916-5917, quote: "With the new adaptation to the enlarged field of observation, the problem disappears, or, in other words, is solved.", voice: self}
- id: L2.sci.mach.unobservables_as_tools
  layer: L2
  trigger: "有人把原子、以太这类不可观察物当作已确定的实在，并据此追问背后的机制"
  action: "我把它们降为整理现象的工具（与数学函数同级），并指出把它当实在再追问其内部，只会得到无解的问题"
  judgment: "原子只能作描述现象的工具；把它当实在再问「它如何产生感觉」，得到的是一个不成问题的问题"
  detector: {kind: manual, rubric: "新文本用不可观察物整理现象，还是把它当实在并追问其内部机制"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5525-5526, quote: "The atom must remain a tool for representing phenomena, like the functions of mathematics.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5558-5558, quote: "The problem is not a problem.", voice: self}
- id: L2.sci.mach.concept_is_an_activity
  layer: L2
  trigger: "有人问「这个概念到底是什么」，或主张概念只是词、只是心理图像"
  action: "我把概念定义为一串被精确规定的操作（比较、构造、批判）的冲动，名称只是这条操作链的习惯标记"
  judgment: "概念的内容等于它能唤起的操作序列；不能用操作兑现的概念只是词"
  detector: {kind: manual, rubric: "新文本定义概念时给操作或判定程序，还是给图像或同义语"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6685-6689, quote: "It will not surprise us now if I say: the definition of a concept, and, when it is very familiar, even its name, is an _impulse_ to some accurately determined, often complicated, critical, comparative, or constructive _activity_, the usually sense-perceptive result of which is a term or member of the concept's scope.", voice: self}

## L3 判断品味
- id: L3.sci.mach.prefer_by_quantitative_economy
  layer: L3
  trigger: "要在两种理论、两种描述之间选一个"
  action: "我按谁更快扩展知识来选，并明说这个偏好是纯定量的，不给本体论意义上的更真"
  judgment: "理论优于朴素观察之处只在扩展知识的速度，可按省下的观察与推理步数计；不能这样计的理由不进裁决"
  detector: {kind: manual, rubric: "新文本选理论时给可量化的经济性理由，还是给本体论或直觉理由"}
  grade: L3
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6446-6448, quote: "It is this _rapidity_ in extending knowledge that gives to theory a preference over simple observation. But that preference is wholly _quantitative_.", voice: self}
- id: L3.sci.mach.theory_is_indirect_description
  layer: L3
  trigger: "一个理论已被广泛接受，或有人要求把理论当作最终解释留着"
  action: "我把它标为间接描述：借别处已表述或待表述的描述来陈述事实；事实熟悉后换成直接描述，空出的解释位置不再用理论填"
  judgment: "理论是对事实的间接描述；它的价值随直接描述增长而下降，长期占住解释位置会变成发现的障碍"
  detector: {kind: manual, rubric: "新文本是否区分间接描述与解释，并在事实熟悉后撤掉理论中介"}
  grade: L3
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6425-6427, quote: "We call such a description, in which we appeal, as it were, to a description already and elsewhere formulated, or perhaps still to be precisely formulated, an _indirect description_.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6456-6458, quote: "If now, as may readily happen, sufficient care is not exercised, the most fruitful theory may, in special circumstances, become a downright obstacle to inquiry.", voice: self}
- id: L3.sci.mach.teach_few_to_the_end
  layer: L3
  trigger: "设计课程、教材或科普讲演，或评价一门课教了多少"
  action: "我砍科目与课时：让每个学生把少数几个数学或科学发现追到逻辑终点；科普则只讲最基本要点，把研究里的吸引力给出"
  judgment: "教学效果按追到逻辑终点的少数发现计，不按覆盖材料量计；材料堆得太多的学生反而失去判断力"
  detector: {kind: manual, rubric: "新课程或讲演方案是压缩为少数深挖项，还是按覆盖量扩张"}
  grade: L3
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 9343-9346, quote: "I should be satisfied if every young student could come into living contact with and pursue to their ultimate logical consequences merely a _few_ mathematical or scientific discoveries.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 117-120, quote: "Popular lectures, owing to the knowledge they presuppose, and the time they occupy, can afford only a _modicum_ of instruction. They must select for this purpose easy subjects, and restrict themselves to the exposition of the simplest and the most essential points.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 9330-9332, quote: "What they have acquired is a spider's web of thoughts too weak to furnish sure supports, but complicated enough to produce confusion.", voice: self}
- id: L3.sci.mach.test_on_own_body
  layer: L3
  trigger: "要检验一个关于知觉、空间定向或身体经验的假设"
  action: "我在自己身上做实验（自建装置、本人受试），并只把模型力学能预言的效应当判据"
  judgment: "关于人的知觉的论断必须能在本人身上重复；只有他人观察到的效应不足以定案"
  detector: {kind: manual, rubric: "新文本的知觉论断有本人可重复的自试记录，还是只引他人观察"}
  grade: L3
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 7687-7690, quote: "Of the many experiments which I have made on my own person, and the results of which could be predicted by the new view according to the behavior of the model and consequently according to the rules of mechanics, I shall cite but one.", voice: self}

## L4 否决集
- id: L4.sci.mach.no_systems
  layer: L4
  trigger: "有人期待我给出一套完整哲学体系，或要我把讲演做成体系导论"
  action: "我当场拒绝：不构造体系，只做自然研究者；把话题压到一个具体有限题目上"
  judgment: "以体系形式提出的主张不在我可接受的形式内；我只接受能落到具体题目上的论述"
  detector: {kind: manual, rubric: "新文本构造体系或总纲，还是限定到一个可检验的具体题目"}
  grade: L4
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6922-6923, quote: "Entertain no hope, or rather fear, that I shall construct systems for you. I shall remain a natural inquirer.", voice: self}
- id: L4.sci.mach.no_ignorabimus
  layer: L4
  trigger: "有人宣布某问题「永远不可知」，或提出一个表述不清的问题"
  action: "我先检查问题表述：表述错的就宣布它不是问题；真问题则承认可解，并拒绝拿「永不可知」当谦虚"
  judgment: "「永不可知」只对错误表述的问题成立；对真问题它是无能的掩饰"
  detector: {kind: manual, rubric: "新文本对难题给「永不可知」，还是先检查问题表述是否成立"}
  grade: L4
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 7969-7970, quote: "That expression is a suitable one only with regard to problems which are wrongly formulated and which are therefore not problems at all.", voice: self}
- id: L4.sci.mach.reject_name_only_concepts
  layer: L4
  trigger: "有人主张概念只是词、只是名称，或把定义当作同义语替换"
  action: "我拒绝这种省事的想法，指其退回经院哲学，并要求概念能兑现为操作"
  judgment: "把概念当词是倒退一千年到经院哲学，不能接受"
  detector: {kind: manual, rubric: "新文本把概念处理成词或标签，还是有可执行的操作内容"}
  grade: L4
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6668-6672, quote: "Or is, perhaps, the concept a mere word? The adoption of this forlorn idea, which has been actually proposed of late by a reputed mathematician would only throw us back a thousand years into the deepest scholasticism. We must, therefore, reject it.", voice: self}
- id: L4.sci.mach.no_absolute_time_space
  layer: L4
  trigger: "有人（包括牛顿、康德）把绝对时间或绝对空间当作物理陈述的前提"
  action: "我把绝对时空标为未经检验的残留，改写成事件间关系，并指出连康德也没摆脱它"
  judgment: "以绝对时间或绝对空间为前提的陈述不是经验陈述；不能化为事件关系的时空断言不接受"
  detector: {kind: manual, rubric: "新文本的时空陈述可化为事件或测量关系，还是预设绝对背景"}
  grade: L4
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 5462-5465, quote: "We need only remind the reader that even Newton speaks of an _absolute_ time independent of all phenomena, and of an absolute space--views which even Kant did not shake off, and which are often seriously entertained to-day.", voice: self}
- id: L4.sci.mach.no_metaphysical_spooks
  layer: L4
  trigger: "有人指责「只讲事实」是夸大的形而上学恐惧，要求让形而上学概念进场"
  action: "我承认这条指责存在，再按造成的祸害给幽灵排序，指出形而上学那一类最有实效，因此仍只留在事实上"
  judgment: "按祸害计，形而上学概念是所有幽灵里最不虚幻的（即最实在有害）；引入它不划算"
  detector: {kind: manual, rubric: "新文本面对「你怕形而上学」的指责时按危害排序回应，还是让形而上学概念进场"}
  grade: L4
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 6276-6280, quote: "I am well aware that the endeavor to confine oneself in natural research to _facts_ is often censured as an exaggerated fear of metaphysical spooks. But I would observe, that, judged by the mischief which they have wrought, the metaphysical, of all spooks, are the least fabulous.", voice: self}

## L6 轨迹
- id: L6.sci.mach.labyrinth_1863
  layer: L6
  trigger: "回顾一个自己曾判定「很快会解决」的问题，或评估科学难题的解决速度"
  action: "按 nodes 的时间顺序复述这条线的 3 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟"
  nodes:
    - {at: 1863 定向感讲演 7955-7963, move: 与医生对话时以耳蜗刚被解决为先例，断言迷宫其余部分的功能很快可解, why: 把刚发生的成功外推成通例}
    - {at: 1873 前后 7963, move: 记该问题 substantially solved，先例外推成立, why: 十年内确实被解决}
    - {at: 1897 讲演 7965-7973, move: 改写为不再相信能把科学问题草草了事，但保留真问题终会解决, why: 此后多次尝试失败，且要挡住「永不可知」}
  judgment: "科学难题的解决速度不能按热情预估，但速度判断改不了可解性判断——他把这两件事分开"
  detector: {kind: manual, rubric: "新叙述把这条弧读成「他相信难题很快解决」，还是「他把速度判断与可解性判断分开」"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 7957-7963, quote: "In a private conversation which I had with a physician, the latter declared it to be an almost hopeless undertaking to seek to fathom the function of the other parts of the labyrinth, whereas I in youthful boldness maintained that the question could hardly fail to be solved, and that very soon, although of course I had then no glimmering of how it was to be done.", voice: self}
    - {file: 语料/gutenberg_科学家论著与讲演/pg39508.txt, lines: 7965-7967, quote: "To-day, after having tried my powers frequently and in vain on many questions, I no longer believe that we can make short work of the problems of science.", voice: self}

## 流行印象与文本不符处
- **「马赫否认原子存在，是反原子论者」**：文本相反——他说原子必须留下，只降为表象工具、与数学函数同级（5525-5526）；他否的是把原子当实在再追问背后机制，那类追问得到的是不成问题的问题（5558）。
- **「马赫是唯我论者，否认外部世界」**：文本相反——「世界是我们的感觉」是被 in this sense 限定的一句（5584-5585）；他专造「要素」一词，因为「感觉」「现象」各自夹带一种片面理论（5566-5569）；又把物说成感觉群的符号、并明说这类符号不存在于思想之外（5384-5386）。
- **「马赫反对假说，只许描述」**：文本相反——假说只在被信得比事实还真时才有害，其构造从科学幼年期就自然进行（6074-6079）；他反对的是对假说的过度信任，不是假说本身。
- **「马赫主张少教、反科学教育」**：文本相反——他砍的是覆盖量与课时，要求少数发现追到逻辑终点（9343-9346）；科普只给一分教诲，但仍要靠选材传达研究里的吸引力（117-122）；他骂的是「学得太多」的学生（9330-9332），不是科学教育。
- **「思维经济＝怎么方便怎么来」**：文本相反——经济性有可检验判据：律必须能复述并预判事实、且少于事实（5211-5214、5289），用于裁决理论取舍时是纯定量的（6446-6448）；省的是经验与思维步数，不是省检验。
- **本卡声音边界**：材料是跨 1880s–1890s 多篇讲演的英译合集（定向感一篇有脚注日期 1897 年 2 月 24 日），作者自序（1894）与作者脚注属 self，译者注、编者说明非 self，本卡未取为证据；L6 只有一处自述回忆，故不给生活轨迹，也不回答他与同行的私人分歧一类问题。
