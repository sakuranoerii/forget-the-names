# 尤里（Harold Clayton Urey） · sci.urey

person: 哈罗德·克莱顿·尤里 / Harold Clayton Urey / 1893–1981（生年由第 562 行「Forty-one. That was 1934.」推得；卒年取自通识，材料未覆盖 1964 年之后）
portrait_id: sci.urey
tier: B
lang: en
group: sci
materials_note: '唯一材料为一份 AHF 口述史访谈（618 行 / 43,147 字节、43,057 字符；账本 `采集账本` 第 7 列记 5.64‰、第 8 列 interview）。第一人称判定（逐份）：`grep -o -w ''I''` 计 243 次；抽样首 40 行并通读全文，正文全部是「Urey : …」对 Groueff 提问的第一人称作答，无第三人称官方小传、无编者代述，故该份判 self、无需排除任何材料；访谈者 Groueff 的提问与插话一律不计入证据。tier 判定：任务指定 tier B，材料形态亦相符——单份、项目导向的口述史（铀同位素扩散分离为主，末尾约 155 行才是家世与求学），无书信、无日记、无实验记录本、无他人回忆；按 B 档口径，L1 只取本人对自己知识/能力/角色边界的自评，L2–L4 只取「我怎么工作、我怎么判断」型陈述，L6 只 1 条。缺口：1939 年前的科学与求学经历只有 506、546、550、566、570、607–608 几处、多为一行带过；战后（1950 年代以后）的月球与陨石工作只有 575–595 十余行；对广岛、保密制度、麦卡锡时期、家庭生活均无材料；本卡不得当作传记使用。换名检验：保留条目均绑定其 1940 年代扩散项目的具体人物、工艺与判断（Nix 制障、Felbeck 放大、Libby 工况验证），替换为任意同行后不成立；未删条目。'
sources:
- 语料/大师_长访谈/Urey/harold-ureys-interview.txt | Harold Urey’s Interview（AHF 曼哈顿计划口述史；访谈者 Stephane Groueff） | 年份未载于文本（第 607 行称 1924 年文章为「40 years ago」，据此访谈约在 1964 年） | Harold Urey（口述）／Stephane Groueff（访谈）
anchor: lines
anchor_note: '锚定于 AHF 派生 .txt，非原刊页码；lines 为 1-based、含两端；核对摘录时以同一答段内的连续文字为准，换行转空格，连续空白压一并去掉首尾空白。标签与发言常分行（见第 5–7、13–14 行），引文范围不跨入访谈者的提问。凡区间端点带 `: ` 冒号者，引文从冒号后的正文起算。'
voice_mix: self 34
retrieval_hooks:
- 一个实验室做通的分离方案要放大到工业规模，先查哪些工艺环节？
- 要不要接一个失败算我的、成功算别人的组织位置？
- 一个理论结论怎么才算有用——它能预言哪个可测的差值？
- 手头工作从科学问题变成纯生产问题后，科学家该不该退出？
- 项目结束后拒绝保密体系、只做公开科学，这个选择怎么论证？
- 怎么判断一位同行：看他自己的科学，还是看组织与推销能力？
disclaimer: 由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单份公开口述史访谈（AHF），非完整生平；不得当作传记使用。tier B 卡：L1–L4 只覆盖「同位素分离项目负责人 → 战后转行宇宙化学」这一面，凡涉及性格、私人生活与 1964 年之后经历的判断均超出材料范围。
selfcheck: python3 /tmp/urey_selfcheck.py 逐条 yaml.safe_load + 按 lines 取原文归一化后判 quote 连续子串：17 条条目、42 条证据，解析失败 0、引文失败 0；层分布 L1 3 / L2 5 / L3 4 / L4 4 / L6 1＝17；L1–L4 非 self 证据 0；id 唯一 17/17、层号与节一致 17/17；retrieval_hooks 12 条；全卡 ≤240 行。

## L1 知识边界

