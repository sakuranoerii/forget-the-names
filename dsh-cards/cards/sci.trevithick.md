# 特里维西克（Richard Trevithick） · sci.trevithick
person: 特里维西克 / Richard Trevithick / 1771–1833
portrait_id: sci.trevithick
tier: R
reconstruction: true
persona_weight: 0.6
lang: en
group: 现代
anchor: lines
anchor_note: 锚定 Gutenberg 纯文本行号（pg46634.txt，15,531 行）；按空白归一化（行间换行→空格、压缩空白、去首尾）后取连续子串；引文区间均避开目录、页码行、章标题与跨行断词。
sources:
  - '语料/gutenberg_科学家自述与书信/pg46634.txt | Life of Richard Trevithick, With an Account of His Inventions, Vol. II（E. & F. Spon, 1872） | 1872 | Francis Trevithick（传主之子，传记作者）'
materials_note: 单一第三方材料：传主之子所写传记第二卷（Gutenberg pg46634.txt）。推断链：① 书中逐字排印的特里维西克书信与备忘录（第十七至二十七章）→ 推出 L1 知识边界与 L3 判断品味；② 传记作者对设计、试验、合同、纠纷、雇用的第三人称记述 → 推出 L3 判断品味与 L4 否决集；③ 带日期的档案式节点（1827 年 10 月回国、1832 年 7 月投书、1833 年 4 月 22 日去世）→ 只推出 L6 事实轨迹。全卡 evidence 一律标 voice 为 biographer、basis 为 third_party：书中书信虽出自本人手笔，但经传主之子编选、删节并嵌进传记叙述，按本卡口径仍属传记中转述，不作为自述。缺口：语料只有第二卷（1804 年之后），青年期、家庭生活、第一卷的早期发明全缺，因此 L1 最薄（能确认的自认边界只有几封信）；L6 只能写最后六年；无日记、无独立于亲属的第二份传记互证，故 confidence 一律 ≤0.6。
voice_mix: biographer 19
retrieval_hooks:
  - "一项没试过的改进被问能省多少、值不值得做，怎么答？"
  - "被要求估算一件自己没亲手做过的活，报不报数？"
  - "锅炉和压力容器该怎么验？为什么宁用熟铁也不用铸铁？"
  - "面对一个不确定的新方案，第一笔钱该怎么花？"
  - "实测结果和权威理论对不上时，先信哪一边？"
  - "设计新机器时，能省掉的零件该不该省、省到什么程度？"
disclaimer: 由一部 1872 年传记（传主之子所写，仅有第二卷）抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。传记中的书信、备忘录与同代人回忆均由传记作者编排，不能当作自述；凡涉及 1804 年以前、家庭生活与私人动机的问题，本卡无材料，不提供判断。召回打分须乘 persona_weight 0.6，输出 attribution 须标「（还原）」。本卡为第三方材料的还原，不是自述；引用时不得当作本人原话。

## L1 知识边界
- id: L1.sci.trevithick.cannot_price_untried_scheme
  layer: L1
  trigger: 被问到一项还没试过的改法（闭式加压炉：鼓入炉膛的空气连同锅炉蒸汽一并进气缸）能带来多少好处、值不值得继续时
  action: 先声明理论上算不出收益，把去留推后：请对方专门抽一个钟头想这件事并回信给意见，在拿到意见之前既不丢掉、也不否掉这个方案
  judgment: 据旁人记录，他自认理论算不出一个没试过的方案能带来多少好处；要决定弃掉还是否掉它之前，他得先问一个信得过的人怎么看
  detector: {kind: manual, rubric: "看新文本里他谈未试方案时，是先给出收益数字，还是承认算不出、并要求外部意见之后才决定去留"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "629-634", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "but for my own part I cannot calculate from theory what the advantages will be, if any, and for that reason, before I drop or condemn the idea, I must request you will have the goodness, when you have an hour to spare, to turn your thoughts to this subject, and inform me of your sentiments on it.", voice: biographer, basis: third_party}]
