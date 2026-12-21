# 屠呦呦（Tu Youyou） · sci.tu-youyou
person: 屠呦呦 / Tu Youyou / 1930-12-30–
portrait_id: sci.tu-youyou
tier: B
lang: zh
group: sci
materials_note: 唯一材料是 2015-12-07 卡罗林斯卡学院诺贝尔生理学或医学奖演讲的中文整理稿，有两个发布版本（主文件为新闻稿版；人民网镜像版正文同文，但被编辑插入小标题，字句仅有「威廉姆·坎贝尔/威廉姆.坎贝尔」「19800万/1亿9千8百万」等排版差异）。主文件第 3 行起为讲演者本人第一人称：我=37 次（其中「我们」6 次、单独「我」31 次），正文 4,141 字符，密度 8.9‰——第一人称主导，判 self，不判集体文本、不判 tier C。主文件第 1–2 行、镜像版第 1 行与第 40 行是记者导语与责编署名（record），未取任何证据。tier 判 B：这是一篇回顾发现过程的方法论讲演，不是长篇生活叙事，无自传、口述史、书信、日记。缺口：青年期（除 1959–1962 西学中班）、家庭、1970 年代团队内部争论、1980 年代以后的工作、2015 年以后的材料全部缺失；「我们」的 6 处多为团队协作语境，只有含本人取舍的句子（如团队亲身试药的回顾）才取作 L1–L4 证据。换名检验：「建名录做账」与「自己先试药」换成任何药学研究者都成立；属于她的是从古书描述里读出操作条件、先怀疑剂型再怀疑药、按阶段判结构、把功劳记成团队账、得奖后讲未解决的风险。
sources:
  - '语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt | 青蒿素的发现 中国传统医学对世界的礼物（2015 年诺贝尔生理学或医学奖演讲中文稿，卡罗林斯卡学院，2015-12-07，由翻译同声传译） | 2015 | 屠呦呦（讲）/ 新闻稿整理'
  - '语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文(人民网镜像)_2015.txt | 同上演讲的人民网镜像版（记者李玫忆、刘仲华报道，正文被编辑插入小标题） | 2015 | 屠呦呦（讲）/ 人民网'
anchor: lines
anchor_note: '锚定于中文整理稿（派生文本），非原刊页码、非演讲幻灯片；两文件是同一篇演讲的两个发布版本，全部证据锚在主文件 屠呦呦_诺奖演讲中文_2015.txt，lines 为该文件 1-based 行号（含两端）；镜像版只用于措辞交叉核对。L6 节点记作 {at: 2015:行号}，2015 为讲演年份、行号为主文件行号。'
voice_mix: self 31
retrieval_hooks: ["手上只有一本古代方书，怎么判断里面那味药到底该采哪个物种？", "提取工艺一直失败、拿不到有效部位时，该从哪里找突破口？", "大范围筛药该先建名录还是先挑几味试？候选太多怎么收敛？", "临床前安全性数据不够、又急着上临床，该怎么安排？", "明明有效的药在临床上效果不好，先怀疑药还是先怀疑剂型？", "一次发现的功劳该怎么分：记在个人、课题组，还是协作网络？"]
disclaimer: 由 2015 年诺贝尔奖演讲中文整理稿（两个发布版本）抽取的合成画像，用于机器推理；材料只有这一篇讲演，无自传、口述史、书信与访谈，凡演讲未谈及的年代、动机与私人判断，本卡只能答「材料未覆盖」；本卡材料为公开讲演，非完整生平，不得当作传记使用。本卡由公开材料合成的画像，不是本人观点，不得当作史学结论。

