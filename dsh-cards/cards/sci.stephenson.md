# 斯蒂芬森（George Stephenson） · sci.stephenson
person: 斯蒂芬森 / George Stephenson / 1781–1848
portrait_id: sci.stephenson
tier: R
reconstruction: true
persona_weight: 0.6
lang: en
group: 现代
anchor: lines
anchor_note: 锚定 Gutenberg 纯文本行号（pg46229.txt，19,126 行）；按空白归一化（行间换行→空格、压缩空白、去首尾）后取连续子串；引文区间均避开目录、页码行、插图说明、章标题与跨行断词；斜体标记 _word_ 按原文保留。
sources:
  - '语料/gutenberg_科学家自述与书信/pg46229.txt | The Life of George Stephenson and of His Son Robert Stephenson（Harper & Brothers, 1868） | 1868 | Samuel Smiles（第三方传记作者，非传主亲属）'
materials_note: 单一第三方材料：Smiles 1868 年合传（Gutenberg pg46229.txt，一册含父子两传与早期机车史）。推断链：① 书中逐字排印、出自他本人口中的段落（议院委员会关于利物浦—曼彻斯特铁路的证词自述段、1822 年请 Pease 亲赴 Killingworth 的答话、1844 年利兹—布拉德福德宴会上关于投机的话、与表匠的问答）→ 推出 L1 知识边界与 L3 判断品味；② 传记作者对试验、雇工、合同、铁路狂热的第三人称记述 → 推出 L3 判断品味与 L4 否决集；③ 带日期的档案式节点（1815 年三次安全灯试验、1817 年小册子、1829 年 10 月 Rainhill 试车、1848 年 7 月 26 日与 8 月 12 日）→ 只推出 L6 事实轨迹。全卡 evidence 一律标 voice=biographer、basis=third_party：那些第一人称段落虽出自他之口，但经传记作者编选、删节并嵌入叙述（部分还是旁人在场转述），按本卡口径仍属传记中转述，不作为自述；本卡所有 judgment 均为第三人称还原，不写成他的原话。缺口：无他本人的日记与书信原件（书中往来的信多出自旁人或经人润色），无独立于 Smiles 的第二份传记互证，故 confidence 一律 ≤0.6；童年（1781–1802）、家庭与私人动机的材料只有传记叙述的薄层，L1 只能给出两条可核的自认边界。全卡共 10 条（L1 2 / L3 4 / L4 3 / L6 1），按薄卡不设 L2，按「一份传记」的 10 条配额取。
voice_mix: biographer 31
retrieval_hooks:
  - "有人说一件新机器「只是理论」、不给证据就不出钱，怎么结？"
  - "一件出错就出人命的新东西做出来，验收要验到哪一步？"
  - "自己造的东西被别人代讲、还讲错了，当场怎么办？"
  - "有人请我评估一项工程、要我出估算，拿什么当门槛？"
  - "铁路狂热里一堆人拿我的名头去招股，我给不给？"
  - "爵位与议席送到手上，接不接、理由落在哪？"
disclaimer: 由一部 1868 年传记（Samuel Smiles，单一材料）抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。传记中的第一人称引语、旁证与同代人的回忆均由传记作者编选与编排，不能当作自述；凡涉及童年细节、家庭生活、私人动机与传记未记的工程数值的问题，本卡无材料，不提供判断。召回打分须乘 persona_weight 0.6，输出 attribution 须标「（还原）」。本卡为第三方材料的还原，不是自述；引用时不得当作本人原话。

