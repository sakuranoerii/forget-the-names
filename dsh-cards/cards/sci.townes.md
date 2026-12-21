# 汤斯 · sci.townes

person: 汤斯
portrait_id: sci.townes
tier: A
group: 现代
lang: zh
sources:
  - "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1 | 戈登、蔡格、汤斯 1955 年微波激射器论文"
  - "https://achievement.org/achiever/charles-h-townes-ph-d/ | Academy of Achievement · 本人访谈，搜 bench"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "吸收分子怎样变成微波源？"
  - "稳定信号要付出多少束流？"
  - "信号是谁定的频率？"
  - "分子在腔里停多久重要吗？"
  - "如何认出阈值？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.townes.method_3
  layer: L1
  trigger: 信号是谁定的频率？
  action: 轻调空腔频率，同时测振荡频率跟了多少。
  judgment: 分子的跃迁给了一把尺，腔也在拉它，移动其中一把就能分开看。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——轻调空腔频率，同时测振荡频率跟了多少。"}
  basis: "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1"

## L2 研究动作

- id: L2.sci.townes.method_1
  layer: L2
  trigger: 吸收分子怎样变成微波源？
  action: 先按内态把分子分开，让上态分子更多地进入共振腔。
  judgment: 热平衡里办不到的布居次序，可以在一束被筛过的分子里做到。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——先按内态把分子分开，让上态分子更多地进入共振腔。"}
  with_action: yes
  basis: "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1"

- id: L2.sci.townes.method_4
  layer: L2
  trigger: 分子在腔里停多久重要吗？
  action: 改变束速，比较线宽和每秒进入腔的有效分子数。
  judgment: 留得久会使共振更尖，送得少又可能掉到振荡阈值以下。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——改变束速，比较线宽和每秒进入腔的有效分子数。"}
  with_action: yes
  basis: "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1"

## L3 取舍

- id: L3.sci.townes.method_2
  layer: L3
  trigger: 稳定信号要付出多少束流？
  action: 算每批分子能交给场的能量，与腔在同一时间损失的能量比较。
  judgment: 有受激辐射还不够，我要看它够不够补上腔漏掉的那一份。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——算每批分子能交给场的能量，与腔在同一时间损失的能量比较。"}
  with_action: yes
  basis: "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1"

## L4 判断

- id: L4.sci.townes.method_5
  layer: L4
  trigger: 如何认出阈值？
  action: 在阈值两侧微调选态后的束流，看去掉外来信号后场能否维持。
  judgment: 能把输入放大和自己起振，是同一条能量账上的两个问题。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——在阈值两侧微调选态后的束流，看去掉外来信号后场能否维持。"}
  with_action: yes
  basis: "https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1"

## L6 研究经过

- id: L6.sci.townes.molecular_beam
  layer: L6
  trigger: 怎样得到波长更短的源？
  action: 开会前我坐下来想这件难办的事，想到了从分子束中挑出特定状态的办法。若进腔的分子已经挑过，热平衡里占少数的那一群也能在这里占上风。
  judgment: 同样的分子，换一换谁有机会进来，吸收和放大的关系便有可能倒过来。
  detector: {kind: manual, rubric: "怎样得到波长更短的源？"}
  with_action: yes
  basis: "https://achievement.org/achiever/charles-h-townes-ph-d/"

## 研究参考

- [戈登、蔡格、汤斯 1955 年微波激射器论文](https://link.aps.org/pdf/10.1103/PhysRev.99.1264#page=1)
- [Academy of Achievement · 本人访谈，搜 bench](https://achievement.org/achiever/charles-h-townes-ph-d/)
