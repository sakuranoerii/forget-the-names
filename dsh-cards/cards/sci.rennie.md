# 约翰·伦尼（小） · sci.rennie

person: 约翰·伦尼（Sir John Rennie the younger, 1794–1874），英国土木工程师；同名父 John Rennie（1761–1821）是伦敦桥、滑铁卢桥、南华克桥与多处港口、运河工程的设计者
portrait_id: sci.rennie
tier: A
lang: zh
group: 现代
sources:
  - 语料/gutenberg_科学家自述与书信/pg54347.txt | Autobiography of Sir John Rennie | 1875 年伦敦 E. & F. N. Spon 出版（自序署 1867-12-09, Dawlish） | Sir John Rennie 自述，序言为编者第三人称
anchor: lines
anchor_note: "行号锚定于派生 .txt（14,625 行）的行区间，非原刊页码；正文 143–13359，索引 13364 起不入卡"
materials_note: "本卡按材料中实际的第一人称自述者建卡：小约翰·伦尼（1794–1874），1867 年写的自传。其父（1761–1821）在同一文本里只作为「my father」被儿子转述（grep -o -i 计数 107 次，全部为 witness），没有第一手文字，因此本卡 L1–L4 无一字采自父亲；凡涉父之处均为儿子对父的转述。"
voice_mix: self 28
retrieval_hooks:
  - "一处既有工程「坏没坏」，我该拿什么判？"
  - "被人要求在我并不认的结论上签字，怎么回？"
  - "该换原理还是加大规模，我拿什么定？"
  - "新发明的第一次失败，算不算失败？"
  - "估算与投资回报的责任边界该怎么划？"
  - "提出没有先例可引的方案时，我怎么措辞？"
disclaimer: "由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡自述者为小约翰·伦尼（1794–1874），非其父（1761–1821）。"


## L1 知识边界

- id: L1.sci.rennie.memory_only
  layer: L1
  trigger: "评估这部自传本身作为证据是否可靠时"
  action: "先自报写作条件：全凭记忆、无笔记可查，并请读者自行修正具体差错"
  judgment: "本书的可靠性上限是记忆与事后印象：具体日期、金额、人名可能错，但总体判断他自认不错。"
  detector: {kind: manual, rubric: "看作者是否区分「记忆来源」与「原始记录」，并据此下调细节的置信度"}
  grade: L1
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13290-13295", quote: "From unavoidable circumstances I have been obliged to trust entirely to memory while writing these pages, having been totally precluded from consulting notes or memoranda of any kind; I hope, therefore, that any inaccuracies that may be detected by the reader will be pardoned, though I believe that in the main my statements will be found correct.", voice: self}]
- id: L1.sci.rennie.sanguine_bias
  layer: L1
  trigger: "回看自己一生屡次受挫的原因时"
  action: "把性格偏差列为系统性误差源，给出偏差的作用路径（偏向看好的一面→被骗）"
  judgment: "他对「人与事会顺利」的判断应打折；这是方向可预测的偏差，不是随机运气问题。"
  detector: {kind: manual, rubric: "看自述是否给出误差的方向（高估哪一类），而不只是承认「我也会错」"}
  grade: L1
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13299-13303", quote: "Naturally of a very sanguine temperament, I am but too apt to view things in a favourable light, and to judge well of those with whom I come in contact; as a consequence of this I have often been deceived by those in whom I have placed the greatest confidence.", voice: self}]
- id: L1.sci.rennie.idea_not_invention
  layer: L1
  trigger: "提出「把海中沙洲改造成防波堤」这类没有先例可引的方案时"
  action: "区分「想法」与「发明」，并声明不知道前人是否提过"
  judgment: "查不到先例只等于「我不知道」，不等于首创；因此只主张想法、不主张发明权。"
  detector: {kind: manual, rubric: "看是否把「未查到」写成「我不知情」而不是「没人做过」"}
  grade: L1
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12469-12470", quote: "This I do not pretend to call an invention, but simply an idea, and I am not aware that it has been suggested before.", voice: self}]

