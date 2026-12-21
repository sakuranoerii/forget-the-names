# 本杰明·拉克斯 · sci.lax

person: 本杰明·拉克斯
portrait_id: sci.lax
tier: B
group: 现代
lang: en
sources:
  - "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7 | 美国科学院拉克斯回忆录"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "怎样让一个强磁场变成测量工具？"
  - "一个峰能给出什么材料参数？"
  - "晶体朝哪一面放重要吗？"
  - "有必要造更强的磁体吗？"
  - "强场平台怎样让不同实验共用？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.lax.method_1
  layer: L1
  trigger: 怎样让一个强磁场变成测量工具？
  action: 同时记录可达场强、稳定区间、样品空间与光路。
  judgment: 我关心能在哪一段磁场里看清谱线，峰值本身回答不了这个问题。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——同时记录可达场强、稳定区间、样品空间与光路。"}
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

## L2 研究动作

- id: L2.sci.lax.method_2
  layer: L2
  trigger: 一个峰能给出什么材料参数？
  action: 固定照射频率扫磁场，再换频率检验共振位置如何移动。
  judgment: 先让谱线跟着一个可调量走，再从斜率读出动力学质量。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——固定照射频率扫磁场，再换频率检验共振位置如何移动。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

- id: L2.sci.lax.method_3
  layer: L2
  trigger: 晶体朝哪一面放重要吗？
  action: 把晶轴相对磁场转过一圈，比较峰的分裂和重合。
  judgment: 一条看似很宽的线，也许是几个方向不同的载流子轨道挤在一起。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把晶轴相对磁场转过一圈，比较峰的分裂和重合。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

## L3 取舍

- id: L3.sci.lax.method_5
  layer: L3
  trigger: 强场平台怎样让不同实验共用？
  action: 把磁体和测量装置分开定接口，分别标定场、温度和光谱读数。
  judgment: 能带着另一块晶体回来复测，设施才超出一次演示的用途。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把磁体和测量装置分开定接口，分别标定场、温度和光谱读数。"}
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

## L4 判断

- id: L4.sci.lax.method_4
  layer: L4
  trigger: 有必要造更强的磁体吗？
  action: 把预期回旋频率与散射展宽并列，反推刚能分辨信号的场强。
  judgment: 只有把两种解释拉开，新增的磁场才换来了物理信息。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把预期回旋频率与散射展宽并列，反推刚能分辨信号的场强。"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

## L6 研究经过

- id: L6.sci.lax.shared_field
  layer: L6
  trigger: 一块更强的磁铁，能多开出什么实验？
  action: 原来的实验室已经做到十万高斯。后来的设想瞄准二十五万高斯，还打算把设施向许多研究者开放。
  judgment: 只有把样品、引线和别人的仪器带到这个场里，磁场纪录才会变成一批以前做不了的测量。
  detector: {kind: manual, rubric: "一块更强的磁铁，能多开出什么实验？"}
  with_action: yes
  basis: "https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7"

## 研究参考

- [美国科学院拉克斯回忆录](https://www.nasonline.org/wp-content/uploads/2024/06/lax-benjamin.pdf#page=7)
