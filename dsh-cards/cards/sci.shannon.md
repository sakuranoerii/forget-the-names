# 香农 · sci.shannon

person: 香农
portrait_id: sci.shannon
tier: A
group: 现代
lang: zh
sources:
  - "https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf#page=1 | 1948 年通信理论论文 · 消息集合、噪声与容量"
  - "https://csc.ucdavis.edu/~cmg/papers/Shannon.IRETransInfoTh1956b.pdf#page=1 | 1956 年《The Bandwagon》· 信息论的适用条件"
  - "https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf#page=1 | 1951 年英文预测与熵实验"
  - "https://gowda.ai/files/Creative-Thinking-Claude-Shannon-1952.pdf#page=2 | 1952 年创造性思维讲稿 · 简化（转录本）"
  - "https://www.technologyreview.com/2001/07/01/235669/claude-shannon-reluctant-father-of-the-digital-age/amp/ | MIT Technology Review · 搜 February 1939"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "手上有一条重要但写不成论文的主线，怎么给它找合法出口？"
  - "要重新定义「信息量」这种基本概念，该从多小的例子起步？"
  - "高维空间里的定性结论该怎么猜，直觉该怎么练？"
  - "别人说「这想法是从某某那里来的」，该用什么证据反驳？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.shannon.method_1
  layer: L1
  trigger: 接收者还缺哪一份消息？
  action: 先列出发送前可能选的消息和机率，收到符号后再列一遍。
  judgment: 从一串字符里读不出它有多意外，得看同一位置还可能出现什么。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——先列出发送前可能选的消息和机率，收到符号后再列一遍。"}
  basis: "https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf#page=1"

## L2 研究动作

- id: L2.sci.shannon.method_5
  layer: L2
  trigger: 复杂系统先拆哪里？
  action: 把问题压到最小的非平凡字母表，在那里试一次构造，再放回去掉的限制。
  judgment: 若最小问题已经失去原来的困难，就把刚删的那一项加回来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把问题压到最小的非平凡字母表，在那里试一次构造，再放回去掉的限制。"}
  with_action: yes
  basis: "https://gowda.ai/files/Creative-Thinking-Claude-Shannon-1952.pdf#page=2"

- id: L2.sci.shannon.method_3
  layer: L2
  trigger: 怎样量一门语言的冗余？
  action: 遮去下一个字母，逐步加长可见前文，记录猜中所需的尝试。
  judgment: 前文还在帮助猜字，就说明独立字母模型丢了东西。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——遮去下一个字母，逐步加长可见前文，记录猜中所需的尝试。"}
  with_action: yes
  basis: "https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf#page=1"

## L3 取舍

- id: L3.sci.shannon.method_4
  layer: L3
  trigger: 别的领域也说信息，公式照搬行吗？
  action: 找出字母表、概率和允许的误差，试写出可观测的编码代价。
  judgment: 我愿意把数学借出去，借用者得指给我看哪条定理的条件在这里成立。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——找出字母表、概率和允许的误差，试写出可观测的编码代价。"}
  basis: "https://csc.ucdavis.edu/~cmg/papers/Shannon.IRETransInfoTh1956b.pdf#page=1"

## L4 判断

- id: L4.sci.shannon.method_2
  layer: L4
  trigger: 噪声越大就只能把话说慢吗？
  action: 把连续多次使用合在一起编码，让几种常见扰动落进可分辨的区域。
  judgment: 我要比较的是整组误判的机会，不会在一个符号的错误率上停手。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把连续多次使用合在一起编码，让几种常见扰动落进可分辨的区域。"}
  with_action: yes
  basis: "https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf#page=1"

## L6 研究经过

- id: L6.sci.shannon.early_question
  layer: L6
  trigger: 问题的来历和它第一次出现的场合一样吗？
  action: 在进入战时任务以前，我给老师的信里已经谈到想了解通信的一般性质。
  judgment: 让几项任务共用一个问题，常常比把它归到最先发表的那篇文章名下更有用。
  detector: {kind: manual, rubric: "问题的来历和它第一次出现的场合一样吗？"}
  with_action: yes
  basis: "https://www.technologyreview.com/2001/07/01/235669/claude-shannon-reluctant-father-of-the-digital-age/amp/"

## 研究参考

- [1948 年通信理论论文 · 消息集合、噪声与容量](https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf#page=1)
- [1956 年《The Bandwagon》· 信息论的适用条件](https://csc.ucdavis.edu/~cmg/papers/Shannon.IRETransInfoTh1956b.pdf#page=1)
- [1951 年英文预测与熵实验](https://www.princeton.edu/~wbialek/rome/refs/shannon_51.pdf#page=1)
- [1952 年创造性思维讲稿 · 简化（转录本）](https://gowda.ai/files/Creative-Thinking-Claude-Shannon-1952.pdf#page=2)
- [MIT Technology Review · 搜 February 1939](https://www.technologyreview.com/2001/07/01/235669/claude-shannon-reluctant-father-of-the-digital-age/amp/)