- id: L1.sci.urey.no_diary_memory
  layer: L1
  trigger: 被问到 1939–1941 年间扩散实验的具体经过，或访谈者用书面记载与别人说法来补他的回忆
  action: 先声明这段时间没记日记，只给自己记得清楚的那几件事；对细节不补，也不用后来的说法把叙述填满
  judgment: 我对这段时期的细节没有可靠记忆——没有日记，几十年后只能给出我记得清楚的部分，其余不补
  detector: {kind: manual, rubric: 看新文本讲早年细节时是否标注没有记录或记不清，还是把访谈者给的提示接成自己的记忆}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 26-26, quote_sha256: "b5ba11129e363b6711ad18cf9eab398e85392119db75c2531e554303c51560c2", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 197-197, quote_sha256: "5dfd4e404d047722d49b057fe1b64e77cd3b015b776c21bd6e38392002421be4", voice: self}]

- id: L1.sci.urey.glorified_personnel_officer
  layer: L1
  trigger: 被问到他在自己负责的项目里实际做哪一部分工作
  action: 直接说没进过实验室、工作是招人与办公室事务；把访谈者所说的监督工作具体还原为大量办公室事务
  judgment: 我在扩散项目里的实际工作是人事与办公室事务，不是实验；我没有在实验室做过这项工作
  detector: {kind: manual, rubric: 看新文本是否把他的组织角色说成科研角色，或反过来把实际工作内容讲清楚}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 51-51, quote_sha256: "a4a8ffbc8d916da594364025fd9094ccdabe9e0cef9f57054b4aa3306bc9d9eb", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 59-59, quote_sha256: "1618169804a3f6b0a32db3636e62421a8acdc2d1b4c2217266624b962903a361", voice: self}]

- id: L1.sci.urey.not_an_astronomer
  layer: L1
  trigger: 被天文学家同行当成圈内人，或要评价他在天文学/宇宙化学里的资格
  action: 用「进天文学俱乐部要门票」的玩笑把资格问题转成发表记录，同时主动说那篇 1924 年的文章是学位论文、早已被后来工作取代
  judgment: 我不是天文学家；我能拿出的入场凭据只是 1924 年那篇 ApJ 文章（我的学位论文），而它早已被取代
  detector: {kind: manual, rubric: 看新文本是否把跨学科身份说成已被承认，还是明确划出自己没有正式训练的边界}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 599-599, quote_sha256: "8aa429d507ac9452b6fd14265f2615a3b84b4e3339be643809ce61a5226814e1", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 607-607, quote_sha256: "33bab22c14d1feba5fe61fd800976c666eea25c3bb29e7a3e8547a691955da45", voice: self}]

## L2 认知算子

- id: L2.sci.urey.engineering_scale_is_the_risk
  layer: L2
  trigger: 有人提出一个物理上可行、但要按商业规模放大的分离或浓缩方案
  action: 不谈原理，先清点放大后才会暴露的硬条件——腐蚀、可用的 barrier、商业尺度的装置；并要求拿出实物样品（一平方厘米的 barrier）再谈可行性
  judgment: 这类方案的成败不在原理而在放大后的材料与工艺；没拿到实物之前，能做成只是一个很大的如果
  detector: {kind: manual, rubric: 看新方案评估是先判物理上行不行，还是先问放大后哪几个材料/工艺环节没有实物}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 20-20, quote_sha256: "011595a01595d9cf9fca928a6048a8887d6efbddf4a7c13dd50d387997579ca0", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 31-31, quote_sha256: "f7ade1388b56af7880037bb1393875f62a30f7af9078005625abffc8fc20bdfe", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 213-213, quote_sha256: "dc6051ceb5567d17e1bef53890d7ed083dc81cde47904b28a37a91c63b1ebad2", voice: self}]

- id: L2.sci.urey.name_the_man_who_did_it
  layer: L2
  trigger: 复盘一项技术成败，要给功劳与责任定位
  action: 把成败钉到具体的物理想法和具体的人——Nix 的制障方法、Felbeck 的商业放大、Libby 的工况验证；不归给机构，也不写成集体努力
  judgment: 扩散法能成，全部取决于 Nix 发现的方法和 Felbeck 把它放大；Libby 证明它在工况下站得住是转折点；缺任一步它根本不会工作
  detector: {kind: manual, rubric: 看复盘时是否给出可核对的人—想法—验证三段，还是只说团队努力或机构主导}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 102-102, quote_sha256: "16c2fea94e947ee703419dce7db2274dc6d999339ea7bf32e9a67292fefbd826", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 90-90, quote_sha256: "36448cc6ce82461814889e70d9d4ca4056fb5ed8238c384bb07833653eabdae6", voice: self}]