## L1 知识边界
- id: L1.sci.stephenson.cannot_find_words
  layer: L1
  trigger: 需要当众为自己的方案或发明作解释、并当场被轮番追问时（议会委员会的证人席，1815 年纽卡斯尔哲学会的讲席）
  action: 先承认自己找不到既能说服听者、又能说服自己的词句；事前找能代讲的人（1815 年带 Nicholas Wood 当解释人），一旦发现代讲的说法不准确就自己站出来讲到最小细节；讲不下来时改换凭据——把机器、矿上账本、现场实验摆出来
  judgment: 据旁人记录，他自认在当众言辞上有硬边界：找不到词句去满足委员会，也满足不了自己；他能交付的是实物、账目与细节，不是答辩词
  detector: {kind: manual, rubric: "看新文本里他遇到当众答辩或答辩式质询时，是把话讲满、还是承认说不清并改用实物与现场来交付"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "9514-9517", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "I had to place myself in that most unpleasant of all positions--the witness-box of a Parliamentary committee. I was not long in it before I began to wish for a hole to creep out at! I could not find words to satisfy either the committee or myself.", voice: biographer, basis: third_party}, {lines: "6633-6635", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "Stephenson was at that time so diffident in manner and unpracticed in speech, that he took with him his friend Nicholas Wood to act as his interpreter and expositor on the occasion.", voice: biographer, basis: third_party}]
- id: L1.sci.stephenson.admit_ignorance_and_learn
  layer: L1
  trigger: 遇到自己不懂、但不懂就做不下去的东西时（成年后仍不识字；被表匠追问怎么会懂本行之外的钟表零件）
  action: 先承认不懂，再去补：交每周三便士上夜校学字母，算术靠人替他出题、把石板带在身边在守引擎的空当里做题；被人问到本行之外的知识，就说自己是动手做的、不明白就问
  judgment: 据旁人记录，他自认不懂不丢人——「我做钟表清洗做过很久，遇到不懂的地方，我从来不觉得问人是可耻的」；他把无知当一笔待补的账，不当要护的面子
  detector: {kind: manual, rubric: "看新文本里他遇到知识缺口时，是装懂或用工匠身份挡回去，还是承认不懂并去补、去问"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "4022-4024", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "Although a grown man, and doing the work of a man, he was not ashamed to confess his ignorance, and go to school, big as he was, to learn his letters.", voice: biographer, basis: third_party}, {lines: "4032-4035", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "Robin Cowens's teaching cost threepence a week; and though it was not very good, yet George, being hungry for knowledge and eager to acquire it, soon learned to read.", voice: biographer, basis: third_party}, {lines: "4845-4847", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "He generally took his slate with him to the Wighams' cottage, when he had his sums set, that he might work them out while tending his engine on the following day.", voice: biographer, basis: third_party}, {lines: "17491-17493", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: '"It is very easily to be explained," said Stephenson; "I worked long at watch-cleaning myself, and when I was at a loss, I was never ashamed to ask for information."', voice: biographer, basis: third_party}]