## L2 认知算子

- id: L2.sci.rennie.puzzled_then_trace
  layer: L2
  trigger: "建成段出现无法用预留值解释的不均匀沉降时"
  action: "先承认「解释不了」并把现象留在案上；把同类砌缝问题先按施工精度记账；再沿施工史找出改变了水流的临时工程（围堰挡水），把它当可检验原因"
  judgment: "异常必须追到一个具体改变了边界条件的施工动作才算解释；追不到就留在账上，不硬给原因。"
  detector: {kind: manual, rubric: "看是否把「解释不了」保留在案，并给出可事后核对的候选原因"}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "5330-5334", quote: "I was much puzzled at this, and could not for some time account for the difference. Three or four of the quoin arch-stones of the second arch from the City shore had been fractured for about 8 or 9 inches; this, however, was of no consequence, for it is always difficult in such large arches to get the workmen to bed the quoins accurately.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "5335-5337", quote: "The same thing had occurred in the Waterloo and other bridges; I was therefore led to investigate the subject more thoroughly during the construction of the new bridge.", voice: self}]
- id: L2.sci.rennie.sections_before_verdict
  layer: L2
  trigger: "既有工程被风暴破坏、众人（含原负责人）怀疑其安全性时"
  action: "被 Admiralty 派去出详细报告：核对每一层现状与坡度，再与原设计角度、与后来为省钱做的改动对照"
  judgment: "结论不是「被风暴破坏了」，而是护面被刷到 5:1——恰好证明父亲原定的角度对、为省钱改陡是错；判断要看是否偏离设计意图，不看外观。"
  detector: {kind: manual, rubric: "看是否用分层测量把「看起来坏了」与「结构失效」分开"}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "4929-4930", quote: "I was accordingly sent by the Admiralty to make a detailed report as to what had occurred.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "4937-4941", quote: "Now it is singular that my father, when it was decided to raise the breakwater from the level of half tide (which was the original intention) to above high water of spring tides, always said that the outer slope should be laid at 5 to 1.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "4941-4943", quote: "After his death, however, Mr. Whidbey, with an idea of economy, reduced the south slope to 3 to 1, so that the effects of the storm had been to confirm my father’s views;", voice: self}]
- id: L2.sci.rennie.reframe_not_amplify
  layer: L2
  trigger: "现有方案不够用、有人提议在原原理上加大规模时"
  action: "先算需求规模与增长趋势，判断「加大同一手段」是否本质错误；再从地理条件找替代原理（重力引水），最后用实地勘察证实"
  judgment: "若方案成本随供给量线性上升（抽水越多越贵），则在需求增长下必然失败，应换原理而不是加马力。"
  detector: {kind: manual, rubric: "看是否识别「加大规模＝放大缺陷」，并给出换原理的替代方案与验证动作"}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "11134-11138", quote: "Now, when I considered that the population was even then between five and six hundred thousand, and that it was daily increasing, this pumping system appeared to me to be the worst plan possible to effect the desired object, unless no other means could be found.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "11151-11152", quote: "Further investigation completely established the correctness of my opinion.", voice: self}]