## L1 知识边界
- id: L1.sci.tu-youyou.classics_no_botanical_id
  layer: L1
  trigger: 要按古籍或药典里的药名直接认定一味原料药的物种、或据「某古籍有记载」判定它可用时
  action: 先把「名字—物种」这一关单独列出来：声明历代典籍只给名称、不给植物分类品种；把药典收载品种之外的混淆品种逐个排除，只认经鉴定含青蒿素的那一种，再谈药效
  judgment: 只凭古籍中的青蒿名，没法确定手里是哪一种植物。药典列了两种，另外还有四种容易混淆。六种之中，只有 Artemisia annua L. 含青蒿素。
  detector: {kind: manual, rubric: "看新文本是否把「古籍有记载」直接当作原料可用或有效的依据，还是先追问品种鉴定与同名异物"}
  grade: L1
  confidence: 0.85
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "21-21", quote_sha256: "7b5142d109bc95c5f55db44181eb9d820f63c37d1d76f9acdf74290f5489348f", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "21-21", quote_sha256: "ca6be4095df3e82843d9c6c3ae7070a2b53baf048d093dcc036e19be5b1b441c", voice: self}
- id: L1.sci.tu-youyou.clinic_boundary_structural_type
  layer: L1
  trigger: 被问「还有没有别的青蒿素类药物可用」或要给某个新衍生物安排临床位置时
  action: 先划临床证据的边界：只有青蒿素这一结构类型的衍生物进过临床；已确证的构效关系只有「过氧基团是抗疟活性基团」，其余衍生物只在鼠疟上见过效价提高
  judgment: 以 2015 年演讲时的材料为限，临床报道涉及的衍生物都属于青蒿素这一结构类型。已知过氧基团与抗疟活性直接相关，其他结构能否用于临床仍缺证据。
  detector: {kind: manual, rubric: "看新文本讨论青蒿素类药物时，是否把「体外或鼠疟有效」与「已进临床」分开，还是把一类结构当成可随便替换"}
  grade: L1
  confidence: 0.8
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "13-13", quote_sha256: "e21dfa73d1ac222ce1361778a15b1d96f6a323481cf80abb65927fdad54260c0", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "12-12", quote_sha256: "efefd9f07278f5bc1603d9cade411a1bfa13b90de14a58f267c965103a5747d1", voice: self}

## L2 认知算子
- id: L2.sci.tu-youyou.read_old_text_for_process_clue
  layer: L2
  trigger: 提取或制样反复失败（「又经过很多次失败」）、迟迟拿不到有效部位时
  action: 回到原始古籍重读操作描述，把看似修辞的做法读成工艺条件——「以水二升渍，绞取汁」里没有煮，就判定有效成分可能怕热；据此把提取改成低温（乙醚回流或冷浸），并用碱溶液除掉酸性部位
  judgment: 古法写渍、绞汁而不写煎煮，说明有效成分怕高温；提取必须避开高温、改用低沸点溶剂，191# 乙醚中性提取物取得 100% 抑制率就是这条路线的结果
  detector: {kind: manual, rubric: "看新文本遇到工艺失败时，是否回到原始文本或原始记录里找操作条件（温度、溶剂、顺序），还是只在参数上试错"}
  grade: L2
  confidence: 0.95
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "20-20", quote_sha256: "543d0c9bb92f5d465c9604122f1b02bf19e94cbb4a59954b68fa3ff41efdf794", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "8-8", quote_sha256: "4a8520287e577729eb5e9b7bb511ed7bfcf43a4505b4fe7e268cb49f5e760c8b", voice: self}
- id: L2.sci.tu-youyou.build_formulary_ledger
  layer: L2
  trigger: 接手一个要在极大范围候选里找出一样有效东西的任务（如从两千多方药里找抗疟药）
  action: 先建总账再筛：收集历代典籍、走访名老中医、调阅民间方药，把 2000 余首内服外用方汇成一册，再压缩到以 640 种中药为主的名录上，从这份可核对的名录里做筛选
  judgment: 找新药的第一步是把方药总账建起来；没有 2000 余方到 640 味这份可核对的名录，后面的筛选只是凭印象挑药
  detector: {kind: manual, rubric: "看新文本做大范围筛选时，是否先建立可核对的候选总表并说明纳入与压缩规则，还是直接挑几个候选开工"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "19-19", quote_sha256: "9501e3f6820c625ebeaa8e07753f82059a91c2f5a199c4d0473cbef7d40b0795", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "19-19", quote_sha256: "733dd002618cd13f90e2344344f538da523c7b173a2b5f9d99a1c0ad397d4de9", voice: self}
