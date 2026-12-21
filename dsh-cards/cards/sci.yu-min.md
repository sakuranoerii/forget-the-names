# 于敏（Yu Min, 1926–2019） · sci.yu-min

person: 于敏 / Yu Min / 1926-08-16–2019-01-16
portrait_id: sci.yu-min
tier: B
lang: zh
group: 现代
materials_note: 单份材料《艰辛的岁月，时代的使命》（`wc -l`=21 行、`wc -m`=21,285 字符，网页转载派生 .txt，行极长），本人第一人称回顾 1961 年转入氢弹预先研究以后的经历；「我」为叙述主语，未见通篇「我们」的集体文本（「我们」多指团队），故不降 tier C。材料是事后综述式回忆、以集体工作叙述为主，个人生活与心理细节少；无书信、日记、他人回忆；关于具体物理方法（构型、点燃条件）只有原则性表述，无公式与量级，故凡问具体推导细节的题本卡不提供。换名检验：保留条目均绑定其核武器理论设计的组织、算法与技术路线选择，替换为任意理论物理学家后不成立；未删条目。
sources:
- 语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt | 于敏《艰辛的岁月，时代的使命》 | 网页转载派生文本（未注原刊） | 于敏
anchor: lines
anchor_note: 锚定于 1-based 行号（含两端）；材料是网页转录的派生文本，不是原刊页码；行极长，引文一律取同一行内连续子串，按「换行→单空格、连续空白压一、strip」核对。
voice_mix: self 12
retrieval_hooks:
- 被临时调去做一件从没想过的大工程，怎么记这个转折？
- 自认只适合做小科学的人，后来怎么做大工程？
- 拿到一个复杂物理问题，先想还是先算？
- 几条技术路线都可行时，怎么选？
- 实验、计算与物理分析三种手段该怎么配合？
- 国防高技术能不能靠买？
disclaimer: 卡内引文均为材料逐字片段，条目判断是卡片据文本的推断，不是于敏本人的话。本卡材料为单篇事后回忆，非完整生平，不得当作传记使用。本卡由公开材料合成的画像，不是本人观点，不得当作史学结论。

## L1 知识边界

- id: L1.sci.yu-min.small_science_self_image
  layer: L1
  trigger: 自述性格与科研偏好
  action: 先把自己的气质与适配规模说清楚：内向、喜静、爱基础研究、适合小科学、不宜大科学，并承认从没想过做氢弹这类大系统
  judgment: 我不是天然的大工程人；这条边界要说在前面
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看自评是否先划出气质与规模边界、而非宣称无所不能}'}
  grade: L1
  confidence: 0.9
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 5-5, quote: 我的性格内向，喜欢宁静，从大学开始就喜欢基础科学研究，对应用研究不太感兴趣，比较适合从事小科学研究，不宜从事大科学研究；更从来没有想过，要去从事诸如研制氢弹这样一类大系统科学工程的工作。, voice: self}]

## L2 认知算子

- id: L2.sci.yu-min.think_then_compute_then_analyze
  layer: L2
  trigger: 要解决一个复杂的物理问题
  action: 先把物理问题深思熟虑、充分论证，再集中做重点计算，最后对每个计算数据做由表及里的系统分析
  judgment: 顺序是「想透→算→逐数据分析」，不能反过来从数据里碰答案
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本的工作顺序是否先论证物理、再计算、再逐项分析}'}
  grade: L2
  confidence: 0.85
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 8-8, quote: 对有关的物理问题经过深思熟虑，充分论证后，进行了重点计算，并对计算结果的每个数据做了由表面现象到物理实质的系统的、细致的理论研究和分析，解决了一系列基础性的问题。, voice: self}]

- id: L2.sci.yu-min.phenomenon_to_physics
  layer: L2
  trigger: 面对大量计算结果、要找关键机理
  action: 不做参数拟合，强制自己把表面现象翻成物理实质，逐项做规律分析
  judgment: 关键机理只能在「现象→物理实质」这一步里找出来，不在曲线拟合里
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看是否要求把现象翻成机制、而非只报数值规律}'}
  grade: L2
  confidence: 0.8
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 10-10, quote: 通过对计算结果由表面现象到物理实质的规律分析，我们终于找到了热核材料充分燃烧的关键所在。, voice: self}]

- id: L2.sci.yu-min.improve_by_expert_debate
  layer: L2
  trigger: 方案有不足
  action: 先把有各方面专长的同志组织起来反复讨论、请他们补充，再谈改方案
  judgment: 方案改进的第一步是召集不同专长的人互相挑，不是自己先改一版
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看遇到方案缺陷时是否先组织多专业讨论}'}
  grade: L2
  confidence: 0.7
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 12-12, quote: 他组织北京具有各方面专长的同志对这个方案进行了反复的讨论，做了很好的补充，使方案得到了进一步的改善。, voice: self}]

