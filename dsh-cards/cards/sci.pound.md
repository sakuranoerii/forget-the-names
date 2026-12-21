# 庞德 · sci.pound

person: 庞德
portrait_id: sci.pound
tier: B
group: sci
lang: en
sources:
  - "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1 | 庞德与雷布卡 1960 年测量论文"
  - "https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/2021-pound-rebka.pdf#page=6 | 哈佛物理系 2021 · Pound–Rebka 实验，搜 one-degree"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "一个极小的频移怎么读？"
  - "漂移和重力效应怎样分家？"
  - "两块样品温差很小，能忽略吗？"
  - "共振曲线哪一段给信息最多？"
  - "为什么还要保留每一段原始计数？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.pound.method_3
  layer: L1
  trigger: 两块样品温差很小，能忽略吗？
  action: 把热运动引起的二阶频移换算成同一速度单位。
  judgment: 温差的大小得拿目标效应来量，不能拿室温来量。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把热运动引起的二阶频移换算成同一速度单位。"}
  with_action: yes
  basis: "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1"

## L2 研究动作

- id: L2.sci.pound.method_1
  layer: L2
  trigger: 一个极小的频移怎么读？
  action: 给源一个已知的低速运动，用多普勒位移把吸收拉回原处。
  judgment: 我宁可去量抵消它需要的速度，直接在极窄的线里找那一点偏移太吃亏。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——给源一个已知的低速运动，用多普勒位移把吸收拉回原处。"}
  with_action: yes
  basis: "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1"

- id: L2.sci.pound.method_2
  layer: L2
  trigger: 漂移和重力效应怎样分家？
  action: 交换源和吸收体的高低，给正反两次结果分别作和与差。
  judgment: 随高度差变号的那一份才进下一轮，共同的偏移留给装置自己解释。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——交换源和吸收体的高低，给正反两次结果分别作和与差。"}
  with_action: yes
  basis: "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1"

## L3 取舍

- id: L3.sci.pound.method_4
  layer: L3
  trigger: 共振曲线哪一段给信息最多？
  action: 在两侧斜坡对称调制，读两边计数的不平衡。
  judgment: 吸收最深处未必最适合读一阶偏移，我要的是计数随速度变化最快的位置。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——在两侧斜坡对称调制，读两边计数的不平衡。"}
  with_action: yes
  basis: "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1"

## L4 判断

- id: L4.sci.pound.method_5
  layer: L4
  trigger: 为什么还要保留每一段原始计数？
  action: 按装置朝向和温度把时间序列拆开，比较各段独立估出的补偿速度。
  judgment: 一轮翻转还可能碰上时间漂移，我要看多轮反号是否回来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——按装置朝向和温度把时间序列拆开，比较各段独立估出的补偿速度。"}
  basis: "https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1"

## L6 研究经过

- id: L6.sci.pound.thermal_shift
  layer: L6
  trigger: 吸收线位置怎么忽然不稳了？
  action: 测引力红移时，一个极小的温差成了大事。源和吸收体只差约一度，热运动的二阶多普勒频移就可能抵得上要测的整项效果。
  judgment: 能使曲线飘动的因素有了可算的大小，原先那阵不稳定也成了验证它的机会。
  detector: {kind: manual, rubric: "吸收线位置怎么忽然不稳了？"}
  with_action: yes
  basis: "https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/2021-pound-rebka.pdf#page=6"

## 研究参考

- [庞德与雷布卡 1960 年测量论文](https://fisica.unipv.it/percorsi/pdf/rebka_1960.pdf#page=1)
- [哈佛物理系 2021 · Pound–Rebka 实验，搜 one-degree](https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/2021-pound-rebka.pdf#page=6)
