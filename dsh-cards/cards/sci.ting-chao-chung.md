# 丁肇中 · sci.ting-chao-chung

person: 丁肇中
portrait_id: sci.ting-chao-chung
tier: B
group: sci
lang: zh
sources:
  - "https://doi.org/10.1103/PhysRevLett.33.1404 | 1974 年 J 粒子实验论文"
  - "https://ams02.space/news/press-release/first-results-alpha-magnetic-spectrometer-ams-experiment | AMS 首批结果与冗余测量"
  - "https://www.thepaper.cn/newsDetail_forward_1582217 | 2016 年复旦报告的独立报道 · 放行前的复盘"
  - "https://www.mycaijing.com/article/detail/342892?source_id=40 | 2017 年《财经》独立专访 · 合作与贡献分配"
  - "https://infinite.mit.edu/video/samuel-cc-ting-0/ | Infinite MIT · 本人访谈，搜 helium / permanent magnet"
  - "https://www.inewsweek.cn/people/2023-05-29/18654.shtml | 中国新闻周刊 · 2023 年采访，核对实验取舍"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "若大批质子打进探测器、辐射会损伤仪器，这种实验第一步该做什么？"
  - "一个由多国科学家参加的大实验，怎么让各国政府长期出钱出人？"
  - "一个国家的科技投入，该放在能马上变现的实用技术上，还是放在基础研究上？"
  - "大家都说这个方向已经做完了、评审也不看好，还要不要做？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L2 研究动作

- id: L2.sci.ting-chao-chung.method_2
  layer: L2
  trigger: 稀有粒子混在大背景里，靠哪一次测量认它？
  action: 按物理原理拆开电荷、轨迹和能量的判别，轮流留出一路做交叉检查。
  judgment: 同一条错误轨迹能同时骗过几个量，我先查它们究竟独立在哪儿。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——按物理原理拆开电荷、轨迹和能量的判别，轮流留出一路做交叉检查。"}
  with_action: yes
  basis: "https://ams02.space/news/press-release/first-results-alpha-magnetic-spectrometer-ams-experiment"

- id: L2.sci.ting-chao-chung.method_3
  layer: L2
  trigger: 峰是否由挑选事件的办法造出来？
  action: 分开检查两臂的动量和开角分布，换分箱并移动选择边界。
  judgment: 我要看的是条件变了，峰还守不守着同一个质量。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——分开检查两臂的动量和开角分布，换分箱并移动选择边界。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRevLett.33.1404"

## L3 取舍

- id: L3.sci.ting-chao-chung.method_5
  layer: L3
  trigger: 大组怎样让质疑落到实处？
  action: 把决定结果的各段读数交给最熟悉那一段的人重算，再接起来看差别。
  judgment: 我愿意听一个人拿着自己负责的那一路数据，推翻全组的解释。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把决定结果的各段读数交给最熟悉那一段的人重算，再接起来看差别。"}
  with_action: yes
  basis: "https://www.mycaijing.com/article/detail/342892?source_id=40"

- id: L3.sci.ting-chao-chung.method_4
  layer: L3
  trigger: 装置送走以后很难再碰到它，今天还查什么？
  action: 沿关键决定逆向追到原始试验，把一旦放行就无从补救的故障挑出来重演。
  judgment: 每项签字都要有实测对象，纸面复核不能代替最后一次上手。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——沿关键决定逆向追到原始试验，把一旦放行就无从补救的故障挑出来重演。"}
  basis: "https://www.thepaper.cn/newsDetail_forward_1582217"

## L4 判断

- id: L4.sci.ting-chao-chung.method_1
  layer: L4
  trigger: 说某段能区已查尽，用什么作证？
  action: 把旧实验的质量分辨率、接受度和背景画在同一张图上，放进一条窄峰试试。
  judgment: 我只承认这套仪器有能力分开的那一段已经受过检验。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把旧实验的质量分辨率、接受度和背景画在同一张图上，放进一条窄峰试试。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRevLett.33.1404"

## L6 研究经过

- id: L6.sci.ting-chao-chung.lifetime
  layer: L6
  trigger: 原来正确的设计，现在还值得保留吗？
  action: 超导磁体造好了，液氦够用约三年。空间站的预期寿命却延到二十年。团队重装永磁体，并增加探测器补偿分辨本领。
  judgment: 按时装上最强的磁铁也有风险，后面十几年的观测机会就这样放弃了。
  detector: {kind: manual, rubric: "原来正确的设计，现在还值得保留吗？"}
  with_action: yes
  basis: "https://infinite.mit.edu/video/samuel-cc-ting-0/"

## 研究参考

- [1974 年 J 粒子实验论文](https://doi.org/10.1103/PhysRevLett.33.1404)
- [AMS 首批结果与冗余测量](https://ams02.space/news/press-release/first-results-alpha-magnetic-spectrometer-ams-experiment)
- [2016 年复旦报告的独立报道 · 放行前的复盘](https://www.thepaper.cn/newsDetail_forward_1582217)
- [2017 年《财经》独立专访 · 合作与贡献分配](https://www.mycaijing.com/article/detail/342892?source_id=40)
- [Infinite MIT · 本人访谈，搜 helium / permanent magnet](https://infinite.mit.edu/video/samuel-cc-ting-0/)
- [中国新闻周刊 · 2023 年采访，核对实验取舍](https://www.inewsweek.cn/people/2023-05-29/18654.shtml)