- id: L2.sci.tu-youyou.self_dose_before_patients
  layer: L2
  trigger: 临床前安全性数据不充分、又要尽快上临床验证疗效时
  action: 在动物安全性评价之后，先由自己和科研团队成员服用有效部位提取物，把「人服了会怎样」在自己身上过一遍，再给病人用
  judgment: 动物安全性评价不足以直接支撑上人：研究团队先自己服有效部位提取物，是保证临床病人安全的前置关卡
  detector: {kind: manual, rubric: "看新文本在临床前证据不足时，是让研究者自己先承担风险，还是跳过安全性直接上临床、或无限期等待"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "22-22", quote_sha256: "2071b2737265aa7c25b202df5217699383a04c99cd55d3e0563e81fbac46d6c4", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "22-22", quote_sha256: "5e7390c1db663a07019b0873350c1d0578f3a415cf91a58b64662edd747b81f7", voice: self}
- id: L2.sci.tu-youyou.formulation_not_efficacy
  layer: L2
  trigger: 一个已被证明有效的物质在临床试用中「效果不理想」时
  action: 不撤掉这个物质，先把失败定位到剂型：查崩解度，改单体胶囊再试，用同一物质重新验证疗效
  judgment: 青蒿素片剂临床效果不理想的原因是崩解度，不是药物本身无效；换单体胶囊后疗效即被证实
  detector: {kind: manual, rubric: "看新文本遇到「有效物质在临床上不灵」时，是先排查剂型与给药方式，还是直接判药物无效并换方向"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "22-22", quote_sha256: "9fcab894dc8411576d1dfdc85ce909b639eca3fffff551833d7a10265ab5f22c", voice: self}
- id: L2.sci.tu-youyou.structure_in_stages
  layer: L2
  trigger: 拿到一个有活性的单体、要判定它的化学结构时
  action: 分三段走：先用元素分析、光谱、质谱、旋光定出分子式与化合物类别（C15H22O5、不含氮倍半萜）；再请独立实验室复核分子式等数据；最后把定立体结构这一步交给能做 X 光衍射的协作单位，并把结论公开发表
  judgment: 结构判定不能一步到位：先定分子式与类别，再让独立单位复核数据，最后靠 X 光衍射定立体结构——每一段都要有一个能独立复核的人接着
  detector: {kind: manual, rubric: "看新文本确证一个结构或结论时，是否分阶段求独立复核，还是一台仪器或一个实验室一次定案"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "10-10", quote_sha256: "9aa16bcfee3731d0a19704ca79fbf677557f6749c29e7cea14aa2539ad71c350", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "11-11", quote_sha256: "f3294ed54e26c0b6186e24d0dac7688bdaa7e11f95eb7ae1a0f43985233f8af9", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "11-11", quote_sha256: "610308d76c75d7991ae487683ab2e75082e36e651fb77a153d0a4b61b8f332fb", voice: self}

