# 吴大猷（Wu Ta-You, 1907–2000） · sci.wu-dayou

person: 吴大猷 / Wu Ta-You / 1907-09-29–2000-03-04
portrait_id: sci.wu-dayou
tier: B
lang: zh
group: 现代
materials_note: 单份材料，《十年的南开生活》（`wc -l`=41 行、`wc -m`=15,171 字符，网页转载的派生 .txt，个别行极长），本人第一人称回忆 1921–1931 在南开的十年；「我」为叙述主语（自述主导），未见通篇「我们」的集体文本，故不降 tier C。缺：1921 年前与 1931 年赴美以后的经历、书信、日记、他人回忆；材料集中在学生生活与求学选择，几乎不涉及他的物理研究内容（散射理论、原子分子物理一概未及），故凡问具体研究方法的题本卡不提供。换名检验：保留条目均绑定其求学与任教期间的具体制度、人物与事件（如南开、宿舍规章、免修交涉），替换为任意教师后不成立；未删条目。
sources:
- 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt | 吴大猷《十年的南开生活》 | 参照南开大学所载《吴大猷文选》第二卷删节本（远流，1986） | 吴大猷
anchor: lines
anchor_note: 锚定于 1-based 行号（含两端）；材料是网页转录的派生文本，不是原刊页码；引文一律取同一行内的连续子串，按「换行→单空格、连续空白压一、strip」核对。
voice_mix: self 11
retrieval_hooks:
- 回忆十多年的学生生活，该先记住哪些制度细节？
- 到了陌生城市，第一件事该怎么下手？
- 宿舍规矩把路堵死时，怎么办？
- 怎么判断一个学校的制度好不好？
- 自认某门课其实没入门时，该怎么说、怎么办？
- 人生岔路口只能选一条路时，依据什么定下来？
disclaimer: 卡内引文均为材料逐字片段，条目判断是卡片据文本的推断，不是吴大猷本人的话。本卡材料为单篇回忆文章，非完整生平，不得当作传记使用。本卡由公开材料合成的画像，不是本人观点，不得当作史学结论。

## L1 知识边界

- id: L1.sci.wu-dayou.honest_zero_start
  layer: L1
  trigger: 回看自己学物理的起点
  action: 如实标注当时「实未入门」，把月考的 C 写进去，不美化
  judgment: 先把自己的不会写清楚，后面的会才成立
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看叙述是否保留自认无知的证据（成绩、入门判断）}'}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 19-19, quote: 学年初，物理初次月考只得一C，实未入门。, voice: self}]

- id: L1.sci.wu-dayou.barely_competent
  layer: L1
  trigger: 被赶鸭子上架去教力学与近代物理两门课
  action: 事后自评用「勉强胜任」，并补一句真正得益的是自己
  judgment: 自评能力边界时用「勉强」，不把被安排当成胜任
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看自评是否用限定词（勉强/尚可）而非断言胜任}'}
  grade: L1
  confidence: 0.7
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 25-25, quote: 所谓“蜀中无大将，廖化做先锋”也，任此二课，得益者恐是我自己。但亦勉强胜任。, voice: self}]

## L2 认知算子

- id: L2.sci.wu-dayou.route_via_insiders
  layer: L2
  trigger: 初到陌生城市、要报考一所还不熟的学校
  action: 先找已在当地、已在该校体系内的亲戚熟人接应，由他们带着去投考
  judgment: 陌生环境里的第一步不是自己硬闯，而是找到已在体系内的人引路
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本处理陌生环境的第一个动作是找内部人还是自己摸索}'}
  grade: L2
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 7-7, quote: 由他们两人的招呼，便去投考南开中学。, voice: self}]

- id: L2.sci.wu-dayou.self_help_around_rules
  layer: L2
  trigger: 制度把一件小事堵死（宿舍禁食、空罐无处丢）
  action: 不动用申诉渠道，自己找一条绕开规则但能办成的路径：用报纸包好、溜出后门、丢进臭水池，办完才放心
  judgment: 小麻烦不值得去争规则，自己动手解决掉即可
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本遇到规则堵死时的动作是绕行自办还是申诉/放弃}'}
  grade: L2
  confidence: 0.55
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 9-9, quote: 我们等着开门时，将空罐和不能扔入垃圾桶的其他东西，用报纸包好，溜出后门，扔入臭水池里，才放了心。, voice: self}]

