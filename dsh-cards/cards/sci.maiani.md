# 马亚尼（Luciano Maiani） · sci.maiani
person: 马亚尼 / Luciano Maiani / 1941–
portrait_id: sci.maiani
tier: A
lang: en
group: sci
sources:
  - 语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt | The LHC Timeline: A Personal Recollection (1980-2012), Oral History Interview（投 Eur. Phys. J. H 稿） | 2017 | Luciano Maiani & Luisa Bonolis（访谈者 Luisa Bonolis；2016 年 3 月罗马录音，作者修订稿）
anchor: lines
anchor_note: 锚定于 arXiv:1705.04951v2 的派生 .txt（pdftotext 输出），非原刊页码；行号为 1-based，引文按归一化口径录制（行内换行→单个空格、连续空白压一、strip）。派生文本保留 PDF 跨行断字（如 Labo- ratory、un- derground）与页眉页脚串行，引文照录未改；跨分页的长引文已避开或拆成子句。
materials_note: "唯一材料为 arXiv:1705.04951v2《The LHC Timeline: A Personal Recollection (1980-2012)》，一篇由 Luisa Bonolis 于 2016-03-01/03 在罗马录音、经两位作者修订的口述史长文（1,429 行 / 100,326 字符）。第一人称判定：`grep -o -w I` 得 91 次（密度 0.91‰，与 `采集账本` 第 7 列一致），正文以 L. M. 段落的本人第一人称叙事为主体，故判 tier A；访谈者 L. B. 的提问不计入证据。缺口：全部材料集中在 1980–2012 的 CERN 决策史（SPC → INFN → Council 主席 → 总干事），没有青年期、没有他的理论物理工作（GIM 机制、粲物理）自述，也没有书信、日记、他人视角；本卡的 L1–L4 只覆盖「大科学项目的组织者」这一面。摘要与 Box 1 为两位作者合写的说明文，按第三方材料口径不当成本人判断，未取为证据。 换名检验：删 1 条（L2.sci.maiani.missing_momentum_test——其「一年运行到不了 5σ（要四到五年）」判据与 L4.sci.maiani.no_lep_extension 是同一判据拆两条，属膨胀；其「缺一个能排掉本底的观测量＝缺失动量」的诊断法与 747-749 引文原样并入 L4 那条，后者是更难判死的否决集）；保 17 条（L1.sci.maiani.motive_is_suspicion、beyond_sm_unknown、own_argument_not_airtight；L2.sci.maiani.cost_to_completion、signature_test_for_a_number、buy_information_before_price、price_the_alternative；L3.sci.maiani.marginal_money_to_next_machine、communication_is_a_craft、external_review_certifies、continuity_not_hero；L4.sci.maiani.no_lep_extension、decision_must_be_irreversible、no_blame_on_funder、firm_and_speculative_not_bundled；L6.sci.maiani.from_committee_to_liability、the_114_gev_hint）——所保各条都押在他给的读数上（8.5 亿、1800 万与 120 MCHF、20% 的签字、1500 万瑞郎、三位主任与五位总干事、2.3σ 与 5σ、114 GeV），换个人名即不成立。"
voice_mix: self 52
retrieval_hooks: [一个大项目忽然查出两成超支，我先摊开还是先内部消化？, 手上有个 2–3σ 的异常，我要不要为它停一台新机器？, 上级只给总限额、要各组自砍两成，我怎么判断这个数是真的？, 已做的决定反对者还在，我要不要拆掉让它复活的物理条件？, 大型成果该记给个人、主任，还是机构的连续性，我要怎么判？]
disclaimer: "由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为 2017 年单份口述史（作者修订稿），非完整生平，缺青年期、缺他的理论工作、缺一切他人视角；不得当作传记使用。"

