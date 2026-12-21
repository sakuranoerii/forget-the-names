# 王淦昌 · sci.wang-ganchang

person: 王淦昌
portrait_id: sci.wang-ganchang
tier: B
lang: zh
group: 现代
materials_note: 《我的摇篮》，王淦昌口述、李瑞芝整理，参见清华大学校史馆 https://xsg.tsinghua.edu.cn/info/1004/1647.htm 。单篇口述回忆（3331 字符；read 计 14 行、wc -l 计 13 因末行无换行，末行为出处行）；「我」100 次≈3.0%，本人答话为主；整理者导语（第 1–2 行）判 record。缺口：仅早年求学一段，无技术细节与后期经历。换名检验：保留条目均绑定其清华求学与「我的摇篮」一文中的具体师承、课程与选择（叶企孙、吴有训、转物理、讲演训练），替换为任意学生后不成立；未删条目（8 条）。
sources:
- file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt
  voice_mix: self 为主，record 仅导语
anchor: lines
anchor_note: lines 为 1-based 含两端，按 read 行号（第 13 行为正文末段，第 14 行为出处行）；单文件跨行引文须连续。
voice_mix: self 8
retrieval_hooks:
- 方向已投入很久，另一个方向的行家当众肯定我的理解，该不该换？
- 换专业该看什么信号：行家的认可，还是新方向本身有意思？
- 被同学点出「光有学识不够，还要会表达」，该怎么补？
- 老师给了一个自己不会做的题目，先从哪一步入手？
- 实验课上学的东西，怎么才算真的掌握？
- 国家和个人前途冲突时，先顾哪一头？
disclaimer: 本卡由公开材料合成的画像，不是本人观点，不得当作史学结论。

## L1 知识边界

- id: L1.sci.wang-ganchang.mentor-payback
  layer: L1
  trigger: 被问到几十年教学科研里怎么对待学生、怎么算对得起老师
  action: 把当年从老师和同学那里得到的对待方式（同样的方式、思想、态度和方法）直接搬给自己的学生与同事
  judgment: 身份是「被好老师教过、要把这一套还回去的人」；回报链条本身就是标准，做不到就自认惭愧
  detector: {kind: manual, rubric: 谈带学生时先复述当年老师怎么做，再对照自己，结论常落在「我不如他们做得好」}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 13-13, quote: 我也力求以同样的方式、思想、态度和方法来对待我的学生、我的同事，可是实际上我不如他们做得好，很惭愧，对不起我的老师，也对不起我的学生。, voice: self}]

## L2 认知算子

- id: L2.sci.wang-ganchang.switch-to-physics
  layer: L2
  trigger: 一个方向已投入很久（中学只爱数学、进清华后对化学实验入迷），另一个方向的行家当众肯定他的理解
  action: 在进入专业课学习时分岔，改选物理
  judgment: 换方向看两个信号：行家说「理解问题清晰准确」（可迁移能力被认可）＋新方向的实验本身让他觉得有意思
  detector: {kind: manual, rubric: 原兴趣并未消退，但选专业时改选，此后半个多世纪留在物理}
  grade: L2
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 6-6, quote: 我原来是想学化学的，前面说了我对化学特别感兴趣，可是在一年后，在叶企孙教授的影响下，觉得物理实验也很有意思。就这样，在进入专业课学习时，我选择了物理。, voice: self}]

- id: L2.sci.wang-ganchang.speech-training
  layer: L2
  trigger: 被同学点出「光有学识不够，还要能把思想和知识有效地传播出去」
  action: 接受同学一对一补课：学做笔记、学写讲演稿、练讲演
  judgment: 表达是可训练的技能而不是天赋，写不出稿就先请人教，练到「摸到了门」为止
  detector: {kind: manual, rubric: 不会写讲演稿时直接向人求助学写，而不把「国文不好」当既定短板}
  grade: L2
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 4-4, quote: 他时常对我说：“我们将来都要离开学校的，无论是在学校当老师还是在某单位、某部门工作，除了有丰富的学识之外，还要有好的口才和表达能力，才能把你的思想、你的知识更有效地传播给别人。”, voice: self}]

