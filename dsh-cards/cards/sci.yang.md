# 杨振宁 · sci.yang

person: 杨振宁 / Chen Ning Yang（1922–2025）
portrait_id: sci.yang
tier: A
group: 现代
lang: zh
sources:
  - "语料/大师_现代/杨振宁/Yang_ChenNing_但愿人长久千里共同途_清华百岁华诞演讲全文_2021_媒体全文转载.txt | 但愿人长久，千里共同途（清华百岁华诞演讲，媒体全文转载） | 2021 | 杨振宁"
  - "https://doi.org/10.1103/PhysRev.104.254 | 李政道、杨振宁 1956 年弱相互作用中的宇称问题"
  - "https://doi.org/10.1103/PhysRev.96.191 | 杨振宁、米尔斯 1954 年同位旋与规范不变性"
  - "https://xsg.tsinghua.edu.cn/info/1004/1823.htm | 清华校史馆 · 杨振宁九十自述，搜 五类"
  - "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication958.pdf#page=121 | NIST · 实验一方的记录"
anchor: lines
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 原有引文按条标注，推演不作引语
retrieval_hooks:
  - "一条被普遍相信的定律该不该重新检验？"
  - "数学美在判断里该占什么位置？"
  - "对称性研究怎么找到可判定的问题？"
  - "敏感事实该怎么拿到一手答复？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.yang.method_4
  layer: L1
  trigger: 漂亮的对称结构算完成了吗？
  action: 从协变导数的交换子读曲率，再列出尚未由变换律确定的动力学参数。
  judgment: 局域对称能约束耦合的形式，却不会自动给出全部可观测量。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——从协变导数的交换子读曲率，再列出尚未由变换律确定的动力学参数。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.96.191"

## L2 研究动作

- id: L2.sci.yang.ask_via_intermediary
  layer: L2
  trigger: 我极想确认一个事实（中国的原子弹是不是中国人自己造），而这个问题在当时是敏感的
  action: 把问题交给最信任的当事人向组织核实
  judgment: 我判定这类事实只能由可回溯的一手答复确认；报纸上谁参与、谁帮忙的说法，不足以让我对“是不是自己造的”表态
  detector: {kind: manual, rubric: 新文本要确认一件敏感事实时，是否改走可回溯的一手渠道并等书面答复，而不是当面逼问或采信传闻}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/大师_现代/杨振宁/Yang_ChenNing_但愿人长久千里共同途_清华百岁华诞演讲全文_2021_媒体全文转载.txt", lines: "4-4", quote: "可是这是一个敏感的问题，所以我又不敢问。", voice: self}, {file: "语料/大师_现代/杨振宁/Yang_ChenNing_但愿人长久千里共同途_清华百岁华诞演讲全文_2021_媒体全文转载.txt", lines: "5-5", quote: "组织告诉他没有外国人参加中国原子弹的制造，除了在最先的时候略微有一些苏联人的帮助，后来基本上是中国人自己做的。", voice: self}]

- id: L2.sci.yang.method_2
  layer: L2
  trigger: 同一粒子能有宇称不同的末态吗？
  action: 把守恒假设从粒子身份中暂时抽掉，逐个比较可以直接测量的量。
  judgment: 先问衰变规律有没有这项对称，再用它给粒子分类。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把守恒假设从粒子身份中暂时抽掉，逐个比较可以直接测量的量。"}
  basis: "https://doi.org/10.1103/PhysRev.104.254"

- id: L2.sci.yang.method_3
  layer: L2
  trigger: 把全局旋转放到每个时空点会怎样？
  action: 对局域变换后的场求导，找出导数作用在变换本身上的一项。
  judgment: 为了在两点间比较内部方向，我要引进一条能随之改变的联络。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——对局域变换后的场求导，找出导数作用在变换本身上的一项。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.96.191"

## L4 判断

- id: L4.sci.yang.method_1
  layer: L4
  trigger: 对称性在哪种作用里真正受过检验？
  action: 把强、电磁和弱过程分栏，只收能区分镜像的观测。
  judgment: 我不让一栏里的成功替另一栏填上答案。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把强、电磁和弱过程分栏，只收能区分镜像的观测。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.104.254"

## L6 研究经过

- id: L6.sci.yang.common_path_arc
  layer: L6
  trigger: 交代 1971 年那次访问怎么变成一个横跨五十年的兑现问题
  action: '按节点推进——{at: 1971 年, move: 托邓稼先向组织核实“寒春是否参与中国原子弹设计”，在上海等到专人送来的信, why: 报纸消息不足以判断中国的核能力是否自主} → {at: 2021 年, move: 重读已发表的原信，宣布懂“共同途”并说这五十年符合它, why: 一句话的意思要重读原文、隔五十年才敢结算}'
  judgment: 我判定这条弧的终点不是“我知道了答案”，而是“我让朋友当年的期望变成了可核对的判据”
  detector: {kind: manual, rubric: 新文本叙述一段长程自评时，是否给出“求证动作→隔多年重读→结算”的节点链}
  grade: L2
  confidence: 0.75
  evidence: [{file: "语料/大师_现代/杨振宁/Yang_ChenNing_但愿人长久千里共同途_清华百岁华诞演讲全文_2021_媒体全文转载.txt", lines: "2-2", quote: "我是整整五十年以前，1971年第一次访问新中国。", voice: self}]

- id: L6.sci.yang.old_evidence
  layer: L6
  trigger: 五类看似支持的证据，怎么会一起失去分量？
  action: 我们重新检查了五类常被看成支持弱作用中宇称守恒的实验。把空间反演看成仍未决定的问题，才发现过去的观测量没有辨别力。
  judgment: 两个可能的世界能交回一模一样的记录。还得给那个不守恒的世界留一个可以显出不同的地方。
  detector: {kind: manual, rubric: "五类看似支持的证据，怎么会一起失去分量？"}
  with_action: yes
  basis: "https://xsg.tsinghua.edu.cn/info/1004/1823.htm"

## 研究参考

- [李政道、杨振宁 1956 年弱相互作用中的宇称问题](https://doi.org/10.1103/PhysRev.104.254)
- [杨振宁、米尔斯 1954 年同位旋与规范不变性](https://doi.org/10.1103/PhysRev.96.191)
- [清华校史馆 · 杨振宁九十自述，搜 五类](https://xsg.tsinghua.edu.cn/info/1004/1823.htm)
- [NIST · 实验一方的记录](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication958.pdf#page=121)