## L1 知识边界
- id: L1.sci.maiani.motive_is_suspicion
  layer: L1
  trigger: "要在记录里解释某个国家或某个代表团为什么反对、阻挠一个 CERN 项目时"
  action: "只写能查到的事实（谁要求小隧道、谁在抵制两机合一磁铁），把对动机的解释单独标成 suspicion 或 I guess，不并进事实句"
  judgment: "英国要求小隧道是为了让 LEP 成为 CERN 最后一台机器、德国抵制是因为不相信两机合一的磁铁——这两条我只有猜测，没有会议记录可证；把它们写成判断就是伪造档案"
  detector: {kind: manual, rubric: "看新文本叙述他人动机时是否保留 suspicion/guess 的标记，还是把动机写成既成事实"}
  grade: L1
  confidence: 0.80
  evidence: [{lines: "317-320", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "Most Northern countries, in particular UK, wanted a tunnel diameter as small as possible, not to jeopardise LEP approval. My suspicion is that these countries also thought that LEP had to be the last CERN machine.", voice: self}, {lines: "522-524", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "At that point it was clear that Germany was resisting. In part, I guess, because Björn Wick, then DESY director, did not believe that the two-in-one magnets would work.", voice: self}]
- id: L1.sci.maiani.beyond_sm_unknown
  layer: L1
  trigger: "被要求预测 LHC 之后会发现什么新物理（复合性、超对称、人工色）"
  action: "我把能说的只写成猜测：超出标准模型的新物理形态无法从现有理论推出，我能交出去的只是实验判据，不是一张预期清单"
  judgment: "超出标准模型的新物理形态无法从现有理论推出；能说的只是它很可能「全新、陌生、出人意料」，因此必须由实验引导直觉，而不是由理论交出一张预期清单"
  detector: {kind: manual, rubric: "看新文本是把 SUSY/Technicolor 之类当预期清单，还是明确标为猜测并交出实验判据"}
  grade: L1
  confidence: 0.80
  evidence: [{lines: "1289-1292", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "We may have guessed some real issues: compositeness, supersymmetry, but there are so many things we do not fully understand that the physics we may expect to find beyond the Standard Theory is likely to be entirely new, strange and unexpected. We need experiments to guide our intuition.", voice: self}, {lines: "1293-1296", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The key to the unification problems may well be at super-high energies, out of reach of today conceivable accelerator technologies and rather to be found with un- derground laboratories (e.g. the lifetime of the proton) and the observation of the very Early Universe.", voice: self}, {lines: "1296-1298", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "However there is the concrete possibility that the answer for the hierarchy and the dark matter puzzles is resolved by particles with masses in the few to several TeV region (see again Box 1), which are amenable to accelerator searches.", voice: self}]
- id: L1.sci.maiani.own_argument_not_airtight
  layer: L1
  trigger: "要拿一个论证去说服出资方或同行（这里：用「能量换亮度」说明 LHC 仍值得建）"
  action: "我判不了「两台机器物理上等价」；我能判的只是「能量—亮度互换」在一个时间窗里成立——SSC 要加亮度得等第二阶段，窗口之外它就不是决定性论证"
  judgment: "我判定这条论证的适用范围止于那个时间窗，超出窗口的部分不归我判，交给事实"
  detector: {kind: manual, rubric: "看新文本陈述己方论据时，是否给出该论据不成立的条件与对手的反击"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "401-404", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The energy vs. luminosity trade was used as an argument to convince the Europeans that it was still sensible to go for the LHC, given the obvious advantage of being a cheaper machine and easier to be done because the tunnel infrastructure and the laboratory around it did already exist.", voice: self}, {lines: "409-412", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The energy vs. luminosity trade argument was not entirely convincing. The SSC could have increased its luminosity in a second time, while the LHC could not easily increase its energy, but it kept most of European physicists behind the LHC, until finally the SSC was cancelled [Riordan 2000].", voice: self}]
## L2 认知算子
- id: L2.sci.maiani.cost_to_completion
  layer: L2
  trigger: "一个在建大项目的预算被拆成许多条目，其中一部分长期挂在「一般实验室支出」名下"
  action: "把所有条目并成一张 cost-to-completion 表（机器、探测器、计算、安装、注入器升级、废物处理，再加未来必需的研发），然后拿这个总数去对今后几年的实验室预算"
  judgment: "只报机器造价等于没报造价；真实造价是把它装起来、跑起来并升级基础设施所需的全部支出，包括从来没被 cost 过的那些条目"
  detector: {kind: manual, rubric: "看新预算案只给主设备条目，还是给出含基础设施/计算/探测器的 cost-to-completion 与年度预算的兼容性"}
  grade: L2
  confidence: 0.90
  evidence: [{lines: "893-896", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "So, when I came back in September, I asked to make an overall estimate of the total cost the LHC. I thought it was time to have not only the cost of the machine, but also to make an overall recognition of what would be the cost of everything was needed.", voice: self}, {lines: "901-904", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "These items had not been really ever costed, they had gone always under the entry: general laboratory expenses. I wanted to put everything together and find out what really was the “cost-to-completion” of the LHC and see how it would fit in the Laboratory budget of the coming years.", voice: self}]
- id: L2.sci.maiani.signature_test_for_a_number
  layer: L2
  trigger: "要判断一个「已经按比例削减过」的预算数字是否可信"
  action: "把数字交回每个承包组，让他们各自签字确认「按这个数我能完成」；都不肯签，就把超支记为真实存在，不再往下压"
  judgment: "按比例砍出来的数字不是估计值；判据是执行者肯不肯为它签字——没人肯签 80，就说明真实需求是 100"
  detector: {kind: manual, rubric: "看新预算流程是自上而下的百分比分摊，还是让各组对完成额签字"}
  grade: L2
  confidence: 0.90
  evidence: [{lines: "907-909", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "We went through a very deep examination. There were joint meetings of the groups that were building the LHC, each of them reporting what had been spent and what they needed to complete their task. I was there all the time, carefully listening.", voice: self}, {lines: "910-913", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "Because in fact there was criticism. The previous attitude, when the cost had to be given at the time of approval, was to make what could be called “planning for success”. If you tell me you need to spend 100, I tell you that you have to get to 80 and put 80 on my list. And, of course, to get to 80 becomes your problem.", voice: self}, {lines: "914-915", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "I remember I was trying to do that again, but there was no way. This time, people did not want to sign for 80. So I got convinced that the extra cost was there.", voice: self}]
- id: L2.sci.maiani.buy_information_before_price
  layer: L2
  trigger: "第一次招标的报价远高于计划（约两倍）"
  action: "我不接这个价，改为把钱投到冷质量组装与样机上，替承包方把未知风险买掉"
  judgment: "报价里的溢价是承包方替未知风险收的费，不是真实成本；降低它的办法是替对方把风险买掉（多做 R&D 与样机），不是谈判"
  detector: {kind: manual, rubric: "看新采购方案把超报价当谈判问题，还是先补 R&D/样机再回市场"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "882-885", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "In 1999, we had made an exploratory call for tender for a first lot of superconducting magnets and the reply was very bad, I remember a cost about twice what had been planned. Lyn advised not to take the offer. He thought the companies were charging us for the risks of construction, still poorly known.", voice: self}, {lines: "885-887", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "With more R&D on cold mass assembly and more prototyping, companies would be more confident and would lower the cost. We did so, putting more R&D resources into the magnets.", voice: self}]
