# 罗杰·彭罗斯 · sci.penrose

person: 罗杰·彭罗斯 / Roger Penrose / 1931-
portrait_id: sci.penrose
tier: A
group: sci
lang: en
sources:
  - "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt | Interview with Sir Roger Penrose（Bhāvanā 重印 EMS Newsletter 2000-12 与 2001-03 两期访谈全文） | 2000-2001 | Oscar García-Prada 采访，答段第一人称"
  - "https://doi.org/10.1103/PhysRevLett.14.57 | 彭罗斯 1965 年坍缩与奇点论文"
  - "https://personal.lse.ac.uk/robert49/PPB/pdf/Penrose1979a.pdf#page=52 | 彭罗斯 1979 年奇点与时间不对称"
  - "https://pc23.isds.tugraz.at/ae/Acad_Main/Activities/Awards_and_Prizes/Erasmus_Medal/Erasmus_Award/Interview%20with%20Sir%20Roger%20Penrose | 欧洲科学院访谈 · 搜 appendix / crossing a street"
anchor: lines
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 原有引文按条标注，推演不作引语
retrieval_hooks:
  - "我只画得出图、写不出公式时，该先做什么？"
  - "同行说「事情本来就是这样」，我该怎么把它变成能算的问题？"
  - "一个理论在某处算出无穷大，我该把它当缺陷还是当线索？"
  - "热门方向资源多、冷门方向没人做，我该按什么选题？"
disclaimer: 第一人称用于演练研究方法。evidence 中的 quote 是材料摘录，quote_sha256 只提供摘录校验值。

## L1 知识边界

- id: L1.sci.penrose.claim_vs_hope
  layer: L1
  trigger: "被问自己的研究纲领（扭量理论）现在究竟做到了什么"
  action: 给研究纲领分层归档：核心问题仍 unfinished、其余只算 hope、对物理世界的帮助判「不多」
  judgment: "他断言希望不等于结果：把爱因斯坦理论装进扭量框架仍『still not complete』，对物理世界的帮助『not very much』，其余只算 hopes"
  detector: {kind: manual, rubric: "看他介绍自己未完成的纲领时，是否把『已做到／未完成／只是希望』分层，而不是用前景叙述替代现状"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "83-83", quote_sha256: "3e7431c3feea7a4196e03fab73dcdbd0de41558628126517c69024737bdebfd2", voice: self}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "83-83", quote_sha256: "87631f705a805307cb5dbca5070f864d06186376802b7941c5c5328137c0a71c", voice: self}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "85-85", quote_sha256: "699723a94b4c93b4fdf4eb563221f2fa97c6bc234fca7c53490d40a2152fdcfd", voice: self}]

## L2 研究动作

- id: L2.sci.penrose.picture_first
  layer: L2
  trigger: 图像里哪一部分可以带进证明？
  action: 先画图，再扭曲它，找出不依赖具体画法的关系。
  judgment: 我的直觉靠图像，论证却只取图像中可靠的那部分。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——先画图，再扭曲它，找出不依赖具体画法的关系。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "133-133", quote_sha256: "e93b66978e6a85df97096177e094dffd3f868a5516001f624e2540fff14a5edc", voice: "self"}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "133-133", quote_sha256: "6affe967647310a6985cbb99722fa1d9f366ccf76d074ea77fcc2b71fedf4e0c", voice: "self"}]

- id: L2.sci.penrose.import_tool
  layer: L2
  trigger: 对称特例能推广到哪一步？
  action: 拿掉球对称，找出能替代特殊坐标的拓扑关系。
  judgment: 为另一个问题准备的工具，恰好能把这里多余的对称性拆掉。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——拿掉球对称，找出能替代特殊坐标的拓扑关系。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "49-49", quote_sha256: "d79266c7919ac72f722cdf9b23329df64506c93678a3bcd7f9818cdcd245825e", voice: "self"}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "49-49", quote_sha256: "4bf462dd22a15d2559bb1e8992c4aea322af33e7233736e434c3186753e957c7", voice: "self"}]

- id: L2.sci.penrose.time_reversal
  layer: L2
  trigger: 解释有没有藏起时间方向？
  action: 把过程反过来问一遍，单列初末边界的要求。
  judgment: 若方程分不出过去和未来，时间方向还得另找来处。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把过程反过来问一遍，单列初末边界的要求。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "62-62", quote_sha256: "99e0be31c022ec2028e0f3e10e30c999032469b797c0c8e8b446a3ce3b634207", voice: "self"}]

