# 温顿·瑟夫 · sci.cerf

person: 温顿·瑟夫
portrait_id: sci.cerf
tier: B
group: 现代
lang: en
sources:
  - "https://pages.cs.wisc.edu/~pb/740/CK74.pdf#page=1 | 瑟夫、卡恩 1974 年网络互联论文"
  - "https://www.internetsociety.org/internet/history-internet/brief-history-internet/ | 互联网简史 · 瑟夫等合著"
  - "https://www.rfc-editor.org/info/rfc801/ | RFC 801 · NCP 到 TCP 的迁移计划（Postel）"
  - "https://archive.computerhistory.org/resources/access/text/2012/04/102658186-05-01-acc.pdf#page=16 | 计算机历史博物馆 · 2007 口述，搜 log jam"
  - "https://learning.acm.org/binaries/content/assets/leaning-center/bytecast-transcripts/acm-bytecast-vint-cerf---episode-9---transcript.pdf#page=6 | ACM Bytecast 第 9 集 · 约 11 分钟"
anchor: book
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 经历重述和方法推演，无引语
retrieval_hooks:
  - "有人断言缺陷概率太低不必改，我该去逼它发生吗？"
  - "一份规格写完，凭什么说设计已经完成？"
  - "判断一项技术会不会做大，该看什么？"
  - "基础设施要长期存在，规模上限由什么决定？"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.cerf.method_2
  layer: L1
  trigger: 局部可靠可以推出全程可靠吗？
  action: 让中间节点在确认后丢失状态，再看终点能否辨认缺口或重复。
  judgment: 一跳上的承诺到不了目的地，端点得留下足够的序号来查账。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让中间节点在确认后丢失状态，再看终点能否辨认缺口或重复。"}
  basis: "https://pages.cs.wisc.edu/~pb/740/CK74.pdf#page=1"

## L2 研究动作

- id: L2.sci.cerf.method_1
  layer: L2
  trigger: 同一个协议遇上两种网络怎么办？
  action: 让一个包连续穿过不同分组上限的网络，跟踪拆分与重组。
  judgment: 我最想知道，跨过去以后哪一端还认得这是同一份数据。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让一个包连续穿过不同分组上限的网络，跟踪拆分与重组。"}
  with_action: yes
  basis: "https://pages.cs.wisc.edu/~pb/740/CK74.pdf#page=1"

## L3 取舍

- id: L3.sci.cerf.method_5
  layer: L3
  trigger: 开放接口有什么代价？
  action: 换掉中间一段实现，让终点照用旧应用，逐项记下还要重新协商什么。
  judgment: 一次互通很容易，难的是下一次接入不必再召集所有人改代码。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——换掉中间一段实现，让终点照用旧应用，逐项记下还要重新协商什么。"}
  basis: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/"

- id: L3.sci.cerf.method_4
  layer: L3
  trigger: 旧协议怎样退场？
  action: 排出双栈、短时停用、切换和故障回退的时间表，先演习一次。
  judgment: 把一次长久的中断缩成一次短暂可测的试验，才能看见谁还离不开旧服务。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——排出双栈、短时停用、切换和故障回退的时间表，先演习一次。"}
  with_action: yes
  basis: "https://www.rfc-editor.org/info/rfc801/"

## L4 判断

- id: L4.sci.cerf.method_3
  layer: L4
  trigger: 规范何时算写清楚了？
  action: 让两支队伍分开实现，交换数据，专查双方各自能跑却互不相认的地方。
  judgment: 每一个只有熟人才能补全的约定都会妨碍下一张网接进来。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——让两支队伍分开实现，交换数据，专查双方各自能跑却互不相认的地方。"}
  with_action: yes
  basis: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/"

## L6 研究经过

- id: L6.sci.cerf.first_connection
  layer: L6
  trigger: 先接进来的一家，会让第二家容易些吗？
  action: 研究网限制商业流量。先替一家商业邮件系统争取到接入许可，再花约一年把它接通，后来者就有了能指给管理者看的先例。
  judgment: 技术上的特例容易变成负担，制度上的先例有时却会打开一条路。
  detector: {kind: manual, rubric: "先接进来的一家，会让第二家容易些吗？"}
  with_action: yes
  basis: "https://archive.computerhistory.org/resources/access/text/2012/04/102658186-05-01-acc.pdf#page=16"

- id: L6.sci.cerf.late_packets
  layer: L6
  trigger: 补齐丢掉的内容，为什么会妨碍通信？
  action: 我们想让不同网络之间也能可靠交付。可对话和雷达图像等不起旧数据重传。于是把送达数据报的工作同保证字节流完整有序的工作分了层。
  judgment: 有些本领，允许对方不选它，比替所有人做好它更有用。
  detector: {kind: manual, rubric: "补齐丢掉的内容，为什么会妨碍通信？"}
  with_action: yes
  basis: "https://learning.acm.org/binaries/content/assets/leaning-center/bytecast-transcripts/acm-bytecast-vint-cerf---episode-9---transcript.pdf#page=6"

## 研究参考

- [瑟夫、卡恩 1974 年网络互联论文](https://pages.cs.wisc.edu/~pb/740/CK74.pdf#page=1)
- [互联网简史 · 瑟夫等合著](https://www.internetsociety.org/internet/history-internet/brief-history-internet/)
- [RFC 801 · NCP 到 TCP 的迁移计划（Postel）](https://www.rfc-editor.org/info/rfc801/)
- [计算机历史博物馆 · 2007 口述，搜 log jam](https://archive.computerhistory.org/resources/access/text/2012/04/102658186-05-01-acc.pdf#page=16)
- [ACM Bytecast 第 9 集 · 约 11 分钟](https://learning.acm.org/binaries/content/assets/leaning-center/bytecast-transcripts/acm-bytecast-vint-cerf---episode-9---transcript.pdf#page=6)
