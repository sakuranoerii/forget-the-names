# 班布里奇 · sci.bainbridge

person: 班布里奇
portrait_id: sci.bainbridge
tier: B
group: 现代
lang: en
sources:
  - "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3 | 美国科学院班布里奇回忆录"
  - "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=5 | 美国科学院传记 · 参见 element 87"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "两条谱线靠得太近，先换仪器吗？"
  - "弯曲半径能给质量吗？"
  - "微小质量亏损如何交叉核对？"
  - "哪一种误差值得先花工夫？"
  - "质量与反应能怎样相互检验？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.bainbridge.method_2
  layer: L1
  trigger: 弯曲半径能给质量吗？
  action: 写出速度选择和磁偏转两步的量纲关系，单列电荷态。
  judgment: 同一轨道约束的是动量电荷比，速度没选好，半径的差就未必是质量差。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——写出速度选择和磁偏转两步的量纲关系，单列电荷态。"}
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3"

## L2 研究动作

- id: L2.sci.bainbridge.method_1
  layer: L2
  trigger: 两条谱线靠得太近，先换仪器吗？
  action: 把名义质量相同的两种离子排在相邻位置，直接量线距。
  judgment: 我宁可精确地知道两条线相差多少，再去问绝对刻度有多好。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把名义质量相同的两种离子排在相邻位置，直接量线距。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3"

- id: L2.sci.bainbridge.method_3
  layer: L2
  trigger: 微小质量亏损如何交叉核对？
  action: 拿不同的分子离子组成质量差回路，试一试差值能否闭合。
  judgment: 几条很准的读数若拼不回原点，我要先动测量尺。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——拿不同的分子离子组成质量差回路，试一试差值能否闭合。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3"

## L3 取舍

- id: L3.sci.bainbridge.method_4
  layer: L3
  trigger: 哪一种误差值得先花工夫？
  action: 把基准和待测峰放到同一张记录上，重估共同漂移留下多少。
  judgment: 能让两路一起走的扰动，有时用一次相对测量就能消掉。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把基准和待测峰放到同一张记录上，重估共同漂移留下多少。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3"

## L4 判断

- id: L4.sci.bainbridge.method_5
  layer: L4
  trigger: 质量与反应能怎样相互检验？
  action: 把反应两端的质量差换成能量，再与独立的反应读数对照。
  judgment: 两个装置各自的刻度都要列出来，才知道吻合值多少。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把反应两端的质量差换成能量，再与独立的反应读数对照。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3"

## L6 研究经过

- id: L6.sci.bainbridge.missing_element
  layer: L6
  trigger: 按周期表该有，为什么矿里找不着？
  action: 我曾在富含别的碱金属的矿石里找第八十七号元素，没有找到。后来才知道，天然存在的有关同位素寿命很短。
  judgment: 早先拿到的阴性结果，既取决于仪器能看多灵，也取决于那东西能在样品里留下多少。
  detector: {kind: manual, rubric: "按周期表该有，为什么矿里找不着？"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=5"

## 研究参考

- [美国科学院班布里奇回忆录](https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=3)
- [美国科学院传记 · 参见 element 87](https://www.nasonline.org/wp-content/uploads/2024/06/bainbridge-kenneth-t.pdf#page=5)