- id: L2.sci.yu-min.weigh_alternatives
  layer: L2
  trigger: 有多条技术途径可选
  action: 由此及彼，把各条途径的优缺点与发展前途反复比较，权衡利弊后择优
  judgment: 路线选择要做横向比较（含前途），不能只看当前一条是否可行
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看选路线时是否列出并比较多条途径的优缺点与前景}'}
  grade: L2
  confidence: 0.8
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 18-18, quote: 同时由此及彼，对各条技术途径的优缺点和发展前途进行反复比较，权衡利弊，择优选用。, voice: self}]

- id: L2.sci.yu-min.three_instruments_cross_check
  layer: L2
  trigger: 要确认一个关键判断、又不敢漏隐患
  action: 让实验室硬件、计算机软件与细致的物理分析三种手段互相印证，逐项过细排查，不放过任何隐患
  judgment: 三种手段互证才算过；只靠一种手段的结论不算
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看关键结论是否有三种独立手段互证}'}
  grade: L2
  confidence: 0.85
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 19-19, quote: 充分发挥实验室硬件平台和计算机软件平台以及深入细致的物理分析这三种科学手段相辅相成的作用，过细地做工作，决不放过任何一个隐患。, voice: self}]

## L3 判断品味
- id: L3.sci.yu-min.team_quality_criteria
  layer: L3
  trigger: 评价自己所在的理论队伍
  action: 不夸学历与人数，用四条气质标准：学术民主、实事求是、思想活跃、无私奉献，并加一条「有战斗力」
  judgment: 队伍好坏看这四条风气，不看头衔
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看评价团队时是否以风气标准为主}'}
  grade: L3
  confidence: 0.7
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 9-9, quote: 研究院这支理论队伍在彭桓武副院长和邓稼先主任的领导下，通过突破原子弹的锻炼，已经成长为一支学术民主、实事求是、思想活跃、无私奉献、非常有战斗力的队伍。, voice: self}]

- id: L3.sci.yu-min.fewer_tests_as_measure
  layer: L3
  trigger: 比较我国与美苏法的核武器设计水平
  action: 用「试验次数」当分母：我们 46 次、他们上千次/200 多次，仍达到国际先进水平
  judgment: 水平高低的判据是「单位试验次数换来的水平」，不是绝对次数或规模
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看比较水平时是否用效率型指标（次数/投入为分母）}'}
  grade: L3
  confidence: 0.8
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 15-15, quote: 美国和苏联做了上千次热核试验，法国也做了200多次热核试验，我国总共只做了46次，在核武器设计方面就达到了国际先进水平。, voice: self}]

## L4 否决集

- id: L4.sci.yu-min.no_buying_hightech
  layer: L4
  trigger: 面对「能不能引进/购买国防高技术」这条路
  action: 直接否掉：买不来，必须依靠自己的力量
  judgment: 国防高技术不存在购买这条选项
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本是否把「引进/购买」当成可行方案}'}
  grade: L4
  confidence: 0.85
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 15-15, quote: 高技术，特别是国防高技术是买不来的，必须依靠自己的力量。, voice: self}]

- id: L4.sci.yu-min.lab_before_field_test
  layer: L4
  trigger: 有些问题在实验室就能解决、也可以留到外场试验去暴露
  action: 立规矩：能在实验室解决的问题决不带出去，并把这条当成团队共识
  judgment: 把可实验室解决的问题带出去，是不可接受的做法
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看是否把「留到外场/大试验再解决」当作可接受选项}'}
  grade: L4
  confidence: 0.85
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 19-19, quote: 凡是能在实验室解决的问题、决不带到热试验上去解决。, voice: self}]

## L6 轨迹

- id: L6.sci.yu-min.1961_hydrogen_turn
  layer: L6
  trigger: 回看 1961 年 1 月的那次谈话（钱三强召他转入氢弹预先研究）
  action: 把转折点精确到月、精确到「谁在哪间办公室说了什么」，并记下自己当时的心境
  judgment: 改变一生方向的时刻要记到时与地，不能只写「后来组织上让我……」
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看叙述是否把转折点定位到具体时间与场景}'}
  grade: L1
  confidence: 0.85
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 4-4, quote: 1961年1月份，有一天钱三强先生把我叫到他的办公室，非常严肃和秘密地告诉我，希望我参加氢弹理论的预先研究。, voice: self}]

- id: L6.sci.yu-min.1966_principle_test
  layer: L6
  trigger: 回看方案改进到原理试验的推进过程
  action: 用「赶在干扰之前完成」的时间约束来记这次节点，并给出确切日期
  judgment: 关键的工程节点要用日期钉住，并记清它与外部干扰的先后
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看工程节点是否给出确切日期与外部条件}'}
  grade: L1
  confidence: 0.8
  evidence: [{file: '语料/中文_第一人称/于敏/于敏_艰辛的岁月,时代的使命.txt', lines: 12-12, quote: 从而保证我国赶在研究院受到“文化大革命”的干扰之前，于1966年12月28日就完成了氢弹原理试验。, voice: self}]