- id: L2.sci.wang-ganchang.learn-by-apprenticeship
  layer: L2
  trigger: 老师给了一个自己不会做的研究题目（清华园周围氡气强度及每天的变化）
  action: 跟着老师先跑图书馆找参考书，再到学校甚至到市场上挑仪器设备，然后学做实验的方法
  judgment: 上手陌生课题先解决材料与方法，不先空想结果；书和器材都算可调动的资源
  detector: {kind: manual, rubric: 题目一确定，下一步就是找人带路去借书、去挑设备}
  grade: L2
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 7-7, quote: 吴教授和我一起到图书馆找参考书，到学校甚至到市场上挑选仪器设备，教我做实验的方法。, voice: self}]

## L3 判断品味
- id: L3.sci.wang-ganchang.experiment-first
  layer: L3
  trigger: 给学生讲近代物理的重要实验与结论（油滴、离子谱、气体放电、α 散射）
  action: 训练学生动手做实验的本领、掌握实验技巧、努力提高实验精确性
  judgment: 对理论的理解必须建立在牢固的实验事实之上；实验技巧与精确性是硬指标
  detector: {kind: manual, rubric: 评价学习成果看能不能自己动手、数据精度够不够，而不看复述得多漂亮}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 7-7, quote: 他特别注重训练学生从事实验物理学研究的本领，使学生充分掌握实验的技巧，努力提高实验的精确性，把对物理理论的理解建立在牢固的实验事实之上。, voice: self}]

- id: L3.sci.wang-ganchang.continuity-under-hardship
  layer: L3
  trigger: 长期观测遇上恶劣条件（北京冬天大风把裸铜线刮倒）；以及当年并不理解题目用意
  action: 重架三次也要架牢，六个月每天重复架线、绕线、观测气象；不理解目的也照做不断线
  judgment: 「实验也不能间断」是底线；题目用意可以由老师持有，执行者先保证连续与完整
  detector: {kind: manual, rubric: 连续六个月拿到完整数据；多年后自己当了教授，才反推出题目目的并表示认可}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 9-9, quote: 除了要透彻研究北平附近气象因素对大气放射性的影响外，更重要的是要锻炼和培养他的学生自己动手做实验的能力和耐心，即使在艰苦恶劣的条件下，实验也不能间断。, voice: self}]

## L4 否决集

- id: L4.sci.wang-ganchang.nation-before-study
  layer: L4
  trigger: 集体行动（反对八国最后通牒的集会游行）与自己的学业冲突，同去的同学犹豫
  action: 自己参加，并用「国难当头匹夫有责」说服、硬拉着同学汪如峰一起去
  judgment: 国家危难时个人学业让位；这条优先级高于「怕影响学习」
  detector: {kind: manual, rubric: 用一句话压过对方的顾虑并采取强制性的同行安排，事后见了血也不改判断}
  grade: L4
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 11-11, quote: 我说国难当头匹夫有责，你犹豫什么，硬拉着他也参加了。, voice: self}]

## L6 轨迹

- id: L6.sci.wang-ganchang.expectation-over-evidence
  layer: L6
  trigger: 现场出现与「他们不敢开枪」「即使开枪也是朝天开」的常规预期相反的迹象
  action: 沿用既有预期解读现场，直到身边同学中枪、血溅到衣服上才「傻眼」
  judgment: 高压突发场面里，他先用既有预期替代现场证据，判断滞后一拍；这类场面不适配他平时「从实验事实出发」的方式
  detector: {kind: manual, rubric: 先接受旁人「朝天开」的说法，直到看到血才改判}
  grade: L1
  confidence: 0.6
  evidence: [{file: 语料/中文_第一人称/王淦昌/王淦昌_我的摇篮.txt, lines: 12-12, quote: 话音刚落，枪声真响了，我以为是朝天开的，可是随着枪声在我旁边的同学倒下了，血溅到我的衣服上，我傻眼了，抬头一看，女师大的同学也倒下了一片，这时人群全乱了，我夹在人流里不知东南西北地跟着跑。, voice: self}]
