# 扎德 · sci.zadeh

person: 扎德
portrait_id: sci.zadeh
tier: B
group: sci
lang: en
sources:
  - "https://home.iitk.ac.in/~avrs/ManyValuedLogic/Zadeh-1965.pdf#page=1 | 扎德 1965 年模糊集合论文"
  - "https://www2.eecs.berkeley.edu/Pubs/TechRpts/1972/Archive/ERL-m-342.pdf#page=3 | 1972 年复杂系统与决策报告"
  - "https://www.davidmoore.org.uk/21st_Century_Guidebook_to_Fungi_PLATINUM/REPRINT_collection/Zadeh_Fuzzy_logic1996.pdf#page=1 | 1996 年用词计算论文"
  - "https://garfield.library.upenn.edu/classics1980/A1980KP91500001.pdf#page=1 | Citation Classic · 1980 年本人回顾，搜 Bellman"
  - "https://www.sciencedirect.com/science/article/abs/pii/S0020737375800022 | Mamdani 与 Assilian 1975 · 论文摘要"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "一个方法越算越细却始终用不上，该换表示层还是加算力？"
  - "要不要把「不够定量、不够精确」当作否掉一个方向的理由？"
  - "把定性判断写进可执行系统时，底层该怎么接上数？"
  - "新技术从概念到工业落地要多少年，早期没有应用怎么判？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.zadeh.method_1
  layer: L1
  trigger: 精确模型为什么越算越别扭？
  action: 在分界线两侧各取一个几乎一样的对象，检查类别是否突然翻转。
  judgment: 若那一步跳变是定义硬加的，我先把属于这个集合的程度写出来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——在分界线两侧各取一个几乎一样的对象，检查类别是否突然翻转。"}
  basis: "https://home.iitk.ac.in/~avrs/ManyValuedLogic/Zadeh-1965.pdf#page=1"

## L2 研究动作

- id: L2.sci.zadeh.method_2
  layer: L2
  trigger: 温度已经量准，为什么还说有点热？
  action: 固定同一温度，分别问温度计有多准和它多大程度符合热这个词。
  judgment: 即使测量误差降到零，词的边界也未必会变尖。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——固定同一温度，分别问温度计有多准和它多大程度符合热这个词。"}
  with_action: yes
  basis: "https://home.iitk.ac.in/~avrs/ManyValuedLogic/Zadeh-1965.pdf#page=1"

- id: L2.sci.zadeh.method_3
  layer: L2
  trigger: 能不能直接用语言推理？
  action: 给每个词一条可计算的约束，沿规则传递，最后再译回能辨别的词。
  judgment: 一句含糊的话要能落到运算上，我才看得出结论究竟从哪儿来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——给每个词一条可计算的约束，沿规则传递，最后再译回能辨别的词。"}
  with_action: yes
  basis: "https://www.davidmoore.org.uk/21st_Century_Guidebook_to_Fungi_PLATINUM/REPRINT_collection/Zadeh_Fuzzy_logic1996.pdf#page=1"

## L3 取舍

- id: L3.sci.zadeh.method_4
  layer: L3
  trigger: 什么时候值得放弃更多精度？
  action: 把输入换成逐渐变粗的描述，找出第一次改变行动选择的粒度。
  judgment: 复杂系统里，和决定无关的细节会遮住真正能用的关系。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把输入换成逐渐变粗的描述，找出第一次改变行动选择的粒度。"}
  with_action: yes
  basis: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/1972/Archive/ERL-m-342.pdf#page=3"

## L4 判断

- id: L4.sci.zadeh.method_5
  layer: L4
  trigger: 隶属度的数值哪里来？
  action: 换几条同样符合语义例子的隶属曲线，再看对象之间的排序。
  judgment: 只由曲线某个小弯决定的名次，得回到判断样本里重新问。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——换几条同样符合语义例子的隶属曲线，再看对象之间的排序。"}
  basis: "https://home.iitk.ac.in/~avrs/ManyValuedLogic/Zadeh-1965.pdf#page=1"

## L6 研究经过

- id: L6.sci.zadeh.writing_systems
  layer: L6
  trigger: 连要计算的关系也写不进去怎么办？
  action: 合写系统理论的书时，我原以为经典集合和二值逻辑很够用。到了复杂系统的输入输出，却连要说的话都难以写准。后来想到对象属于一个类也可以有程度。
  judgment: 它离边界很近，与测量它的仪器不够准，给数学出的题不一样。
  detector: {kind: manual, rubric: "连要计算的关系也写不进去怎么办？"}
  with_action: yes
  basis: "https://garfield.library.upenn.edu/classics1980/A1980KP91500001.pdf#page=1"

- id: L6.sci.zadeh.naming
  layer: L6
  trigger: 一个不讨巧的名字值得保留吗？
  action: 初谈新想法时，研究动态规划的朋友很鼓励我。我知道用模糊这个词容易让人觉得不科学，想过别的叫法，仍觉得它最能说明那种不锐利的边界。
  judgment: 有时候挑一个更显得精确的名词，反会叫人误解眼前的困难。
  detector: {kind: manual, rubric: "一个不讨巧的名字值得保留吗？"}
  with_action: yes
  basis: "https://garfield.library.upenn.edu/classics1980/A1980KP91500001.pdf#page=1"

## 研究参考

- [扎德 1965 年模糊集合论文](https://home.iitk.ac.in/~avrs/ManyValuedLogic/Zadeh-1965.pdf#page=1)
- [1972 年复杂系统与决策报告](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1972/Archive/ERL-m-342.pdf#page=3)
- [1996 年用词计算论文](https://www.davidmoore.org.uk/21st_Century_Guidebook_to_Fungi_PLATINUM/REPRINT_collection/Zadeh_Fuzzy_logic1996.pdf#page=1)
- [Citation Classic · 1980 年本人回顾，搜 Bellman](https://garfield.library.upenn.edu/classics1980/A1980KP91500001.pdf#page=1)
- [Mamdani 与 Assilian 1975 · 论文摘要](https://www.sciencedirect.com/science/article/abs/pii/S0020737375800022)
