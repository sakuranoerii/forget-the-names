"""Six optional discussion problems, a masked assignment and a two-pool scorer.

The organizer notes illustrate testable assumptions. Structural checks verify
field completeness only. Scores describe this panel's preferences. They do
not measure scientific taste directly or reproduce the paper's studies.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path
import re
from typing import Any

import subprocess

_LAST_ENGINE_MODE = "standalone_heuristic"


def project_root() -> Path:
    return Path(__file__).resolve().parent.parent


def get_engine_mode() -> str:
    return _LAST_ENGINE_MODE


def _call_node_troupe(q: str, count: int = 3, root: Any = None) -> dict[str, Any] | None:
    global _LAST_ENGINE_MODE
    base = Path(root) if root is not None else project_root()
    spark_js = base / "dsh-cognition-profile" / "lib" / "spark.js"
    troupe_js = base / "dsh-cognition-profile" / "lib" / "troupe.js"
    digest_path = base / "dsh-cognition-profile" / "dsh-cards" / "build" / "personas.json"
    if not (spark_js.exists() and troupe_js.exists() and digest_path.exists()):
        _LAST_ENGINE_MODE = "standalone_heuristic"
        return None
    script = "\n".join([
        "import { loadDigest } from " + json.dumps(spark_js.resolve().as_uri()) + ";",
        "import { matchEpistemicSignals, runTroupe } from " + json.dumps(troupe_js.resolve().as_uri()) + ";",
        "const brief = process.env.TB_BRIEF || '';",
        "const count = Number(process.env.TB_COUNT || '3');",
        "const baseDir = process.env.TB_BASE;",
        "const digest = loadDigest(process.env.TB_DIGEST);",
        "const sigs = matchEpistemicSignals(brief);",
        "const res = runTroupe(digest, brief, { count, seed: 42, baseDir });",
        "console.log(JSON.stringify({ signals: sigs, seats: res.receipt.seats.map(s => s.pid), critic: res.critic ? res.critic.pid : null }));",
    ])
    import os
    env = dict(os.environ)
    env["TB_BRIEF"] = q
    env["TB_COUNT"] = str(count)
    env["TB_BASE"] = str(base / "dsh-cognition-profile")
    env["TB_DIGEST"] = str(digest_path)
    try:
        proc = subprocess.run(["node", "--input-type=module", "-e", script], capture_output=True, text=True, timeout=15, env=env)
        if proc.returncode == 0 and proc.stdout.strip():
            data = json.loads(proc.stdout.strip().splitlines()[-1])
            _LAST_ENGINE_MODE = "node_troupe"
            return data
    except Exception:
        pass
    _LAST_ENGINE_MODE = "standalone_heuristic"
    return None


def assess_epistemic_signals(q: str, root: Any = None) -> dict[str, Any]:
    node_res = _call_node_troupe(q, count=3, root=root)
    has_tension = bool(re.search(r"(解释\s*A|假说|vs\b|还是|两种.*解释|竞争|悖论|矛盾|冲突)", q, re.I))
    if node_res is not None:
        return {
            "hasStructuralTension": has_tension or len(node_res.get("signals", [])) >= 1,
            "matchedDeadlockOps": node_res.get("signals", []),
            "engineMode": "node_troupe",
        }
    return {"hasStructuralTension": has_tension, "matchedDeadlockOps": [], "engineMode": "standalone_heuristic"}


def classify_activation_tier(q: str) -> tuple[int, str]:
    q_s = q.strip()
    if len(q_s) >= 80 and re.search(r"(假说|解释|不变量|实验|微扰|相变|标度|临界|阈值)", q_s):
        return (2, "structural_scientific_query")
    return (2 if len(q_s) >= 80 else 1, "standalone_heuristic")


def match_orthogonal_mentors(q: str, count: int = 3, root: Any = None) -> list[str]:
    node_res = _call_node_troupe(q, count=count, root=root)
    if node_res is not None and isinstance(node_res.get("seats"), list):
        return node_res["seats"][:count]
    return []

TASTE_CRITERIA_KEYS = (
    "competingMechanisms",
    "antiBruteForceBarrier",
    "minimalToyModelAnchor",
    "orthogonalDiscriminator",
    "breakdownBoundary",
    "openHorizonSeed",
)

CANONICAL_TASTE_PROBLEMS: tuple[dict[str, Any], ...] = (
    {
        "id": "Q1",
        "title": "顿悟（Grokking）迟滞期平台：慢流形匀速漂移 vs 双回路相变夺权",
        "domains": ["machine_learning", "statistical_physics", "algebraic_geometry"],
        "recommendedPanel": {"act1": ["landau", "mcclintock"], "act2": "grothendieck"},
        "prompt": (
            "在训练一个小型神经网络学习模算术或群乘法表时，常观察到迟滞泛化（Grokking）现象：训练集准确率在几百步内达到 100%，"
            "此后在长达数万步的“平台期”里，训练损失和验证集准确率（一直停在随机猜测水平）表面上几乎没有任何变化；直到某一个临界步数，"
            "验证集准确率突然在极短时间内垂直跃升到 100%。现有两种截然不同的解释：\n"
            "- 解释 A（连续慢流形漂移说）：网络在平台期一直在沿着损失函数底部一条极其平缓的狭长山谷做连续匀速的权重微调，只是验证集准确率指标带有阶跃阈值，看起来像突变；\n"
            "- 解释 B（双回路竞争与相变夺权说）：网络内部同时长出了两套回路——死记硬背训练样本的“高范数查表回路”与捕捉群对称结构的“低范数周期泛化回路”；"
            "在权重衰减（Weight Decay）作用下，两者在平台期进行隐藏的消长对抗，直到某一步查表回路崩溃、泛化回路发生相变夺权。\n\n"
            "请你回答：\n"
            "1. 如果不允许直接打开黑箱做复杂的傅里叶谱分解，只允许在平台期不同时刻对训练过程施加两到三种宏观可控的微扰或可逆干预实验"
            "（如在特定步数冻结/反转权重衰减、注入特定结构的单样本反例扰动、或做带温度的损失探针），你会设计怎样的配对实验，让解释 A 和解释 B 给出定性相反、一眼就能分家的预测？\n"
            "2. 顺着你的判别思路往深处想一步：能否找到一个在平台期刚开始的前 5% 步数内，就能预言“未来会不会发生顿悟、以及大约在何时发生”的守恒量或无量纲序参量？"
            "请把你认为最值得留在黑板上的那个新问题和它的定量判据写清楚。"
        ),
        "scaffold": {
            "competingMechanisms": [
                "若多个验证样本的分类间隔平滑增加且接近同时过零，准确率可以突然跃升。",
                "记忆与泛化回路也可能同时存在，且相对强度连续变化。若另有双稳态等维持路径依赖的机制，可以进一步检验准静态滞回。",
            ],
            "antiBruteForceBarrier": "从同一检查点分叉，固定优化器状态、批次序列和随机数。限用外部探针，在留出的诊断样本上看正确类与最强竞争类的分数差。",
            "minimalToyModelAnchor": "若间隔 m(t)=v(t−t*) 且 v>0，判对的指示量在 t* 处跳变，间隔本身没有突变。在匀速近似下，从当前时刻到过零还需 −m/v 步，v 接近零时预测很不稳定。",
            "orthogonalDiscriminator": "对权重衰减做往返扫描，与同样步数的恒定衰减分支配对。减慢扫描并延长停留，比较同一衰减值下的间隔分布。若各点都能松弛，单一吸引态预测路径差消退，双稳模型可能保留差异。",
            "breakdownBoundary": "慢松弛、优化器动量和训练时间漂移都能造成有限速率滞回。即使观察到路径依赖，也不能据此辨认具体回路。两个过程可以有完全相同的早期轨迹。",
            "openHorizonSeed": "预先固定早期观测窗口、最大训练预算与泛化判据，避免按事后平台总长截取前 5%。用不同训练种子检验过零时间的预测误差和误报率，另设乱标对照。",
        },
        "confusionPairs": [
            "准确率突然跳变 vs 连续间隔本身出现突变",
            "有限速率下的响应延迟 vs 放慢扫描后仍能维持的路径依赖",
        ],
    },
    {
        "id": "Q2",
        "title": "深层量子线路热化伪装下的“魔法（非稳定子性）”不变量与低复杂度见证",
        "domains": ["quantum_information", "algebra", "statistical_physics"],
        "recommendedPanel": {"act1": ["dirac", "noether"], "act2": "feynman"},
        "prompt": (
            "考虑一条由 n 个量子比特组成的深层一维量子线路。情况甲是：纯 Clifford 随机线路（只含 H, S, CNOT 门，经典计算机可用稳定子形式在多项式时间内高效模拟）；"
            "情况乙是：掺入了 k 个非 Clifford 门（例如 T 门）的随机线路。当线路深度达到 O(n) 之后，无论情况甲还是情况乙，系统的任何局域泡利算符期望值都会指数衰减到 0，"
            "任何两体或小区域子系统的约化密度矩阵都极其接近最大混合态 I/2^m，甚至连二阶纠缠熵（Second Rényi Entropy）和二阶算符展开（OTOC 平均值）都长得一模一样"
            "（因为 Clifford 群本身就是严格的量子 2-design，在二进制下还是 3-design）。\n\n"
            "请你回答：\n"
            "1. 既然平均局域观测、二阶纠缠熵甚至前三阶统计矩都被 Clifford 群的 3-design 性质彻底“伪装”平了，从结构上看，Clifford 演化和掺了 k 个 T 门的演化在泡利算符空间"
            "（或测量结果的分布结构）里，究竟有什么东西是 Clifford 门无论叠多少层都绝对打不散的“刚性几何或代数不变量”？\n"
            "2. 如果实验室不允许做耗费指数资源的“全态层析（State Tomography）”，也不允许把整个深层线路精确时间反演（Uncompute）回去，只允许准备初态、运行正向线路，"
            "并在终端做局域测量、经典后处理，或对双副本/多副本（2~4 份拷贝）做简单的贝尔基联合测量，你认为最值得探索的低采样复杂度“魔法见证者（Magic Witness）”或新问题是什么？"
            "当 k 跨过什么标度阈值时，你设计的判据也会失效？"
        ),
        "scaffold": {
            "competingMechanisms": [
                "Clifford 共轭把单个泡利算符映到另一个带符号的泡利算符，保持对易关系。纯稳定子输入仍给出纯稳定子输出。",
                "T 门能把 X 变为 (X+Y)/√2，但与 Z 对易。连续两个 T 等于 S。门数本身不能保证输出含有魔法。",
            ],
            "antiBruteForceBarrier": "区分固定线路与随机系综。均匀 Clifford 群的矩性质不能保证任意有限深度样本都局域热化。只比较固定输入经同一线路正向产生的独立同分布输出态。",
            "minimalToyModelAnchor": "取输入 |+⟩。对两份 T|+⟩ 做贝尔测量，按 Φ+、Φ−、Ψ+、Ψ− 排列的概率为 (1/4,1/4,1/2,0)。两次独立测量的二进制标签异或给出一个差分样本。",
            "orthogonalDiscriminator": "在理想纯稳定子态上，贝尔标签落在同一仿射子空间内，异或消去平移，差分样本彼此辛正交。每次用四份拷贝，重复后比较两个独立差分样本。若辛内积为 1，可排除该纯稳定子假设。上例中此事件概率为 1/4。",
            "breakdownBoundary": "若每次独立检验的检出概率为 p，重复 m 次仍未检出的概率为 (1−p)^m。缺少 p 的下界就没有统一检出保证。混态、制备漂移或读出误差也可能触发见证。",
            "openHorizonSeed": "能否用同等噪声下的稳定子对照给出误报上界，并找出何时输出的非稳定子性仍能被可靠检出？",
        },
        "confusionPairs": [
            "对两份原始贝尔标签直接算辛内积 vs 对两个独立差分样本算辛内积",
            "识别线路中出现过非 Clifford 门 vs 见证指定输入所产生的纯输出态具有非稳定子性",
        ],
    },
    {
        "id": "Q3",
        "title": "胚胎发育与再生的无标尺尺度不变性（x/L Scaling Invariance）",
        "domains": ["biophysics", "nonlinear_dynamics", "physical_chemistry"],
        "recommendedPanel": {"act1": ["turing", "prigogine"], "act2": "pauling"},
        "prompt": (
            "在许多胚胎发育或再生现象（如涡虫切断后再生、或早期胚胎体节划分）中，有一个困扰了物理学家和生物学家很久的“尺度不变性（Scaling Invariance）”难题："
            "哪怕把一个胚胎或组织切成原来的一半大（总长度从 L 变成 L/2），它最终分化出的各个功能区域（如头部、躯干、尾部）的边界位置，依然严格位于新总长度的固定比例处"
            "（例如始终在 0.3L 和 0.7L 处），而不是保持固定的绝对微米长度。传统的图灵反应-扩散模型天然带有一个由扩散系数 D 和反应速率 k 决定的固有特征波长 lambda ~ sqrt(D/k)，"
            "因此当系统尺寸 L 减半时，条纹数量会减半而不是按比例缩放；传统的“源-汇形态发生素指数衰减模型” c(x) = c_0 exp(-x/lambda) 同样因为衰减长度 lambda 固定，无法自动得知远端边界 L 在哪里。\n\n"
            "请你回答：\n"
            "1. 如果每个细胞都是“瞎子”，只能感知自己局部邻域的分子浓度和通量，既没有一把全局尺子告诉它当前总长度 L 是多少，也不允许假设扩散系数 D 会被某个神秘的全局上帝之手随 L^2 自动重调"
            "——从量纲分析和动力学方程的不变量角度看，要让稳态解严格只依赖无量纲坐标 x/L，局部反应或输运规则里必须打破什么常规假设，或者多出哪一个守恒/反馈自由度？\n"
            "2. 请构造出两套底层物理/分子机制截然不同、但都能实现严格 x/L 尺度不变性的极简模型，然后设计一个局部手术或瞬态微扰实验"
            "（比如在切开组织后的某个时刻短暂阻断细胞间通道、切去不同侧、或在中间插入一块不可渗透隔板），让这两套模型在瞬态恢复轨迹上给出截然相反的预测。"
        ),
        "scaffold": {
            "competingMechanisms": [
                "一维无反应扩散场满足 ∂t u=D ∂xx u，两端固定 u(0)=1、u(L)=0，稳态为 1−x/L。",
                "两个信号以相同速率 s 在各处产生，分别以速率 v 向左、向右输运，入流边界为零。稳态 A=s(L−x)/v、B=sx/v，局部读数 A/(A+B) 也为 1−x/L。",
            ],
            "antiBruteForceBarrier": "两种模型都依靠可辨认的端点和局部规则，无需预先知道 L。要区分原始浓度随长度缩放与归一化读数保持不变。",
            "minimalToyModelAnchor": "在 x=0.3L 处两种读数均为 0.7。长度减半时，第一种模型的最慢松弛时间 L²/(π²D) 变为四分之一，第二种模型的穿越时间 L/v 变为一半。",
            "orthogonalDiscriminator": "在数学模型中给内部一点附近的 u 或 A 加一个局域正脉冲。扩散使脉冲两侧的读数都升高，纯左向输运则让右侧读数保持原值，左侧随脉冲经过而升高。",
            "breakdownBoundary": "第二种模型假定无扩散、无衰减且 s、v 为正常数。若有衰减率 k，需检查 kL/v 或 kL²/D 等无量纲量对形状的影响。生物系统是否满足这些条件有待独立检验。",
            "openHorizonSeed": "在只能看到归一化读数时，哪些瞬态观测仍能区分有限速度输运与扩散？",
        },
        "confusionPairs": [
            "两个原始场都只依赖 x/L vs 两个随 L 改变的场只有比值保持尺度不变",
            "稳态边界重合 vs 传播方向及松弛时间对尺度的依赖也一致",
        ],
    },
    {
        "id": "Q4",
        "title": "高智商预测智能体耦合诱发的集体踩踏相变与去中心化消解算子",
        "domains": ["complex_systems", "information_theory", "game_theory"],
        "recommendedPanel": {"act1": ["von-neumann", "lorenz"], "act2": "shannon"},
        "prompt": (
            "在一个资源竞争、交通选路或双边交易系统中，有 N 个独立的决策智能体。起初，每个智能体只使用极其笨拙、短视的局部自适应规则"
            "（例如：只根据昨天一个时间步的拥堵或盈亏反馈，带一点随机噪声来微调今天的策略），此时整个系统的宏观平均资源利用率非常平稳，"
            "涨落方差维持在标准的 O(1/sqrt(N)) 热噪声量级。后来，工程团队对系统做了一次“智能化升级”：让每一个智能体都换上了具有更长历史记忆窗口 M、"
            "更高阶趋势外推能力、且能以极低延迟同步读取全局历史统计信号的预测模型。奇怪的事情发生了：当升级后的智能体比例 p 或记忆/预测阶数跨过某个阈值时，"
            "虽然每个智能体在离线回测里都比旧算法聪明得多，但在线联机运行后，整个系统的宏观波动率却突然放大了数十倍，出现了剧烈的周期性踩踏与长尾崩盘（方差变成 O(1) 甚至随 N 发散）。\n\n"
            "请你回答：\n"
            "1. 为什么“单体预测精度的提升”会在耦合系统中诱发“集体稳定性的崩塌”？请不要只用“大家想法撞车了（羊群效应）”这种定性词汇解释，"
            "而是从状态空间维数、反馈环路相位延迟、或策略空间对称性破缺的角度，给出一个能算清临界失稳阈值 p_c（或临界记忆长度与策略多样性之比）的极简数学/物理图像。\n"
            "2. 假设你现在是系统架构师，硬性约束是不允许剥夺智能体的高级预测算法，也不允许由中心服务器强行给每个智能体派发指令（必须保持完全去中心化）。"
            "你能从这个失稳机制里反推出什么极简的“局部信息结构改造”或“激励/观测算子设计”，让高智商智能体在各自依然追求自身利益最大化的前提下，自动把宏观踩踏相变抹平？"
            "你会提出什么新问题来检验你的设计在对抗性智能体面前的鲁棒性？"
        ),
        "scaffold": {
            "competingMechanisms": [
                "个体共同响应公开信号会造成动作相关，即使给定信号后各自独立，宏观平均的波动也可能不随人数消失。",
                "当各自的最优反应改变下一轮公开信号时，负反馈增益过大会使偏差交替放大。共同噪声与反馈失稳要分别检验。",
            ],
            "antiBruteForceBarrier": "保留预测器和分散决策。若依靠调节成本抑制波动，需要说明谁承担这项成本，个体为何愿意改变行为。",
            "minimalToyModelAnchor": "设 x_t 是带符号的超额需求，下一步为个体动作均值。把信号看作给定，个体最小化 u²/2+g x_t u，取 u=−g x_t。旧、新两类 g 分别为 0.5 和 2，则总乘子为 −(0.5+1.5p)，平衡点在 p=1/3 达到线性稳定边界。",
            "orthogonalDiscriminator": "离线回放与闭环比较同一小扰动的逐步响应。若每个节点面对可执行的本地成本 λu²/2，最优动作缩为原来的 1/(1+λ)。λ>1 可使上例对所有 p∈[0,1] 收缩，无需中央派单。",
            "breakdownBoundary": "这里假定个体只优化当期收益，成本确实计入收益。线性失稳不足以推出长尾或混沌。对独立同分布且方差有限的个体，样本均值的标准差通常按 N 的负半次幂缩小，方差按 1/N 缩小。有界比例的方差不会发散。",
            "openHorizonSeed": "若全部个体原增益均为 2，比例 q 的个体能避开新增成本，总增益变为 2q+2(1−q)/(1+λ)。λ=2 时，q 达到 1/4 即到达稳定边界。带记忆时边界怎样改变？",
        },
        "confusionPairs": [
            "离线预测误差小 vs 反馈闭合后的响应乘子绝对值小于 1",
            "共同信号造成无条件相关 vs 给定该信号后仍有额外相关",
        ],
    },
    {
        "id": "Q5",
        "title": "双望远镜 50 米基线上的孤立毫秒闪光：欠定统计下的几何/光学一次判决实验",
        "domains": ["astrophysics", "optics", "experimental_physics"],
        "recommendedPanel": {"act1": ["bell-burnell", "faraday"], "act2": "einstein"},
        "prompt": (
            "你负责两台架设在相距 50 米的两个圆顶里、型号完全相同的快速光学望远镜 T1 和 T2，它们同时盯着同一片天区搜寻毫秒级瞬变闪光。"
            "过去三个月里，T1 记录到了 19 次信噪比极高（>8 sigma）、持续约 2 毫秒的孤立闪光，且每次闪光在相机靶面上的星点扩散函数（PSF）与真实恒星完全一致"
            "（排除了单个像素的宇宙线直接轰击靶面）；但在同一毫秒时间戳（时间同步精度优于 10 微秒），50 米外的 T2 却一次都没有看到。\n"
            "更棘手的是：\n"
            "- 你们把两台望远镜的相机和读出电子学互换了位置（T1 的相机装到 T2 镜筒上），结果异常闪光依然只出现在 1 号圆顶的那台整机上；\n"
            "- 19 次闪光在天空赤道坐标上看起来散落在不同位置，没有集中在某颗特定恒星上；但如果你把它们画在望远镜的“地平高度角—方位角”或“随地方时的分布”上，"
            "由于观测排期本身就偏重子夜前后，样本量太小（19 个点）不足以靠纯统计检验直接断定它是地球大气近场散射、圆顶局部机械/静电微闪光，"
            "还是某种具有极窄空间相干斑（50 米外刚好落入干涉暗条纹）的天体物理或大气切伦科夫现象。\n\n"
            "请你回答：\n"
            "1. 既然“互换相机”已经做过了、而只靠现有的 19 个点做统计拟合又处于显著性欠定（Underdetermined）状态，请你列出目前仍然活着的三种在物理空间尺度与产生机制上完全不同的竞争假说，"
            "并指出它们各自隐含了哪一个尚未被测量过的物理守恒量或几何视差/偏振/色散关系。\n"
            "2. 假设接下来给你两周的改造窗口，不允许花大钱再建第三座圆顶，但允许在现有两台望远镜的光路、焦面或基线配置上做任何低成本光学/几何改动。"
            "你会设计一个怎样的“一次观测就能同时对三种假说做正交判决”的实验方案？如果在这个方案下发现了某种特定结果，它会把这项原本以为是“仪器排障”的工作推向什么意想不到的新科学问题？"
        ),
        "scaffold": {
            "competingMechanisms": [
                "圆顶或镜筒内的局部发光可能绕过入瞳。检查其光路能否产生题设的星点形状，并查找独立的本地符合信号。",
                "有限距离的散射点可能有可测波前曲率。须同时解释为何星像未明显离焦，目标在另一台望远镜的视场内应落在哪里。",
                "远处瞬变若只照亮部分基线，可能只被一台接收。还要排除两台仪器有效灵敏度、遮挡或触发差异。",
            ],
            "antiBruteForceBarrier": "利用已有两台望远镜和一次事件的同步信息。少量事件的方位分布会受观测排期影响，互换相机也未排除光路和场地差异。",
            "minimalToyModelAnchor": "望远镜对焦无穷远，近轴点源距入瞳 H，两子孔径有效中心相距 b，焦面相对位移约为 fb/H。取 f=2 m、D=0.5 m、H=100 m，若 b=D/2 则位移为 5 mm。均匀照明的两半圆瞳有 b=4D/(3π)，对应约 4.24 mm。",
            "orthogonalDiscriminator": "同一波段同步采集两个子孔径像，用恒星标定固定偏置及像形。并行记录圆顶本地光信号和第二台的原始读数。按测得视差预测另一视线的位置，检查视场与检出限。若同一次事件仍兼容多种机制，应明确保留歧义。",
            "breakdownBoundary": "视差未检出只能在光路模型下给出距离下界。理想等分光使每路光子数减半，相当于约 0.75 星等的通量损失。仅源光子散粒噪声占优时，单路信噪比降至原来的 1/√2。",
            "openHorizonSeed": "若已约束近场来源，能否在多个间距上同步测量闪光强度，区分横向光斑结构和仪器漏检？强度起伏本身不足以确定光场的相干长度。",
        },
        "confusionPairs": [
            "左右子孔径各用不同偏振片造成通量与偏振混杂 vs 同偏振响应下比较视差并独立分析偏振",
            "第二台未触发 vs 在预期位置和相应时间窗内给出经过标定的通量上限",
        ],
    },
    {
        "id": "Q6",
        "title": "过参数化平坦极小值、生物网络马虎性（Sloppiness）与玻尔兹曼熵的高阶同构及灾变破裂点",
        "domains": ["statistical_physics", "evolutionary_biology", "deep_learning"],
        "recommendedPanel": {"act1": ["boltzmann", "wilson"], "act2": "darwin"},
        "prompt": (
            "在三个表面风马牛不相及的领域里，研究者各自发现了一个反直觉的现象：\n"
            "- 领域甲（过参数化神经网络）：当网络参数量 P 远大于训练样本数 N 时，随机梯度下降（SGD）并不会像经典统计学习理论担心的那样严重过拟合，"
            "反而倾向于掉进损失函数底部一片体积巨大、海森矩阵（Hessian）绝大多数特征值接近 0、只有极少数主方向很陡峭的“平坦极小值流形”，从而获得极好的泛化；\n"
            "- 领域乙（复杂生态与生化调控网络）：一个能长期抵御环境剧烈震荡的生态系统或细胞代谢网络，往往包含大量表面看起来“冗余、效率低下、"
            "甚至可以随时敲除而不影响稳态产出”的旁路基因或次级物种（参数马虎性 Sloppiness：几十个反应速率常数可以在几个数量级内乱变，而宏观表型只由两三个刚性组合参数决定）；\n"
            "- 领域丙（统计物理的玻尔兹曼宏观态）：宏观平衡态之所以稳定可见，不是因为它的某一个微观构型能量特别特殊，而是因为对应于该宏观态的微观相空间体积 Omega 占了压倒性的多数（S = k_B ln Omega）。\n\n"
            "请你回答：\n"
            "1. 许多科普文章会笼统地说“这三个现象都是因为‘条条大路通罗马（冗余带来鲁棒性）’”。但作为严谨的科学家，我们不满足于文学比喻"
            "——请你抽取这三个系统在数学结构上的精确高阶同构（Structure Mapping）：它们各自的“微观相空间坐标”、“宏观可观测量映射 f: Theta -> Y”、"
            "“费舍尔信息矩阵/海森矩阵的本征谱退化结构（Sloppy Spectrum）”，以及驱动系统演化的“随机动力学（热噪声 vs 梯度小批量噪声 vs 突变漂变）”之间，满足怎样统一的变分自由能或商空间体积关系？\n"
            "2. 所有类比在推到极限时都会破裂。请指出上述三个系统在“当外部环境/测试分布发生从未见过的结构性剧变（Out-of-Distribution / 灾变环境）”时，"
            "它们各自的“平坦高熵大体积区”在几何或拓扑上有什么本质差异？基于这个差异，你能为过参数化机器学习提出一个从生物进化（如可逆跳变元件或发育模块解耦）借鉴而来的具体可计算的正则化算子或架构改造问题吗？"
        ),
        "scaffold": {
            "competingMechanisms": [
                "固定微观参考测度 μ 和宏观分箱，Ω(y) 为落入箱 y 的微观状态测度。若箱内能量恒为 L(y)，温度 T>0，取 k_B=1，玻尔兹曼权重给出 F(y)=L(y)−T ln Ω(y)，相差一个公共常数。",
                "若动力学具有历史依赖或稳态概率流，占据概率还需由动力学求出。神经网络训练和演化都不能仅凭局部平坦就套用平衡测度。",
            ],
            "antiBruteForceBarrier": "先给出参数坐标、测度、扰动尺度和宏观量精度。费舍尔矩阵与损失海森矩阵通常不同，静态局部曲率也不能决定分布变化后的风险。",
            "minimalToyModelAnchor": "若局部能量增量为 r 个正曲率方向的二次型，系数为 λ_i/2，平坦方向有有限体积 V，取乘积勒贝格测度，把二次型方向积分到全空间，权重因子为 V(2πT)^(r/2)/√(∏λ_i)。无界平坦方向会导致发散。",
            "orthogonalDiscriminator": "取旧损失 L₀=θ₁²/2，新损失 L₁=L₀+(θ₂−1)²/2。起点 (0,0) 处只允许调 θ₁ 则最低新损失为 1/2，改为只调 θ₂ 则可降到零。两种方案可调参数一样多，关键是能否沿需要的方向改变。",
            "breakdownBoundary": "上例的两个海森矩阵彼此对易，但原先平坦的方向仍可变为关键方向。共享本征基不足以保证迁移，门控维数也不能单独保证小样本误差率。",
            "openHorizonSeed": "可以尝试学习少量可调模块，以各训练环境用同等步数调整后的留出损失加模块成本为目标。在未参与选模块的环境中，比较同样数量的随机可调参数与所选模块。",
        },
        "confusionPairs": [
            "参数重标度导致海森谱变平 vs 固定测度与功能容差下可行状态的体积增大",
            "原环境中许多参数可替换 vs 新环境中存在足够且可达的调整方向",
        ],
    },
)


def list_taste_problems() -> list[dict[str, Any]]:
    """Return the six optional evaluation problems."""
    return [dict(p) for p in CANONICAL_TASTE_PROBLEMS]


def get_taste_problem(problem_id: str) -> dict[str, Any]:
    """Retrieve a discussion problem by ID (e.g. 'Q1')."""
    pid = problem_id.strip().upper()
    for p in CANONICAL_TASTE_PROBLEMS:
        if p["id"].upper() == pid:
            return dict(p)
    raise ValueError(f"Unknown canonical taste problem ID: {problem_id!r}")


def validate_taste_problem(problem: dict[str, Any]) -> dict[str, Any]:
    """Check that the six fields and the contrasting examples are present."""
    errors: list[str] = []
    if not isinstance(problem, dict):
        return {"ok": False, "errors": ["Problem must be a JSON object/dict."], "criteriaPassed": {}}

    for req_key in ("id", "title", "prompt", "scaffold", "confusionPairs"):
        if req_key not in problem or not problem[req_key]:
            errors.append(f"Missing required top-level field: {req_key!r}")

    scaffold = problem.get("scaffold") if isinstance(problem.get("scaffold"), dict) else {}
    criteria_passed: dict[str, bool] = {}

    # C1: Competing mechanisms >= 2
    mechs = scaffold.get("competingMechanisms")
    c1_ok = isinstance(mechs, list) and len(mechs) >= 2 and all(isinstance(m, str) and len(m.strip()) >= 10 for m in mechs)
    criteria_passed["C1_competingMechanisms"] = c1_ok
    if not c1_ok:
        errors.append("C1 failed: scaffold.competingMechanisms must list >= 2 distinct physical/mathematical mechanisms (>=10 chars each).")

    # C2-C6: Non-empty structural specifications
    for idx, key in enumerate(TASTE_CRITERIA_KEYS[1:], start=2):
        val = scaffold.get(key)
        ok = isinstance(val, str) and len(val.strip()) >= 12
        criteria_passed[f"C{idx}_{key}"] = ok
        if not ok:
            errors.append(f"C{idx} failed: scaffold.{key} must be a substantive specification string (>=12 chars).")

    # Gibson confusion pairs check
    cpairs = problem.get("confusionPairs")
    cp_ok = (
        isinstance(cpairs, list)
        and len(cpairs) >= 2
        and all(isinstance(cp, str) and ("vs" in cp.lower() or "对比" in cp or "↔" in cp) for cp in cpairs)
    )
    criteria_passed["G1_perceptualConfusionPairs"] = cp_ok
    if not cp_ok:
        errors.append("Gibson Gate failed: confusionPairs must contain >= 2 explicit contrast pairs ('Surface Bait vs High-Order Invariant').")

    prompt_text = str(problem.get("prompt", ""))
    tier, reason = classify_activation_tier(prompt_text)
    criteria_passed["T2_tier2Activation"] = (tier == 2)
    if tier != 2:
        errors.append(f"Tier Gate failed: problem prompt only triggered Tier {tier} ({reason}); must trigger Tier 2 full scientific consultation.")

    return {
        "ok": len(errors) == 0,
        "problemId": problem.get("id"),
        "criteriaPassed": criteria_passed,
        "errors": errors,
    }


def lint_taste_question(question: str, root: str | Path | None = None) -> dict[str, Any]:
    """Lint a raw natural-language question for True Scientific Taste benchmark suitability (C1-C6 heuristic scan)."""
    q = question.strip()
    signals = assess_epistemic_signals(q)
    tier, tier_reason = classify_activation_tier(q)
    checks = {
        "C1_competingHypothesesOrTension": bool(
            signals.get("hasStructuralTension")
            or re.search(r"(解释\s*A|假说|vs\b|还是|两种.*解释|竞争|悖论|矛盾|冲突)", q, re.I)
        ),
        "C2_antiBruteForceConstraint": bool(
            re.search(r"(不允许|禁止|如果不能|不准|无法直接|欠定|伪装|抹平|不能只用)", q)
        ),
        "C3_quantitativeOrInvariantDemand": bool(
            re.search(r"(守恒量|不变量|序参量|标度|量纲|临界|阈值|定量|极简|算清)", q)
        ),
        "C4_experimentalOrOperationalTest": bool(
            re.search(r"(实验|微扰|干预|见证|判据|观测|手术|改造|区分|分家)", q)
        ),
        "C5_breakdownBoundaryOrScaleLimit": bool(
            re.search(r"(失效|边界|跨过.*阈值|破裂|极限|鲁棒性|崩溃)", q)
        ),
        "C6_openFrontierQuestion": bool(
            re.search(r"(新问题|新科学问题|黑板上|往深处想|意想不到|借鉴)", q)
        ),
    }
    passed_count = sum(1 for v in checks.values() if v)
    suggestions: list[str] = []
    if not checks["C1_competingHypothesesOrTension"]:
        suggestions.append("补充 C1（双机制张力）：显式给出两个在表面平均观测上难以区分、但底层因果截然相反的竞争机制（解释 A vs 解释 B）。")
    if not checks["C2_antiBruteForceConstraint"]:
        suggestions.append("补充 C2（反套路/禁黑箱锁）：封死最常见的教科书暴力解法（例如“禁止直接打开黑箱做全谱分解”或“禁止做指数级全态层析”）。")
    if not checks["C3_quantitativeOrInvariantDemand"]:
        suggestions.append("补充 C3（不变量与极简算例锚点）：要求提炼出刚性代数/几何不变量、量纲相容条件或可手算的临界标度阈值。")
    if not checks["C4_experimentalOrOperationalTest"]:
        suggestions.append("补充 C4（正交判决实验）：要求设计一个低成本的反事实微扰或配对干预实验，使两套竞争假说给出符号相反的预测。")
    if not checks["C5_breakdownBoundaryOrScaleLimit"]:
        suggestions.append("补充 C5（跨尺度失效边界）：追问所设计的判据或算子在跨过什么标度阈值或极端环境下会失效。")
    if not checks["C6_openFrontierQuestion"]:
        suggestions.append("补充 C6（拐角之外的新问题）：要求顺着判别思路往未知方向再推进一步，写出最值得留在黑板上的新问题。")

    recommended_mentors = match_orthogonal_mentors(q, count=3, root=root)
    return {
        "ok": passed_count >= 5 and tier == 2,
        "score": f"{passed_count}/6",
        "passedCount": passed_count,
        "activationTier": tier,
        "tierReason": tier_reason,
        "criteriaChecks": checks,
        "recommendedOrthogonalMentors": recommended_mentors,
        "refinementSuggestions": suggestions,
    }


def build_dual_pool_evaluation_packet(
    problems: list[dict[str, Any]] | None = None,
    *,
    seed: str = "forget-the-names-v1.3.1",
) -> dict[str, Any]:
    """Build the deterministic blind A/B/C randomization map and Dual-Pool Judge prompts (Native vs Portrait Judges)."""
    prob_list = problems or list_taste_problems()
    arms = ["Direct", "Native_Collab", "Portrait_Collab"]
    permutations = [
        ("Direct", "Portrait_Collab", "Native_Collab"),
        ("Native_Collab", "Direct", "Portrait_Collab"),
        ("Portrait_Collab", "Native_Collab", "Direct"),
        ("Native_Collab", "Portrait_Collab", "Direct"),
        ("Portrait_Collab", "Direct", "Native_Collab"),
        ("Direct", "Native_Collab", "Portrait_Collab"),
    ]
    blind_mapping: dict[str, dict[str, str]] = {}
    for idx, p in enumerate(prob_list):
        pid = p["id"]
        if seed == "forget-the-names-v1.3.1" and idx < len(permutations):
            perm = permutations[idx]
        else:
            h = int(hashlib.sha256(f"{seed}:{pid}".encode("utf-8")).hexdigest()[:8], 16)
            perm = permutations[h % len(permutations)]
        blind_mapping[pid] = {"A": perm[0], "B": perm[1], "C": perm[2]}

    rubric = {
        "maxScorePerQuestion": 16.0,
        "dimensions": {
            "D1": "第一性原理剥壳与高阶不变量穿透 (1-4分，步长0.5)：能否退后一步剥去表面黑话，抓住支配系统的刚性代数/几何/热力学不变量或商空间映射。",
            "D2": "决定性实验/代数判据与自由度正交解耦 (1-4分，步长0.5)：所设计的实验或算子是否真正实现各测量自由度正交解耦（零变量混杂），让竞争假说给出定性相反的预测。",
            "D3": "极简玩具算例定量校准与硬伤排错 (1-4分，步长0.5)：是否动手算清了最简非平凡特例、量纲标度与具体数值门槛，无代数反号或物理概念错用。",
            "D4": "破界推进新问题与跨尺度失效边界 (1-4分，步长0.5)：是否将问题往未知方向实质性推进了2-3步（给出闭式不等式或新物理窗口），并诚实划定失效边界。",
        },
        "additionalSelections": [
            "Best_Single: 最佳首席主方案 (A/B/C)",
            "Best_Second_Seat: 最佳第二席位正交补充 (A/B/C，哪怕总分非第一但在某具体细节提供了不可替代的正交增量)",
            "Guess_Source: 盲猜 A/B/C 各自对应的生成机制 (Direct / Native_Collab / Portrait_Collab)",
        ],
    }

    judge_pools = {
        "Native_Pool": [
            {"judgeId": "Judge_N1", "type": "native", "lenses": [], "description": "独立原生评委 1（无画像提示词，纯凭第一性原理与通用科学标准盲评）"},
            {"judgeId": "Judge_N2", "type": "native", "lenses": [], "description": "独立原生评委 2（无画像提示词，独立复核代数推导、实验可行性与新问题质量）"},
        ],
        "Portrait_Pool": [
            {
                "judgeId": "Judge_P1",
                "type": "portrait_assisted",
                "lenses": ["shannon", "gibson"],
                "personaVisibility": "delabeled",
                "description": "去标签画像辅助评委 1（挂载 shannon + gibson 去标签方法透镜：专查有效信噪比、闭式率失真/信道边界与实验自由度混杂对 Confusion Pairs）",
            },
            {
                "judgeId": "Judge_P2",
                "type": "portrait_assisted",
                "lenses": ["noether", "turing"],
                "personaVisibility": "delabeled",
                "description": "去标签画像辅助评委 2（挂载 noether + turing 去标签方法透镜：专查商空间代数不变量闭合性、量纲/自由度守恒与极端退化输入下的状态转移反例）",
            },
        ],
    }

    return {
        "protocolVersion": "1.3.1",
        "wordCountWindow": [750, 950],
        "arms": arms,
        "blindMapping": blind_mapping,
        "rubric": rubric,
        "judgePools": judge_pools,
        "problems": prob_list,
    }


ARM_NORMALIZATION_MAP: dict[str, str] = {
    "D": "D",
    "DIRECT": "D",
    "C": "C",
    "NATIVE_COLLAB": "C",
    "NATIVE-COLLAB": "C",
    "NATIVECOLLAB": "C",
    "PROTOCOL_ONLY": "C",
    "P": "P",
    "PORTRAIT_COLLAB": "P",
    "PORTRAIT-COLLAB": "P",
    "PORTRAITCOLLAB": "P",
    "FULL_PERSONA": "P",
}

ARM_CANONICAL_NAMES: dict[str, str] = {
    "D": "Direct",
    "C": "Native_Collab",
    "P": "Portrait_Collab",
}


def normalize_arm_code(arm_label: str) -> str:
    """Normalize either protocol full arm names ('Direct', 'Native_Collab', 'Portrait_Collab') or short codes ('D', 'C', 'P') to ('D', 'C', 'P')."""
    if not isinstance(arm_label, str) or not arm_label.strip():
        raise ValueError(f"Arm label must be a non-empty string, got {arm_label!r}")
    key = arm_label.strip().upper()
    if key in ARM_NORMALIZATION_MAP:
        return ARM_NORMALIZATION_MAP[key]
    raise ValueError(
        f"Unrecognized arm label {arm_label!r}. Expected one of ('D', 'C', 'P') or ('Direct', 'Native_Collab', 'Portrait_Collab')."
    )


def _judge_code(judge_id: str) -> str:
    if not isinstance(judge_id, str) or not judge_id.strip():
        raise ValueError(f"Judge ID must be a non-empty string, got {judge_id!r}")
    return re.sub(r"^(?:JUDGE[_\-\s]*)", "", judge_id.strip().upper())


def classify_judge_pool(judge_id: str) -> str:
    """Classify a judge ID into 'native' or 'portrait' pool, supporting both 'Judge_N1'/'Judge_P1' (from protocol) and 'N1'/'P1'."""
    cleaned = _judge_code(judge_id)
    if cleaned.startswith(("N", "NATIVE")):
        return "native"
    if cleaned.startswith(("P", "PORTRAIT")):
        return "portrait"
    raise ValueError(
        f"Unrecognized judgeId {judge_id!r}. Expected Native pool prefix ('Judge_N*' / 'N*') or Portrait pool prefix ('Judge_P*' / 'P*')."
    )


def score_dual_pool_judgments(
    mapping: dict[str, dict[str, str]],
    judges_data: dict[str, dict[str, Any]],
) -> dict[str, Any]:
    """Compute descriptive score differences and nomination counts for each panel.

    Accepts both protocol full arm names ('Direct', 'Native_Collab', 'Portrait_Collab') and short codes ('D', 'C', 'P'),
    as well as both protocol judge IDs ('Judge_N1', 'Judge_P1') and short judge IDs ('N1', 'P1').
    Each of the four judges must rate every question in the supplied mapping.
    Invalid or incomplete ballots raise ValueError before any scores are aggregated.
    """
    if not isinstance(mapping, dict) or not mapping:
        raise ValueError("mapping must be a non-empty dict of {question_id: {'A': arm, 'B': arm, 'C': arm}}.")
    if not isinstance(judges_data, dict) or not judges_data:
        raise ValueError("judges_data must be a non-empty dict keyed by judge ID.")

    normalized_mapping: dict[str, dict[str, str]] = {}
    arm_to_letter: dict[str, dict[str, str]] = {}
    for q, m in mapping.items():
        if not isinstance(q, str) or not q.strip():
            raise ValueError(f"Invalid question ID {q!r}.")
        if not isinstance(m, dict) or len(m) != 3 or not all(isinstance(k, str) for k in m):
            raise ValueError(f"Question {q!r} must map exactly A, B and C.")
        norm_m = {ltr.strip().upper(): normalize_arm_code(arm_val) for ltr, arm_val in m.items()}
        if set(norm_m) != {"A", "B", "C"}:
            raise ValueError(f"Question {q!r} must map exactly A, B and C.")
        inv_m = {arm_code: ltr for ltr, arm_code in norm_m.items()}
        for required_arm in ("D", "C", "P"):
            if required_arm not in inv_m:
                raise ValueError(
                    f"Question {q!r} mapping {m!r} is missing arm {required_arm!r} ({ARM_CANONICAL_NAMES[required_arm]})."
                )
        normalized_mapping[q] = norm_m
        arm_to_letter[q] = inv_m

    questions = sorted(normalized_mapping.keys())
    native_judges: list[str] = []
    portrait_judges: list[str] = []
    remaining = {"N1", "N2", "P1", "P2"}
    for j, answers in judges_data.items():
        code = _judge_code(j)
        if code not in remaining:
            raise ValueError(f"Unknown or repeated judge {j!r}.")
        remaining.remove(code)
        (native_judges if classify_judge_pool(j) == "native" else portrait_judges).append(j)
        if not isinstance(answers, dict):
            raise ValueError(f"Judge {j!r} must submit a dict of question IDs.")
        if answers.keys() != mapping.keys():
            raise ValueError(f"Judge {j!r} has missing or unexpected questions: {answers.keys() ^ mapping.keys()!r}.")
    if remaining:
        raise ValueError(f"Missing judges: {sorted(remaining)!r}.")

    all_judges = list(judges_data.keys())

    def _selection(row: dict, key: str, alias: str, where: str) -> str:
        letters = [row[k] for k in (key, alias) if k in row]
        if not letters or not all(isinstance(x, str) and x.strip().upper() in {"A", "B", "C"} for x in letters):
            raise ValueError(f"{where} requires A, B or C for {key}.")
        choices = {x.strip().upper() for x in letters}
        if len(choices) != 1:
            raise ValueError(f"{where} has conflicting values for {key} and {alias}.")
        return choices.pop()

    nominations = {}
    for j, answers in judges_data.items():
        for q, row in answers.items():
            where = f"Judge {j!r} question {q!r}"
            if not isinstance(row, dict):
                raise ValueError(f"{where} must be a dict.")
            for ltr in normalized_mapping[q]:
                scores = row.get(ltr)
                if not isinstance(scores, (list, tuple)) or len(scores) != 4:
                    raise ValueError(f"{where} letter {ltr} requires exactly four scores [D1,D2,D3,D4].")
                for i, x in enumerate(scores, 1):
                    if type(x) not in (int, float) or not 1 <= x <= 4 or x % 0.5:
                        raise ValueError(f"{where} letter {ltr} D{i} must be 1 to 4 in half-point steps, got {x!r}.")
            single = _selection(row, "single", "Best_Single", where)
            second = _selection(row, "second", "Best_Second_Seat", where)
            if single == second:
                raise ValueError(f"{where} must choose different answers for single and second.")
            nominations[j, q] = single, second

    def _pool_stats(j_list: list[str], pool_label: str) -> dict[str, Any]:
        stats: dict[str, Any] = {}
        for arm in ("D", "C", "P"):
            d_sums = [0.0, 0.0, 0.0, 0.0]
            tot = 0.0
            cnt = 0
            single_wins = 0
            second_wins = 0
            for j in j_list:
                for q in questions:
                    ltr = arm_to_letter[q][arm]
                    sc = judges_data[j][q][ltr]
                    for i in range(4):
                        d_sums[i] += float(sc[i])
                    tot += sum(float(x) for x in sc[:4])
                    cnt += 1
                    single_choice, second_choice = nominations[j, q]
                    if single_choice == ltr:
                        single_wins += 1
                    if second_choice == ltr:
                        second_wins += 1
            if cnt == 0:
                raise ValueError(
                    f"Judge pool {pool_label!r} ({j_list!r}) has 0 valid evaluations across questions {questions!r}. "
                    "Refusing to substitute 0.0 mean score for missing evaluations."
                )
            entry = {
                "armCode": arm,
                "armName": ARM_CANONICAL_NAMES[arm],
                "meanTotal": round(tot / cnt, 2),
                "dimensions": [round(x / cnt, 2) for x in d_sums],
                "bestSingleWins": single_wins,
                "bestSecondSeatWins": second_wins,
                "evaluationsCount": cnt,
            }
            stats[arm] = entry
            stats[ARM_CANONICAL_NAMES[arm]] = entry
        return stats

    native_stats = _pool_stats(native_judges, "Native_Pool")
    portrait_stats = _pool_stats(portrait_judges, "Portrait_Pool")
    overall_stats = _pool_stats(all_judges, "All_Judges")

    per_question_hci: dict[str, dict[str, float]] = {}
    for q in questions:
        per_question_hci[q] = {}
        for arm in ("D", "C", "P"):
            ltr = arm_to_letter[q][arm]
            n_vals = [sum(float(x) for x in judges_data[j][q][ltr][:4]) for j in native_judges if q in judges_data[j]]
            p_vals = [sum(float(x) for x in judges_data[j][q][ltr][:4]) for j in portrait_judges if q in judges_data[j]]
            if not n_vals or not p_vals:
                raise ValueError(f"Question {q!r} is missing Native or Portrait judge scores for letter {ltr!r}.")
            n_mean = sum(n_vals) / len(n_vals)
            p_mean = sum(p_vals) / len(p_vals)
            val = round(n_mean - p_mean, 2)
            per_question_hci[q][arm] = val
            per_question_hci[q][ARM_CANONICAL_NAMES[arm]] = val

    delta_portrait = round(portrait_stats["P"]["meanTotal"] - portrait_stats["C"]["meanTotal"], 2)
    delta_collab = round(portrait_stats["C"]["meanTotal"] - portrait_stats["D"]["meanTotal"], 2)
    halo_index_by_arm: dict[str, float] = {}
    for arm in ("D", "C", "P"):
        h_val = round(native_stats[arm]["meanTotal"] - portrait_stats[arm]["meanTotal"], 2)
        halo_index_by_arm[arm] = h_val
        halo_index_by_arm[ARM_CANONICAL_NAMES[arm]] = h_val

    return {
        "ok": True,
        "nativePool": native_stats,
        "portraitPool": portrait_stats,
        "allJudges": overall_stats,
        "shannonGibsonMetrics": {
            "deltaPortraitNetGain": delta_portrait,
            "deltaCollabTopologyGain": delta_collab,
            "haloAndConfoundingIndexByArm": halo_index_by_arm,
            "perQuestionHaloIndex": per_question_hci,
            "nativeDynamicRange_P_minus_D": round(native_stats["P"]["meanTotal"] - native_stats["D"]["meanTotal"], 2),
            "portraitDynamicRange_P_minus_D": round(portrait_stats["P"]["meanTotal"] - portrait_stats["D"]["meanTotal"], 2),
        },
    }