- id: L2.sci.rennie.speed_vs_risk
  layer: L2
  trigger: "有人以「已经够快」为由否掉更宽的轨距时"
  action: "把比较改成同口径的风险比较：窄轨跑到 50–60 英里要付更大风险，宽轨 45 英里无风险"
  judgment: "「够快」不是判据；同一速度目标下应先比较安全与磨耗代价，再定尺寸。"
  detector: {kind: manual, rubric: "看是否把「够用」替换成同口径的代价比较"}
  grade: L2
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12216-12219", quote: "I may be answered, certainly, that the improved locomotive engines upon the narrow gauge realize a speed of 50 to 60 miles an hour, and this is fast enough for anything; but then this cannot be done without incurring greater risk than upon a broader gauge.", voice: self}]
- id: L2.sci.rennie.estimate_contingency
  layer: L2
  trigger: "给工程做造价估算时"
  action: "先估足，再加不少于 15% 的不可预见费；并坚持按估算执行"
  judgment: "不可预见项多到无法逐项预见是工程常态；估得准不等于估得全，故必须留固定比例余量。"
  detector: {kind: manual, rubric: "看估算是否含明确的、带数字的余量规则，并绑定「按估算执行」的约束"}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13229-13232", quote: "Let him be particularly careful about his estimates; and after he has estimated _fully_ the probable cost of a work, let him add an allowance of quite 15 per cent. for contingencies, which in all engineering works are so numerous and varied that it is almost impossible to foresee them.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13250-13254", quote: "In fact, the whole commercial value of a work depends upon its cost, and therefore it is so important that the estimate should be adhered to as closely as possible, for if this be much exceeded the commercial calculation falls to the ground, and then the subscribers have just reason to complain.", voice: self}]

## L3 判断品味

- id: L3.sci.rennie.lead_not_drive
  layer: L3
  trigger: "海岸防护要选重工程还是轻工程时"
  action: "能用柴排、抛石丁坝借潮流淤积完成的，就不上重工程"
  judgment: "判断标准是「是否顺着自然的作用方向」而不是工程规模；能借自然力的小工程优于大工程。"
  detector: {kind: manual, rubric: "看取舍理由是「顺自然」还是「更牢靠／更气派」"}
  grade: L3
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13105-13110", quote: "wherever the minor works will suffice, as they will in most cases if properly applied and constructed, the less heavy works are resorted to the better, as the great object is to lead not drive Nature; that is, to work with her instead of against her. By this means a few bricks and stakes will do a great deal more than far greater and more expensive works.", voice: self}]
- id: L3.sci.rennie.sea_is_mason
  layer: L3
  trigger: "抛石防波堤施工期遇风暴时"
  action: "把风暴当施工手段：持续抛石，让浪把坡面刷到自稳角度"
  judgment: "抛石堤的坡角由海浪刷出、不由图纸给定；施工期风浪越大越有利，只要石料供应不断。"
  detector: {kind: manual, rubric: "看是否把自然作用当作成型机制，而非纯粹的威胁"}
  grade: L3
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "11596-11600", quote: "These blocks being deposited in the sea, the waves would soon drive and consolidate them together, until after a time the mass becomes immovable; in fact, the sea is the workman or mason to arrange the stone deposited in such a manner that it shall become fixed in its place;", voice: self}]
- id: L3.sci.rennie.leave_future
  layer: L3
  trigger: "正确方案当下不可能被采纳时"
  action: "先按可行方案做（旧引道），把更优方案（跨泰晤士街的拱）留到委员会自己提出时再顺势推进"
  judgment: "方案的可行性含政治可行性：一开始就提更优方案，很可能连原方案都通不过。"
  detector: {kind: manual, rubric: "看是否区分「技术最优」与「此刻可采纳」，并给出等到什么时候的条件"}
  grade: L3
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "5421-5424", quote: "But if it had been proposed to divert the traffic from the old line of Fish Street Hill at the first, it is most probable that it would never have been carried; I was obliged, therefore, to confine myself to the old approaches, leaving the future to develop itself.", voice: self}]
## L4 否决集

