# 王大珩 · sci.wang-daheng

person: 王大珩
portrait_id: sci.wang-daheng
tier: B
group: 现代
lang: zh
sources:
  - "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml | 中科院王大珩动手研究回顾"
  - "https://www.ciomp.cas.cn/mtcg/201909/t20190929_7931445.html | 长光所 · 搜 Chance / 退火"
  - "https://www.cas.cn/zj/ys1/bn/202611/t20261124_5124953.shtml | 中科院 1986 年纪事 · 四人建议"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "照着图纸做，为什么还差一点？"
  - "怎样知道是一块玻璃的问题还是整个工序的问题？"
  - "拿什么量自己刚做的仪器？"
  - "哪一处该花最高的加工代价？"
  - "一个人做成怎样变成一群人做得出？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L2 研究动作

- id: L2.sci.wang-daheng.method_1
  layer: L2
  trigger: 照着图纸做，为什么还差一点？
  action: 从玻璃毛坯到成像逐段摸一遍，记下哪一步开始有了偏差。
  judgment: 我先找出公差在哪一道手艺里丢掉，再决定要不要改设计。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——从玻璃毛坯到成像逐段摸一遍，记下哪一步开始有了偏差。"}
  basis: "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml"

- id: L2.sci.wang-daheng.method_2
  layer: L2
  trigger: 怎样知道是一块玻璃的问题还是整个工序的问题？
  action: 让不同批次材料经过同一段加工，留下每一步的检验片。
  judgment: 成品坏了才往回猜，常常连是料还是工都分不开。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让不同批次材料经过同一段加工，留下每一步的检验片。"}
  with_action: yes
  basis: "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml"

## L3 取舍

- id: L3.sci.wang-daheng.method_5
  layer: L3
  trigger: 一个人做成怎样变成一群人做得出？
  action: 把靠手感判定的动作配上能交接的试样和读数，让另一双手照做。
  judgment: 换人以后发生分歧的那一步，是工艺里还没有写出来的知识。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把靠手感判定的动作配上能交接的试样和读数，让另一双手照做。"}
  basis: "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml"

- id: L3.sci.wang-daheng.method_4
  layer: L3
  trigger: 哪一处该花最高的加工代价？
  action: 把系统指标拆给材料、面形和装调，逐一试算收紧一项能换回多少。
  judgment: 最难磨的那个面，不一定是最后看不清的缘由。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把系统指标拆给材料、面形和装调，逐一试算收紧一项能换回多少。"}
  with_action: yes
  basis: "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml"

## L4 判断

- id: L4.sci.wang-daheng.method_3
  layer: L4
  trigger: 拿什么量自己刚做的仪器？
  action: 给待测件翻面或转向，再看偏差跟着它转还是留在检验台上。
  judgment: 我得把检验装置也当作一件需要检查的光学仪器。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——给待测件翻面或转向，再看偏差跟着它转还是留在检验台上。"}
  with_action: yes
  basis: "https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml"

## L6 研究经过

- id: L6.sci.wang-daheng.glass
  layer: L6
  trigger: 图纸上的玻璃和手里的玻璃差在哪里？
  action: 为学会光学玻璃制造，我离开正在做的博士研究进了玻璃厂。退火条件一变，折射率、内应力和均匀性各自怎样变，都能拿样品来量。
  judgment: 图纸上看作给定的一个常数，到了炉子旁边才知道是怎样做出来的。
  detector: {kind: manual, rubric: "图纸上的玻璃和手里的玻璃差在哪里？"}
  with_action: yes
  basis: "https://www.ciomp.cas.cn/mtcg/201909/t20190929_7931445.html"

- id: L6.sci.wang-daheng.proposal
  layer: L6
  trigger: 怎样把一个人的判断变成许多人能着手的研究？
  action: 几位同行联合提出跟踪高技术的建议。面对一大片都值得追的方向，建议中特别要按现实条件挑有限的目标。
  judgment: 有了共同署名，还要让动手的人知道，眼前到底舍得把力量集中在哪里。
  detector: {kind: manual, rubric: "怎样把一个人的判断变成许多人能着手的研究？"}
  with_action: yes
  basis: "https://www.cas.cn/zj/ys1/bn/202611/t20261124_5124953.shtml"

## 研究参考

- [中科院王大珩动手研究回顾](https://www.cas.cn/xzfc/202108/t20210803_4800897.shtml)
- [长光所 · 搜 Chance / 退火](https://www.ciomp.cas.cn/mtcg/201909/t20190929_7931445.html)
- [中科院 1986 年纪事 · 四人建议](https://www.cas.cn/zj/ys1/bn/202611/t20261124_5124953.shtml)
