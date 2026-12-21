# 王贻芳 · sci.wang-yifang

person: 王贻芳
portrait_id: sci.wang-yifang
tier: B
group: 现代
lang: zh
sources:
  - "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202102/t20210204_5885503.html | 高能所光电倍增管研发和验收记录"
  - "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202502/t20250206_7524913.html | 高能所江门中微子实验回顾"
  - "https://ihep.cas.cn/kxcb/cmsm/2014/202210/t20221014_6530424.html | 高能所转载 2014 年访谈 · 搜 曾经的"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "上万支管子怎样合起来做一个测量？"
  - "一支样管很漂亮就可以投产吗？"
  - "两条技术路线如何取舍？"
  - "大型实验遇到一个指标卡住怎么办？"
  - "怎样看见共同的标定偏差？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.wang-yifang.method_5
  layer: L1
  trigger: 怎样看见共同的标定偏差？
  action: 选原理或尺度不同的第二套读出，在相同事件上比较响应随能量的变化。
  judgment: 两套系统要是共享了同一条非线性曲线，重复得再好我也要另找标尺。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——选原理或尺度不同的第二套读出，在相同事件上比较响应随能量的变化。"}
  with_action: yes
  basis: "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202502/t20250206_7524913.html"

## L2 研究动作

- id: L2.sci.wang-yifang.method_1
  layer: L2
  trigger: 上万支管子怎样合起来做一个测量？
  action: 把目标能量分辨率反推成单位能量的光电子数，再拆成覆盖率和探测效率。
  judgment: 我先算整台探测器少收了一份光要付出什么代价。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把目标能量分辨率反推成单位能量的光电子数，再拆成覆盖率和探测效率。"}
  with_action: yes
  basis: "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202102/t20210204_5885503.html"

- id: L2.sci.wang-yifang.method_4
  layer: L2
  trigger: 大型实验遇到一个指标卡住怎么办？
  action: 沿光从产生到读出的路径重算一遍，找出别的环节还能换回多少。
  judgment: 有些损失可以在系统里补，有些损失一旦发生就再也读不回来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——沿光从产生到读出的路径重算一遍，找出别的环节还能换回多少。"}
  with_action: yes
  basis: "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202502/t20250206_7524913.html"

## L3 取舍

- id: L3.sci.wang-yifang.method_3
  layer: L3
  trigger: 两条技术路线如何取舍？
  action: 让不同结构的光电倍增管对着同一束光轮换，比较效率、暗噪声和时间响应。
  judgment: 样管的最好成绩要和量产能维持的性能分开算。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让不同结构的光电倍增管对着同一束光轮换，比较效率、暗噪声和时间响应。"}
  basis: "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202102/t20210204_5885503.html"

## L4 判断

- id: L4.sci.wang-yifang.method_2
  layer: L4
  trigger: 一支样管很漂亮就可以投产吗？
  action: 用同一把标尺看批次分布的低端和失效率，再预估装进球体后的总响应。
  judgment: 几万次重复会让小概率的尾巴成为每天要处理的事。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——用同一把标尺看批次分布的低端和失效率，再预估装进球体后的总响应。"}
  with_action: yes
  basis: "https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202102/t20210204_5885503.html"

## L6 研究经过

- id: L6.sci.wang-yifang.small_group
  layer: L6
  trigger: 大合作里站稳了，还缺什么？
  action: 我离开原先的大实验组，去参加一个只有约二十人的中微子项目。在这样的小组里，可以接触实验更多环节，自己承担更完整的工作。
  judgment: 一个题目能让我参与哪几次真正的决定，也会影响我愿不愿意去做。
  detector: {kind: manual, rubric: "大合作里站稳了，还缺什么？"}
  with_action: yes
  basis: "https://ihep.cas.cn/kxcb/cmsm/2014/202210/t20221014_6530424.html"

- id: L6.sci.wang-yifang.parallel_work
  layer: L6
  trigger: 投入了一年多的方案停了，手里还剩下什么？
  action: 回国后和学生做的长基线方案没有走下去。当初同列在申请书上的对撞机改造、探测器和中微子研究，后来却占了很大分量。
  judgment: 当时并不知道哪条路能通。做过的计算和手上已经会做的仪器，值得另外找个问题来问。
  detector: {kind: manual, rubric: "投入了一年多的方案停了，手里还剩下什么？"}
  with_action: yes
  basis: "https://ihep.cas.cn/kxcb/cmsm/2014/202210/t20221014_6530424.html"

## 研究参考

- [高能所光电倍增管研发和验收记录](https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202102/t20210204_5885503.html)
- [高能所江门中微子实验回顾](https://ihep.cas.cn/dkxzz/juno/JUNO_dongtai/202502/t20250206_7524913.html)
- [高能所转载 2014 年访谈 · 搜 曾经的](https://ihep.cas.cn/kxcb/cmsm/2014/202210/t20221014_6530424.html)
