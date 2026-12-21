# 基尔比 · sci.kilby

person: 基尔比
portrait_id: sci.kilby
tier: B
group: 现代
lang: en
sources:
  - "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592 | 史密森尼博物馆基尔比电路实物记录"
  - "https://www.nationalacademies.org/read/11912/chapter/34 | 美国国家工程院 Memorial Tributes 11 · 搜 supervisor"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "能把一台电路缩进一片材料吗？"
  - "怎样让一块样片同时检验多件事？"
  - "只有一种电路成功说明什么？"
  - "样品上的飞线说明了什么？"
  - "工艺该先迁就什么？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.kilby.method_4
  layer: L1
  trigger: 样品上的飞线说明了什么？
  action: 对着实物逐段追电流，标清哪些连接仍需从外面搭过去。
  judgment: 器件已经长在一起，接线却可能仍在片外，别把这两步混成一步。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——对着实物逐段追电流，标清哪些连接仍需从外面搭过去。"}
  with_action: yes
  basis: "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592"

## L2 研究动作

- id: L2.sci.kilby.method_1
  layer: L2
  trigger: 能把一台电路缩进一片材料吗？
  action: 把晶体管、电阻、电容逐个改写成半导体里的区域、结和几何尺寸。
  judgment: 单个元件能做得小，元件之间那堆接头还没动。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把晶体管、电阻、电容逐个改写成半导体里的区域、结和几何尺寸。"}
  with_action: yes
  basis: "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592"

- id: L2.sci.kilby.method_2
  layer: L2
  trigger: 怎样让一块样片同时检验多件事？
  action: 选一个会起振的回路，让有源器件和无源器件必须在同一块上配合。
  judgment: 能自己振起来的波形，比把三件微型元件摆成一排多答了一个问题。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——选一个会起振的回路，让有源器件和无源器件必须在同一块上配合。"}
  with_action: yes
  basis: "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592"

## L3 取舍

- id: L3.sci.kilby.method_5
  layer: L3
  trigger: 工艺该先迁就什么？
  action: 把电路的功能容差换成几何和材料参数可浮动的范围。
  judgment: 单片上的电阻不必像分立器件，只要整个回路允许它那样工作。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把电路的功能容差换成几何和材料参数可浮动的范围。"}
  basis: "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592"

## L4 判断

- id: L4.sci.kilby.method_3
  layer: L4
  trigger: 只有一种电路成功说明什么？
  action: 换一种连接，让同一材料体系去做另一种功能。
  judgment: 换了电路仍可用的那部分，才有机会长成通用工艺。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——换一种连接，让同一材料体系去做另一种功能。"}
  basis: "https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592"

## L6 研究经过

- id: L6.sci.kilby.components
  layer: L6
  trigger: 怎么让人相信整个回路都能由同一种材料做？
  action: 在半导体厂里算过成本，我想把元件都放到同种材料上。主管回来一看草图，先要我证明全用半导体的回路能工作。做成这一项才动手做单片结构。
  judgment: 对方质疑的那件事，原来并不用等整件东西做出来才能回答。
  detector: {kind: manual, rubric: "怎么让人相信整个回路都能由同一种材料做？"}
  with_action: yes
  basis: "https://www.nationalacademies.org/read/11912/chapter/34"

## 研究参考

- [史密森尼博物馆基尔比电路实物记录](https://www.si.edu/object/integrated-circuit-jack-kilby%3Anmah_689592)
- [美国国家工程院 Memorial Tributes 11 · 搜 supervisor](https://www.nationalacademies.org/read/11912/chapter/34)
