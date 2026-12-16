/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "sample_space",
  "title_zh": "样本空间与事件",
  "title_en": "Sample Space & Events",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "做随机试验前，先把“所有可能结果”列成一个集合，叫样本空间 Ω；其中我们关心的一个结果子集，叫事件。概率就是给事件“赋一个 0~1 之间的可信度”。",
  "core_en": "Before a random experiment, list all possible outcomes as a set Ω — the sample space. A subset we care about is an event. Probability assigns each event a credibility between 0 and 1.",
  "pro_zh": "样本空间 Ω 是基本结果的集合；事件是 Ω 的子集（含空集∅与 Ω 本身）。事件可并、交、补，构成事件域（σ-代数）。",
  "pro_en": "Ω is the set of elementary outcomes; an event is a subset of Ω (including ∅ and Ω). Events combine via union, intersection, complement — forming a σ-algebra.",
  "analogy_zh": "像掷骰子的“所有可能点数 {1,2,3,4,5,6}”就是样本空间；事件“掷出偶数”={2,4,6} 是它的一个子集。",
  "analogy_en": "Like a die's possible faces {1..6} = sample space; 'even roll'={2,4,6} is an event (subset).",
  "analogyLimit_zh": "骰子类比失效：真实问题的样本空间可能无穷（如等待时间），且事件未必能“数出来”，需集合语言统一描述。",
  "analogyLimit_en": "The die analogy breaks: real sample spaces can be infinite (e.g. waiting time), and events aren't always countable — set language unifies them.",
  "derivation_zh": "从“列清单”出发：试验的每一种不可再分结果是一个样本点；把样本点聚成我们关心的集合=事件。于是“发生A或B”=A∪B，“A且B”=A∩B，“A不发生”=Aᶜ。",
  "derivation_en": "List elementary outcomes as sample points; group them into sets we care about = events. 'A or B'=A∪B, 'A and B'=A∩B, 'not A'=Aᶜ.",
  "examples": [
    {
      "q_zh": "抛一枚硬币两次，样本空间是什么？事件“至少一次正面”？",
      "q_en": "Flip a coin twice: sample space? Event 'at least one head'?",
      "a_zh": "Ω={HH,HT,TH,TT}；事件={HH,HT,TH}。",
      "a_en": "Ω={HH,HT,TH,TT}; event={HH,HT,TH}."
    },
    {
      "q_zh": "事件“掷出>4”与“掷出偶数”在六面骰上交集？",
      "q_en": "Intersection of 'roll >4' and 'roll even' on a die?",
      "a_zh": "{5,6}∩{2,4,6}={6}。",
      "a_en": "{5,6}∩{2,4,6}={6}."
    }
  ],
  "boundary_zh": "反例：样本空间必须“互斥且穷尽”；事件若重叠不影响定义，但算概率时要用容斥避免重复计。",
  "boundary_en": "Counterexample: the sample space must be mutually exclusive and exhaustive; overlapping events are fine but need inclusion-exclusion to avoid double-counting.",
  "feynman_zh": "用自己的话说：样本空间和事件的关系，就像“全集”和“子集”的关系吗？",
  "feynman_en": "Explain the sample-space / event relationship like 'universe' vs 'subset'.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "A/B 测试把每次访问看成样本点，转化/未转化是事件。",
      "scene_en": "A/B testing treats each visit as a sample point; convert/no-convert are events.",
      "why_zh": "明确样本空间才能正确定义“转化率”这个概率。",
      "why_en": "A clear sample space defines the conversion-rate probability correctly.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "风险建模把市场情景列为样本点，违约是事件。",
      "scene_en": "Risk models list market scenarios as points; default is an event.",
      "why_zh": "信用违约概率 = 违约事件在样本空间中的“权重”。",
      "why_en": "Default probability = the 'weight' of the default event in the space.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述样本空间/事件定义；3 天后写出抛两次硬币的样本空间；7 天后讲事件运算与集合运算的对应。",
  "review_en": "Re-state sample space/event tomorrow; list the two-coin space in 3 days; map event ops to set ops in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ]
},
{
  "id": "prob_axiom",
  "title_zh": "概率公理",
  "title_en": "Probability Axioms",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "概率不是“凭感觉”，而是满足三条公理的赋值：①任何事件概率≥0；②整个样本空间概率=1（必发生）；③互斥事件之并的概率=各自概率之和。这三条推演出全部概率法则。",
  "core_en": "Probability isn't a feeling but an assignment satisfying three axioms: ① P(A)≥0; ② P(Ω)=1 (certain); ③ for disjoint events, P(union)=sum of probabilities. These derive all probability rules.",
  "pro_zh": "Kolmogorov 公理：P:𝓕→[0,1]，P(Ω)=1，可列可加性（互斥事件列 {Aₙ} 有 P(∪Aₙ)=ΣP(Aₙ)）。由此得 P(Aᶜ)=1−P(A)，P(∅)=0，容斥公式。",
  "pro_en": "Kolmogorov axioms: P:𝓕→[0,1], P(Ω)=1, countable additivity for disjoint {Aₙ}. Yields P(Aᶜ)=1−P(A), P(∅)=0, inclusion-exclusion.",
  "analogy_zh": "像分一块总重 1 的蛋糕：每块（事件）重量≥0，整块=1，不重叠的块重量直接相加。",
  "analogy_en": "Like dividing a cake of total weight 1: each piece (event) ≥0, whole=1, non-overlapping pieces add up.",
  "analogyLimit_zh": "蛋糕类比失效：概率是“测度”而非物理重量，可分给无穷多互斥小块（可列可加），且连续情形不能靠“数块”得到。",
  "analogyLimit_en": "The cake analogy breaks: probability is a measure, not physical weight; it can split among infinitely many disjoint pieces (countable additivity).",
  "derivation_zh": "从公理③对 A 与 Aᶜ 应用：P(A)+P(Aᶜ)=P(Ω)=1 → P(Aᶜ)=1−P(A)。对 A∪B 用 A 与 BA 互斥：P(A∪B)=P(A)+P(B)−P(A∩B)（容斥）。公理是“地基”，所有公式都是推论。",
  "derivation_en": "Apply ③ to A and Aᶜ: P(A)+P(Aᶜ)=P(Ω)=1 → P(Aᶜ)=1−P(A). For A∪B, use A and B\\A disjoint: P(A∪B)=P(A)+P(B)−P(A∩B). Axioms are the foundation; all formulas follow.",
  "examples": [
    {
      "q_zh": "若 P(A)=0.3，则 P(Aᶜ)=？",
      "q_en": "If P(A)=0.3, P(Aᶜ)=?",
      "a_zh": "0.7（互补）。",
      "a_en": "0.7 (complement)."
    },
    {
      "q_zh": "P(A)=0.5,P(B)=0.4,P(A∩B)=0.2，P(A∪B)=？",
      "q_en": "Given those, P(A∪B)=?",
      "a_zh": "0.5+0.4−0.2=0.7（容斥）。",
      "a_en": "0.5+0.4−0.2=0.7 (inclusion-exclusion)."
    }
  ],
  "boundary_zh": "反例：公理要求 P≥0 且≤1；若事件不互斥，直接相加会重复计（必须用容斥）；连续分布单点概率可为 0 但事件未必不可能。",
  "boundary_en": "Counterexample: axioms force 0≤P≤1; non-disjoint events need inclusion-exclusion; a single point can have probability 0 yet not be impossible (continuous).",
  "feynman_zh": "用自己的话说：为什么“互斥事件的并，概率直接相加”？这三条公理够不够推出所有公式？",
  "feynman_en": "Explain why disjoint unions add probabilities; are three axioms enough to derive everything?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "期权定价、风险值（VaR）都建立在概率测度之上。",
      "scene_en": "Option pricing and VaR rest on a probability measure.",
      "why_zh": "公理保证这些“概率”自洽，不会算出自相矛盾的价格。",
      "why_en": "Axioms keep these probabilities consistent, avoiding contradictory prices.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "贝叶斯推断把“先验→后验”建立在概率公理与贝叶斯公式上。",
      "scene_en": "Bayesian inference moves prior→posterior via axioms and Bayes.",
      "why_zh": "所有置信/不确定性声明都必须满足这三条才可能正确。",
      "why_en": "Every confidence/uncertainty claim must satisfy these three to be valid.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述三条公理；3 天后推导 P(Aᶜ)=1−P(A)；7 天后讲容斥公式来源。",
  "review_en": "Re-state the three axioms tomorrow; derive P(Aᶜ)=1−P(A) in 3 days; explain inclusion-exclusion in 7 days.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "classical_prob",
  "title_zh": "古典概型",
  "title_en": "Classical Probability",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "当“所有结果等可能、且有限”时（如公平骰子、洗匀的牌），某事件概率 = 有利结果数 ÷ 总结果数。这就是古典概型——最直观的概率。",
  "core_en": "When all outcomes are equally likely and finite (fair die, shuffled deck), P(event) = favorable outcomes ÷ total outcomes. That's classical probability — the most intuitive.",
  "pro_zh": "若样本空间有限且每个样本点等可能（P(ω)=1/|Ω|），则 P(A)=|A|/|Ω|。核心是“数数”：排列组合是计算有利数的工具。",
  "pro_en": "If Ω finite and equiprobable (P(ω)=1/|Ω|), then P(A)=|A|/|Ω|. The core is counting; permutations/combinations count the favorable cases.",
  "analogy_zh": "像抽奖箱里 100 张券只有 1 张中奖，摸到中奖券的概率就是 1/100——前提每张券被摸到的机会一样。",
  "analogy_en": "Like a box of 100 tickets with 1 winner: P=1/100 — provided every ticket is equally likely to be drawn.",
  "analogyLimit_zh": "抽奖类比失效：古典概型要求“真正等可能”，现实中很多事并不等可能（如天气），硬套会错；且结果必须能数清。",
  "analogyLimit_en": "The lottery analogy breaks: classical probability needs true equiprobability, which many real events lack (e.g. weather); outcomes must also be countable.",
  "derivation_zh": "等可能性 ⇒ 每个样本点概率 1/|Ω|；事件 A 含 |A| 个点，依公理③（互斥可加）P(A)=|A|·(1/|Ω|)=|A|/|Ω|。于是概率问题转化为计数问题。",
  "derivation_en": "Equiprobability ⇒ each point has 1/|Ω|; A holds |A| disjoint points, so by axiom ③ P(A)=|A|/|Ω|. Probability becomes a counting problem.",
  "examples": [
    {
      "q_zh": "掷两枚公平骰子，点数和为 7 的概率？",
      "q_en": "Two fair dice, sum=7?",
      "a_zh": "有利 6 种(1+6,2+5,3+4,4+3,5+2,6+1)，总 36 种 → 6/36=1/6。",
      "a_en": "6 favorable of 36 → 1/6."
    },
    {
      "q_zh": "一副牌抽一张是红桃 A 的概率？",
      "q_en": "Draw one card: probability of Ace of Hearts?",
      "a_zh": "1/52。",
      "a_en": "1/52."
    }
  ],
  "boundary_zh": "反例：若结果不等可能（如加权骰子），不能数数除总数；样本空间选得不对（如把“和为7”当等可能事件）会犯经典错误。",
  "boundary_en": "Counterexample: if outcomes aren't equiprobable (weighted die), don't divide by count; choosing the wrong sample space (treating 'sum=7' as equiprobable) is a classic error.",
  "feynman_zh": "用自己的话说：古典概型成立的两个前提是什么？为什么“样本空间怎么选”很关键？",
  "feynman_en": "State the two premises of classical probability; why does 'how you choose the sample space' matter?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "公平赌局、精算里的等可能损失情景用古典模型估概率。",
      "scene_en": "Fair games and actuarial equal-loss scenarios use classical models.",
      "why_zh": "但真实市场不等可能，需换更复杂模型。",
      "why_en": "Real markets aren't equiprobable, needing richer models.",
      "lens": "finance"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "随机算法、哈希冲突概率分析建立在等可能假设上。",
      "scene_en": "Randomized algorithms and hash-collision analysis assume equiprobability.",
      "why_zh": "古典概型是复杂度与可靠性分析的起点。",
      "why_en": "Classical probability is the starting point for complexity/reliability analysis.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 P(A)=|A|/|Ω|；3 天后算两骰子点数和分布；7 天后讲“样本空间选错”的经典陷阱。",
  "review_en": "Re-state P(A)=|A|/|Ω| tomorrow; compute the two-dice sum distribution in 3 days; discuss the 'wrong sample space' trap in 7 days.",
  "lenses": [
    "finance",
    "programming"
  ]
},
{
  "id": "conditional",
  "title_zh": "条件概率",
  "title_en": "Conditional Probability",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "在“已知 B 发生”的前提下，A 发生的概率叫条件概率，记作 P(A|B)=P(A∩B)/P(B)。它把我们手中的信息“更新”了一遍——也是贝叶斯定理的基石。",
  "core_en": "Given B has occurred, the probability A also occurs is the conditional probability P(A|B)=P(A∩B)/P(B). It 'updates' our information — the foundation of Bayes' theorem.",
  "pro_zh": "P(A|B)=P(A∩B)/P(B)（P(B)>0）。乘法公式 P(A∩B)=P(A)P(B|A)=P(B)P(A|B)。条件概率本身也满足三条公理。",
  "pro_en": "P(A|B)=P(A∩B)/P(B) for P(B)>0. Multiplication rule P(A∩B)=P(A)P(B|A). Conditional probability itself satisfies the three axioms.",
  "analogy_zh": "像在“已经进了一个房间（B）”的前提下，再问“房间里穿红衣服（A）的人比例”——分母从全人类换成房间内的人。",
  "analogy_en": "Like asking, given you're already in a room (B), the fraction wearing red (A) — the denominator shrinks from all people to those in the room.",
  "analogyLimit_zh": "房间类比失效：条件概率是严格的“缩小样本空间”，且 P(A|B) 与 P(B|A) 天差地别（常搞反）；现实中“已知”未必真能缩空间。",
  "analogyLimit_en": "The room analogy breaks: conditional probability strictly shrinks the sample space, and P(A|B) vs P(B|A) differ greatly (often flipped); 'given' isn't always a clean shrink.",
  "derivation_zh": "已知 B 发生 ⇒ 新样本空间变为 B；A 在新空间里占的比例 = A∩B 在 B 中的比例 = P(A∩B)/P(B)。两边乘 P(B) 即得乘法公式，串联可得链式法则。",
  "derivation_en": "B occurred ⇒ new sample space is B; A's share within it = P(A∩B)/P(B). Multiply by P(B) to get the multiplication rule; chaining gives the chain rule.",
  "examples": [
    {
      "q_zh": "两张牌中至少一张A，已知至少一张红桃，求两张都是A的概率？",
      "q_en": "Two cards, at least one Ace; given at least one Heart, P(both Aces)?",
      "a_zh": "用条件概率缩小样本空间算；经典题，答案是 1/7（需扣除非红桃A干扰）。",
      "a_en": "Shrink the space; classic result 1/7 (after removing non-heart-ace interference)."
    },
    {
      "q_zh": "P(A)=0.4,P(B)=0.5,P(A∩B)=0.2，P(A|B)=？",
      "q_en": "Given those, P(A|B)=?",
      "a_zh": "0.2/0.5=0.4。",
      "a_en": "0.2/0.5=0.4."
    }
  ],
  "boundary_zh": "反例：P(B)=0 时 P(A|B) 无定义；P(A|B) 不等于 P(B|A)；独立时 P(A|B)=P(A)（见独立性章节，可与条件概率对照）。",
  "boundary_en": "Counterexample: P(A|B) undefined when P(B)=0; P(A|B)≠P(B|A); when independent, P(A|B)=P(A).",
  "feynman_zh": "用自己的话说：为什么“已知 B”会把分母换成 P(B)？P(A|B) 和 P(B|A) 为什么不同？",
  "feynman_en": "Explain why 'given B' changes the denominator to P(B); why P(A|B) and P(B|A) differ.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "信用评分就是 P(违约|收入,负债…) 这种条件概率。",
      "scene_en": "Credit scoring is P(default | income, debt, …), a conditional probability.",
      "why_zh": "用已知客户信息更新违约概率，是风控核心。",
      "why_en": "Updating default probability with known info is core to risk control.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "朴素贝叶斯分类器全靠条件概率 P(类别|特征)。",
      "scene_en": "Naive Bayes classifiers rely on P(class | features).",
      "why_zh": "条件概率把“特征”作为已知，反推“类别”可能性。",
      "why_en": "Conditional probability treats features as given to infer class.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述 P(A|B) 公式；3 天后用乘法公式算 P(A∩B)；7 天后对比 P(A|B) 与 P(B|A)。",
  "review_en": "Re-state P(A|B) tomorrow; use the multiplication rule for P(A∩B) in 3 days; contrast P(A|B) vs P(B|A) in 7 days.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "bayes",
  "title_zh": "贝叶斯定理",
  "title_en": "Bayes' Theorem",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "贝叶斯定理教我们“用新证据更新信念”：P(假设|证据)=P(证据|假设)·P(假设)/P(证据)。它把“先验”和“似然”合成“后验”——是医学筛查、垃圾邮件过滤、机器学习的核心。",
  "core_en": "Bayes' theorem updates belief with new evidence: P(hypothesis|evidence)=P(evidence|hypothesis)·P(hypothesis)/P(evidence). It blends 'prior' and 'likelihood' into 'posterior' — core to medical screening, spam filters, ML.",
  "pro_zh": "P(A|B)=P(B|A)P(A)/P(B)，且 P(B)=P(B|A)P(A)+P(B|Aᶜ)P(Aᶜ)（全概率）。这是逆概率：由“结果推原因”。",
  "pro_en": "P(A|B)=P(B|A)P(A)/P(B), with P(B)=P(B|A)P(A)+P(B|Aᶜ)P(Aᶜ) (law of total probability). It's inverse probability: from effect to cause.",
  "analogy_zh": "像侦探办案：先有“嫌疑人A作案”的先验怀疑，看到新证据后，按“这证据在A作案时多常见、在别人作案时多常见”重新调整怀疑程度。",
  "analogy_en": "Like a detective: start with prior suspicion of suspect A, then re-weight it by how common the evidence is under A vs others.",
  "analogyLimit_zh": "侦探类比失效：贝叶斯要求先验 P(A) 与似然 P(B|A) 都可量化，且“证据”不能循环依赖；现实中先验选错会严重偏结论。",
  "analogyLimit_en": "The detective analogy breaks: Bayes needs quantifiable prior and likelihood, and evidence must not be circular; a wrong prior badly biases the conclusion.",
  "derivation_zh": "由 P(A∩B)=P(A|B)P(B)=P(B|A)P(A) 得 P(A|B)=P(B|A)P(A)/P(B)；再用全概率把 P(B) 展开成“各原因×对应似然”之和，得到可计算的完整公式。",
  "derivation_en": "From P(A∩B)=P(A|B)P(B)=P(B|A)P(A) ⇒ P(A|B)=P(B|A)P(A)/P(B); expand P(B) by total probability into a sum of 'cause × likelihood'.",
  "examples": [
    {
      "q_zh": "某病患病率1%，检测准确95%（患病必阳、健康5%假阳）。检测阳性，真患病概率？",
      "q_en": "Disease prevalence 1%, test 95% accurate; if positive, P(sick)?",
      "a_zh": "P(病|阳)=0.95×0.01/(0.95×0.01+0.05×0.99)≈16%。低得反直觉——因假阳基数大。",
      "a_en": "≈0.95·0.01/(0.95·0.01+0.05·0.99)≈16% — surprisingly low because false positives are numerous."
    },
    {
      "q_zh": "贝叶斯与条件概率的关系？",
      "q_en": "Relation between Bayes and conditional probability?",
      "a_zh": "贝叶斯是条件概率的“反向”公式，借全概率把 P(A|B) 用 P(B|A) 表示。",
      "a_en": "Bayes is the 'reverse' of conditional probability, expressing P(A|B) via P(B|A)."
    }
  ],
  "boundary_zh": "反例：先验 P(A) 接近 0 或 1 时后验极度不敏感（“ priors dominate”）；证据 P(B) 很小但非 0；基率谬误（忽略 P(A)）是经典错误。",
  "boundary_en": "Counterexample: extreme priors dominate the posterior; base-rate fallacy (ignoring P(A)) is a classic error; P(B) must be nonzero.",
  "feynman_zh": "用自己的话说：为什么“检测阳性却只有16%真患病”？贝叶斯到底在更新什么？",
  "feynman_en": "Explain why 'positive test, only 16% sick'; what is Bayes actually updating?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "欺诈检测用贝叶斯更新“这笔交易是欺诈”的后验概率。",
      "scene_en": "Fraud detection updates the posterior P(fraud | transaction).",
      "why_zh": "每笔新行为都是证据，持续更新风险评分。",
      "why_en": "Each new behavior is evidence, continuously updating risk score.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "贝叶斯推断、A/B 结论、垃圾邮件过滤都依此。",
      "scene_en": "Bayesian inference, A/B conclusions, spam filters rely on it.",
      "why_zh": "它把“新数据”严谨地融进已有判断。",
      "why_en": "It rigorously folds new data into existing judgment.",
      "lens": "datascience"
    },
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "医学筛查（见上面例题）必须用贝叶斯才不误判。",
      "scene_en": "Medical screening (see example) needs Bayes to avoid misjudgment.",
      "why_zh": "忽略患病率（基率）会把罕见病筛查说成“几乎确诊”。",
      "why_en": "Ignoring prevalence makes rare-disease screening look 'almost certain'.",
      "lens": "bio"
    }
  ],
  "review_zh": "1 天后复述贝叶斯公式；3 天后做“疾病筛查”计算；7 天后讲基率谬误。",
  "review_en": "Re-state Bayes' formula tomorrow; do the disease-screening calculation in 3 days; explain base-rate fallacy in 7 days.",
  "lenses": [
    "finance",
    "datascience",
    "bio"
  ]
},
{
  "id": "randvar",
  "title_zh": "随机变量",
  "title_en": "Random Variable",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "随机变量是把“随机结果”翻译成“数”的函数：X(ω) 给每个样本点贴一个数字标签。于是我们不必再谈抽象的集合，而是谈“X 等于多少、大于多少”的概率。",
  "core_en": "A random variable is a function turning random outcomes into numbers: X(ω) tags each sample point with a value. We then discuss 'X equals / exceeds something' instead of abstract sets.",
  "pro_zh": "X:Ω→ℝ 可测；离散型取值可数，连续型取值在区间。分布函数为 F(x)=P(X≤x)。期望、方差等都定义在 X 上。",
  "pro_en": "X:Ω→ℝ measurable; discrete (countable values) vs continuous (interval values). CDF F(x)=P(X≤x). Expectation/variance are defined on X.",
  "analogy_zh": "像给每个实验结果“打分”：掷骰子的 X=点数，明天的天气 X=温度。分数让概率变得可计算、可平均。",
  "analogy_en": "Like scoring each outcome: die → X=face, weather → X=temperature. Scores make probability computable and averageable.",
  "analogyLimit_zh": "打分类比失效：随机变量不是“变化的量”，而是确定的函数 X(ω)；“随机”来自 ω 的随机，不在 X 本身。",
  "analogyLimit_en": "The scoring analogy breaks: a random variable isn't a 'varying quantity' but a fixed function X(ω); the randomness lives in ω, not X.",
  "derivation_zh": "把事件 {ω: X(ω)≤x} 简写成 {X≤x}，其概率就是分布函数 F(x)。离散型 P(X=xᵢ)=pᵢ；连续型用密度 f 使 P(a≤X≤b)=∫ₐᵇf。于是“集合概率”升级为“函数概率”。",
  "derivation_en": "Write event {ω: X(ω)≤x} as {X≤x}; its probability is the CDF F(x). Discrete: P(X=xᵢ)=pᵢ; continuous: density f with P(a≤X≤b)=∫f. 'Set probability' upgrades to 'function probability'.",
  "examples": [
    {
      "q_zh": "抛硬币3次，X=正面次数，取值与分布？",
      "q_en": "3 coin flips, X=#heads: values and distribution?",
      "a_zh": "X∈{0,1,2,3}，P分别为 1/8,3/8,3/8,1/8（二项）。",
      "a_en": "X∈{0,1,2,3} with 1/8,3/8,3/8,1/8 (binomial)."
    },
    {
      "q_zh": "随机变量与普通变量区别？",
      "q_en": "Random vs ordinary variable?",
      "a_zh": "普通变量是未知但固定的数；随机变量的“值”随随机结果而变，用概率描述。",
      "a_en": "An ordinary variable is unknown-but-fixed; a random variable's value varies with the outcome, described by probability."
    }
  ],
  "boundary_zh": "反例：随机变量取值可负、可连续；F(x) 单调右连续、lim→1；不能把 X 当成确定数做代数（X+Y 的分布≠分布相加）。",
  "boundary_en": "Counterexample: X can be negative/continuous; F is monotone right-continuous tending to 1; don't treat X as a fixed number in algebra.",
  "feynman_zh": "用自己的话说：随机变量到底“随机”在哪里？为什么说它是函数不是变量？",
  "feynman_en": "Explain where a random variable is 'random'; why it's a function, not a variable.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "传感器读数、噪声都建模成随机变量再分析可靠性。",
      "scene_en": "Sensor readings and noise are modeled as random variables for reliability.",
      "why_zh": "用分布描述“读数落在某范围的概率”，才能做容差设计。",
      "why_en": "Describing 'reading in a range' via distributions enables tolerance design.",
      "lens": "engineering"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "资产收益、利率都看作随机变量做定价与风控。",
      "scene_en": "Asset returns and rates are random variables for pricing/risk.",
      "why_zh": "风险本质就是收益分布的不确定性。",
      "why_en": "Risk is fundamentally the uncertainty in the return distribution.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述随机变量是函数；3 天后写一个离散分布；7 天后区分离散与连续。",
  "review_en": "Re-state that a random variable is a function tomorrow; write a discrete distribution in 3 days; distinguish discrete vs continuous in 7 days.",
  "lenses": [
    "engineering",
    "finance"
  ]
},
{
  "id": "expectation",
  "title_zh": "期望",
  "title_en": "Expectation",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "期望是随机变量的“长期平均”或“加权中心”：离散型 E[X]=Σxᵢpᵢ，连续型 E[X]=∫xf(x)dx。它不是“最可能的值”，而是无数次试验后的平均值。",
  "core_en": "Expectation is the 'long-run average' or weighted center: discrete E[X]=Σxᵢpᵢ, continuous E[X]=∫x f(x)dx. It's not the 'most likely value' but the average over infinitely many trials.",
  "pro_zh": "线性性质 E[aX+b]=aE[X]+b、E[X+Y]=E[X]+E[Y]（无需独立）。条件期望 E[X|Y] 是随机变量。",
  "pro_en": "Linearity: E[aX+b]=aE[X]+b, E[X+Y]=E[X]+E[Y] (no independence needed). Conditional expectation E[X|Y] is itself a random variable.",
  "analogy_zh": "像赌场长期必赚的“平均进账”：单次结果随机，但按概率加权后的平均值（期望）决定谁是赢家。",
  "analogy_en": "Like a casino's long-run take: single outcomes vary, but the probability-weighted average (expectation) decides who wins.",
  "analogyLimit_zh": "赌场类比失效：期望可能是取不到的值（如抛硬币期望 0.5 元但只能得 0 或 1）；且“长期平均”要大量试验才逼近，短期可差很远。",
  "analogyLimit_en": "The casino analogy breaks: expectation may be an impossible value (0.5 from a 0/1 coin); and 'long-run average' only approximates after many trials.",
  "derivation_zh": "从离散定义 E[X]=Σxᵢpᵢ：把每个取值按概率加权求和即“概率平均”。线性由求和/积分的线性直接得到，于是 E[X+Y] 无论 X,Y 是否独立都=各自期望之和。",
  "derivation_en": "Discrete E[X]=Σxᵢpᵢ is the probability-weighted average. Linearity follows from linearity of sum/integral, so E[X+Y]=E[X]+E[Y] regardless of independence.",
  "examples": [
    {
      "q_zh": "公平骰子点数的期望？",
      "q_en": "Expected value of a fair die?",
      "a_zh": "(1+2+3+4+5+6)/6=3.5。",
      "a_en": "(1+2+3+4+5+6)/6=3.5."
    },
    {
      "q_zh": "E[2X+3]=？（已知 E[X]=5）",
      "q_en": "E[2X+3] given E[X]=5?",
      "a_zh": "2×5+3=13（线性）。",
      "a_en": "2·5+3=13 (linearity)."
    }
  ],
  "boundary_zh": "反例：期望可能不在取值集合内；某些分布期望不存在（积分/级数不收敛，如柯西分布）；E[XY]=E[X]E[Y] 仅当独立或无关。",
  "boundary_en": "Counterexample: expectation may be outside the value set; some distributions lack a finite expectation (Cauchy); E[XY]=E[X]E[Y] only when independent/uncorrelated.",
  "feynman_zh": "用自己的话说：期望是“最可能的值”吗？为什么线性性质这么好用？",
  "feynman_en": "Is expectation the 'most likely value'? Why is linearity so useful?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "期权公允价 = 未来收益期望按无风险利率贴现。",
      "scene_en": "Option fair value = discounted expected future payoff.",
      "why_zh": "期望把不确定收益折算成今天该付多少。",
      "why_en": "Expectation converts uncertain payoff into today's fair price.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "模型损失函数的期望决定泛化误差。",
      "scene_en": "The expected loss function governs generalization error.",
      "why_zh": "我们优化的其实是“平均表现”而非单次。",
      "why_en": "We optimize average performance, not a single trial.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述期望定义；3 天后算一个离散期望；7 天后讲期望可能取不到。",
  "review_en": "Re-state expectation's definition tomorrow; compute a discrete expectation in 3 days; explain expectation may be unattainable in 7 days.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "variance",
  "title_zh": "方差与协方差",
  "title_en": "Variance & Covariance",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "方差度量“随机变量离它的期望平均有多远”：Var(X)=E[(X−E[X])²]。标准差是其平方根，与 X 同单位。协方差 Cov(X,Y) 度量两变量“同涨同跌”的程度；相关系数是标准化后的协方差。",
  "core_en": "Variance measures how far X strays from its mean on average: Var(X)=E[(X−E[X])²]. Std dev is its square root (same units). Cov(X,Y) measures whether X,Y move together; correlation is the standardized covariance.",
  "pro_zh": "Var(X)=E[X²]−(E[X])²；Var(aX+b)=a²Var(X)。Cov(X,Y)=E[(X−μₓ)(Y−μᵧ)]；独立⇒协方差 0（反之不必然）。相关系数 ρ=Cov/σₓσᵧ∈[−1,1]。",
  "pro_en": "Var(X)=E[X²]−(E[X])²; Var(aX+b)=a²Var(X). Cov(X,Y)=E[(X−μₓ)(Y−μᵧ)]; independent ⇒ covariance 0 (not conversely). ρ=Cov/σₓσᵧ∈[−1,1].",
  "analogy_zh": "像一群人的身高：期望是平均身高，方差是大家“散开”的程度；协方差像两群人——一个高另一个也高的倾向。",
  "analogy_en": "Like people's heights: expectation is average height, variance is how spread out they are; covariance is like two groups — the tendency that one tall means the other tall.",
  "analogyLimit_zh": "身高类比失效：方差“平方”后单位变了（要开方才直观），且协方差为 0 不代表独立（可能非线性相关）。",
  "analogyLimit_en": "The height analogy breaks: variance squares the unit (needs sqrt for intuition), and zero covariance ≠ independence (possible nonlinear dependence).",
  "derivation_zh": "方差用“偏差平方的期望”避免正负抵消；展开 E[(X−μ)²]=E[X²]−2μE[X]+μ²=E[X²]−μ²。协方差同理展开为 E[XY]−μₓμᵧ；相关系数除以标准差消量纲。",
  "derivation_en": "Variance squares deviations to avoid cancellation; expanding E[(X−μ)²]=E[X²]−μ². Covariance expands to E[XY]−μₓμᵧ; correlation divides by std devs to remove units.",
  "examples": [
    {
      "q_zh": "公平骰子点数的方差？",
      "q_en": "Variance of a fair die?",
      "a_zh": "E[X²]=(1+4+9+16+25+36)/6=15.17，μ=3.5，Var=15.17−12.25=2.92。",
      "a_en": "E[X²]=15.17, μ=3.5, Var=2.92."
    },
    {
      "q_zh": "Var(2X+3)=？",
      "q_en": "Var(2X+3)=?",
      "a_zh": "4·Var(X)（+常数不影响离散度）。",
      "a_en": "4·Var(X) (constants don't affect spread)."
    }
  ],
  "boundary_zh": "反例：方差=0 当且仅当 X 几乎必然为常数；协方差 0 不⇒独立；相关系数只测线性关系，非线性相关测不出。",
  "boundary_en": "Counterexample: Var=0 iff X is almost surely constant; covariance 0 ≠ independent; correlation only captures linear relations.",
  "feynman_zh": "用自己的话说：为什么方差要“平方”？协方差为 0 就一定独立吗？",
  "feynman_en": "Why does variance 'square' deviations? Does zero covariance imply independence?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "资产方差=风险（波动率），协方差矩阵定投资组合风险。",
      "scene_en": "Asset variance = risk (volatility); covariance matrix sets portfolio risk.",
      "why_zh": "分散投资靠协方差<0 抵消风险。",
      "why_en": "Diversification relies on negative covariance to cancel risk.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征方差小=信息少；协方差矩阵是 PCA 的输入。",
      "scene_en": "Low feature variance = little info; covariance matrix feeds PCA.",
      "why_zh": "相关系数帮发现冗余/强相关特征。",
      "why_en": "Correlation reveals redundant/strong features.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述方差公式 Var=E[X²]−μ²；3 天后算一个方差；7 天后讲协方差为0≠独立。",
  "review_en": "Re-state Var=E[X²]−μ² tomorrow; compute a variance in 3 days; explain zero covariance ≠ independence in 7 days.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "law_large",
  "title_zh": "大数定律",
  "title_en": "Law of Large Numbers",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "大数定律说：独立重复试验的平均，随着次数增多，会越来越稳地逼近真实期望。它是“频率趋近于概率”“长期平均靠谱”的数学保证。",
  "core_en": "The Law of Large Numbers: the average of independent repeated trials converges (in probability / almost surely) to the true expectation as trials grow. It guarantees 'frequency approaches probability' and 'long-run averages are reliable'.",
  "pro_zh": "弱大数定律：对独立同分布、有限期望 μ 的 Xᵢ，样本均值 X̄ₙ →μ（依概率）。强大数定律进一步保证几乎必然收敛。",
  "pro_en": "Weak LLN: i.i.d. with finite mean μ ⇒ sample mean X̄ₙ→μ in probability. Strong LLN gives almost-sure convergence.",
  "analogy_zh": "像抛很多次硬币：抛10次可能6次正面（偏离），抛10000次比例几乎必接近 0.5——次数越多越稳。",
  "analogy_en": "Like many coin flips: 10 flips may show 6 heads, but 10000 flips' proportion is almost surely near 0.5 — more trials, steadier.",
  "analogyLimit_zh": "硬币类比失效：大数定律是“平均”收敛，不是“单次”变准；且要求独立同分布、期望有限，赌徒谬误（以为该出正面了）正是违反它。",
  "analogyLimit_en": "The coin analogy breaks: LLN is about the average, not single flips becoming accurate; it needs i.i.d. finite mean, and the gambler's fallacy violates it.",
  "derivation_zh": "用切比雪夫不等式：P(|X̄ₙ−μ|≥ε)≤Var(X)/(nε²)→0（n→∞）。即样本均值偏离真值超过任意 ε 的概率趋于 0——这就是弱大数定律。",
  "derivation_en": "By Chebyshev: P(|X̄ₙ−μ|≥ε)≤Var(X)/(nε²)→0 as n→∞. So the chance the mean deviates by more than any ε tends to 0 — the Weak LLN.",
  "examples": [
    {
      "q_zh": "抛10次与抛10000次，正面比例哪个更可能接近0.5？",
      "q_en": "10 vs 10000 flips: which proportion is more likely near 0.5?",
      "a_zh": "10000次（方差被 n 除，波动更小）。",
      "a_en": "10000 (variance divided by n, less fluctuation)."
    },
    {
      "q_zh": "大数定律能保证“下次该出正面”吗？",
      "q_en": "Does LLN guarantee 'next flip should be heads'?",
      "a_zh": "不能——每次独立，定律只谈长期平均，不谈单次（赌徒谬误）。",
      "a_en": "No — flips are independent; LLN is about the long-run average, not the next flip."
    }
  ],
  "boundary_zh": "反例：要求期望有限（柯西分布无大数定律）；收敛的是“平均”不是“和”；依概率收敛≠几乎必然（弱 vs 强）。",
  "boundary_en": "Counterexample: needs finite expectation (Cauchy has none); it's the average, not the sum, that converges; in-probability ≠ almost-sure.",
  "feynman_zh": "用自己的话说：大数定律在说什么？为什么“赌徒谬误”是错的？",
  "feynman_en": "Explain what LLN says; why the gambler's fallacy is wrong.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "保险靠大数定律把个体风险汇聚成可预测的总赔付。",
      "scene_en": "Insurance pools individual risk into predictable total claims via LLN.",
      "why_zh": "保单够多，实际赔付比例逼近预期。",
      "why_en": "Enough policies make actual claims approach the expectation.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "用大样本估计均值/概率，靠大数定律保证估计收敛。",
      "scene_en": "Estimating means/probabilities from big samples relies on LLN for convergence.",
      "why_zh": "这是“数据越多越准”的理论根基。",
      "why_en": "The theoretical root of 'more data, better estimate'.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述大数定律结论；3 天后用切比雪夫说明收敛；7 天后辨析赌徒谬误。",
  "review_en": "Re-state LLN's conclusion tomorrow; use Chebyshev to show convergence in 3 days; debunk the gambler's fallacy in 7 days.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "clt",
  "title_zh": "中心极限定理",
  "title_en": "Central Limit Theorem",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "中心极限定理是统计学的支柱：无论原始分布长什么样（只要方差有限），大量独立样本的平均都会近似服从正态分布。它让“用正态做推断”在数学上站得住脚。",
  "core_en": "The Central Limit Theorem is statistics' backbone: no matter the original distribution (finite variance), the average of many independent samples is approximately normal. It justifies using the normal distribution for inference.",
  "pro_zh": "设 Xᵢ i.i.d.，均值 μ、方差 σ²，则 √n(X̄ₙ−μ)/σ → N(0,1)（依分布）。样本和也近似正态。这是置信区间、假设检验的理论基础。",
  "pro_en": "For i.i.d. Xᵢ with mean μ, variance σ²: √n(X̄ₙ−μ)/σ → N(0,1) in distribution. Sample sums are approximately normal — the basis of confidence intervals and tests.",
  "analogy_zh": "像无数微小随机扰动叠加：每个扰动长相各异，但叠加后的总量却稳定地呈“中间高两边低”的钟形。",
  "analogy_en": "Like countless tiny random perturbations stacking: each looks different, yet their sum stably forms a bell shape (high middle, low tails).",
  "analogyLimit_zh": "钟形类比失效：CLT 要求“大量、独立、方差有限”，少数样本或厚尾分布（方差无穷）下钟形不成立；且是“近似”非“精确”。",
  "analogyLimit_en": "The bell analogy breaks: CLT needs 'many, independent, finite variance'; few samples or heavy tails (infinite variance) don't bell-shape; and it's approximate, not exact.",
  "derivation_zh": "用特征函数：独立和的特征函数=各特征函数之积；把标准化平均的特征函数在 0 处展开，消去一阶、保留二阶，极限恰为 e^(−t²/2)——正是标准正态的特征函数。",
  "derivation_en": "Via characteristic functions: the sum's cf is the product; expand the standardized mean's cf at 0, drop first order, keep second — the limit is e^(−t²/2), the standard normal's cf.",
  "examples": [
    {
      "q_zh": "掷很多次骰子，点数的平均近似什么分布？",
      "q_en": "Many die rolls: what distribution does the average approach?",
      "a_zh": "正态分布（CLT），均值3.5、方差2.92/n。",
      "a_en": "Normal (CLT), mean 3.5, variance 2.92/n."
    },
    {
      "q_zh": "CLT 与“原始分布是正态”有关吗？",
      "q_en": "Does CLT require the original distribution to be normal?",
      "a_zh": "无关——原始分布任意（方差有限即可），是“平均”趋近正态。",
      "a_en": "No — the original can be anything (finite variance); it's the average that turns normal."
    }
  ],
  "boundary_zh": "反例：样本量太小不近似；方差无穷（如帕累托重尾）不成立；收敛速度依赖原始分布偏度。",
  "boundary_en": "Counterexample: too few samples don't approximate; infinite variance (heavy-tailed) fails; convergence speed depends on skewness.",
  "feynman_zh": "用自己的话说：为什么“平均”会趋近正态，而原始分布不用是正态？",
  "feynman_en": "Explain why the average tends to normal even when the original isn't normal.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "A/B 测试、置信区间都默认“均值估计近似正态”。",
      "scene_en": "A/B tests and confidence intervals assume the mean estimate is approximately normal.",
      "why_zh": "CLT 让小样本均值也能用正态推断。",
      "why_en": "CLT lets even modest samples use normal inference.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "测量误差叠加、质量控制图依赖正态近似。",
      "scene_en": "Stacked measurement errors and control charts rely on normal approximation.",
      "why_zh": "无数微小误差叠加→近似正态，便于设上下限。",
      "why_en": "Many tiny errors sum → roughly normal, easing limit setting.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述 CLT 结论；3 天后说明“为什么均值近似正态”；7 天后讲“样本量小”的失效。",
  "review_en": "Re-state CLT tomorrow; explain 'why the mean is approximately normal' in 3 days; discuss small-sample failure in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ]
},
{
  "id": "estimation",
  "title_zh": "参数估计",
  "title_en": "Parameter Estimation",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "参数估计是用样本数据去猜总体参数（如均值 μ、比例 p）：点估计给一个“最佳猜测值”（如样本均值），区间估计给一个“大概率罩住真值”的区间（置信区间）。",
  "core_en": "Parameter estimation uses sample data to guess population parameters (mean μ, proportion p): point estimation gives a 'best guess' (e.g. sample mean); interval estimation gives a range 'likely covering the truth' (confidence interval).",
  "pro_zh": "点估计追求无偏性（E[θ̂]=θ）与一致性（大样本收敛真值）。置信区间 [θ̂±z·SE]：在重复抽样下有 (1−α) 比例覆盖真值（频率派解释）。",
  "pro_en": "Point estimators seek unbiasedness (E[θ̂]=θ) and consistency. CI [θ̂±z·SE] covers the true value in (1−α) of repeated samples (frequentist).",
  "analogy_zh": "像用一勺汤尝整锅咸淡（点估计），并说明“我有95%把握整锅咸淡在这勺附近±一点”（置信区间）。",
  "analogy_en": "Like tasting one spoon of soup to guess the whole pot's saltiness (point estimate), plus 'I'm 95% sure the whole pot is within this spoon ± a bit' (CI).",
  "analogyLimit_zh": "尝汤类比失效：置信区间不是说“真值有95%概率在区间里”（真值是固定的），而是“这样造的区间方法有95%覆盖真值”；且一勺未必代表整锅（抽样偏差）。",
  "analogyLimit_en": "The soup analogy breaks: a CI doesn't mean 'the true value has 95% chance to be inside' (the truth is fixed); it means 'this method's intervals cover it 95% of the time'.",
  "derivation_zh": "由 CLT，样本均值≈正态，于是 θ̂±z_{α/2}·σ/√n 给出置信区间；σ 未知时用样本标准差 s 代替（t 分布修正小样本）。无偏性由 E[θ̂]=θ 检验。",
  "derivation_en": "By CLT, the sample mean ≈ normal, so θ̂±z_{α/2}·σ/√n is a CI; unknown σ uses sample s (t-distribution corrects small samples). Unbiasedness checks E[θ̂]=θ.",
  "examples": [
    {
      "q_zh": "样本均值作为 μ 的估计，为什么常用？",
      "q_en": "Why is the sample mean the usual estimator of μ?",
      "a_zh": "无偏（E[X̄]=μ）且一致（大样本收敛 μ），还有效（方差最小）。",
      "a_en": "Unbiased (E[X̄]=μ), consistent, and efficient (min variance)."
    },
    {
      "q_zh": "95% 置信区间的含义？",
      "q_en": "Meaning of a 95% confidence interval?",
      "a_zh": "重复抽样下，这样造的区间约有95%罩住真值（单次要么罩住要么没罩住）。",
      "a_en": "Over repeated sampling, ~95% of such intervals cover the truth (any single one either does or doesn't)."
    }
  ],
  "boundary_zh": "反例：无偏≠精确（可能方差大）；置信区间不是“真值在区间内的概率”；小样本、非随机样本会让估计失效。",
  "boundary_en": "Counterexample: unbiased ≠ precise (could have large variance); a CI is not 'probability the truth is inside'; small/non-random samples break estimation.",
  "feynman_zh": "用自己的话说：点估计和区间估计区别？95%置信区间到底在说什么？",
  "feynman_en": "Distinguish point vs interval estimation; what does '95% CI' actually say?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "A/B 实验用置信区间判断“提升是否显著”。",
      "scene_en": "A/B tests use CIs to judge 'is the lift significant'.",
      "why_zh": "区间不跨0才算有把握的提升。",
      "why_en": "A CI not crossing 0 means a confident lift.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "风险参数（波动率）用历史样本估计并给置信带。",
      "scene_en": "Risk params (volatility) are estimated from history with confidence bands.",
      "why_zh": "参数不确定时，区间比点值更诚实。",
      "why_en": "When parameters are uncertain, intervals are more honest than point values.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述点估计/区间估计；3 天后写出均值置信区间公式；7 天后讲“95%”正确含义。",
  "review_en": "Re-state point/interval estimation tomorrow; write the mean-CI formula in 3 days; explain what '95%' really means in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ]
},
{
  "id": "hypothesis",
  "title_zh": "假设检验",
  "title_en": "Hypothesis Testing",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "prob",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "core_zh": "假设检验用样本判断“某个主张（原假设 H₀）是否该被推翻”：先假设 H₀ 成立，算出现当前数据（或更极端）的概率 p；p 太小就说“这不太可能，推翻 H₀”。",
  "core_en": "Hypothesis testing uses data to judge whether a claim (null H₀) should be rejected: assume H₀, compute p = probability of the observed (or more extreme) data; if p is too small, 'this is unlikely, reject H₀'.",
  "pro_zh": "设定显著性水平 α（如0.05）；p<α 则拒绝 H₀。两类错误：Ⅰ类（弃真）、Ⅱ类（取伪）。功效=1−P(Ⅱ类)。检验统计量通常依 CLT 近似正态。",
  "pro_en": "Set significance α (e.g. 0.05); reject H₀ if p<α. Two errors: Type I (false reject), Type II (false accept). Power=1−P(Type II). Test statistics are usually CLT-normal.",
  "analogy_zh": "像法庭“无罪推定”：先当被告无罪（H₀），除非证据反常到极不可能（p极小），否则不定罪。",
  "analogy_en": "Like 'innocent until proven guilty' in court: assume the defendant innocent (H₀) unless evidence is so improbable (tiny p) that guilt is declared.",
  "analogyLimit_zh": "法庭类比失效：p 值不是“H₀为真的概率”，而是“H₀真时见到这数据的概率”；p 大≠H₀为真，只是“没足够证据推翻”。",
  "analogyLimit_en": "The court analogy breaks: p is NOT 'probability H₀ is true' but 'probability of this data if H₀ true'; large p ≠ H₀ true, just 'no enough evidence to reject'.",
  "derivation_zh": "在 H₀ 下，检验统计量（如 (X̄−μ₀)/(σ/√n)）近似标准正态；p=P(|Z|≥|z_obs|) 是“更极端”的尾概率。p<α 即尾概率小于阈值，拒绝 H₀。",
  "derivation_en": "Under H₀, the test statistic ≈ standard normal; p=P(|Z|≥|z_obs|) is the tail probability of 'more extreme'. p<α means the tail is below threshold → reject H₀.",
  "examples": [
    {
      "q_zh": "p=0.03，α=0.05，结论？",
      "q_en": "p=0.03, α=0.05: conclusion?",
      "a_zh": "拒绝 H₀（p<α）。",
      "a_en": "Reject H₀ (p<α)."
    },
    {
      "q_zh": "p 值大能证明 H₀ 为真吗？",
      "q_en": "Does a large p prove H₀ true?",
      "a_zh": "不能，只说明“没足够证据推翻”。",
      "a_en": "No — only 'not enough evidence to reject'."
    }
  ],
  "boundary_zh": "反例：p 值依赖抽样方案与多重比较（多次检验会放大假阳性）；效应大小与样本量也重要，p 小未必实际有意义。",
  "boundary_en": "Counterexample: p depends on sampling plan and multiple comparisons (many tests inflate false positives); effect size and sample size matter — small p ≠ practically significant.",
  "feynman_zh": "用自己的话说：p 值到底是什么？为什么“p大”不等于“H₀为真”？",
  "feynman_en": "Explain what a p-value really is; why 'large p' ≠ 'H₀ true'.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "A/B 显著性、特征重要性筛选都靠假设检验。",
      "scene_en": "A/B significance and feature selection rely on hypothesis tests.",
      "why_zh": "避免把随机波动误当真实效果（需 p 与效应量并重）。",
      "why_en": "Avoid mistaking noise for real effect (pair p with effect size).",
      "lens": "datascience"
    },
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "新药临床试验用检验判断药物是否真有效。",
      "scene_en": "Clinical trials use tests to judge if a drug truly works.",
      "why_zh": "严谨的检验防止把安慰剂效应当疗效。",
      "why_en": "Rigorous tests prevent mistaking placebo for efficacy.",
      "lens": "bio"
    }
  ],
  "review_zh": "1 天后复述 p 值定义；3 天后说明两类错误；7 天后讲“p大≠H₀为真”。",
  "review_en": "Re-state the p-value definition tomorrow; describe the two error types in 3 days; explain 'large p ≠ H₀ true' in 7 days.",
  "lenses": [
    "datascience",
    "bio"
  ]
}
  );
})();
