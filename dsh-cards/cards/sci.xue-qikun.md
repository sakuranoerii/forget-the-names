# 薛其坤 · sci.xue-qikun

person: 薛其坤
portrait_id: sci.xue-qikun
tier: A
group: 现代
lang: zh
sources:
  - "https://www.tsinghua.edu.cn/info/1182/109324.htm | 清华大学薛其坤团队复测记录"
  - "https://www.tsinghua.edu.cn/info/1806/73070.htm | 清华大学 · 发现量子反常霍尔效应背后的故事，搜 何珂"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "离量子化还差一点，先改什么？"
  - "一条漂亮平台够了吗？"
  - "一次接近目标的读数怎样变成结果？"
  - "极端条件能说明多少？"
  - "新一轮样品应该改什么？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.xue-qikun.method_4
  layer: L1
  trigger: 极端条件能说明多少？
  action: 从最清楚的工作点往外走，逐步升温或改变栅压，标出偏离先出现在哪一个量上。
  judgment: 失去平台的顺序也能告诉我原来是哪一环在限制精度。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——从最清楚的工作点往外走，逐步升温或改变栅压，标出偏离先出现在哪一个量上。"}
  basis: "https://www.tsinghua.edu.cn/info/1182/109324.htm"

## L2 研究动作

- id: L2.sci.xue-qikun.method_5
  layer: L2
  trigger: 新一轮样品应该改什么？
  action: 从偏离量子化的大小倒追到生长记录，只动一个最能区分解释的参数。
  judgment: 下一片值得长在两种机理给出不同预期的地方。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——从偏离量子化的大小倒追到生长记录，只动一个最能区分解释的参数。"}
  with_action: yes
  basis: "https://www.tsinghua.edu.cn/info/1182/109324.htm"

- id: L2.sci.xue-qikun.method_3
  layer: L2
  trigger: 一次接近目标的读数怎样变成结果？
  action: 把关键条件重新设一遍，再从头扫过目标区间，保留两次扫场的差别。
  judgment: 仪器能记住上一趟怎么走，复测要能把这种记忆翻出来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把关键条件重新设一遍，再从头扫过目标区间，保留两次扫场的差别。"}
  with_action: yes
  basis: "https://www.tsinghua.edu.cn/info/1182/109324.htm"

## L3 取舍

- id: L3.sci.xue-qikun.method_1
  layer: L3
  trigger: 离量子化还差一点，先改什么？
  action: 把薄膜生长条件、载流子调节和最低测量温度分开，逐项查剩余耗散。
  judgment: 那个差值里可能还藏着一条并行导电的路。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把薄膜生长条件、载流子调节和最低测量温度分开，逐项查剩余耗散。"}
  with_action: yes
  basis: "https://www.tsinghua.edu.cn/info/1182/109324.htm"

## L4 判断

- id: L4.sci.xue-qikun.method_2
  layer: L4
  trigger: 一条漂亮平台够了吗？
  action: 把横向电阻和纵向电阻放在同一个栅压轴上，查平台与耗散极小是否同处。
  judgment: 两个指标要在同一块样品、同一组条件下相遇。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把横向电阻和纵向电阻放在同一个栅压轴上，查平台与耗散极小是否同处。"}
  with_action: yes
  basis: "https://www.tsinghua.edu.cn/info/1182/109324.htm"

## L6 研究经过

- id: L6.sci.xue-qikun.two_teams
  layer: L6
  trigger: 样品的改进要由谁看出来？
  action: 找量子反常霍尔效应时，做样品与做输运的同事各自带人，生长条件细微的差别，最后要在另一间实验室的测量中看它有没有用。
  judgment: 一份曲线如果说不清它属于怎样长出来的那片膜，下一炉就不知道该改什么。
  detector: {kind: manual, rubric: "样品的改进要由谁看出来？"}
  with_action: yes
  basis: "https://www.tsinghua.edu.cn/info/1806/73070.htm"

## 研究参考

- [清华大学薛其坤团队复测记录](https://www.tsinghua.edu.cn/info/1182/109324.htm)
- [清华大学 · 发现量子反常霍尔效应背后的故事，搜 何珂](https://www.tsinghua.edu.cn/info/1806/73070.htm)
