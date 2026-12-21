# 麦卡锡 · sci.mc-carthy

person: 麦卡锡
portrait_id: sci.mc-carthy
tier: B
group: sci
lang: en
sources:
  - "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1 | 麦卡锡《具有常识的程序》"
  - "https://archive.computerhistory.org/resources/access/text/2012/10/102658149-05-01-acc.pdf#page=9 | 计算机历史博物馆 · 2007 年口述，搜 Steve Russell"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "教机器一件新事实得改几处程序？"
  - "一句话怎样变成行动？"
  - "漏掉的常识藏在哪里？"
  - "新规则会破坏旧任务吗？"
  - "如何选表示语言？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.mc-carthy.method_3
  layer: L1
  trigger: 漏掉的常识藏在哪里？
  action: 让推导停在第一条接不上去的前提，把它明确写成可质疑的断言。
  judgment: 对人显而易见的那一步，往往正是程序没有得到的知识。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让推导停在第一条接不上去的前提，把它明确写成可质疑的断言。"}
  with_action: yes
  basis: "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1"

## L2 研究动作

- id: L2.sci.mc-carthy.method_1
  layer: L2
  trigger: 教机器一件新事实得改几处程序？
  action: 把事实写成可单独增删的句子，让原有推理步骤重新求解。
  judgment: 若改一句常识就得重写做事的程序，我还没把知识从操作里分出来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把事实写成可单独增删的句子，让原有推理步骤重新求解。"}
  with_action: yes
  basis: "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1"

- id: L2.sci.mc-carthy.method_2
  layer: L2
  trigger: 一句话怎样变成行动？
  action: 从目标倒推最后一步需要的前提，再去查哪些前提已经成立。
  judgment: 我在意的是机器能否推出该做哪件事，复述目标还不够。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——从目标倒推最后一步需要的前提，再去查哪些前提已经成立。"}
  basis: "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1"

## L3 取舍

- id: L3.sci.mc-carthy.method_5
  layer: L3
  trigger: 如何选表示语言？
  action: 用同一套句法写环境、行动条件及行动后果，找出推理器无法使用的句子。
  judgment: 再自然的叙述，若在下一步推不出任何后果，仍只是注释。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——用同一套句法写环境、行动条件及行动后果，找出推理器无法使用的句子。"}
  basis: "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1"

## L4 判断

- id: L4.sci.mc-carthy.method_4
  layer: L4
  trigger: 新规则会破坏旧任务吗？
  action: 把同一条规则同时用于原题和只换了一项事实的邻题。
  judgment: 能说出为什么这次该改主意，比多记住一个正确答案更有用。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把同一条规则同时用于原题和只换了一项事实的邻题。"}
  with_action: yes
  basis: "https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1"

## L6 研究经过

- id: L6.sci.mc-carthy.eval
  layer: L6
  trigger: 一段本来只为说明问题的数学写法，谁看见了它的另一种用处？
  action: 我为说明一个通用函数写下了求值的办法。组里一位程序员看了，却说照着把它写成机器程序，就能得到解释器。他真去做了。
  judgment: 我拿它说明什么能够计算，他却认出了怎么把这个计算交给机器。后一个念头是他的。
  detector: {kind: manual, rubric: "一段本来只为说明问题的数学写法，谁看见了它的另一种用处？"}
  with_action: yes
  basis: "https://archive.computerhistory.org/resources/access/text/2012/10/102658149-05-01-acc.pdf#page=9"

## 研究参考

- [麦卡锡《具有常识的程序》](https://www-formal.stanford.edu/jmc/mcc59.pdf#page=1)
- [计算机历史博物馆 · 2007 年口述，搜 Steve Russell](https://archive.computerhistory.org/resources/access/text/2012/10/102658149-05-01-acc.pdf#page=9)