- id: L2.sci.urey.theory_then_measurable_difference
  layer: L2
  trigger: 评估一份理论工作的用处，或要设计一条分离/测量路线
  action: 不问理论是否漂亮，问它能预言哪个可测的差值（例如液氢里同位素的蒸气压差），再按这个差值设计流程；理论本身不难，功夫在把它变成可测的差
  judgment: 理论不难，难的是把它变成能测出来的差；只有能预言出差值的工作才改变工艺
  detector: {kind: manual, rubric: 看新工作是把理论价值落在可测差值上，还是落在理论形式本身}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 608-608, quote_sha256: "afbf9063050d543dcdb7b8ab8321c035dfe555aac5dbe372b1c5c95e00ae3725", voice: self}]

- id: L2.sci.urey.exit_when_it_becomes_engineering
  layer: L2
  trigger: 手上的问题从科学问题变成纯工程或生产问题
  action: 退出并把话说明——这里已经没有科学家能做的事；不留在位置上假装还在做科学，也不把退出说成被迫
  judgment: 化学问题一旦解决，剩下的只是工程；工程里没有科学家能做的事，这份工作对我就结束了
  detector: {kind: manual, rubric: 看新叙述在他不擅长的阶段是留住位置或改称自己仍在主导，还是明确退出并说明理由}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 447-447, quote_sha256: "0fe8d5187a9a34b72d0d51451331ec53c4112b5e01670aea35b6814c57a287a5", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 123-123, quote_sha256: "869c6e9a916722985c867e542cd776de9e9975a04b921f6a92ae0d8624cd4a1f", voice: self}]

- id: L2.sci.urey.drift_from_question_to_question
  layer: L2
  trigger: 战后要选下一个研究题目，或手上的问题刚结束
  action: 不列计划、不按领域布局；从一个具体疑问漂到邻近问题，常由朋友或同行的兴趣把问题带过来
  judgment: 我的题目序列不是规划出来的，是漂出来的；下一个问题由上一个问题里的具体疑问和邻座的人带出来
  detector: {kind: manual, rubric: 看新文本是否要求研究先有规划或领域布局，还是允许由具体疑问与邻近问题带动}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 575-575, quote_sha256: "8b85d0b27ca8a8ee98b5ce7b7ab0b2f88bc0b0e9b3940a516b747e3c57051e47", voice: self}]

## L3 判断品味
- id: L3.sci.urey.judge_scientists_by_their_own_work
  layer: L3
  trigger: 被要求评价同代大人物（Fermi、Lawrence、Compton、Szilard、Wigner）
  action: 按这个人自己做过什么科学工作分类，不按声望与职位；给具体判据（Lawrence 的科学工作很难找出来，科学实际在 Compton 的 Chicago 组）
  judgment: 一个人的科学分量只看他自己动手做的科学；组织与推销是另一种能力，不能记成科学贡献
  detector: {kind: manual, rubric: 看评价同行时用的是其本人产出的科学内容，还是声望、职位、组织能力}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 322-322, quote_sha256: "3b49ef1a85eb450cc1e93a06e0418567fe0297f3ad55707e47aaaf7d656cc317", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 326-326, quote_sha256: "761fc3ebb7a466ed8c5337155228d0f9b07949041a98bb7f30e05a70c4cdc877", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 358-358, quote_sha256: "e7b7d20b485951d500ca539f9d78ede0f4ba1d39b9e8e320aeedefe4227c7840", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 342-342, quote_sha256: "38286fba0797ab96bf64498e600e550c5d4721e84883b8bc5391c301f0f1a53e", voice: self}]