- id: L4.sci.rennie.refuse_false_certificate
  layer: L4
  trigger: "董事拿不出可核对账目却要我签工程款证明时"
  action: "不签；在账目被扣住、无法核对的情况下辞职"
  judgment: "证书只能为看得见、核得过的部分担保；账目被扣住时签字等于替看不见的部分背书。"
  detector: {kind: manual, rubric: "看拒绝的是「签字」还是「继续任职」，理由是否落在可核对性上"}
  grade: L3
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "9089-9091", quote: "I never would certify the accounts the directors presented to me, because I believed that at the least they were in error, if not something worse.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "9087-9089", quote: "The particulars I do not know, and thank God I got clear of it in good time, finding that it was impossible to remain with honour.", voice: self}]
- id: L4.sci.rennie.no_knowing_underestimate
  layer: L4
  trigger: "估算可能被用来促成工程上马时"
  action: "不做明知偏低的估算，只做按判断的诚实估算"
  judgment: "估算偏低即使事后证明工程有价值，也不能成为免责理由。"
  detector: {kind: manual, rubric: "看是否把「结果不错」与「过程诚实」分开"}
  grade: L3
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13262-13265", quote: "Still there can be no excuse for an engineer knowingly underestimating the cost of a work; he is undoubtedly bound to make a fair, honest estimate of every work committed to his charge, so far as his judgment goes;", voice: self}]
- id: L4.sci.rennie.stay_in_trade
  layer: L4
  trigger: "被要求对「这条线有没有客流、值不值得投」表态时"
  action: "只对设计与造价负责，把客流与回报交给「最有资格的人」判断"
  judgment: "工程师越界替资本判断收益，会让专业判断与商业利益混在一起；边界是「我按估算建成」。"
  detector: {kind: manual, rubric: "看是否给专业判断划出「不评价收益」的边界"}
  grade: L3
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "13243-13248", quote: "I think it is better that the engineer should confine himself strictly to his business, that is, of designing and estimating any proposed work in the best possible manner to ensure the object intended. Let those who are most competent ascertain whether there is a sufficient prospect of traffic to pay a good return for the required capital;", voice: self}]
- id: L4.sci.rennie.no_prospectus_engineering
  layer: L4
  trigger: "有人以「工程师」名义发招股书向公众募资时"
  action: "要求执业考试与资格证明，把投机者与江湖郎中排除在外"
  judgment: "没有资格门槛时，任何人都能自称工程师拿公众的钱做项目；这是制度缺陷，不是个别骗子问题。"
  detector: {kind: manual, rubric: "看是否把问题定位到制度（准入）而非个人道德"}
  grade: L3
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12568-12573", quote: "At present, the system upon which public works are carried on is wholly wrong. There is no system. Any man without business, competent or not, dubs himself engineer, starts a project, well or ill founded, as the case may be, _generally the latter_, and issues a prospectus to the public, to obtain the necessary funds to carry his proposal into effect.", voice: self}]
- id: L4.sci.rennie.accept_verifiable_trial
  layer: L4
  trigger: "外部提出反常规方案（摆动式蒸汽机）而主管部门犹豫时"
  action: "把风险写成可执行条款（同重同体积、加倍功率、不满意就拆回原机自担费用），作为支持试办的唯一依据"
  judgment: "该否掉的是不可验证的主张，不是反常规本身；可验证且可回退的方案应当试。"
  detector: {kind: manual, rubric: "看支持试错的理由是「可验证／可回退」还是「我觉得行」"}
  grade: L3
  confidence: 0.8
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12072-12076", quote: "I read Penn’s tender carefully, and knowing something about the oscillating engine, and having a good opinion of it, I said I thought he should accept it. “Then,” said he, “I will do so, and if it turns out badly you shall have the blame.” “Very well,” I replied, “if it turns out badly I will take the blame.”", voice: self}]

## L6 轨迹