- id: L2.sci.maiani.price_the_alternative
  layer: L2
  trigger: "要否决一个多数同行都想要的追加项目（LEP 再跑一年）"
  action: "我把「再跑一年」标价 120 MCHF，让想跑的人自己出这笔钱"
  judgment: "拒绝的正确形式是标价并让对方出资，而不是说「不行」；对方不肯出钱之后，否决就不再是我的判断，而是他们的选择"
  detector: {kind: manual, rubric: "看新文本里的否决是无条件拒绝，还是给出条件、条件不满足才拒绝"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "721-724", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "At that time, in view of the continuing expectation for new anomalous events, I asked discretely the LHC team to make a study about how much we should have to spend, in case of one year prolongation. The answer was an extra cost of about 120 MCHF.", voice: self}, {lines: "778-779", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "We left one door open: if Council would give us 120 million Swiss Francs to do that, we would take the risk. But Council said no, you have to find the money yourself.", voice: self}, {lines: "823-823", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "I presented the case in December and Council formally approved.", voice: self}]
## L3 判断品味
- id: L3.sci.maiani.marginal_money_to_next_machine
  layer: L3
  trigger: "一台已到能量终点的机器还有「再投一小笔钱就能多拿一点」的机会，同时下一台机器已经批准"
  action: "把钱判给下一台机器；除非机构手上没有别的计划，否则不为旧机器开一个新战场"
  judgment: "固定预算下给寿命末期的机器追加 1500 万瑞郎换一个「小领地」是错的投资；能把整个希格斯区间一年扫完的机器才是这笔钱的去处"
  detector: {kind: manual, rubric: "看新提案在旧/新两台机器之间分边际预算时，用「能不能多拿一点」还是「下一台机器能否一次覆盖整个区间」作标准"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "862-865", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "I must say here that I agree with Chris. If you have a program approved for a new machine, LHC, with an enormous financial effort, you cannot press Council because you want to spend an additional 15 million Swiss Francs to potentiate a machine arrived at the end of its energy, LEP, just to have another ambitious little territory.", voice: self}, {lines: "866-868", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "It would have been different if CERN did not have any other plan. But CERN was committing itself to the LHC, the only machine capable to sweep in one year the whole Higgs boson region, which is what LHC did in the years 2011-2012.", voice: self}]