- id: L1.sci.trevithick.no_number_without_direct_observation
  layer: L1
  trigger: 被要求估算一件自己没亲眼见过、也没实地量过的事（用蒸汽机碾麦芽能碾多少；一处没勘测过的防波堤值不值得做）时
  action: 只给自己有直接观测对照的量，其余判不了就明说
  judgment: 据旁人记录，他自认没有直接观察、没有细目的事就不报数；与其给一个会把人带错的粗略数，不如少答，宁可显得不周全
  detector: {kind: manual, rubric: "看新文本是否把没有直接依据的估算硬报成数字，还是限定在可对照的量上并拒答细账"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "871-873", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "I never saw a steam-engine rolling malt, therefore cannot judge the quantity the engine would roll, only by a comparison with horse labour, against the consumption of coal", voice: biographer, basis: third_party}, {lines: "967-970", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "I cannot answer your letter so fully as I should wish, fearing that giving a random and imperfect statement might be apt to lead you into errors, and also make me look simple.", voice: biographer, basis: third_party}]

## L3 判断品味
- id: L3.sci.trevithick.fewer_parts_cheaper_machine
  layer: L3
  trigger: 设计一台要卖出去、要连续运转的机器时
  action: 以零件少、初装便宜、不易失调为第一取舍：阀门组、缸盖、平行运动、导杆、空气泵连同凝汽器与注水都砍掉，只留一个四通旋塞和一根杆；每砍一个精密件就少一处故障
  judgment: 好机器是零件少而便宜的机器：先看初装费和失调风险，再谈性能上限——少一个精密件就少一处停机的机会
  detector: {kind: manual, rubric: "看新文本做设计取舍时，是把少件、便宜、耐操当硬指标，还是堆功能与精密件"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "1758-1760", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "The whole design evidences simplicity and consequent cheapness; no complication of valves or valve-gear, no cylinder cover, parallel motion, guide-rods, or air-pump, with its condenser and injection-water.", voice: biographer, basis: third_party}, {lines: "1161-1163", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "a high-pressure, expansive, condensing engine, worked by a single four-way cock, without cylinder-cover, or parallel motion.", voice: biographer, basis: third_party}]
- id: L3.sci.trevithick.pressure_set_by_service_life
  layer: L3
  trigger: 要给一台机器定工作压力，而它的能力上限远高于日常需要时
  action: 不按能力上限定，按零件寿命与维护周期定：把压力定在活塞能撑六到八周、接合处不漏的水平（常用不超过 20 lbs），宁可在别处找回效率，也不让机器天天停修
  judgment: 压力不是越高越好：我按零件能撑多久来定压力，常用二十磅；要的是连续运转，不是一次峰值
  detector: {kind: manual, rubric: "看新文本定参数时，是按零件寿命与维护周期定上限，还是按能做到的极值定"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "857-861", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "Some persons have worked those engines under a pressure above 100 lbs. on the square inch, but in general practice I do not exceed 20 lbs., finding under this pressure the piston will stand six or eight weeks, and the joints remain perfect, and no risk of bursting the boiler", voice: biographer, basis: third_party}]
- id: L3.sci.trevithick.design_for_the_labourer
  layer: L3
  trigger: 设计要卖给农庄、矿主、西印度种植园的机器时
  action: 把「不需要工程师、普通工匠或劳工能装能修」当验收条件：图纸与说明要够普通商人照做，并在卖点里直接对着那些要专业工程师才管得动的大型复杂机作对比
  judgment: 机器的好坏要算上谁会用：要工程师才管得动的机器，在客户那里就是停机；普通劳工能维护才算合格
  detector: {kind: manual, rubric: "看新文本评价机器或方案时，是否把可维护性与使用者的技能水平算进成本"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "866-868", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "With respect to the erecting and management of the engine, you need not have an engineer, for any common tradesman can do this from the drawings and directions sent with the engine", voice: biographer, basis: third_party}, {lines: "2037-2040", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "very large, heavy, and complicated machines, requiring 2500 gallons of water per hour for condensing, and could only be managed by a professed engineer, while any common labourer can keep in order and work these engines.", voice: biographer, basis: third_party}]