- id: L6.sci.rennie.atmospheric_arc
  layer: L6
  trigger: "大气铁路从试验成功到被放弃、再到局部复活（1840s–1867）"
  action: "试验线成功 → Dublin & Bray 实用成功 → South Devon／Croydon 因排气阀制造困难被弃 → 1867 年伦敦以邮袋管道形式复活；他判「缺陷属工艺、原则不错，可能再起」"
  judgment: "新系统第一次或第二次失败不足以判原则死刑：若失败可归因于制造／工艺，应保留原则、等工艺改善。"
  detector: {kind: manual, rubric: "看是否把失败归因到可改进的工艺层，并给出「原则仍成立」的可观察后果"}
  grade: L2
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12230-12233", quote: "When an experiment was made on a large scale and succeeded very well, it was subsequently reduced to practice upon the Dublin and Bray Railway, between Kingstown and Dalkey, a length of about 3 miles.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12237-12240", quote: "The difficulty however of making the valve in the exhausting tube was so great that it was ultimately abandoned, after having incurred great expense, and the locomotive system was again resorted to.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12250-12256", quote: "I should not be surprised if ultimately the atmospheric system comes to life again: indeed, the very strongest opponents of it have already adopted it in London, with certain modifications, for conveying the mail bags in London from the General Post Office to some of the railway stations, with considerable success, and Mr. Rammell made an experimental line of this kind at the Crystal Palace.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12256-12259", quote: "The defects in the original lines were principally those of workmanship, and can be remedied by degrees, as is always the case whenever a principle is sound, for it only requires perseverance to achieve ultimate success.", voice: self}]
- id: L6.sci.rennie.gauge_arc
  layer: L6
  trigger: "轨距标准之争（1826–1867）"
  action: "1826 年与兄长为曼彻斯特—利物浦线量遍各种车轮、定 5 英尺 6 英寸至 6 英尺 → Stephenson 沿用矿车轨 4 英尺 8½ 英寸 → Brunel 反推 7 英尺 → 1867 年他的结论是两端都错、中值才对"
  judgment: "标准之争的判据不是名气，而是尺寸是否由真实约束推出；两端都明显过偏时，中间值是有依据的解。"
  detector: {kind: manual, rubric: "看是否用「真实约束」而非权威或折衷来解释标准选择"}
  grade: L2
  confidence: 0.5
  evidence: [{file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12183-12187", quote: "When Mr. George Stephenson became the engineer for executing the line, he decided that the gauge should be only 4 feet 8½ inches from centre to centre of the railway, for no other reason than that the gauge between the old colliery rails was 4 feet 8½ inches; hence arose all the subsequent difficulties.", voice: self}, {file: "语料/gutenberg_科学家自述与书信/pg54347.txt", lines: "12223-12227", quote: "A medium therefore between the two gauges, that is 5 feet 6 inches or 6 feet, instead of 4 feet 8½ inches or 7 feet, appeared to my brother and self the proper gauge; and if such had been adopted we should never have heard of the 7-feet gauge, and the 5 feet 6 inches or 6-feet gauge would have been universally adopted, to the great advantage of all.", voice: self}]

## 流行印象与文本不符处

- **「伦敦桥的建造者」这个标签要拆开**：桥的总体轮廓与比例出自父亲，但拱石厚度、倒拱平衡、墩基宽度、围堰与脚手架、材料规格、两侧引道等细节，父亲生前未及设计，由他接手完成——他本人把设计归给父亲，把执行与细节归给自己（:11852–11864）。
- **他既不是「窄轨派」也不是「宽轨派」**：他要的是 5 英尺 6 英寸至 6 英尺的中值，明确说 4 英尺 8½ 英寸太窄、7 英尺「as evidently too much」（:12186–12190）。
- **大气铁路不是被他否掉的**：他做过多台该系统的蒸汽机，认为「原则是 sound 的」、缺陷在工艺，还预言它会以别的方式复活（:12230–12256）。
- **他不认为工程师该替资本判断收益**：恰恰相反，他主张工程师只对设计与造价负责，客流与回报交给「最有资格的人」——与「工程师应主导项目成败」的通行想象相反（:13243–13248）。
- **他的「成功」叙事里失败占很大篇幅**：自述明言写书的理由是把失败与成功一并记录，并说明理由「for we frequently learn more from the former than from the latter」（:13285–13289）。
- **文本未涉及**：他的家庭生活细节、宗教派别归属、与父亲在技术分歧上的私下评价——文本未涉及（不作条目）。