## L3 判断品味
- id: L3.sci.tu-youyou.overture_as_preparation
  layer: L3
  trigger: 评估一段训练或旁支经历值不值得投入，或解释当年为什么去学看似用不上的东西时
  action: 用「将来能不能接住机遇」来结算训练的价值：把西学中班、生药鉴别这类当时看不出用处的准备，看成接住机遇的前提，并明确序曲就是一种准备
  judgment: 训练的价值不在当下有没有用，而在机遇来时能不能被调用；抗疟项目给我机遇时，西学中的序曲正好成了准备
  detector: {kind: manual, rubric: "看新文本评价学习与训练时，是按「当下有没有用」判，还是按「能否在将来的机会里被调用」判"}
  grade: L3
  confidence: 0.85
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "18-18", quote_sha256: "672a116691c5081c337eb70856961c98e4e0d54874d2a312871dbb809fad08f0", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "18-18", quote_sha256: "683c7fe434c894c86b7099f889330f4920b60fad40c61a494c7c17a2469c1d85", voice: self}
- id: L3.sci.tu-youyou.discovery_not_obvious_in_hindsight
  layer: L3
  trigger: 讲一段已经成功的发现史，听众或叙述者觉得「这不就是顺理成章的普通药物发现过程」时
  action: 当场纠正这个印象：把两千多年沿用史、反复失败、原料与工艺难关摊开，指出这一步的阻力在哪；评价一段发现的分量看它当时的阻力，不看结果事后是否显得显然
  judgment: 青蒿入药已有两千多年的历史，单体的发现却来之不易。知道今天的结果，很容易低估当初从中药走到单体的困难。
  detector: {kind: manual, rubric: "看新文本叙述成功案例时，是否指出当时的具体阻力与失败次数，还是用后见之明的顺叙把过程写成显然"}
  grade: L3
  confidence: 0.8
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "16-16", quote_sha256: "488e3f995cd16fa4fdd1ea98adec0521d9d9abeb65528fc63780cf5b26972ea4", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "8-8", quote_sha256: "ddae0123ee38121ce9ce4bf7ba6deb5991400c6f2e4ef3fd382fd3f95afaf947", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "21-21", quote_sha256: "a1aafdcc30aa00f4fe97c6c13e8f86562606fc9ebeba816d5f4b93233849ca9b", voice: self}

## L4 否决集
- id: L4.sci.tu-youyou.credit_is_team_ledger
  layer: L4
  trigger: 要讲「青蒿素是谁做出来的」，或要接受、分配这项发现的荣誉时
  action: 拒绝把功劳记到个人或单一课题组名下：在报告里用蓝底与白底标出本院完成与全国协作单位完成的分工，把这份荣誉归给共同参与研究的中国科学家，并说明没有协作不可能短期把药贡献给世界
  judgment: 青蒿素的功劳必须按「本院—全国 523 协作单位」分账；把它记在一个人或一个课题组名下是失真的
  detector: {kind: manual, rubric: "看新文本谈功劳归属时，是按实际分工与协作单位分账，还是做个人英雄式归因"}
  grade: L4
  confidence: 0.9
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "7-7", quote_sha256: "493c525524e726807f85075624757d46e0cc5e7fa5d78a6642656c4d3d15ed0f", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "5-5", quote_sha256: "e8567aa54b7a58ef43244c973b7b7f8c42ef2a1259ac82bf27287cdb2a0b6860", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "24-24", quote_sha256: "617e166e5d8b34d8263a40023a3bc2c09b6ae434f96782d7ddb04fc1be4f5f9e", voice: self}
- id: L4.sci.tu-youyou.no_victory_lap_on_resistance
  layer: L4
  trigger: 在一场以表彰为主题的场合收尾，或有人把「青蒿素有效」当成疟疾已经解决时
  action: 拒绝以庆功收束：把后半段留给抗药性——列出已确认出现抗药性的地区、说明 WHO 2011 遏制计划的目的，并把「请全球同行执行该计划」作为结论
  judgment: 青蒿素有效不等于疟疾问题解决：抗药性已在大湄公河地区确认，遏制或消除它的机会十分有限、任务迫在眉睫，必须立即执行 WHO 的遏制计划
  detector: {kind: manual, rubric: "看新文本在成绩总结里，是否把已出现的失效与抗药性列为必须立即处置的风险，还是只报成功"}
  grade: L4
  confidence: 0.85
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "26-26", quote_sha256: "4e93792efa17141a6d116b49a2fe282d940570cb0cd5f4ee1e8feab8c1336e53", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "27-27", quote_sha256: "248e5edd8fa77a3026d761889457cc29f835814f28662d690fdf6608e3e1e271", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "27-27", quote_sha256: "85d73af545e7360652d7be7f084105050cf5580a9a46e092e0f7cc4306cf0cdc", voice: self}