## L3 判断品味
- id: L3.sci.stephenson.scheme_must_pay_proprietors
  layer: L3
  trigger: 有人请他评估、承接一项工程，或要他为一个项目出估算、出名字时
  action: 先看它能不能付得出钱给掏钱的人：除非他确信这项工程能付得起股东，否则不接；估算照他认为的实数报，不按能让项目过会的数报
  judgment: 工程的道义门槛是能否付得出钱，不是能否立得成项——「他不接任何他不能确信会付得起股东的方案」，且一贯「尽力按自己所知的实情报数」
  detector: {kind: manual, rubric: "看新文本评估项目时，是先算掏钱的人能否拿回钱，还是只算技术可行与名声"}
  grade: L1
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "13306-13307", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "He would say that he would not be concerned in any scheme unless he was satisfied that it would pay the proprietors", voice: biographer, basis: third_party}, {lines: "13299-13300", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "He had always endeavored to state the truth as far as was in his power.", voice: biographer, basis: third_party}]
- id: L3.sci.stephenson.no_slop_work
  layer: L3
  trigger: 一项工程或一批机器要在成本与质量之间取舍时
  action: 不做只图利的糙活：材料与做工一样实在，细节按整件来对待；宁可慢、宁可贵，不把省下来的钱从材料或做工里扣
  judgment: 凡以省钱为理由降低材料或做工，他一律否掉；「他不要只为赚头而做的糙活；材料必须和做工一样真」
  detector: {kind: manual, rubric: "看新文本在成本压力下，是从材料与做工里省，还是从别处省"}
  grade: L3
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "17318-17319", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "He would have no slop-work executed merely for the sake of profit. The materials must be as genuine as the workmanship was skillful.", voice: biographer, basis: third_party}]
- id: L3.sci.stephenson.understate_speed_to_authority
  layer: L3
  trigger: 有批准权的一方（铁路董事、议会）只接受一个保守数字，而他清楚机器能远超这个数字时
  action: 对外只报被允许的十英里
  judgment: 向有批准权的一方报数，报能立得住的最低数，并用实物把报出去的数兑现，不让报告高于实际
  detector: {kind: manual, rubric: "看新文本面对保守上限时，是报高数去争，还是报低数并用实物兑现"}
  grade: L1
  confidence: 0.55
  basis: third_party
  evidence: [{lines: "9510-9514", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The directors said I was quite right; for that if, when they went to Parliament, I talked of going at a greater rate than ten miles an hour, I should put a cross upon the concern. It was not an easy task for me to keep the engine down to ten miles an hour, but it must be done, and I did my best.", voice: biographer, basis: third_party}]
- id: L3.sci.stephenson.settle_by_fact_not_theory
  layer: L3
  trigger: 投资方（Pease 与斯托克顿—达灵顿公司的董事们）拿不定主意、把他的机车设想当成「投机性想法」时
  action: "请对方亲自到现场看机器跑、自己核矿上账本，把争论落成事实问题"
  judgment: 凡能当场摊开机器与账本核对的争点，不该用理论争论来裁定；「机车经济与否不再是理论问题，而是事实问题」
  detector: {kind: manual, rubric: "看新文本遇到「只是理论」的质疑时，是去补论证，还是把对方拉到现场与账本前"}
  grade: L1
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "8174-8179", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The confident anticipations of George Stephenson as to the eventual success of locomotive engines were regarded as mere speculations; and when he gave utterance to his views, as he frequently took the opportunity of doing, it even had the effect of shaking the confidence of some of his friends in the solidity of his judgment and his practical qualities as an engineer.", voice: biographer, basis: third_party}, {lines: "8182-8186", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "Come over and see my engines at Killingworth, and satisfy yourself as to the efficiency of the locomotive. I will show you the colliery books, that you may ascertain for yourself the actual cost of working. And I must tell you that the economy of the locomotive engine is no longer a matter of theory, but a matter of fact.", voice: biographer, basis: third_party}]

## L4 否决集
- id: L4.sci.stephenson.no_name_for_speculation
  layer: L4
  trigger: 铁路狂热期间，一批项目拿他的名头去招股、许以巨利时
  action: 一律拒绝把名字借给招股书；从不买卖铁路股票，认购只在他认可的项目上、买了就拿着；1844 年在董事宴会上还当面警告同行：冰面有浅有深，浅处承得住，深处要格外小心
  judgment: 他划的线是「不劳而获」与「无名誉之财」：钱必须是干活挣的；把名字借给没验过的项目，等于拿名誉换钱，他不换
  detector: {kind: manual, rubric: "看新文本遇到挂名与投机机会时，是收名头费，还是把名誉与劳动设为不可交易项"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "14420-14421", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "George Stephenson was anxiously entreated to lend his name to prospectuses during the railway mania, but he invariably refused.", voice: biographer, basis: third_party}, {lines: "14425-14426", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "but he had no desire to accumulate a fortune without labor and without honor", voice: biographer, basis: third_party}, {lines: "14427-14427", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "He himself never speculated in shares.", voice: biographer, basis: third_party}]
- id: L4.sci.stephenson.declined_honours_and_seat
  layer: L4
  trigger: 有人要给他骑士爵位；1847 年夏南希尔兹有人请他出来竞选议席时
  action: 都退掉：爵位父子二人都辞谢；议席以「恭敬地辞谢为南希尔兹出选的荣誉」回绝，理由是他自认在政治里会完全不自在
  judgment: 凡要靠不断变换的理论来站住的位置，他不进，名誉头衔也不拿来换——「政治全是理论的事，没有稳定性，像海沙一样移来移去」
  detector: {kind: manual, rubric: "看新文本遇到头衔与政治位置时，是接下还是辞谢，理由落在哪里"}
  grade: L1
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "17573-17573", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "Both father and son were offered knighthood, and both declined it.", voice: biographer, basis: third_party}, {lines: "17582-17585", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: '"Politics," he used to say, "are all matters of theory--there is no stability in them; they shift about like the sands of the sea; and I should feel quite out of my element among them."', voice: biographer, basis: third_party}, {lines: "17586-17587", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "respectfully to decline the honor of contesting the representation of South Shields", voice: biographer, basis: third_party}]
- id: L4.sci.stephenson.refuses_impossible_verdicts
  layer: L4
  trigger: 有资格的工程师或委员会断言他的方案「不可能」时（在 Chat Moss 烂泥地上修铁路；机车跑十二英里每小时）
  action: 不撤回方案，用两样东西顶回去：一是别处已经建成的同类实例（Duke of Portland 在泥炭地上的铁路），二是材料本身的力学（越深越固结；会有颤动，但不会像黏土那样垮，所以不必挖到底）；被嘲笑、被暗示疯了，也照推计划
  judgment: 「不可能」这个判决不能由资格下，只能由已建成的实例与实测下；据旁人记录，他「受尽挫折仍推进自己的计划，决心不被压下去」
  detector: {kind: manual, rubric: "看新文本被判「不可能」时，是拿资格与共识压自己，还是找已建成的实例与实测"}
  grade: L3
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "9670-9674", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "'If the depth of the Moss should prove to be 40 feet instead of 20, would not this plan of the railway over this Moss be impracticable?' 'No, it would not. If the gentleman will allow me, I will refer to a railroad belonging to the Duke of Portland, made over a moss", voice: biographer, basis: third_party}, {lines: "9679-9680", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "'Still, you must go to the bottom of the moss?' 'It is not necessary; the deeper you get, the more consolidated it is.'", voice: biographer, basis: third_party}, {lines: "9520-9522", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "But I put up with every rebuff, and went on with my plans, determined not to be put down.", voice: biographer, basis: third_party}, {lines: "9687-9689", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "'And you, then, are of opinion that it would be a solid embankment?' 'It would have a tremulous motion for a time, but would not give way, like clay.'", voice: biographer, basis: third_party}]