- id: L3.sci.maiani.communication_is_a_craft
  layer: L3
  trigger: "与出资方的关系因一次坏消息而崩掉，且自己这一方已经承认有判断与沟通失误"
  action: "请职业传播专家做长时间访谈、写出给理事会的书面发言，并把「沟通失败」写进公开的道歉里，而不是只解释技术"
  judgment: "让理事会听懂是一门有专门手艺的活儿；拒绝用这门手艺不叫诚实，叫把技术判断浪费在传达环节"
  detector: {kind: manual, rubric: "看新文本把「说服出资方」当需要专业支持的技术环节，还是当科研人员的道德品质问题"}
  grade: L3
  confidence: 0.80
  evidence: [{lines: "974-977", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "To correct the communication side, I followed the suggestion of the Director of Administration, Jan van der Boone, and we asked a Public Relation company, Saatchi & Saatchi, to advise us in our communications to Council, starting with the Com- mittee of Council meeting in November.", voice: self}, {lines: "980-982", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The Finance Committee met on November 6. The expert of Saatchi & Saatchi had made long, soul searching, interviews with me and with the other Directors, asking about our assessment of the situation and our objectives.", voice: self}, {lines: "982-984", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "On the basis of a draft made by the expert, I prepared a written intervention to be read as an introduction to the financial situation and reported in the minutes of the meeting.", voice: self}, {lines: "991-992", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The way in which we at CERN addressed the LHC funding issue has not reflected well on us. I want to apologise for this and make it clear that I accept full responsibility.", voice: self}, {lines: "995-997", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "There have been failures in management judgement and in communication — especially communication, I believe. But I’d like to stress that the LHC project itself remains technically and scientifically sound.", voice: self}]
- id: L3.sci.maiani.external_review_certifies
  layer: L3
  trigger: "自己给出的造价被理事会怀疑，理事会提议请一个外部评审团"
  action: "我主动接受外部评审，让第三方替我的方案向理事会作证"
  judgment: "外部评审的价值不在替我想办法，而在向理事会证明我的方案站得住；为此被审查是值得付的代价"
  detector: {kind: manual, rubric: "看新文本面对外部审查是防御/拖延，还是主动把它设计成一个认证环节"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "1022-1025", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "I was completely confident of our cost estimate, but got also convinced that an external review was a necessary step to re-establish Council confidence in the Labo- ratory and to support delegates action vis-a-vis their Governments, even at the risk of putting Management under external control.", voice: self}, {lines: "1185-1186", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "In substance, the ERC was functional not much to suggest the way out to the problem, as to certify for Council that our proposals were sound.", voice: self}]