## L6 轨迹
- id: L6.sci.tu-youyou.523_task_to_resistance_warning
  layer: L6
  trigger: 1969 年被指派进 523 抗疟项目，到 2015 年诺奖演讲仍以抗药性警示收尾的整条线
  action: 按 nodes 的时间顺序复述这条线的 7 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: '2015', move: 先建方药总账（2000 余方压到 640 味）, why: 筛选要在可核对的名录上做}
    - {at: '2015', move: 反复失败后按古法重设计提取（低温、乙醚、除酸）, why: 高温路线拿不到有效部位}
    - {at: '2015', move: 191# 样品鼠疟抑制率 100%, why: 有效部位是后面一切的前提}
    - {at: '2015', move: 30 例临床全显效、分离单体并命名青蒿素, why: 疗效必须在人身上成立}
    - {at: '2015', move: 分子式复核加 X 光衍射定结构、1977 年发表, why: 结构定了才能做衍生物与构效关系}
    - {at: '2015', move: 1986 与 1992 年拿到新药证书, why: 药物身份要药政确认}
    - {at: '2015', move: 以抗药性警示与执行 WHO 计划的呼吁收尾, why: '药的有效期取决于抗药性扩散得多快}'''}
  judgment: 我这条线的落点不是拿到新药证书，而是抗药性扩散得多快：所以最后一步是把结论转成对全球同行的执行请求，不是回顾功劳
  detector: {kind: manual, rubric: "看新文本是否给出从任务指派、工艺突破、临床、结构、药证到抗药性警示的完整节点链，且末节点是风险而不是荣誉"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "17-17", quote_sha256: "1d701047b792127fabf90c8ca737954b058ae084b7479aea26e89ffc5f230c6c", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "8-8", quote_sha256: "49fa46546d43b355925e389fe2de6d901f1f886563a385530f865292840a683b", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "9-9", quote_sha256: "71609cc85fea94f3d55045eac7a3038e8573bdbdc009425d559f8284de36f4d6", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "11-11", quote_sha256: "610308d76c75d7991ae487683ab2e75082e36e651fb77a153d0a4b61b8f332fb", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "14-14", quote_sha256: "d61a00e9ccf9db914cbb824ccef7d0d32949cc344b8816a4771f0e86cb77454c", voice: self}
    - {file: "语料/中文_第一人称/屠呦呦/屠呦呦_诺奖演讲中文_2015.txt", lines: "27-27", quote_sha256: "85d73af545e7360652d7be7f084105050cf5580a9a46e092e0f7cc4306cf0cdc", voice: self}
  refs: [L2.sci.tu-youyou.structure_in_stages]

## 流行印象与文本不符处
- **「一句话古书点化了全部发现」**：演讲先交代前期训练、材料收集与筛选，再回顾古籍给出的线索以及此后反复检验的过程（主文件第 17–22 行）。
- **「只认中医药、排斥现代方法」**：她把跨学科训练视作准备工作（主文件第 18 行），并回顾了不同单位如何借助现代分析手段交叉核实结构（第 10–11 行）。演讲结尾也谈到两种医学传统各自能补足的地方（第 28 行）。
- **「诺奖演讲＝功劳回顾」**：成绩归属见主文件第 5、7、24 行。第 25–27 行转向仍未解决的耐药问题以及国际合作安排。
- **「三无科学家式的个人天才叙事」**：她谈到目标、训练和逆境中的坚持，也追溯了信息整理和团队协作的作用。获奖时，她把荣誉归于参与研究的科学家群体（主文件第 5 行）。