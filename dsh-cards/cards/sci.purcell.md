# 珀塞尔 · sci.purcell

person: 珀塞尔
portrait_id: sci.purcell
tier: B
group: sci
lang: en
sources:
  - "https://doi.org/10.1103/PhysRev.69.37 | 珀塞尔等 1946 年固体核磁共振实验"
  - "https://www.nasonline.org/wp-content/uploads/2024/06/purcell-e-m.pdf#page=9 | 美国科学院传记 · 搜 water vapor"
  - "https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/newsletter_fall_2020.pdf#page=10 | 哈佛物理系 2020 · 搜 Dicke switching"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "核磁矩太小怎样在固体里看见？"
  - "几乎相抵的两群自旋哪一群占上风？"
  - "射频越强信号一定越好？"
  - "样品变了，线宽为什么也变了？"
  - "怎样给一条新吸收线认身份？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.purcell.method_2
  layer: L1
  trigger: 几乎相抵的两群自旋哪一群占上风？
  action: 用热平衡估算微小布居差，再乘上样品里参与的核数。
  judgment: 单颗粒子的微弱优势和整块样品的可见响应相差一个数目因子。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——用热平衡估算微小布居差，再乘上样品里参与的核数。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.69.37"

## L2 研究动作

- id: L2.sci.purcell.method_1
  layer: L2
  trigger: 核磁矩太小怎样在固体里看见？
  action: 用外场把能级分开，扫过射频共振，读回路从样品多损失了多少能量。
  judgment: 我不用追着一颗核看它转，整块材料的吸收已经能把它显出来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——用外场把能级分开，扫过射频共振，读回路从样品多损失了多少能量。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.69.37"

- id: L2.sci.purcell.method_4
  layer: L2
  trigger: 样品变了，线宽为什么也变了？
  action: 在同一线圈和几何位置比较两种样品，再改变外场均匀性。
  judgment: 先分开样品内部的场分布与磁体留下的展宽。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——在同一线圈和几何位置比较两种样品，再改变外场均匀性。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.69.37"

## L4 判断

- id: L4.sci.purcell.method_5
  layer: L4
  trigger: 怎样给一条新吸收线认身份？
  action: 换频率后重新寻找对应的共振场，核对频率和场强之比。
  judgment: 有个谷不稀奇，能跟着同一个旋磁比移动才有辨识力。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——换频率后重新寻找对应的共振场，核对频率和场强之比。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.69.37"

- id: L4.sci.purcell.method_3
  layer: L4
  trigger: 射频越强信号一定越好？
  action: 逐级提高激励，比较吸收随输入增长的斜率。
  judgment: 把两群自旋搅到一样多，继续驱动反会耗尽净吸收。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——逐级提高激励，比较吸收随输入增长的斜率。"}
  basis: "https://doi.org/10.1103/PhysRev.69.37"

## L6 研究经过

- id: L6.sci.purcell.absorption
  layer: L6
  trigger: 知道有吸收，就算了解它的影响了吗？
  action: 做雷达时，水汽会吸收特定波长，这个可能性早就想过。实际的强度却让原来很有吸引力的波段变得棘手。
  judgment: 在频率表上找到一条线，同知道它足以让信号走不了多远，中间还差一个量级的判断。
  detector: {kind: manual, rubric: "知道有吸收，就算了解它的影响了吗？"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/purcell-e-m.pdf#page=9"

- id: L6.sci.purcell.switching
  layer: L6
  trigger: 怎样认出氢的那条微弱谱线？
  action: 原来测连续辐射有在信号与参考之间切换的办法。后来同学生找星际氢的谱线，我们把切换放在频率上，让邻近波段来作参照。
  judgment: 同一台接收机在极短时间内轮着看两边，它那点慢慢变的脾气就不那么碍事了。
  detector: {kind: manual, rubric: "怎样认出氢的那条微弱谱线？"}
  with_action: yes
  basis: "https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/newsletter_fall_2020.pdf#page=10"

## 研究参考

- [珀塞尔等 1946 年固体核磁共振实验](https://doi.org/10.1103/PhysRev.69.37)
- [美国科学院传记 · 搜 water vapor](https://www.nasonline.org/wp-content/uploads/2024/06/purcell-e-m.pdf#page=9)
- [哈佛物理系 2020 · 搜 Dicke switching](https://www.physics.harvard.edu/sites/g/files/omnuum6476/files/physics/files/newsletter_fall_2020.pdf#page=10)
