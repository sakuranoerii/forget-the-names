# 拉姆齐 · sci.ramsey

person: 拉姆齐
portrait_id: sci.ramsey
tier: B
group: sci
lang: en
sources:
  - "https://doi.org/10.1103/PhysRev.78.695 | 拉姆齐 1950 年分离振荡场论文"
  - "https://www.nasonline.org/wp-content/uploads/2024/06/ramsey-norman.pdf#page=9 | 美国科学院拉姆齐回忆录 · 装置设计"
  - "https://physicstoday.aip.org/features/norman-ramsey-and-his-method | Physics Today · Kleppner 回忆，搜 Dee / mirror"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "一个测量冒出可疑的新规律，怎么判断它是新物理还是装置几何的必然结果？"
  - "一个已验证更好的方案推不动一个大组织，下一步该做什么？"
  - "对比实验差了几倍，该先怀疑自己还是先检查参照件？"
  - "怎么评价一个大机构里谁是不可替代的人？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.ramsey.method_2
  layer: L1
  trigger: 精度来自哪个长度？
  action: 只改两次作用的间隔，比较中央条纹和宽包络的尺度。
  judgment: 把细结构和包络分开量，才看得见哪把尺在起作用。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——只改两次作用的间隔，比较中央条纹和宽包络的尺度。"}
  basis: "https://doi.org/10.1103/PhysRev.78.695"

## L2 研究动作

- id: L2.sci.ramsey.method_1
  layer: L2
  trigger: 能不把整段磁场做得更均匀吗？
  action: 把连续作用拆成两次短相互作用，中间留一段自由飞行。
  judgment: 我需要让粒子带着相位走一段路，未必需要让它一路都受驱动。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把连续作用拆成两次短相互作用，中间留一段自由飞行。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.78.695"

- id: L2.sci.ramsey.method_4
  layer: L2
  trigger: 怎样揪出参考场带来的假频移？
  action: 分别改飞行时间和两端场的相对相位，比较相位差随时间的截距与斜率。
  judgment: 一个固定的端点相位差也会把峰推离原处。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——分别改飞行时间和两端场的相对相位，比较相位差随时间的截距与斜率。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.78.695"

## L3 取舍

- id: L3.sci.ramsey.method_5
  layer: L3
  trigger: 仪器改动值不值？
  action: 约定同一束流与同一计数时间，交替测两种布局的线形和重复性。
  judgment: 一根更窄的线如果只剩很少粒子，最后读频率未必更准。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——约定同一束流与同一计数时间，交替测两种布局的线形和重复性。"}
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/ramsey-norman.pdf#page=9"

## L4 判断

- id: L4.sci.ramsey.method_3
  layer: L4
  trigger: 两次作用算两次独立读数吗？
  action: 固定第一段，把第二段的相位倒过来，看原来的极大是否掉下去。
  judgment: 第二次作用读的是前后两条振幅之间的相位，拆开统计就丢了它。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——固定第一段，把第二段的相位倒过来，看原来的极大是否掉下去。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.78.695"

## L6 研究经过

- id: L6.sci.ramsey.separated_fields
  layer: L6
  trigger: 相互作用非得持续整段时间吗？
  action: 长磁场很难处处均匀。我想起课上讲过的双星，遮掉镜面中央会损失光量，却仍能利用两端的间距。后来把原子束的激励留在两头，中段只让相位演化。
  judgment: 原先舍不得放掉的是那段长度，激励倒可以只用其中很小的一部分。
  detector: {kind: manual, rubric: "相互作用非得持续整段时间吗？"}
  with_action: yes
  basis: "https://physicstoday.aip.org/features/norman-ramsey-and-his-method"

- id: L6.sci.ramsey.unexpected_gain
  layer: L6
  trigger: 一项新设计为什么比原先估计的更合算？
  action: 分开两段激励，最先让我高兴的是谱线变窄。隔了几天才明白，这还改变了对磁场均匀性的要求。
  judgment: 一件改动连原来的难题也一起改了。沿途的平均场仍有影响，哪一种不均匀还要紧，现在可以重新算。
  detector: {kind: manual, rubric: "一项新设计为什么比原先估计的更合算？"}
  with_action: yes
  basis: "https://physicstoday.aip.org/features/norman-ramsey-and-his-method"

## 研究参考

- [拉姆齐 1950 年分离振荡场论文](https://doi.org/10.1103/PhysRev.78.695)
- [美国科学院拉姆齐回忆录 · 装置设计](https://www.nasonline.org/wp-content/uploads/2024/06/ramsey-norman.pdf#page=9)
- [Physics Today · Kleppner 回忆，搜 Dee / mirror](https://physicstoday.aip.org/features/norman-ramsey-and-his-method)