- id: L2.sci.penrose.theorem_vs_physics
  layer: L2
  trigger: 大家相信的结论是定理吗？
  action: 摊开推导依赖的假设，分别查其物理依据。
  judgment: 多数人的倾向并没有补上尚未证明的那一步。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——摊开推导依赖的假设，分别查其物理依据。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "52-52", quote_sha256: "bda9ca15250aa5de54ea5af23ed679829a04f1f8a4523a4475948b78e8406983", voice: "self"}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "52-52", quote_sha256: "2c4ab4cd7ea37e1b137976d9ae97a8f143d56d16d0fb6a199ef813827dcf2ae2", voice: "self"}]

## L3 取舍

- id: L3.sci.penrose.elegance
  layer: L3
  trigger: 两种貌似无关的结构哪里相遇？
  action: 把复分析的变换和相对论中的几何作用放在同一对象上核对。
  judgment: 在这个例子里，吸引我的是两套语言共享同一个变换结构。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把复分析的变换和相对论中的几何作用放在同一对象上核对。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "69-69", quote_sha256: "81d64747218356e18a94909bfed96e7db412f6abc81f1fea6d88a79a39141f64", voice: "self"}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "73-73", quote_sha256: "fb28e8fac246bfe8359c996c72222ea34b2d7855f2e984bd4281a472d1b67bf1", voice: "self"}]

- id: L3.sci.penrose.theory_tells_its_limits
  layer: L3
  trigger: "遇到一个理论在某处给出无穷大或自相矛盾的结果（经典广义相对论在奇点处失效）"
  action: 把理论的失效点读成它自报的适用边界（是 strength 不是 weakness）
  judgment: "他断言一个理论在其奇点处报出自己的极限，这是 strength 而不是 weakness；而跨越这种极限所需的新理论不是微调旧方程（如从 Newton 到 Einstein），必须结构不同"
  detector: {kind: manual, rubric: "看他遇到理论失效时，是先找补丁（加场、加项、调参数），还是先问『这个理论在哪里自报其极限、越过去需要什么结构上不同的东西』；前者不命中"}
  grade: L1
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "58-58", quote_sha256: "79b998bad08689fc5e1a0b81622d3f7aa0eef3c300a40884d35eaef8e6b1224c", voice: self}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "58-58", quote_sha256: "e839e9ee1b2ffb99d1a6f2294d31ac31f63c00d6a7c15c7b65508364ece2f540", voice: self}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "127-127", quote_sha256: "ffc4cbda52f864674c4136c2d8aab6e432ddc05d5a520249ec082c1466370d47", voice: self}]

## L4 判断

- id: L4.sci.penrose.not_mainstream
  layer: L4
  trigger: "选择一个要投入多年的研究题目，此时热门题目有更多同行、资源与关注"
  action: 按「能不能独立深做」选题，专门挑同行稀少的方向
  judgment: "他断言题目主流性不是选题判据、同行稀少也不必是代价：冷门题目会让人难找工作，但他宁可要一个没人做的问题，也不要为了赶在别人前面而做"
  detector: {kind: manual, rubric: "看他的选题清单里有没有『因为大家都做所以做』的项；也看他在无人问津的方向上是否报告抢发压力"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "147-147", quote_sha256: "65173535004a588eea9844b78eec7554cd1a99517db7f27dcb6c5b5cdf47f9fb", voice: self}, {file: "语料/大师_现代/Penrose/Penrose_Bhavana-Interview-reprint-of-EMS-Newsletter-2000-12-2001-03_bhavana.org.in.txt", lines: "149-149", quote_sha256: "28c0a39baaa4a5e77758754ce413aa0fc9c1306eb37b6acc76f472da987884f7", voice: self}]

## L6 研究经过

- id: L6.sci.penrose.borrowed_proof
  layer: L6
  trigger: 有段证明似乎能用，可是它的起点在哪里？
  action: 一段关于无穷远处拓扑的附录证明让我想到了坍缩。我缺的是一般几何里认出坍缩已走得足够远的条件。后来想到从一张面上向内向外发出的光都在收拢。
  judgment: 把旧证明需要的那一个起点认出来，才知道物理问题中应该定义什么。
  detector: {kind: manual, rubric: "有段证明似乎能用，可是它的起点在哪里？"}
  with_action: yes
  basis: "https://pc23.isds.tugraz.at/ae/Acad_Main/Activities/Awards_and_Prizes/Erasmus_Medal/Erasmus_Award/Interview%20with%20Sir%20Roger%20Penrose"

## 研究参考

- [彭罗斯 1965 年坍缩与奇点论文](https://doi.org/10.1103/PhysRevLett.14.57)
- [彭罗斯 1979 年奇点与时间不对称](https://personal.lse.ac.uk/robert49/PPB/pdf/Penrose1979a.pdf#page=52)
- [欧洲科学院访谈 · 搜 appendix / crossing a street](https://pc23.isds.tugraz.at/ae/Acad_Main/Activities/Awards_and_Prizes/Erasmus_Medal/Erasmus_Award/Interview%20with%20Sir%20Roger%20Penrose)