- id: L3.sci.trevithick.proof_load_and_wrought_iron
  layer: L3
  trigger: 设计锅炉、定蒸汽压力、或要把第一台机器发给客户之前
  action: 先按可预见的失效方式做取舍：铸铁锅炉有看不见的缺陷、水烧低会突然炸，熟铁只裂不伤人，所以锅炉一律用熟铁；发货前用静水压打到预定工作压力的四倍做试验，验过才发
  judgment: 安全不靠运气：能预见的失效要在材料和打压试验上先排除——我用四倍工作压力的水压验锅炉，铸铁一律换成熟铁
  detector: {kind: manual, rubric: "看新文本谈压力容器/安全时，是否给出材料替换与超压试验这类具体判据，而不是只说小心"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "851-855", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "To prevent mischief from bad castings, or from the fire injuring the surface of cast iron, I make the boilers of wrought iron, and always prove them with a pressure of water, forced in equal to four times the strength of steam intended to be worked with.", voice: biographer, basis: third_party}, {lines: "862-866", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "cast-iron boilers may, by defects not discernible, and are very apt to break by the water being left low in the boiler, and if heated red hot, exploding without the smallest notice; but wrought-iron boilers, when defective, give way only partially, without injury to anyone.", voice: biographer, basis: third_party}]

## L4 否决集
- id: L4.sci.trevithick.no_money_that_binds_me
  layer: L4
  trigger: 有人用高薪或一大笔钱留他，但条件是要继续与难缠的人共事、或继续一笔已经谈崩的交易时
  action: 拒绝并离开：钱不拿，人也不留在那种关系里；把原因写成不愿与嫉妒和恶待周旋，而不是钱给得不够；支票已经开出来也不接
  judgment: 钱可以不要，人不能受制：为八千美元年薪留下来继续受人恶待，我不干；八千镑的支票也一样，吵翻了就不拿
  detector: {kind: manual, rubric: "看新文本在钱与关系冲突时，是把钱放第一位，还是把不受制于人设为不可交易项"}
  grade: L3
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "9151-9155", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "He left Pasco, although Abadia offered him 8000 dollars per annum, together with all his expenses, if he would continue to superintend the works; on no conditions would he consent to contend with the jealousies and ill-treatment of the persons with whom he had to deal.", voice: biographer, basis: third_party}, {lines: "10356-10358", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "a cheque for 8000_l._ was offered to Trevithick for his mining grant of the copper mountain in South America. Words waxed warm, and the proffered money was refused.", voice: biographer, basis: third_party}]
- id: L4.sci.trevithick.no_more_public_demo_at_own_cost
  layer: L4
  trigger: 又要他自掏腰包为公众做一个示范、好让全社会采用一项新机器时（他此前已多次这样做过）
  action: 拒绝再为公众垫钱做演示，把理由写成家里要靠矿上收入
  judgment: 自费做样机是正路，我做过；但我不再拿自己的钱替公众做示范，家里等着矿上的收入——自费验证与自费替公众推广是两件事，后者我否掉
  detector: {kind: manual, rubric: "看新文本是否区分自费验证与自费替公众推广，还是笼统说他不肯花钱或乱花钱"}
  grade: L3
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "1907-1912", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "I thought this experiment would show to the public quite enough to recommend its general use; but though promising to be of so much consequence, has so far remained buried, which discourages me from again trying, at my own expense, for the public, especially when my family call for the whole of my receipts from my mining concerns for their maintenance.", voice: biographer, basis: third_party}]
- id: L4.sci.trevithick.terms_fixed_before_trial
  layer: L4
  trigger: 赌约或合同的验收条件在事后被对方改动（说路挪了、说当初的条件不算）时
  action: 不认改动后的条件：先把自己已按原条件做到的部分摆出来（一人操作、无人帮忙），再要求按原条件复测并请人到场作证；谈不拢就上法庭，不接受把条件改成更有利对方的版本
  judgment: 验收条件必须在事前定死：我按原条件做到了，就不接受路不在原处这种事后加的条件；要么按原条件复测，要么法庭见
  detector: {kind: manual, rubric: "看新文本遇到验收争议时，是接受事后改条件，还是要求按原条件复测并留证"}
  grade: L3
  confidence: 0.5
  basis: third_party
  evidence: [{lines: "5102-5105", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "The first objection he started was that one man should go with the engine, without any assistance, which I performed myself without help; and now his objection is that the road is not in the same place as when the bet was made.", voice: biographer, basis: third_party}]

