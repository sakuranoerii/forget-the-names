# 诺伊斯 · sci.noyce

person: 诺伊斯
portrait_id: sci.noyce
tier: B
group: sci
lang: en
sources:
  - "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4 | 诺伊斯器件和引线结构专利"
  - "https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/ | 计算机历史博物馆 · 1959 年平面工艺与互连"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "元件都在一片上，接线还要逐根焊吗？"
  - "保护层妨碍接触怎么办？"
  - "怎样知道引线有没有接错区域？"
  - "缩小线宽会付出什么代价？"
  - "何时值得从装配改为成批制程？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L2 研究动作

- id: L2.sci.noyce.method_1
  layer: L2
  trigger: 元件都在一片上，接线还要逐根焊吗？
  action: 沿表面铺绝缘层，只在要接触的区域开窗口，再画金属路径。
  judgment: 把一根需要拿起来装的线，改成一道可以随整片复制的图形。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——沿表面铺绝缘层，只在要接触的区域开窗口，再画金属路径。"}
  with_action: yes
  basis: "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4"

- id: L2.sci.noyce.method_2
  layer: L2
  trigger: 保护层妨碍接触怎么办？
  action: 分别指定应当绝缘和应当导通的区域，让同一层材料承担两件工作。
  judgment: 障碍恰好能充当下一层结构的支撑，先别急着整层剥掉。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——分别指定应当绝缘和应当导通的区域，让同一层材料承担两件工作。"}
  basis: "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4"

- id: L2.sci.noyce.method_3
  layer: L2
  trigger: 怎样知道引线有没有接错区域？
  action: 把平面图切开，在每一个窗口下方标出接触的半导体区域。
  judgment: 俯视图上连通的两点，在剖面图上可能还隔着一层膜。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把平面图切开，在每一个窗口下方标出接触的半导体区域。"}
  with_action: yes
  basis: "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4"

## L3 取舍

- id: L3.sci.noyce.method_5
  layer: L3
  trigger: 何时值得从装配改为成批制程？
  action: 数每增加一个元件就得重复的人工步骤，再数可共用的图形步骤。
  judgment: 同一笔数千次画完，和数千根引线逐根放好，是两类增长规律。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——数每增加一个元件就得重复的人工步骤，再数可共用的图形步骤。"}
  basis: "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4"

## L4 判断

- id: L4.sci.noyce.method_4
  layer: L4
  trigger: 缩小线宽会付出什么代价？
  action: 把窗口位置向两边各移一次，检查接触面积和短路余量。
  judgment: 一张恰好对齐的图给不出这套制造方法的容差。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把窗口位置向两边各移一次，检查接触面积和短路余量。"}
  with_action: yes
  basis: "https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4"

## L6 研究经过

- id: L6.sci.noyce.surface
  layer: L6
  trigger: 一层隔开元件的东西，还能帮它们相连吗？
  action: 专利律师追问，同行做出的平面工艺还有什么用途。那层保护表面的氧化物既然能绝缘，我就可以让引线从上面经过，只在需要接通的地方开口。
  judgment: 工艺已经付过代价、留在那里的东西，也许正好够下一件事用。
  detector: {kind: manual, rubric: "一层隔开元件的东西，还能帮它们相连吗？"}
  with_action: yes
  basis: "https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/"

## 研究参考

- [诺伊斯器件和引线结构专利](https://s3.computerhistory.org/siliconengine/noyce-us2981877-patent.pdf#page=4)
- [计算机历史博物馆 · 1959 年平面工艺与互连](https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/)
