# 布洛姆伯根 · sci.bloembergen

person: 布洛姆伯根
portrait_id: sci.bloembergen
tier: B
auto_priority: secondary
group: 现代
lang: en
sources:
  - "https://doi.org/10.1103/PhysRev.104.324 | 布洛姆伯根 1956 年固体微波激射器方案"
  - "https://www.nasonline.org/wp-content/uploads/2025/01/Bloembergen-Nicolaas.pdf | 美国科学院传记 · 搜 second-harmonic"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "吸收介质如何给出增益？"
  - "多加一个能级就够了吗？"
  - "有哪种材料能实现这个图？"
  - "增益究竟要赢过谁？"
  - "温度在方案里扮演什么角色？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.bloembergen.method_5
  layer: L1
  trigger: 温度在方案里扮演什么角色？
  action: 在开泵以前先算热平衡布居差，然后改变温度重算反转条件。
  judgment: 把热浴从图里抹掉，连哪一条弛豫路在帮忙都会弄错。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——在开泵以前先算热平衡布居差，然后改变温度重算反转条件。"}
  basis: "https://doi.org/10.1103/PhysRev.104.324"

## L2 研究动作

- id: L2.sci.bloembergen.method_1
  layer: L2
  trigger: 吸收介质如何给出增益？
  action: 把第三能级也画出来，沿泵浦、弛豫和信号三条边逐一写布居流。
  judgment: 直接把待测那对能级照得更强，只会把它们推向饱和。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把第三能级也画出来，沿泵浦、弛豫和信号三条边逐一写布居流。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.104.324"

## L3 取舍

- id: L3.sci.bloembergen.method_3
  layer: L3
  trigger: 有哪种材料能实现这个图？
  action: 把跃迁频率、选择定则与弛豫时间列在同一列候选晶体下面。
  judgment: 几条各有实验根据的好性质，得能在同一块材料里共存。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把跃迁频率、选择定则与弛豫时间列在同一列候选晶体下面。"}
  basis: "https://doi.org/10.1103/PhysRev.104.324"

## L4 判断

- id: L4.sci.bloembergen.method_2
  layer: L4
  trigger: 多加一个能级就够了吗？
  action: 固定泵浦能到达的上限，解剩下两条通道的稳态速率式。
  judgment: 我要看哪一条弛豫路会把刚攒出的反转先漏掉。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——固定泵浦能到达的上限，解剩下两条通道的稳态速率式。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.104.324"

- id: L4.sci.bloembergen.method_4
  layer: L4
  trigger: 增益究竟要赢过谁？
  action: 把自旋系统给出的负吸收和谐振器的损耗放进同一功率账。
  judgment: 测到反转只走了一半，还得看场走一圈回来是长还是消。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把自旋系统给出的负吸收和谐振器的损耗放进同一功率账。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.104.324"

## L6 研究经过

- id: L6.sci.bloembergen.second_harmonic
  layer: L6
  trigger: 别人的晶体里出现一束新颜色，理论从哪里接手？
  action: 另一组用红宝石激光照石英，观察到了倍频。随后我们研究介质的非线性极化，连同其他频率组合一起处理。
  judgment: 把电场乘积放进极化响应，两个频率的和与差也有了位置。晶体对称性又会让其中一些项消失。
  detector: {kind: manual, rubric: "别人的晶体里出现一束新颜色，理论从哪里接手？"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2025/01/Bloembergen-Nicolaas.pdf"

## 研究参考

- [布洛姆伯根 1956 年固体微波激射器方案](https://doi.org/10.1103/PhysRev.104.324)
- [美国科学院传记 · 搜 second-harmonic](https://www.nasonline.org/wp-content/uploads/2025/01/Bloembergen-Nicolaas.pdf)