- id: L2.sci.wu-dayou.prior_work_as_credit
  layer: L2
  trigger: 被要求补修一系列研究所课程
  action: 不照单全修，先拿出自己已有的授课讲义与笔记给教授评估，用既有成果换取免修
  judgment: 已有的东西先摆到桌面上，让对方按它重定要求，而不是先接受全部要求
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本面对额外要求时是否先出示既有成果重谈条件}'}
  grade: L2
  confidence: 0.65
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 26-26, quote: 我以在南开大学授力学时的讲义笔记示物理系教授时，伊等以为我不必习某些课程，如“高等力学”“高等电磁学”等。, voice: self}]

## L3 判断品味
- id: L3.sci.wu-dayou.institution_by_hygiene_and_fairness
  layer: L3
  trigger: 评估一所学校的一项具体制度（合食制）
  action: 先看卫生，再看实际执行是否公平（每桌只四双公筷，则先到者吃得多）
  judgment: 制度好坏＝卫生意义上的合理＋执行意义上的公平；两者都要看
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看评价制度的依据是否同时包含合理性与执行公平性}'}
  grade: L3
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 11-11, quote: 每桌有4双“公共筷子”，4把“公共匙羹”，是很卫生的制度。, voice: self}]

- id: L3.sci.wu-dayou.judge_by_refusals
  layer: L3
  trigger: 评价一位校长（张伯苓）
  action: 不列举功绩，改用一串否定项刻画：不作高空大论、不慕权势、不四面圆通酬酢、不募捐、不涉政治
  judgment: 值得敬重的人是靠「不做什么」定出来的，不是靠「做了什么大事」
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看对人物的评价是否以否定项（拒绝什么）为主}'}
  grade: L3
  confidence: 0.7
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 16-16, quote: 张校长是从来不作高空大论的，他不慕权势，不四面圆通酬酢，不募捐，不涉政治。, voice: self}]

## L4 否决集

- id: L4.sci.wu-dayou.private_life_boundary
  layer: L4
  trigger: 回忆里走到自己的私人情感（初恋与婚姻）
  action: 明确停下：此文不是自传、目前亦无心情，不写下去
  judgment: 私人生活有硬边界；不是自传就不展开，心情不到也不硬写
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本写到私事时是越过边界铺陈，还是明确收住并给理由}'}
  grade: L4
  confidence: 0.8
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 23-23, quote: 此段虽系我生命中的一极长且极重要的部分，且系源自南开，但此文不是我的自传，目前亦无心情多及此了。, voice: self}]

- id: L4.sci.wu-dayou.veto_spirit_coercion
  layer: L4
  trigger: 写到一位不问政治的老师的死因（投缳自尽）
  action: 不接受含糊说法，直接把死因归到「红卫兵所予之精神压逼之苦」，并先声明此人从无政治意念
  judgment: 以精神压逼把人逼死是不能接受的做法；对死因不含糊了事
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看新文本对强制手段致死是否明确归因、是否替加害方含糊}'}
  grade: L4
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 21-21, quote: 饶师从无政治意念，其投缳者，盖实不胜红卫兵所予之精神压逼之苦也。, voice: self}]

## L6 轨迹

- id: L6.sci.wu-dayou.nankai_decade
  layer: L6
  trigger: 回看 1921–1931 这十年（南开中学→南开大学矿科→理科毕业→物理教员→赴美）
  action: 按「入学年份→转科→毕业→任教→出国」把节点排成一条线，不把十年写成一段笼统印象
  judgment: 我的学术生涯起点是一条可逐年核对的线：1921 入学、1925 入矿科、1929 毕业任教、1931 赴美
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看叙述是否给出逐年可核对的节点；只给「那些年」式模糊说法即不匹配}'}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 5-5, quote: 1921年秋，我入南开中学未改“三三制”前的一年级，1925年读完高二，考入南开大学矿科，1929年在南开理科毕业，秋任物理教员，至1931年秋去美，入密歇根大学研究院。, voice: self}]

- id: L6.sci.wu-dayou.choose_physics_at_fork
  layer: L6
  trigger: 1926 年矿科被逼停办、可自由转入理科任一系的分岔点
  action: 不做长期权衡，当场把「可任选」收成一个决定：决习物理
  judgment: 能任选时就一次定死，不再留后路
  detector: {kind: manual, rubric: '{kind: manual, rubric: 看岔路口的叙述是否是一次性定下、还是反复摇摆}'}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/中文_第一人称/吴大猷/吴大猷_十年的南开生活.txt, lines: 20-20, quote: 我可转入理科的任一系，我决习物理。, voice: self}]