- id: L3.sci.maiani.continuity_not_hero
  layer: L3
  trigger: "要给一个跨二十年的机构级成果（希格斯发现）分配功劳"
  action: "我把功劳记在接力的连续性上，数出三位项目主任与五位总干事"
  judgment: "这类成果不属于任何一个人；从 LHC 构想走到希格斯用了三位项目主任与五位总干事，把它记在某个人头上就是误读机制"
  detector: {kind: manual, rubric: "看新文本归因时点名英雄，还是给出跨任期的人员链条与制度性原因"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "1246-1247", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The Higgs boson discovery is, of course, a great success of machine builders and tells a lot about effectiveness and continuity in CERN’s Management.", voice: self}, {lines: "1247-1251", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "From LHC conception to the Higgs boson it took three Project Directors (Giorgio Brianti, Lyn Evans, Steve Myers) and five Directors General (Carlo Rubbia, Chris Llewellyn Smith, Luciano Maiani, Robert Aymar, Rolph Heuer) each carrying on his part of the burden during his term.", voice: self}, {lines: "1191-1193", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "All in all, I think the way the various actors behaved, Council, Management, ERC and Staff, makes a success story about how one can bring back to safety the trajectory of a large body running toward disaster, without making dramatic revolutions.", voice: self}]
## L4 否决集
- id: L4.sci.maiani.no_lep_extension
  layer: L4
  trigger: "实验组以 2–3σ 的候选事件要求把旧机器再跑一年，代价是下一台机器停一年"
  action: "我在公开场合当面把那个解释否掉，并在理事会上给出否决：证据不是决定性的，它缺一个能把信号与本底分开的观测量（缺失动量）"
  judgment: "候选信号若缺一个能排掉本底的观测量，加统计量也救不回来；一年运行到不了 5σ（要四到五年），把下一台机器停一年去追 3σ 是把钱押在赌局上"
  detector: {kind: manual, rubric: "看新文本遇到 3σ 级异常要求延期时，是否用「达到 5σ 所需时间」与机会成本作判据"}
  grade: L1
  confidence: 0.90
  evidence: [{lines: "753-755", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "“I am very sorry, I said, your interpretation may well be right, but the evidence is not conclusive. This is not a golden event with neutrinos, because of the lack of missing momentum.", voice: self}, {lines: "774-777", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "Finally, the issue arrived at the level of the Director General and we had to take ourselves the decision. We made a directorate, we discussed around the table and arrived at the conclusion that it was not wise to put our money in such a risky enterprise as stopping LHC for one year.", voice: self}, {lines: "771-771", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "So I concluded: “I am sorry but we cannot afford to go on.”", voice: self}, {lines: "821-822", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "So there was a lot of opposition, but we stood firmly by our decision. Very impor- tant was the support of Roger, Michel Spiro and Lyn Evans.", voice: self}, {lines: "824-824", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "But, even after Council, there were rumours that, after all, LEP could start again.", voice: self}, {lines: "747-749", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "No missing momentum was there to be seen and that meant that you would not be able to tell whether the missing energy was neutrinos or had some other explanation.", voice: self}]
- id: L4.sci.maiani.decision_must_be_irreversible
  layer: L4
  trigger: "一个已由理事会批准的终止决定，在组织内部仍有复活的可能（反对者还在、设备还能用）"
  action: "我检查决定所需的物理条件是否还被保留，把能让它复活的物理前提先拆掉"
  judgment: "能被默认状态复活的决定不算决定；作出决定之后必须把复活的物理前提拆掉，否则组织会用不作为把它撤销"
  detector: {kind: manual, rubric: "看新文本在决策后是否清点并拆除让旧方案复活的条件，还是只发通知"}
  grade: L1
  confidence: 0.90
  evidence: [{lines: "827-829", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "What made me jump was to learn, in the directorate of January, that the main power lines arriving to LEP had not been cut. So, I put in the minutes that if that line was still there in one week, I would go down in the tunnel and cut it myself.", voice: self}, {lines: "830-831", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The line was cut and in May 2001 the excavation of the tunnel connecting SPS to LHC broke into the LEP tunnel (Fig. 7).", voice: self}]
- id: L4.sci.maiani.no_blame_on_funder
  layer: L4
  trigger: "出资方削减预算，而实验室把超支归因于这次削减"
  action: "我先把「超支是削减造成的」判为错误归因：出资方是在执行政府指示，实验室当初承诺过在这个预算内完成"
  judgment: "削减是约束不是背信；把超支归给削减等于要求对方为我的管理失误付钱，这个态度必须先改掉，方案才谈得下去"
  detector: {kind: manual, rubric: "看新文本在预算冲突里把责任归给削减方，还是先认下自己承诺过的预算"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "961-964", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "At least unconsciously, we tended to blame Council for the 1996 cut. They had taken the water out of the laboratory in which the fish of cost overruns could swim (as it had always happened for large projects everywhere) and now it was up to them to put back the money.", voice: self}, {lines: "965-966", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "It was obviously a wrong attitude. Council delegates had followed the instructions of their Governments and had done their best to smooth out the difficulties to CERN.", voice: self}]
- id: L4.sci.maiani.firm_and_speculative_not_bundled
  layer: L4
  trigger: "要向出资方宣布一次大超支，手上既有已确认的超支，也有未来「可能需要」的研发支出"
  action: "我把确认的超支与未来的研发支出分开报成两张表"
  judgment: "把已确认的超支与推测性的未来支出加在一起宣布，会让确认的那部分也失去可信度；「所有困难打成一个包」是一次明确的沟通错误"
  detector: {kind: manual, rubric: "看新报告是否把 firm 数字与 speculative 数字混进同一个标题数字"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "928-930", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "To give the full picture, we thought it useful to add also expenses which we deemed necessary in the future, such as R&D for a future linear collider or for the LHC upgrade, which brought the total above one billion Francs.", voice: self}, {lines: "940-941", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "In the Finance Committee, the 1 billion figure was like an atomic explosion. The Netherland delegate asked me to resign immediately, the French were very upset.", voice: self}, {lines: "972-973", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "Finally, putting all difficulties in a single package had been a clear communication mistake.", voice: self}]
## L6 轨迹
- id: L6.sci.maiani.from_committee_to_liability
  layer: L6
  trigger: "从委员会成员走到总干事的过程（1984–2002）"
  action: "按节点推进——{at: LHC-timeline:72, move: 1984 年进入 SPC，LHC 当时只是 CERN 的下一个大设施, why: 先在咨询角色里看方案} → {at: LHC-timeline:361, move: 1993 年以 INFN 主席身份进入 CERN Council 意大利代表团, why: 关注点从物理转到「欧洲高能物理怎么活下去」} → {at: LHC-timeline:612, move: 1999 年 1 月接手 LHC 建设, why: 前任把「缺磁铁方案」的风险留给下一任} → {at: LHC-timeline:771, move: 2000 年 11 月判定不给 LEP 续命, why: 3σ 的信号一年内到不了 5σ} → {at: LHC-timeline:925, move: 2001 年 9 月把总超支并成一个数摊到理事会面前, why: 从未 cost 过的条目必须一次显形} → {at: LHC-timeline:1149, move: 2002 年 12 月签下 EIB 三亿欧元贷款, why: 恒定预算下填支出峰值的唯一办法}"
  judgment: "这条弧的终点不是「我保住了 LHC」，而是「我把一笔只会在事后爆发的债务提前引爆，并给它配了一条可执行的还款时间表」"
  detector: {kind: manual, rubric: "看新文本是否给出从咨询角色到承担后果、再到把债务变成时间表的完整节点链"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "361-363", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "My direct interest started in 1993 when, while President of INFN, I was nominated in the Italian delegation to the CERN Council and we started discussing how to proceed to secure the future of High Energy Physics in Europe.", voice: self}, {lines: "612-612", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "LHC construction, started in 1997, was now on my shoulders.", voice: self}, {lines: "925-927", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "So we put everything together. There was about 480 MCHF increase in the cost of the machine, corresponding to 18% increase over planned cost, and the total increase was estimated at 850 MCHF.", voice: self}, {lines: "1149-1152", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "In December 2002, together with the approval of the new Plan, Council authorised us to finalise the negotiations with EIB, which ended up in Luxembourg (December 19, 2002) with the signature of a 300 million Euros loan, at 4% annual interest rate (CERN got a triple A status) (Fig. 15).", voice: self}]