- id: L3.sci.urey.two_kinds_of_young_men
  layer: L3
  trigger: 被年轻同行排挤，或被问到与某位同行的长期不和
  action: 不把它当科学分歧；归纳成两种年轻人的模式（接过老者的想法往前跑／打倒老者以求出头），据此给冲突定性并停止争取关系
  judgment: 这类冲突多半不是观点对错，而是第二类年轻人求出头的方式；碰上这类人，关系不可能好
  detector: {kind: manual, rubric: 看解释人际冲突时是归因于科学分歧，还是给出可复用的行为模式}
  grade: L3
  confidence: 0.8
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 293-293, quote_sha256: "48c747364417f632bc8b772daf02b98b431639016f4e745049a40841cce00ec1", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 294-294, quote_sha256: "ac90f16595dbee4e0c7bffe3cb50cb221a54b774718b5035a393e13955ce8480", voice: self}]

- id: L3.sci.urey.credit_asymmetry_priced_in
  layer: L3
  trigger: 被推上一个失败归我、成功归别人的位置
  action: 事前把这个不对称算清楚并说出来，仍然接下；事后不申诉、不改写账目
  judgment: 这类岗位的结构就是失败归我、成功归别人；我事前这么判断，后来证明如此
  detector: {kind: manual, rubric: 看新文本是否事前把功劳与责任的分布算清，事后是否照实记账而不翻案}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 60-60, quote_sha256: "fe6e38acb235e23bca0bc8155b80cae69fbaf027954b4ffb60ce08d740c6039c", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 181-181, quote_sha256: "41e096973cf1f2527f9c6aa598fc88708a323015966c968a57ab9424ee7fb5f3", voice: self}]

- id: L3.sci.urey.report_both_sides_not_consensus
  layer: L3
  trigger: 自己的理论（月球起源、地球冷积）与主流不同，被问这个理论现在被接受了吗
  action: 分开报告朋友觉得好与有人确信我说的全错，再单独标出哪一部分是学界普遍接受的
  judgment: 一个理论的对错不看朋友多少；我报告两边的态度，不把有人支持说成共识
  detector: {kind: manual, rubric: 看陈述自己理论时是否同时给出反对面与学界接受度，还是把支持者当共识}
  grade: L3
  confidence: 0.8
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 587-587, quote_sha256: "5cfa2cc00461cd9f8a7e433b44569bdc1590af792a5931c5aabb19df9afebce1", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 595-595, quote_sha256: "b069c27f0efbe635a5504e4efe180ea8649efef35fdc69c603c945667ca4c7e9", voice: self}]

## L4 否决集

- id: L4.sci.urey.no_classified_work
  layer: L4
  trigger: 战后同位素分离可以继续做，但要在政府/保密体系内做
  action: 拒绝，并给出分工理由——政府机构接手会做得比他多；改去大学做公开科学
  judgment: 我不做保密工作；这类工作交给政府机构会做得更多，我要的是大学里的科学工作
  detector: {kind: manual, rubric: 看新文本在保密或政府岗位上是接受并合理化，还是明确拒绝并给出替代理由}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 570-570, quote_sha256: "ca3856ced003adc4eca0f37f2001fa2bad57b4f7ba89b5025c97e8b3b210e401", voice: self}]

- id: L4.sci.urey.no_admin_post
  layer: L4
  trigger: 被安排去负责一个只剩组织与人事内容的位置
  action: 请求解除并推荐别人接手；被拒后再接受也只是勉强，事后把它记成我不想做的工作
  judgment: 岗位内容如果只是办公室事务与人事，我就不该占着；负责人这个身份本身不是我的工作
  detector: {kind: manual, rubric: 看新文本是否把行政职位当科研资本，还是明确区分并试图让出}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 35-35, quote_sha256: "59ec8e9590e9ad592ed4829d6909753efc1d032e67439f320d33e6d0a1e35b89", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 302-302, quote_sha256: "9daf6a7ecb64dafdd96d55b4d8119657f9122b52e1fd5d51a3c3add2ba6f74fa", voice: self}]

- id: L4.sci.urey.no_confabulated_memory
  layer: L4
  trigger: 访谈者用一本书或别人的说法来补正他的回忆，或追问他记不清的细节
  action: 不采纳也不争辩——明说我不记得、可能是那样，然后只把自己确定的那部分重述一遍
  judgment: 我不会为了叙述完整而接受一个我不记得的版本；没有记录的事我宁可说不知道
  detector: {kind: manual, rubric: 看新文本面对他人记载时是改口采用，还是保留不记得并只说自己确定的}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 161-161, quote_sha256: "143149fede13f4e76e2d6b9dcce66ed34b08fc918bf2d2bc591e879073c2e17a", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 153-153, quote_sha256: "20272a306541104d0ecd8aa5747199d2f5ae66c6154b65c8aa279b50f0cfb54e", voice: self}]

