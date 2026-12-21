# 袁隆平 · sci.yuan-longping

person: 袁隆平
portrait_id: sci.yuan-longping
tier: B
group: 现代
lang: zh
sources:
  - "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1 | 《科学通报》回顾袁隆平 1966 年研究"
  - "https://en.cae.cn/cae/html/main/col2263/2024-06/13/20240613143042904609886_1.html | 工程院网站 · 稻田逐梦，搜 分离"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "田里一株特殊的稻子该怎样留下？"
  - "不结实就是雄性不育吗？"
  - "后代里该追什么差异？"
  - "发现不育株以后最急的是什么？"
  - "一季高产值不值得推广？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L2 研究动作

- id: L2.sci.yuan-longping.method_1
  layer: L2
  trigger: 田里一株特殊的稻子该怎样留下？
  action: 先做标记，分开套袋和授粉，再按株保留后代。
  judgment: 单株的异样可能转眼消失，我得给下一季留一个可以追问它的办法。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——先做标记，分开套袋和授粉，再按株保留后代。"}
  with_action: yes
  basis: "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1"

- id: L2.sci.yuan-longping.method_2
  layer: L2
  trigger: 不结实就是雄性不育吗？
  action: 查花粉状态，另用正常花粉授粉，比较套袋自交和外来授粉的结实情况。
  judgment: 要做制种的母本，得把自己不能供粉和仍然能受粉分清。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——查花粉状态，另用正常花粉授粉，比较套袋自交和外来授粉的结实情况。"}
  with_action: yes
  basis: "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1"

- id: L2.sci.yuan-longping.method_3
  layer: L2
  trigger: 后代里该追什么差异？
  action: 按授粉亲本分别追踪下一代的育性分离，保留系谱。
  judgment: 只看母株，无法知道哪一组配合能把性状传下去。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——按授粉亲本分别追踪下一代的育性分离，保留系谱。"}
  with_action: yes
  basis: "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1"

## L3 取舍

- id: L3.sci.yuan-longping.method_4
  layer: L3
  trigger: 发现不育株以后最急的是什么？
  action: 把维持母本不育和让生产后代恢复结实分作两场配组试验。
  judgment: 能稳定繁殖母本和能收获稻谷，需要在不同的世代实现。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把维持母本不育和让生产后代恢复结实分作两场配组试验。"}
  with_action: yes
  basis: "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1"

## L4 判断

- id: L4.sci.yuan-longping.method_5
  layer: L4
  trigger: 一季高产值不值得推广？
  action: 把同熟期对照放回同一田块，再换季节和地点看优势留下多少。
  judgment: 我关心成片收上来多少粮，也要扣掉为得到种子付出的代价。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把同熟期对照放回同一田块，再换季节和地点看优势留下多少。"}
  with_action: yes
  basis: "https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1"

## L6 研究经过

- id: L6.sci.yuan-longping.segregation
  layer: L6
  trigger: 头一年好得出奇，第二年怎么全散了？
  action: 选中的单株后代高矮不齐，抽穗时间也散开。我原想把好种子留下来，却得回头想它会不会本来就是天然杂交的。后来用人工杂交看哪些组合确有优势。
  judgment: 若要留一个稳定品种，这次很扫兴。可它为什么偏在上一代那么好，恰恰值得追。
  detector: {kind: manual, rubric: "头一年好得出奇，第二年怎么全散了？"}
  with_action: yes
  basis: "https://en.cae.cn/cae/html/main/col2263/2024-06/13/20240613143042904609886_1.html"

## 研究参考

- [《科学通报》回顾袁隆平 1966 年研究](https://files.sciengine.com/pdfs/0023-074X/q8JL9RMjAGayCCNsL.pdf#page=1)
- [工程院网站 · 稻田逐梦，搜 分离](https://en.cae.cn/cae/html/main/col2263/2024-06/13/20240613143042904609886_1.html)