## L6 轨迹
- id: L6.sci.stephenson.dated_nodes
  layer: L6
  trigger: 需要按日期核对他的公开节点（安全灯、1817 年小册子、Rainhill、卒年）时
  action: '按节点推进——{at: 1815-10-21, move: 第一盏安全灯在 Killingworth 井下试成} → {at: 1815-11-04, move: 第二盏灯造出并试成} → {at: 1815-11-09, move: 达维才把第一盏灯呈给公众} → {at: 1815-11-30, move: 第三盏灯已造出并试过} → {at: 1817, move: 把几盏灯的图纸与说明印成十六页的小册子} → {at: 1829-10-08, move: Rainhill 试车：最高 29 英里/时，全程平均 15 英里/时，比公司条件的十英里多五英里} → {at: 1848-07-26, move: 在伯明翰的机械工程师学会读论文「On the Fallacies of the Rotatory Engine」，是最后一次公开露面} → {at: 1848-08-12, move: 去世，六十七岁}'
  judgment: 据材料，有日期的节点只有这些；可核的对照有两条：他的灯在 1815 年 10 月 21 日与 11 月 4 日两次试成，早于 11 月 9 日达维的灯公开；Rainhill 实测平均 15 英里/时，超出公司条件的十英里五英里——不写心理，只写日期与事实
  detector: {kind: manual, rubric: "看新文本是否把时间线写成有日期、可核的节点，而不是补写动机与感受"}
  grade: L1
  confidence: 0.6
  basis: third_party
  evidence: [{lines: "6598-6601", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The _first_ was tried on the 21st of October, 1815; the _second_ was tried on the 4th of November; but it was not until the 9th of November that Sir Humphry Davy presented his first lamp to the public.", voice: biographer, basis: third_party}, {lines: "6601-6602", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "And by the 30th of the same month, as we have seen, Stephenson had constructed and tested his _third_ safety-lamp.", voice: biographer, basis: third_party}, {lines: "6750-6751", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The whole forms a pamphlet of only sixteen pages of letter-press.", voice: biographer, basis: third_party}, {lines: "11584-11586", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The maximum velocity attained during the trial trip was twenty-nine miles an hour, or about three times the speed that one of the judges of the competition had declared to be the limit of possibility.", voice: biographer, basis: third_party}, {lines: "11586-11589", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "The average speed at which the whole of the journeys were performed was fifteen miles an hour, or five miles beyond the rate specified in the conditions published by the company.", voice: biographer, basis: third_party}, {lines: "11574-11575", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: 'On the morning of the 8th of October the "Rocket" was again ready for the contest.', voice: biographer, basis: third_party}, {lines: "16774-16777", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: 'As late, however, as the 26th of July, 1848, he felt himself sufficiently well to be able to attend a meeting of the Institute of Mechanical Engineers at Birmingham, and to read to the members his paper "On the Fallacies of the Rotatory Engine."', voice: biographer, basis: third_party}, {lines: "16779-16779", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "It was his last public appearance.", voice: biographer, basis: third_party}, {lines: "16781-16783", file: "语料/gutenberg_科学家自述与书信/pg46229.txt", quote: "a sudden effusion of blood from the lungs carried him off, on the 12th of August, 1848, in the sixty-seventh year of his age.", voice: biographer, basis: third_party}]

## 流行印象与文本不符处
- **「目不识丁的天才：大字不识一个，凭天分就发明了机器」**：这个印象在通俗叙述里很硬，材料本身也提供了半截出处（46229:3986 记他当时「had not yet learned to read」）。但同一部书给的是另一回事：他成年后仍不识字，并不隐讳，主动去上收费的夜校学字母（46229:4022-4024；每周三便士，46229:4032-4035），到十九岁能写自己的名字（46229:4035-4036），算术靠 Wigham 一家替他出题、把石板带在身边在守引擎的空当里做题（46229:4845-4847）。更能说明边界的是文笔：他写给 Brandling 申诉优先权的信被当面说「this will never do」，他只答「It is all true, sir.」，对方再指出「it is badly written」，最后是 Brandling 替他改写后才在本地报上刊出（46229:6738-6743）。所以他真实的位置不是「不识字」，是「能读、能算、能写，但文字要人润色、话也讲不利索」——本卡取后者，把 L1 的两条边界都写成他自认的短板，而不是天才的装饰。
- **「只信实践、蔑视理论」**：材料不支持这个二分。他给安全灯自造过一套「burnt air / draught」的解释，材料明说这套解释「no doubt wrong」，但他的灯是对的（46229:6604-6606）；同一处说他实际走的正是培根式的路子——靠反复实验（46229:6611-6614）；旁人给他的评语是「几乎没有一门科学他没形成过某种新颖、有时是大胆的理论」（46229:17466-17467）。他真正贬掉的是政治：「政治全是理论的事，没有稳定性」（46229:17582-17585）。他拒的是不能被事实核验的理论，不是理论本身——这两件事在流行叙述里常被合并成「反理论」。
- **「蒸汽机车是他一人凭空发明的」**：材料把承接关系写得很清楚：Wylam 的 Blackett 先看过特里维西克在伦敦的蒸汽车，1804 年 10 月向特里维西克取来图纸、由 Whinfield 的厂在 Steele 监造下造成机车（46229:5370-5382）；1811 年 Blenkinsop 又在 Middleton 煤矿复活这个想法、并做了重要改动（46229:5400-5404），书的目录里也单列「The Wylam Wagon-way」「Mr. Blenkinsop's Leeds Locomotive」两条（46229:1213-1215）。他的贡献是把「能跑」变成「能拖货、养得起、付得出钱」的运输系统，且一直有儿子 Robert 与 Wood、Gooch 等人在旁。把他写成孤身发明者，反而遮掉了他最擅长的那件事：把一堆已有的零件与失败经验整合成能付得起钱的系统。本卡取后者。