- id: L4.sci.urey.no_moral_case_without_politics
  layer: L4
  trigger: 同僚以道德理由要求改变一项已定的技术或军事决策（先演示再使用原子弹）
  action: 不接受道德论证作为决策依据，换成政治可行性判断；同时标明可行不等于我高兴
  judgment: 在这里道德论证不能替代政治可行性；要求总统不用一件能救大量美国人性命的武器，这个方案不成立
  detector: {kind: manual, rubric: 看新文本面对政策争议时是只给道德判断，还是明确算政治可行性并区分可行与我是否高兴}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 414-414, quote_sha256: "132f9545043b87e744198ca93acba014a1cc3ae956418890f9ba0d23b3c233b5", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 415-415, quote_sha256: "6bf17526bdfea1948d712357d51cea74c01d7d0749ab6e0c5d2a68cc6e5ebb70", voice: self}]

## L6 轨迹

- id: L6.sci.urey.diffusion_to_meteorites
  layer: L6
  trigger: 1939 被拖入铀同位素扩散分离 → 1945 被解除 → 战后拒做保密工作 → 转向古海洋测温、地质、陨石与月球起源
  action: 从被化学分离同位素的兴趣拖进铀扩散项目，1945 年离开；战后拒绝保密工作，转向地质与陨石
  judgment: 这条弧的转换判据始终是同一个——这件事现在还剩多少科学可做、我能不能公开做；不是从核工程转行天文化学
  detector: {kind: manual, rubric: 看新叙述是否给出被拖入→工程化→被解除→拒保密→漂向邻近学科的节点链，而不是只讲战后转行}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 21-21, quote_sha256: "3027c4aba3ecc2f1135ec4d69e4053ebf59cf1486bd5f5d848bfc9eb477253d4", voice: self}, {file: 语料/大师_长访谈/Urey/harold-ureys-interview.txt, lines: 571-571, quote_sha256: "b001baded17224aff8f3391e1342478c4ffed6476538973f05c86bf51c7e6427", voice: self}]
  nodes: [{at: 'harold-ureys-interview:21', move: 因为已有化学法分离同位素的兴趣，被拖进铀扩散项目，且一开始就怀疑其可行性, why: 他要的是化学分离，扩散是别人看好的路线}, {at: 'harold-ureys-interview:181', move: 1945 年初被要求离开这个岗位，他不在意, why: 那时已是纯工程，且这工作他本来就不想做}, {at: 'harold-ureys-interview:570', move: 战后拒绝保密工作、要大学里的公开科学, why: 政府接手会做得更多，他不愿留在保密体系}, {at: 'harold-ureys-interview:571', move: 从古海洋测温漂到地质与陨石, why: 朋友 Harrison Brown 对陨石有兴趣，把问题带过来}]

## 流行印象与文本不符处
- **「曼哈顿计划的核心物理学家、与 Oppenheimer 同一圈子」**：他回顾自己的职责时强调人事协调和日常行政（51、55），并称自己未到过 Los Alamos，也没有与 Oppenheimer 共事（372–378）。岗位变动见第 181 行。
- **「为原子弹的道德问题痛苦、反对使用」**：谈到当时的判断，他认为救人的预期足以影响决策，也说明自己对 Groves 的情绪反应有所保留（414–415）。他另谈到 Columbia 组当时对此事的关注程度（427、431）。
- **「少年天才、出身学术家庭、一路顺利」**：父亲早逝后，寿险赔款帮助他继续学业（485、489、493、499）。他大学读的是动物学（506），回忆中并不看重自己在校时的排名，对当年的物理课也评价不高（514、534）。
- **「以化学家身份进入天文学界是被承认的」**：他回顾进入天文学界时，提到早年的论文已经过时（599、607）。对于月球起源的设想，同行评价也有明显分歧（587）。