- id: L6.sci.maiani.the_114_gev_hint
  layer: L6
  trigger: "114 GeV 候选事件从 2000 年 LEP 到 2012 年 LHC 的处置"
  action: "按节点推进——{at: LHC-timeline:690, move: ALEPH 报出三个 4-jet 事件、b 喷注质量聚在 114 GeV, why: 若为真，LEP 已经碰到希格斯的能量下界} → {at: LHC-timeline:739, move: L3 事件先被当成「世界要变了」，再被缺失动量一条否掉, why: 顶能量下 Z 的动量近零，缺失能量无法归因} → {at: LHC-timeline:771, move: 拒绝续命, why: 一年跑不到 5σ} → {at: LHC-timeline:833, move: 2001 年合并分析给 2.3σ，L3 事件更像半轻子 b 衰变, why: 需要一条独立的解释路径} → {at: LHC-timeline:1231, move: 2012 年 7 月 4 日 ATLAS/CMS 越过 5σ, why: 当初判的就是「下一台机器一年能扫完整个区间」}"
  judgment: "我对 114 GeV 的最终判断不是「它对不对」，而是「在 LEP 的能量与统计下它永远无法被判定」；判定权移交下一台机器，五年后被 5σ 兑现"
  detector: {kind: manual, rubric: "看新文本是否把一个无法在本机判定的异常记为「移交判定权」，而不是记成「我判它是假的」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "690-691", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "ALEPH reported three anomalous events with four jets in the final state.", voice: self}, {lines: "694-695", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "The total mass of the b jets clustered at the end of the phase space around M = 114 GeV.", voice: self}, {lines: "833-836", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "the analysis showed that the anomalous effect, combining the result of all collaborations, was of 2.3 σ (final results are reported in [Barate et al. 2003]). It confirmed that, even if real, one year of more running could not possibly take the signal out of background.", voice: self}, {lines: "836-838", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "In fact, the most likely interpretation of the L3 event was that the two b’s had decayed semileptonically, with neutrinos taking out a lot of energy and almost no momentum.", voice: self}, {lines: "1231-1232", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "After little more than one year running, as anticipated at LEP time, the discovery of the Higgs boson was announced in the CERN auditorium.", voice: self}, {lines: "1234-1236", file: "语料/大师_长访谈/Maiani/Maiani_LHC_timeline_oral_history.txt", quote: "when Fabiola Gianotti (ATLAS leader) and Joe Incandela (CMS leader) announced that the signal observed by each experimental Collaboration had gone above the fateful level of 5 σs.", voice: self}]
## 流行印象与文本不符处
- **「Maiani 是理论物理学家，这张卡该讲 GIM 机制与粲物理」**：文本相反——这份材料整篇是 CERN 的组织与财务史，他自述「直接的兴趣」的起点是 1993 年以 INFN 主席身份进入 CERN Council 的意大利代表团（LHC-timeline:361-363）；全卡没有一条关于粲物理/弱电理论的判断。要补这一面，得用他自己的另一篇回忆《The Charm of Theoretical Physics (1958-1993)》（arXiv:1707.01833，见 LHC-timeline:1403-1404），本批材料未收。
- **「他关掉 LEP 是因为认定 ALEPH/L3 的信号是假的」**：文本相反——他先说「我们并不真的被说服」（LHC-timeline:732-735），紧接着被 L3 事件震到「以为整个世界要变了」（LHC-timeline:739-740），并认真记下反对者的处境：一批人把 LEP 当成一生结果的最后机会（LHC-timeline:799-804）。否掉续命的理由是统计与机会成本（LHC-timeline:766-771），不是「信号是假的」。
- **「大项目负责人靠的是强人式拍板」**：文本相反——他把 2001–2003 的收场记成「without making dramatic revolutions」（LHC-timeline:1191-1193），把希格斯的功劳记成三位项目主任与五位总干事的接力（LHC-timeline:1246-1251）；在 LEP 续命问题上他承认委员会「无法达成决定」，最后由理事会替他们决定（LHC-timeline:772-777）。
- **「8.5 亿→10 亿以上瑞郎的超支是被人揭出来的丑闻」**：文本相反——做总体估计是他自己的决定（LHC-timeline:893-896），把总数做成两页幻灯片并在 9 月 19 日主动召开财务委员会特别会议报出去的也是他（LHC-timeline:931-932）。他自评失手在「判断与沟通」，不在「报不报」。
