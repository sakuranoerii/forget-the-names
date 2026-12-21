# 盖尔曼 · sci.gellmann

person: 盖尔曼 / Murray Gell-Mann（1929–2019）
portrait_id: sci.gellmann
tier: A
group: sci
lang: en
sources:
  - "语料/大师_现代/GellMann/GellMann_The-Making-of-a-Physicist-2003-06-30_edge.org.txt | The Making of a Physicist（Edge 对谈实录） | 2003 | Murray Gell-Mann"
  - "https://doi.org/10.1103/PhysRev.109.193 | 费曼、盖尔曼 1958 年弱作用论文"
  - "https://www.edge.org/3rd_culture/gell-mann03/gell-mann_print.html | Edge · 访谈，搜 omega-minus"
anchor: lines
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 原有引文按条标注，推演不作引语
retrieval_hooks:
  - "几类弱过程能不能共用一套相互作用？"
  - "数据和简洁的理论相撞怎么办？"
  - "一条漂亮的相互作用形式说明什么？"
  - "统一方案漏掉了哪个过程？"
  - "一次吻合能选定理论吗？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.gellmann.method_3
  layer: L1
  trigger: 一条漂亮的相互作用形式说明什么？
  action: 把矢量与轴矢量的组合逐项展开，分清哪一项对镜像敏感，哪一项保持原样。
  judgment: 形式的短小只是开始，能把不同实验的答案拴在一起才有分量。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把矢量与轴矢量的组合逐项展开，分清哪一项对镜像敏感，哪一项保持原样。"}
  basis: "https://doi.org/10.1103/PhysRev.109.193"

## L2 研究动作

- id: L2.sci.gellmann.method_1
  layer: L2
  trigger: 几类弱过程能不能共用一套相互作用？
  action: 把轻子和强子参与的过程分别写成流，再看能否用相同的耦合结构放进一个乘积。
  judgment: 若每换一类衰变就要重选一套结构，这种统一尚未承担什么风险。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把轻子和强子参与的过程分别写成流，再看能否用相同的耦合结构放进一个乘积。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.109.193"

- id: L2.sci.gellmann.method_4
  layer: L2
  trigger: 统一方案漏掉了哪个过程？
  action: 对着总的流逐项相乘，把交叉项按可以观测的反应归类。
  judgment: 在没有参与定参数的那一格里，才看得出形式统一究竟替我们预言了什么。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——对着总的流逐项相乘，把交叉项按可以观测的反应归类。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.109.193"

## L4 判断

- id: L4.sci.gellmann.method_5
  layer: L4
  trigger: 一次吻合能选定理论吗？
  action: 挑出两种竞争结构恰好给出同一结果的测量，改找它们第一次给出不同符号的地方。
  judgment: 我宁可先要一个辨方向的量，也不忙着把相同的总率再多算一位。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——挑出两种竞争结构恰好给出同一结果的测量，改找它们第一次给出不同符号的地方。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.109.193"

- id: L4.sci.gellmann.method_2
  layer: L4
  trigger: 数据和简洁的理论相撞怎么办？
  action: 把冲突定位到能独立复测的角关联或极化观测，写出两种形式给出的相反预期。
  judgment: 我看重简洁的结构，因为它让我在不止一个地方可能被实验驳倒。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把冲突定位到能独立复测的角关联或极化观测，写出两种形式给出的相反预期。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.109.193"

- id: L4.sci.gellmann.veto_unified_scheme_that_omits_sectors
  layer: L4
  trigger: 有人提出一个「统一场论」式的宏大方案，要判断它值不值得跟
  action: 我先查三项要件：有没有把量子力学放进去、有没有引入基本粒子、有没有把强作用与弱作用一起收进来；缺哪一项就直接判它注定失败，不管总想法多好
  judgment: 我判定总想法好不够用：一个纯经典（不信量子力学）、指望粒子从方程里自动浮现、又只含电磁与引力两种场的方案，已经在出发点上注定失败
  detector: {kind: manual, rubric: 新文本评价一个统一方案时，是否逐条核对量子性、基本粒子、力场是否齐这三项，而不是只评估目标是否宏大}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/大师_现代/GellMann/GellMann_The-Making-of-a-Physicist-2003-06-30_edge.org.txt", lines: "61-61", quote: "The general idea of seeking such a theory was of course an excellent one, but the way he was going about the work clearly doomed it to failure. He didn't believe in quantum mechanics, and so his theory was purely classical.", voice: self}, {file: "语料/大师_现代/GellMann/GellMann_The-Making-of-a-Physicist-2003-06-30_edge.org.txt", lines: "61-61", quote: "He didn't introduce elementary particles like the electron, hoping that they would somehow emerge from his equations. Also, he included only the electromagnetic and gravitational fields, omitting all the other forces of nature, such as the strong and weak interactions.", voice: self}]

## L6 研究经过

- id: L6.sci.gellmann.symmetry_arc_1957_1964
  layer: L6
  trigger: 几种组织粒子的方案怎样选？
  action: 把试过的分类并排放，找出哪一格还空着，再比后来的观测。
  judgment: 能事先指出一个缺口，比事后整理已知项更有区分力。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把试过的分类并排放，找出哪一格还空着，再比后来的观测。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/GellMann/GellMann_The-Making-of-a-Physicist-2003-06-30_edge.org.txt", lines: "77-77", quote: "I tried various higher symmetry schemes and then finally hit upon what I called the eightfold way, with the group SU(3) as an approximate symmetry. That worked very nicely.", voice: "self"}, {file: "语料/大师_现代/GellMann/GellMann_The-Making-of-a-Physicist-2003-06-30_edge.org.txt", lines: "78-78", quote: "The crowning triumph of the eightfold way was the discovery in 1964 of the omega-minus particle that I had predicted in 1962 at a meeting in Geneva.", voice: "self"}]

- id: L6.sci.gellmann.empty_place
  layer: L6
  trigger: 粒子排得整齐，下一步看什么？
  action: 把强子按近似对称性放在一起，分类中有个位置还空着。我们能讲出那里该有怎样的粒子，后来实验找到了它。
  judgment: 空位比已经排好的那几行更有意思。它让接下来的一次实验有机会把整张表打乱。
  detector: {kind: manual, rubric: "粒子排得整齐，下一步看什么？"}
  with_action: yes
  basis: "https://www.edge.org/3rd_culture/gell-mann03/gell-mann_print.html"

## 研究参考

- [费曼、盖尔曼 1958 年弱作用论文](https://doi.org/10.1103/PhysRev.109.193)
- [Edge · 访谈，搜 omega-minus](https://www.edge.org/3rd_culture/gell-mann03/gell-mann_print.html)