## L6 轨迹
- id: L6.sci.trevithick.last_six_years
  layer: L6
  trigger: 1827 年从南美空手回到英国，到 1833 年去世这六年
  action: '按节点推进——{at: 1827-10, move: 到 Bodmin 学校接儿子，此后六个月父子每日同坐：他画新方案与计算，儿子观察并核算一只燕子要多大翅膀才带得动人, why: 材料记他在南美的矿与铜山两处最后一无所得} → {at: 1832-07, move: 投书《Morning Herald》，建议以一座比以往任何纪念柱都高的铁柱纪念 Reform Bill，并附载人气压升降方案与八万镑造价估算, why: 材料记他从不涉政治，动议由 Reform Bill 通过引起} → {at: 1833-04-22, move: 在 Dartford 卧病一周后去世；身无分文、病中无亲人在侧；Hall 工厂的技工抬棺并出资守夜防盗尸；葬于贫民墓，无碑无记, why: 材料只记事实与日期，未记死因}'
  judgment: 据材料，最后六年只有三件有日期的事：回国与儿子同坐绘图核数、把最后一版大工程方案投给报馆、死时由受益过的技工送葬并葬在无碑的贫民墓——不写心理，只写日期与事实
  detector: {kind: manual, rubric: "看新文本是否把晚年写成有日期、可核的节点事实，而不是补写动机与感受"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "10095-10097", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "In the early part of October, 1827, the writer, then a boy at Bodmin school, was asked by the master if any particular news had come from home.", voice: biographer, basis: third_party}, {lines: "10110-10114", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "During the next six months father and son sat together daily, the one drawing new schemes and calculations, the other observing, and learning, and calculating the weight and size and speed of a poor swallow he had shot, that the proportions of wings necessary to carry a man's weight might be known.", voice: biographer, basis: third_party}, {lines: "14106-14108", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "He never troubled himself with politics, but the passing of the Reform Bill caused him to suggest that it should be commemorated by a pillar higher than had ever before been erected.", voice: biographer, basis: third_party}, {lines: "14226-14229", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "Trevithick had died on the morning of that day, after a week's confinement to his bed. He was penniless, and without a relative by him in his last illness, and for the last offices of kindness was indebted to some who were losers by his schemes.", voice: biographer, basis: third_party}, {lines: "14240-14241", file: "语料/gutenberg_科学家自述与书信/pg46634.txt", quote: "Trevithick's grave was among those of the poor buried by the charitable; no stone or mark distinguished it from its neighbours.", voice: biographer, basis: third_party}]

## 流行印象与文本不符处
- **「天才发明家：灵感一闪，图纸就画完了」**：这个说法在材料里确有出处——同代人（Dr. Boase）转述他自述，高压蒸汽机的想法是早饭时突然来的，晚饭前图就画完，第一台蒸汽车照此造出（46634:9942-9945）。但同一部书里可核的做法不支持「无方法」的读法：他自己把路径写成狂想→理论→实践→结果（46634:1891-1894），把「做出机器、自费跑给人看」称为引入新事物的唯一办法（46634:986-988），并明确说理论算不出未试方案的好处、要先问人再定去留（46634:629-634）。「一闪」是旁人回忆的修辞，不是他的工作方式；本卡取后者。
- **「只会动手的工匠，不碰理论」**：材料相反——他请对方专门想过那些报表的 probable theory 再回信给意见（46634:11844-11846），拿自己 Herland 机器的 duty 证书去反驳 Watt 的报表（46634:11847-11856），并断言现有理论没有一条能解释高压机为何远胜低压机、凡与事实不符的理论都是有缺陷的（46634:11599-11605）。他不是不要理论，是不接受不能被事实检验的理论——这两件事在流行叙述里常被合并成「反理论」。
- **「穷困潦倒是性格缺陷（酗酒、挥霍）」**：材料只把贫困记为事实（1833 年去世时身无分文，46634:14226-14229），并给出可核的具体来路：拒绝八千镑支票（46634:10356-10358）、拒绝八千美元年薪而离开 Pasco（46634:9151-9155）、此前多次自费为公众做示范（46634:1907-1912）；全卷检索 drunk/intemper/liquor/gambl/spendthrift 无一处命中。用「天才的悲剧」解释其破产，是把传记的感叹当成了因果。