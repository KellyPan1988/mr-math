/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "it_selfinfo",
  "title_zh": "自信息",
  "title_en": "Self-Information",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad"
  ],
  "diagram": "probability",
  "core_zh": "自信息回答一个问题：某个具体结果出现时，带给我多少“意外”？定义 I(x) = −log p(x)。概率越小的事件越罕见，一旦发生就越出人意料，携带的信息量就越大；必然事件（p=1）毫无意外，信息量为 0。对数底取 2 时单位是 bit（比特），取 e 时是 nat（奈特）。它度量的是“单个结果”的惊讶程度，把所有结果按概率平均之后，才得到熵。",
  "core_en": "Self-information answers: how surprised should I be when a specific outcome occurs? Define I(x) = −log p(x). The rarer an event, the more unexpected it is and the more information it carries; a certain event (p=1) carries none. Base-2 logs give bits, base-e logs give nats. It measures a single outcome's surprise; averaging over all outcomes gives entropy.",
  "pro_zh": "对离散随机变量 X 的取值 x：I(x) = −log p(x) = log(1/p(x))，且 I(x) ≥ 0。单位由对数底决定：log₂→bit，ln→nat，log₁₀→hartley，三者只差常数倍（1 nat ≈ 1.443 bit）。三条关键性质：①单调性——p 越小 I 越大；②确定性——I(x)=0 当且仅当 p(x)=1；③独立可加——若 X⊥Y，则联合事件自信息 I(x,y)=−log[p(x)p(y)]=I(x)+I(y)。它也称“意外度”(surprisal)。务必区分：自信息针对单次结果，熵 H(X)=E[I(X)]=Σ p(x)I(x) 才是整个分布的平均值。",
  "pro_en": "For a value x of a discrete X: I(x) = −log p(x) = log(1/p(x)), with I(x) ≥ 0. Units follow the log base: log₂→bit, ln→nat, log₁₀→hartley (differ only by constants, 1 nat ≈ 1.443 bit). Three properties: (1) monotone — smaller p, larger I; (2) certainty — I(x)=0 iff p(x)=1; (3) additivity for independence — if X⊥Y, then I(x,y)=−log[p(x)p(y)]=I(x)+I(y). Also called 'surprisal'. Key distinction: self-information is per outcome; entropy H(X)=E[I(X)] averages it over the distribution.",
  "analogy_zh": "像“消息的新闻价值”：太阳照常升起（几乎必然）没人报道，信息量为 0；而“某地发生罕见大地震”（极小概率）则极其震撼，信息量巨大。越少见的事，一旦发生，告诉我们的“新东西”越多。",
  "analogy_en": "Like the news value of a message: 'the sun rose as usual' (near-certain) makes no news (zero info), while 'a rare major earthquake' (tiny probability) is shocking and information-rich. The rarer the event, the more new information its occurrence conveys.",
  "analogyLimit_zh": "新闻价值类比失效：新闻价值还掺了主观“重要性”，而自信息只由概率客观决定；此外概率为 0 的事件自信息无从定义（形式上 +∞，但它本不会发生），类比里“不可能的事上新闻”只是修辞。",
  "analogyLimit_en": "The news analogy breaks: news value mixes in subjective importance, whereas self-information depends only on probability; also an event with p=0 has undefined (formally infinite) self-information since it cannot occur — 'impossible news' is only rhetoric.",
  "derivation_zh": "为什么用 −log 而不是别的？三条合理公理即可锁定它：①信息量随概率减小而增大（罕见更有信息）；②必然事件信息量为 0；③独立事件的信息量相加。第③条要求 f(p(x,y))=f(p(x))+f(p(y))，而独立时 p(x,y)=p(x)p(y)，于是需满足函数方程 f(ab)=f(a)+f(b)。这是柯西方程，其连续解为 f(p)=−k·log p。取 k 使 log 以 2 为底，即得 I(x)=−log₂p(x)，单位为 bit。对数的本质作用：把“概率相乘”翻译成“信息相加”。",
  "derivation_en": "Why −log? Three reasonable axioms pin it down: (1) info grows as probability shrinks; (2) certain event has zero info; (3) independent events' info adds. Axiom (3) requires f(p(x,y))=f(p(x))+f(p(y)), and independence gives p(x,y)=p(x)p(y), so we need f(ab)=f(a)+f(b) — Cauchy's equation, whose continuous solution is f(p)=−k·log p. Choosing base 2 gives I(x)=−log₂p(x) in bits. The log's essential role: translate 'probabilities multiply' into 'information adds'.",
  "examples": [
    {
      "q_zh": "抛一枚公平硬币得正面的自信息是多少？",
      "q_en": "Self-information of heads from a fair coin?",
      "a_zh": "p(正面)=0.5，I=−log₂0.5=1 bit。一枚公平硬币的结果恰好携带 1 比特——这正是 bit 的定义直觉。",
      "a_en": "p(heads)=0.5, I=−log₂0.5=1 bit — a fair coin's outcome carries exactly one bit, the very intuition behind the unit."
    },
    {
      "q_zh": "某事件概率 p=1/8，求自信息（bit 与 nat）。",
      "q_en": "An event has p=1/8; self-information in bits and nats?",
      "a_zh": "bit：−log₂(1/8)=3 bit；nat：−ln(1/8)=2.079 nat。概率每减半，bit 数就 +1。",
      "a_en": "bits: −log₂(1/8)=3 bit; nats: −ln(1/8)=2.079 nat. Each halving of probability adds one bit."
    },
    {
      "q_zh": "必然事件 p=1 与几乎不可能事件 p→0 的自信息？",
      "q_en": "Self-information of a certain event (p=1) and a near-impossible one (p→0)?",
      "a_zh": "p=1 时 I=−log₂1=0 bit（毫无信息）；p→0 时 I→+∞（一旦发生，震撼无穷大，但它概率为 0 不会发生）。",
      "a_en": "p=1 ⇒ I=0 bit (no info); p→0 ⇒ I→+∞ (infinitely surprising if it occurred, but it has probability 0)."
    }
  ],
  "boundary_zh": "反例与易错点：①把自信息当成熵——前者是单次结果，后者是期望，别混用；②p=0 时 −log p 无定义，别硬算；③混用底数——1 nat≈1.443 bit，同一问题必须统一底数，否则数值差一个倍数；④“惊讶”只是用概率量化的客观量，不等于人的主观情绪强度。",
  "boundary_en": "Pitfalls: (1) confusing self-information with entropy — the former is per outcome, the latter is its expectation; (2) p=0 makes −log p undefined, don't force it; (3) mixing log bases — 1 nat≈1.443 bit, keep one base or values differ by a factor; (4) 'surprise' is a probability-based objective measure, not literal human emotion.",
  "feynman_zh": "用自己的话说：为什么罕见事件信息量大？独立事件的信息为什么能相加？−log 到底是怎么“把概率相乘变成信息相加”的？",
  "feynman_en": "In your own words: why do rare events carry more information? Why can independent events' information be added? How exactly does −log 'turn multiplying probabilities into adding information'?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "异常检测中，一条行为的“意外度” −log p 直接作为异常分数：概率越低越可疑。",
      "scene_en": "In anomaly detection, a behavior's surprisal −log p serves as the anomaly score: lower probability means more suspicious.",
      "why_zh": "把概率转成可加、可阈值化的信息量，便于累计报警与排序。",
      "why_en": "Converting probability to an additive, thresholdable information amount enables accumulated alarms and ranking.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "日志与事件流里用 −log p 衡量一个事件的信息含量，决定记录优先级和压缩策略。",
      "scene_en": "Logging systems use −log p to gauge an event's information content, deciding recording priority and compression.",
      "why_zh": "罕见事件更值得优先记录与传输，信息量给出了量化依据。",
      "why_en": "Rare events deserve priority recording/transmission; information content gives a quantitative basis.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 I(x)=−log p(x) 与 bit/nat 单位；3 天后说明独立可加性及推导；7 天后辨析自信息与熵的区别。",
  "review_en": "Re-state I(x)=−log p(x) and bit/nat units tomorrow; explain additive independence and its derivation in 3 days; distinguish self-information from entropy in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "it_joint_cond",
  "title_zh": "联合熵与条件熵",
  "title_en": "Joint & Conditional Entropy",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "两个随机变量一起看，需要“联合熵” H(X,Y)：描述 (X,Y) 这个联合结果平均有多不确定。若已知 Y，再问 X 还剩多少不确定，就是“条件熵” H(X|Y)。它们由链式法则连起来：H(X,Y)=H(X)+H(Y|X)=H(Y)+H(X|Y)——先猜 X，再在已知 X 后猜 Y，总不确定性等于两段之和。",
  "core_en": "For two variables together, joint entropy H(X,Y) measures how uncertain the pair (X,Y) is on average. If Y is known, the remaining uncertainty about X is conditional entropy H(X|Y). They link via the chain rule: H(X,Y)=H(X)+H(Y|X)=H(Y)+H(X|Y) — guess X, then guess Y given X; total uncertainty is the sum of the stages.",
  "pro_zh": "联合熵 H(X,Y)=−Σₓ Σᵧ p(x,y) log p(x,y)。条件熵 H(Y|X)=Σₓ p(x)H(Y|X=x)=−ΣₓΣᵧ p(x,y) log p(y|x)，即“各条件下熵的加权平均”。链式法则：H(X,Y)=H(X)+H(Y|X)。重要不等式：H(X,Y) ≤ H(X)+H(Y)，等号当且仅当 X 与 Y 独立（此时 H(Y|X)=H(Y)）；又 H(Y|X) ≤ H(Y)，等号当且仅当独立（已知 X 不减少 Y 的不确定性）。",
  "pro_en": "Joint entropy H(X,Y)=−ΣₓΣᵧ p(x,y) log p(x,y). Conditional entropy H(Y|X)=Σₓ p(x)H(Y|X=x)=−ΣₓΣᵧ p(x,y) log p(y|x), the probability-weighted average of the conditional entropies. Chain rule: H(X,Y)=H(X)+H(Y|X). Key inequalities: H(X,Y) ≤ H(X)+H(Y) with equality iff X⊥Y (then H(Y|X)=H(Y)); and H(Y|X) ≤ H(Y), equality iff independent (knowing X doesn't reduce Y's uncertainty).",
  "analogy_zh": "像“猜两张牌”：联合熵是同时猜出两张牌的总难度；条件熵是先告诉你第一张，再猜第二张的难度。若两张牌完全无关，知道第一张对猜第二张毫无帮助（H(Y|X)=H(Y)）；若第二张恒等于第一张，知道第一张后第二张就不用猜了（H(Y|X)=0）。",
  "analogy_en": "Like guessing two cards: joint entropy is the total difficulty of guessing both; conditional entropy is the difficulty of the second after the first is revealed. If they're unrelated, the first gives no help (H(Y|X)=H(Y)); if the second always equals the first, no guess is needed (H(Y|X)=0).",
  "analogyLimit_zh": "猜牌类比失效：真实的变量可以连续、可以多对多依赖，不能只靠“猜牌”直觉；且“条件熵减少”只针对平均意义，对某个具体取值条件熵反而可能增大（信息不单调）。",
  "analogyLimit_en": "The card analogy breaks: real variables can be continuous or have complex many-to-many dependence; also entropy reduction is an average — for a specific conditioning value the conditional entropy can even increase (information isn't monotone per outcome).",
  "derivation_zh": "从定义推链式法则：H(X,Y)=−Σ p(x,y) log p(x,y)。用概率乘法 p(x,y)=p(x)p(y|x) 代入，得 −Σ p(x,y)[log p(x)+log p(y|x)] = −Σₓ p(x)log p(x) − ΣₓΣᵧ p(x,y)log p(y|x)（对 y 求和把第一项化成 Σₓ） = H(X)+H(Y|X)。同理可写成 H(Y)+H(X|Y)。“联合概率分解”正是“熵链式分解”的根源。",
  "derivation_en": "Derive the chain rule from definitions: H(X,Y)=−Σ p(x,y) log p(x,y). Substitute p(x,y)=p(x)p(y|x) ⇒ −Σ p(x,y)[log p(x)+log p(y|x)] = −Σₓ p(x)log p(x) − ΣₓΣᵧ p(x,y)log p(y|x) (summing over y collapses the first term) = H(X)+H(Y|X). Symmetrically H(Y)+H(X|Y). The factorization of joint probability is the root of the entropy chain rule.",
  "examples": [
    {
      "q_zh": "X 为公平硬币，Y 为公平骰子且二者独立，求 H(X,Y) 与 H(Y|X)。",
      "q_en": "X fair coin, Y fair die, independent; find H(X,Y) and H(Y|X).",
      "a_zh": "H(X)=1 bit，H(Y)=log₂6≈2.585 bit。独立⇒H(Y|X)=H(Y)≈2.585，H(X,Y)=1+2.585=3.585 bit。",
      "a_en": "H(X)=1 bit, H(Y)=log₂6≈2.585 bit. Independence ⇒ H(Y|X)=H(Y)≈2.585, H(X,Y)=1+2.585=3.585 bit."
    },
    {
      "q_zh": "若二进制变量 Y=X（完全决定），求 H(X,Y) 与 H(Y|X)。",
      "q_en": "If a binary Y=X (determined), find H(X,Y) and H(Y|X).",
      "a_zh": "已知 X 则 Y 确定⇒H(Y|X)=0；链式法则 H(X,Y)=H(X)+0=1 bit。联合熵不会超过单个变量的熵。",
      "a_en": "Given X, Y is fixed ⇒ H(Y|X)=0; chain rule H(X,Y)=H(X)+0=1 bit. Joint entropy doesn't exceed a single variable's entropy here."
    },
    {
      "q_zh": "已知 H(X)=2，H(Y)=3，H(X,Y)=4，求 H(Y|X) 与 H(X|Y)。",
      "q_en": "Given H(X)=2, H(Y)=3, H(X,Y)=4, find H(Y|X) and H(X|Y).",
      "a_zh": "H(Y|X)=H(X,Y)−H(X)=2 bit；H(X|Y)=H(X,Y)−H(Y)=1 bit。可见“谁条件在谁之上”不对称。",
      "a_en": "H(Y|X)=H(X,Y)−H(X)=2 bit; H(X|Y)=H(X,Y)−H(Y)=1 bit — conditioning direction matters."
    }
  ],
  "boundary_zh": "反例与易错点：①条件熵 H(Y|X) 与 H(X|Y) 一般不相等（见上例），别当成对称量；②H(Y|X)≤H(Y) 是平均结论，对个别 x 可能 H(Y|X=x)>H(Y)；③连续变量要用微分熵，可能为负，链式法则形式不变但解释不同；④“已知 X 后 Y 更确定”不等于“因果”，只是统计依赖。",
  "boundary_en": "Pitfalls: (1) H(Y|X) and H(X|Y) are generally unequal (see example) — not symmetric; (2) H(Y|X)≤H(Y) holds on average, but for a specific x we can have H(Y|X=x)>H(Y); (3) continuous variables need differential entropy (can be negative); chain rule form is the same but interpretation differs; (4) 'Y more certain given X' is statistical dependence, not causation.",
  "feynman_zh": "用自己的话说：链式法则“先猜 X 再猜 Y”为什么成立？H(Y|X)=H(X|Y) 吗？已知一个变量为何平均上会减少另一个的不确定性？",
  "feynman_en": "In your own words: why does the chain rule 'guess X then Y' hold? Is H(Y|X)=H(X|Y)? Why does knowing one variable reduce another's uncertainty on average?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征选择中，用条件熵衡量“加入特征 X 后，标签 Y 还剩多少不确定”，即信息增益 H(Y)−H(Y|X)。",
      "scene_en": "Feature selection uses conditional entropy to measure remaining label uncertainty H(Y)−H(Y|X) after adding feature X — the information gain.",
      "why_zh": "决策树分裂就是挑信息增益最大的特征，本质是比较条件熵。",
      "why_en": "Decision-tree splits pick the feature with largest information gain — essentially comparing conditional entropies.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数据压缩中，利用符号间的条件熵（上下文）比只用单符号熵压得更狠，如算术编码。",
      "scene_en": "Compression exploits conditional entropy (context) between symbols, e.g. arithmetic coding, beating single-symbol entropy.",
      "why_zh": "H(Xₙ|X₁…Xₙ₋₁) 通常远小于 H(Xₙ)，条件熵越低压缩率越高。",
      "why_en": "H(Xₙ|X₁…Xₙ₋₁) is usually far below H(Xₙ); lower conditional entropy means better compression.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出联合熵与条件熵定义；3 天后推导链式法则；7 天后辨析 H(Y|X) 与 H(X|Y) 的不对称。",
  "review_en": "Write joint/conditional entropy definitions tomorrow; derive the chain rule in 3 days; discuss H(Y|X) vs H(X|Y) asymmetry in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "it_mutual",
  "title_zh": "互信息",
  "title_en": "Mutual Information",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "互信息度量“知道 X 之后，对 Y 的不确定性减少了多少”：I(X;Y)=H(X)−H(X|Y)。它是熵的“交集”：两个变量共享的信息越多，互信息越大；若 X 与 Y 独立，知道 X 对 Y 毫无帮助，互信息为 0。它是对称的——I(X;Y)=I(Y;X)，X 告诉 Y 的信息和 Y 告诉 X 的一样多。",
  "core_en": "Mutual information measures how much knowing X reduces uncertainty about Y: I(X;Y)=H(X)−H(X|Y). It is the 'overlap' of entropies — the more two variables share, the larger it is; if X and Y are independent, knowing X tells nothing about Y and I=0. It is symmetric: I(X;Y)=I(Y;X).",
  "pro_zh": "等价定义：I(X;Y)=H(X)−H(X|Y)=H(Y)−H(Y|X)=H(X)+H(Y)−H(X,Y)=ΣₓΣᵧ p(x,y) log[p(x,y)/(p(x)p(y))]。最后一项说明互信息是联合分布 p(x,y) 与“若独立”的乘积分布 p(x)p(y) 之间的 KL 散度。核心性质：①对称 I(X;Y)=I(Y;X)；②非负 I≥0；③I(X;Y)=0 ⟺ X 与 Y 独立；④I(X;X)=H(X)（自己完全决定自己）。注意 I 不是距离（不满足三角不等式）。",
  "pro_en": "Equivalent forms: I(X;Y)=H(X)−H(X|Y)=H(Y)−H(Y|X)=H(X)+H(Y)−H(X,Y)=ΣₓΣᵧ p(x,y) log[p(x,y)/(p(x)p(y))]. The last shows MI is the KL divergence between the joint p(x,y) and the product p(x)p(y) (the 'if independent' model). Properties: (1) symmetry I(X;Y)=I(Y;X); (2) non-negativity I≥0; (3) I=0 iff X⊥Y; (4) I(X;X)=H(X). Note MI is not a metric (no triangle inequality).",
  "analogy_zh": "像两个圆的交叠：一个圆是“X 携带的信息”，另一个圆是“Y 携带的信息”。两圆重叠的部分就是它们共享的信息——互信息。两圆完全分开（不重叠）=独立，互信息 0；两圆完全重合 =一个变量完全决定另一个，互信息等于各自的熵。",
  "analogy_en": "Like two overlapping circles: one is 'information in X', the other 'information in Y'. Their overlap is shared information — the mutual information. Disjoint circles = independence (I=0); fully coincident circles = one variable determines the other (I equals each entropy).",
  "analogyLimit_zh": "文氏图类比失效：圆的“面积”只能定性对应熵，无法严格表示多位随机变量的熵的可加结构；且互信息可大于单个熵之和的直观几何限制在多维时不成立（I(X;Y) 最多是 min(H(X),H(Y))，而非受平面面积约束）。",
  "analogyLimit_en": "The Venn analogy breaks: circle 'area' only qualitatively matches entropy and can't encode the additive structure of entropies for multiple variables; geometrically overlap can't exceed either circle, which happens to hold (I≤min(H(X),H(Y))) but the picture doesn't explain why in higher dimensions.",
  "derivation_zh": "由链式法则两条写法相减即得：H(X,Y)=H(X)+H(Y|X)=H(Y)+H(X|Y) ⇒ H(X)−H(X|Y)=H(Y)−H(Y|X) ≡ I(X;Y)，对称性直接显现。再展开成分布形式：H(X)−H(X|Y)=Σ p(x)log p(x)+Σ p(x,y)log p(y|x)=Σ p(x,y)[log p(x)+log p(y|x)−log p(x)] 整理为 Σ p(x,y) log[p(x,y)/(p(x)p(y))]，即与独立模型的 KL 散度，非负性由此而来。",
  "derivation_en": "Subtract the two chain-rule forms: H(X,Y)=H(X)+H(Y|X)=H(Y)+H(X|Y) ⇒ H(X)−H(X|Y)=H(Y)−H(Y|X) ≡ I(X;Y), revealing symmetry. Expand: H(X)−H(X|Y)=Σ p(x)log p(x)+Σ p(x,y)log p(y|x) = Σ p(x,y) log[p(x,y)/(p(x)p(y))], the KL divergence to the independence model — which gives non-negativity.",
  "examples": [
    {
      "q_zh": "X 为公平硬币，Y 为公平骰子，独立，求 I(X;Y)。",
      "q_en": "X fair coin, Y fair die, independent; find I(X;Y).",
      "a_zh": "独立⇒H(X|Y)=H(X)=1 bit，故 I=H(X)−H(X|Y)=0 bit。知道骰子点对硬币毫无帮助。",
      "a_en": "Independence ⇒ H(X|Y)=H(X)=1 bit, so I=0 bit. Knowing the die tells nothing about the coin."
    },
    {
      "q_zh": "二进制变量 Y=X，求 I(X;Y)。",
      "q_en": "Binary Y=X; find I(X;Y).",
      "a_zh": "H(X|Y)=0，I=H(X)−0=H(X)=1 bit。一个变量完全决定另一个时，互信息等于其熵。",
      "a_en": "H(X|Y)=0 ⇒ I=H(X)=1 bit. When one fully determines the other, MI equals the entropy."
    },
    {
      "q_zh": "已知 H(X)=2，H(Y)=3，H(X,Y)=4，求 I(X;Y)。",
      "q_en": "Given H(X)=2, H(Y)=3, H(X,Y)=4, find I(X;Y).",
      "a_zh": "I=H(X)+H(Y)−H(X,Y)=2+3−4=1 bit；也即 H(Y)−H(Y|X)=3−2=1，两种算法一致。",
      "a_en": "I=H(X)+H(Y)−H(X,Y)=2+3−4=1 bit; also H(Y)−H(Y|X)=3−2=1 — consistent."
    }
  ],
  "boundary_zh": "反例与易错点：①I=0 ⟺ 独立，但“协方差为 0”只说明线性无关，不等于 I=0（互信息捕捉一切依赖）；②I 不是距离，不满足三角不等式，别当度量用；③I(X;Y)≤min(H(X),H(Y))，共享信息不会超过任一方的信息量；④条件互信息 I(X;Y|Z) 可能为 0 而边缘 I(X;Y)>0（或反之），条件化会改变依赖结构。",
  "boundary_en": "Pitfalls: (1) I=0 iff independence, but zero covariance only means uncorrelated, not I=0 (MI captures all dependence); (2) MI isn't a metric — no triangle inequality; (3) I(X;Y)≤min(H(X),H(Y)) — shared info can't exceed either variable's info; (4) conditional MI I(X;Y|Z) can be 0 while marginal I>0 (or vice versa), since conditioning changes dependence.",
  "feynman_zh": "用自己的话说：互信息为什么对称？它等于“联合分布偏离独立模型”的哪种距离？I=0 到底意味着什么？",
  "feynman_en": "In your own words: why is MI symmetric? Which 'distance to the independence model' equals it? What exactly does I=0 mean?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征与标签的互信息用于特征筛选：I(特征;标签) 越大，该特征越有判别力。",
      "scene_en": "Feature-label mutual information drives feature selection: larger I(feature;label) means more discriminative power.",
      "why_zh": "互信息能捕捉非线性依赖，比相关系数更全面。",
      "why_en": "MI captures nonlinear dependence, more comprehensive than correlation.",
      "lens": "datascience"
    },
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "生物信息学用互信息构建基因调控网络：两个基因表达水平的互信息高，提示可能存在调控关系。",
      "scene_en": "Bioinformatics builds gene-regulatory networks via MI: high MI between two genes' expression hints at regulation.",
      "why_zh": "互信息不假设线性关系，适合复杂的生物相互作用。",
      "why_en": "MI makes no linearity assumption, fitting complex biological interactions.",
      "lens": "bio"
    }
  ],
  "review_zh": "1 天后写出互信息的四种等价形式；3 天后证明对称性与非负性；7 天后辨析 I=0 与“不相关”。",
  "review_en": "Write four equivalent forms of MI tomorrow; prove symmetry and non-negativity in 3 days; distinguish I=0 from 'uncorrelated' in 7 days.",
  "lenses": [
    "datascience",
    "bio"
  ],
  "interactive": {
    "type": "vennDrag",
    "prompt_zh": "拖动两个圆，分别代表 H(X) 与 H(Y) 的信息量，让它们从分离到部分重叠再到完全重合。两圆重叠的面积就是互信息 I(X;Y)：完全分离（交集=0）表示两变量独立，完全重合表示一个变量完全决定另一个、互信息达到各自的熵。试试把圆拖到参数 a=5、b=4 的不同重叠程度，观察交集如何变化。",
    "prompt_en": "Drag the two circles representing H(X) and H(Y) from separated to partially overlapping to fully coincident. Their overlap area is the mutual information I(X;Y): no overlap (I=0) means independence; full overlap means one variable determines the other and MI reaches each entropy. With radii a=5 and b=4, drag to different overlaps and watch the intersection change.",
    "params": {
      "a": 5,
      "b": 4
    }
  }
},
{
  "id": "it_kl",
  "title_zh": "KL 散度与相对熵",
  "title_en": "KL Divergence & Relative Entropy",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "KL 散度 D(P‖Q) 度量“用分布 Q 去近似真实分布 P 时，损失了多少信息”，也叫相对熵。它非负，且仅在 P=Q 时为 0，所以能衡量两个分布有多不一样。但它不是“距离”：D(P‖Q)≠D(Q‖P)，也不满足三角不等式——从 P 近似 Q 和从 Q 近似 P，代价并不相同。",
  "core_en": "KL divergence D(P‖Q) measures how much information is lost when distribution Q is used to approximate the true P — also called relative entropy. It is non-negative and zero only when P=Q, so it gauges how different two distributions are. But it isn't a distance: D(P‖Q)≠D(Q‖P) and no triangle inequality — approximating Q by P costs differently from P by Q.",
  "pro_zh": "离散情形 D(P‖Q)=Σₓ p(x) log[p(x)/q(x)]；连续情形把求和换成积分。关键性质：①非负性（Gibbs 不等式）D(P‖Q)≥0，等号当且仅当 P=Q；②不对称 D(P‖Q)≠D(Q‖P)；③与交叉熵关系 H(P,Q)=−Σ p log q = H(P)+D(P‖Q)，即 D=H(P,Q)−H(P)；④链式法则可逐维分解。要求绝对连续：q(x)=0 而 p(x)>0 时 D=+∞（Q 无法覆盖 P 支持的事件）。",
  "pro_en": "Discrete D(P‖Q)=Σₓ p(x) log[p(x)/q(x)]; continuous replaces the sum by an integral. Properties: (1) non-negativity (Gibbs' inequality) D≥0 with equality iff P=Q; (2) asymmetry D(P‖Q)≠D(Q‖P); (3) relation to cross-entropy H(P,Q)=−Σ p log q = H(P)+D(P‖Q), so D=H(P,Q)−H(P); (4) a chain rule decomposes it dimension by dimension. Needs absolute continuity: if q(x)=0 where p(x)>0, then D=+∞ (Q can't cover P's support).",
  "analogy_zh": "像“用错误的地图导航”：真实地形是 P，你手里的地图是 Q。用一张错地图走 P 的真实路线，平均要多走的“冤枉路”就是 KL 散度。反过来用真实地形当地图去走 Q 的路线，冤枉路不一样——所以它不对称。",
  "analogy_en": "Like navigating with a wrong map: the true terrain is P, your map is Q. Using the wrong map to follow P's real routes, the average 'detour' is the KL divergence. Reversing roles (using true terrain as map for Q's routes) gives a different detour — hence asymmetry.",
  "analogyLimit_zh": "地图类比失效：KL 不是几何距离，不满足三角不等式（A→B 的冤枉路 + B→C 的不一定 ≥ A→C）；而且 p(x)=0 的项约定为 0（0 log(0/q)=0），类比里“从没走过的地方”不好对应。",
  "analogyLimit_en": "The map analogy breaks: KL isn't a geometric distance and violates the triangle inequality (detour A→B plus B→C needn't exceed A→C); and terms with p(x)=0 are defined as 0 (0 log(0/q)=0), which 'never-visited places' don't capture cleanly.",
  "derivation_zh": "非负性用 Jensen 不等式证明：D(P‖Q)=Σ p log(p/q)=−Σ p log(q/p)。因 −log 是凸函数，由 Jensen：−Σ p log(q/p) ≥ −log(Σ p·(q/p)) = −log(Σ q) = −log 1 = 0，等号当且仅当 q/p 为常数，结合归一化即 P=Q。与交叉熵的关系直接展开：H(P,Q)=−Σ p log q = −Σ p log p − Σ p log(p/q)=H(P)+D(P‖Q)。",
  "derivation_en": "Non-negativity via Jensen: D(P‖Q)=Σ p log(p/q)=−Σ p log(q/p). Since −log is convex, Jensen gives −Σ p log(q/p) ≥ −log(Σ p·(q/p)) = −log(Σ q) = 0, with equality iff q/p is constant, which with normalization means P=Q. Cross-entropy relation: H(P,Q)=−Σ p log q = −Σ p log p − Σ p log(p/q)=H(P)+D(P‖Q).",
  "examples": [
    {
      "q_zh": "P=[0.5,0.5]，Q=[0.25,0.75]，求 D(P‖Q)（bit）。",
      "q_en": "P=[0.5,0.5], Q=[0.25,0.75]; find D(P‖Q) in bits.",
      "a_zh": "D=0.5 log₂(0.5/0.25)+0.5 log₂(0.5/0.75)=0.5·1+0.5·(−0.585)=0.2075 bit。",
      "a_en": "D=0.5 log₂(0.5/0.25)+0.5 log₂(0.5/0.75)=0.5·1+0.5·(−0.585)=0.2075 bit."
    },
    {
      "q_zh": "上例中 D(Q‖P) 是多少？说明什么？",
      "q_en": "For the same P,Q, what is D(Q‖P)? What does it show?",
      "a_zh": "D(Q‖P)=0.25 log₂(0.25/0.5)+0.75 log₂(0.75/0.5)=−0.25+0.75·0.585=0.189 bit，与 0.2075 不等——KL 不对称。",
      "a_en": "D(Q‖P)=0.25 log₂(0.25/0.5)+0.75 log₂(0.75/0.5)=−0.25+0.439=0.189 bit ≠ 0.2075 — KL is asymmetric."
    },
    {
      "q_zh": "若 Q 在某处 q(x)=0 但 p(x)>0，D(P‖Q)=？",
      "q_en": "If q(x)=0 where p(x)>0, what is D(P‖Q)?",
      "a_zh": "该处 log(p/q)→+∞，故 D=+∞：用 Q 近似 P 完全不可行（Q 漏掉了 P 可能发生的事件）。",
      "a_en": "log(p/q)→+∞ there, so D=+∞: approximating P by Q is infeasible (Q assigns zero probability to an event P allows)."
    }
  ],
  "boundary_zh": "反例与易错点：①不对称——D(P‖Q) 与 D(Q‖P) 数值不同，机器学习里选哪个方向有实质影响（前向 KL 求覆盖、反向 KL 求集中）；②q(x)=0 而 p(x)>0 导致 D=∞，别忽略支撑集问题；③底数决定单位（bit/nat）；④D=0 ⟺ P=Q（几乎处处），但两个分布“形状像”不代表 D 小——KL 对支撑和尾部很敏感。",
  "boundary_en": "Pitfalls: (1) asymmetry — D(P‖Q) and D(Q‖P) differ; the direction matters in ML (forward KL seeks coverage, reverse KL seeks concentration); (2) q(x)=0 with p(x)>0 gives D=∞ — don't ignore support; (3) log base sets units (bits/nats); (4) D=0 iff P=Q a.e., but 'similar-looking' distributions can have large KL — KL is sensitive to support and tails.",
  "feynman_zh": "用自己的话说：KL 散度为什么非负却不对称？它和交叉熵差在哪一项？前向与反向 KL 在机器学习里为何不同？",
  "feynman_en": "In your own words: why is KL non-negative yet asymmetric? What term separates it from cross-entropy? Why do forward/reverse KL differ in ML?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "分类模型的交叉熵损失 = 真实分布的熵 + KL(真实‖模型)，最小化交叉熵等价于最小化 KL。",
      "scene_en": "A classifier's cross-entropy loss = true entropy + KL(true‖model); minimizing it equals minimizing KL.",
      "why_zh": "KL 给出了“模型分布离真实分布多远”的可优化目标，是训练目标函数的理论根源。",
      "why_en": "KL gives an optimizable objective for how far the model is from truth — the theoretical root of training losses.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "模型风险比较中，用 KL 散度衡量“真实收益分布”偏离“定价模型假设分布”的程度。",
      "scene_en": "Model-risk comparison uses KL to gauge how far the true return distribution departs from the pricing model's assumed distribution.",
      "why_zh": "KL 越大说明模型假设越不可信，提示需要重估风险。",
      "why_en": "Larger KL means the model assumptions are less trustworthy, signaling risk re-estimation.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后写出 D(P‖Q) 定义与交叉熵关系；3 天后用 Jensen 证非负；7 天后举例说明不对称性。",
  "review_en": "Write D(P‖Q) and its cross-entropy relation tomorrow; prove non-negativity via Jensen in 3 days; illustrate asymmetry with an example in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ]
},
{
  "id": "it_channel",
  "title_zh": "信道与信道容量",
  "title_en": "Channels & Channel Capacity",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "信道是“输入 X 经过噪声变成输出 Y”的随机映射，用转移概率 p(y|x) 描述。信道容量 C 是这座“信息管道”的极限吞吐率：在所有可能的输入分布上，能让互信息 I(X;Y) 达到的最大值，即 C = max_{p(x)} I(X;Y)，单位 bit/信道使用。它是可靠通信速率的理论天花板。",
  "core_en": "A channel is a random map from input X to output Y through noise, described by transition probabilities p(y|x). Channel capacity C is the pipe's maximum throughput: the largest mutual information I(X;Y) over all input distributions, C = max_{p(x)} I(X;Y), in bits per channel use. It is the theoretical ceiling for reliable communication rate.",
  "pro_zh": "离散无记忆信道由条件分布 p(y|x)（转移矩阵）定义：给定输入 x，输出 y 以 p(y|x) 随机产生，且各次使用相互独立。互信息 I(X;Y)=H(Y)−H(Y|X) 依赖输入分布 p(x)；容量 C=max_{p(x)} I(X;Y)。二元对称信道 BSC（交叉概率 ε）：输出以 ε 翻转，C=1−H₂(ε) bit/使用，其中 H₂ 为二元熵函数。输入输出 alphabet 大小不同也会影响 C。",
  "pro_en": "A discrete memoryless channel is defined by p(y|x) (a transition matrix): given input x, output y arises randomly with p(y|x), independently across uses. Mutual information I(X;Y)=H(Y)−H(Y|X) depends on the input law p(x); capacity C=max_{p(x)} I(X;Y). For the binary symmetric channel (crossover ε), output flips with probability ε and C=1−H₂(ε) bits/use, H₂ the binary entropy. Alphabet sizes also affect C.",
  "analogy_zh": "像一条 noisy 的传话管道：你喊话（输入 X），对方听到的是被噪声干扰的版本（输出 Y）。信道容量就是这条管道“最大能可靠传多少信息”。噪声越乱（ε 越大），能可靠传的就越少。",
  "analogy_en": "Like a noisy speaking tube: you speak (input X), the listener hears a noise-corrupted version (output Y). Capacity is the maximum rate at which information can get through reliably. The noisier it is (larger ε), the less gets through.",
  "analogyLimit_zh": "管道类比失效真实信道常有记忆（当前输出依赖过去输入）、连续 alphabet、反馈等，简单 p(y|x) 模型需扩展；且“容量”是渐近、可任意低错误率下的极限，不是一次传输的保证。",
  "analogyLimit_en": "The tube analogy breaks: real channels often have memory (output depends on past inputs), continuous alphabets, or feedback, requiring extensions beyond simple p(y|x); capacity is an asymptotic limit with arbitrarily low error, not a guarantee for one transmission.",
  "derivation_zh": "以 BSC 为例推容量：I(X;Y)=H(Y)−H(Y|X)。BSC 中给定 X，Y=X 以概率 1−ε、翻转以 ε，故 H(Y|X)=H₂(ε)（与输入分布无关）。于是最大化 I 只需最大化 H(Y)，二元 Y 的熵最大为 1 bit（当 p(x)=0.5 使输出均匀）。故 C=1−H₂(ε)。直观：噪声固定地“吃掉”H₂(ε) 的不确定性，剩下就是能可靠传的信息。",
  "derivation_en": "BSC capacity derivation: I(X;Y)=H(Y)−H(Y|X). In a BSC, given X, Y flips with ε, so H(Y|X)=H₂(ε), independent of input law. Thus maximizing I means maximizing H(Y), whose binary max is 1 bit (when p(x)=0.5 makes output uniform). Hence C=1−H₂(ε): noise deterministically 'eats' H₂(ε) of uncertainty, the rest is reliable info.",
  "examples": [
    {
      "q_zh": "BSC 交叉概率 ε=0.5（输出与输入无关），容量是多少？",
      "q_en": "BSC with ε=0.5 (output independent of input); capacity?",
      "a_zh": "H₂(0.5)=1，C=1−1=0 bit/使用。噪声把信息全毁了，什么也传不了。",
      "a_en": "H₂(0.5)=1 ⇒ C=0 bits/use. Noise destroys all information — nothing can be transmitted."
    },
    {
      "q_zh": "BSC 交叉概率 ε=0.1，求容量。",
      "q_en": "BSC with crossover ε=0.1; capacity?",
      "a_zh": "H₂(0.1)=−0.1log₂0.1−0.9log₂0.9≈0.469，C=1−0.469≈0.531 bit/使用。",
      "a_en": "H₂(0.1)=−0.1log₂0.1−0.9log₂0.9≈0.469, so C≈0.531 bits/use."
    },
    {
      "q_zh": "BSC ε=0（无噪声），容量？",
      "q_en": "BSC with ε=0 (noiseless); capacity?",
      "a_zh": "H₂(0)=0，C=1 bit/使用。无噪声二元信道每次可可靠传 1 比特。",
      "a_en": "H₂(0)=0 ⇒ C=1 bit/use. A noiseless binary channel reliably carries one bit per use."
    }
  ],
  "boundary_zh": "反例与易错点：①容量是对输入分布取最大，不是固定某个 p(x) 的互信息；②C 是上限，实际速率需配信道编码且块长趋于无穷才能逼近（见信道编码定理）；③ε>0.5 的 BSC 可把输出取反而等价为 ε'<0.5，容量用 min(ε,1−ε)；④连续信道（高斯）容量公式不同，别套 BSC。",
  "boundary_en": "Pitfalls: (1) capacity maximizes over input laws, not MI at a fixed p(x); (2) C is an upper bound — approaching it needs channel coding with block length →∞ (see channel coding theorem); (3) a BSC with ε>0.5 is equivalent to one with ε'<0.5 by flipping output, use min(ε,1−ε); (4) continuous (Gaussian) channels have a different capacity formula — don't reuse BSC.",
  "feynman_zh": "用自己的话说：容量为什么要对输入分布取最大？BSC 容量 1−H₂(ε) 里的 H₂(ε) 为什么是“被噪声吃掉的部分”？",
  "feynman_en": "In your own words: why maximize over input distributions? Why is H₂(ε) the part 'eaten by noise' in BSC capacity 1−H₂(ε)?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "无线通信（4G/5G/Wi-Fi）的链路速率上限由信道容量决定，工程师据此设计调制与编码。",
      "scene_en": "Wireless link rates (4G/5G/Wi-Fi) are bounded by channel capacity, guiding modulation and coding design.",
      "why_zh": "容量告诉我们“这条链路理论上最快能多快”，是系统设计的标尺。",
      "why_en": "Capacity tells the theoretical fastest rate, serving as a system-design yardstick.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "网络协议与存储系统在有损/噪声链路上确定可用吞吐，需要估计信道容量来选码率。",
      "scene_en": "Network protocols and storage systems estimate channel capacity to choose coding rates on noisy links.",
      "why_zh": "把码率控制在容量以下，才能既快又可靠。",
      "why_en": "Keeping the rate below capacity enables both speed and reliability.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出容量定义 C=max I(X;Y)；3 天后推导 BSC 容量；7 天后辨析容量与实际速率的关系。",
  "review_en": "Write C=max I(X;Y) tomorrow; derive BSC capacity in 3 days; distinguish capacity from actual rate in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "it_source_coding",
  "title_zh": "信源编码定理",
  "title_en": "Source Coding Theorem",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "信源编码定理（香农第一定理）说：要无失真地表示一个离散信源，平均每个符号至少要用 H(X) 个比特，而且总能构造编码使其任意接近这个下界。熵就是无损压缩的极限——再压就必然丢信息。Huffman 编码是达到“H ≤ 平均码长 < H+1”的经典最优前缀码。",
  "core_en": "The source coding theorem (Shannon's first theorem): representing a discrete source losslessly needs at least H(X) bits per symbol on average, and codes exist approaching this bound arbitrarily closely. Entropy is the limit of lossless compression — going below it loses information. Huffman coding is a classic optimal prefix code achieving H ≤ average length < H+1.",
  "pro_zh": "对信源 X 的符号分配二进制码字，要求无歧义可译（前缀码：任一码字不是另一码字的前缀）。前缀码长度满足 Kraft 不等式 Σ 2^{−lᵢ} ≤ 1。平均码长 L=Σ pᵢ lᵢ。定理：任何唯一可译码 L ≥ H(X)；且存在前缀码 L < H(X)+1（Huffman 码确保 H ≤ L < H+1）。对长度为 n 的序列编码，平均码长可压到接近 nH（每符号趋近 H）。",
  "pro_en": "Assign binary codewords to X's symbols, requiring unambiguous decoding (prefix code: no codeword is a prefix of another). Prefix-code lengths obey Kraft's inequality Σ 2^{−lᵢ} ≤ 1. Average length L=Σ pᵢ lᵢ. Theorem: any uniquely decodable code has L ≥ H(X); and a prefix code exists with L < H(X)+1 (Huffman achieves H ≤ L < H+1). For length-n blocks, average length approaches nH (per symbol → H).",
  "analogy_zh": "像给字母表设计摩尔斯电码：常见字母（如 E）给短码，罕见字母（如 Q）给长码，整体平均下来最省。熵就是这个“最省”的极限平均值——你不可能比它更省而不丢信息。",
  "analogy_en": "Like designing Morse code: frequent letters (E) get short codes, rare ones (Q) long, minimizing the average. Entropy is that minimal achievable average — you can't beat it without losing information.",
  "analogyLimit_zh": "莫尔斯类比失效：莫尔斯码含空格分隔并非严格前缀码；真实信源编码定理针对“无失真”，有损压缩由率失真理论管；且单个符号编码可能 L 明显大于 H，要对长序列分组才能逼近 H。",
  "analogyLimit_en": "The Morse analogy breaks: Morse uses spaces and isn't a strict prefix code; the theorem is about lossless coding — lossy is rate-distortion territory; and single-symbol coding can have L well above H; only block coding of long sequences approaches H.",
  "derivation_zh": "下界来自 Kruskal 等：若 lᵢ 满足 Kraft Σ2^{−lᵢ}≤1，可证 L−H = Σ pᵢ(lᵢ+log₂pᵢ) = D(p‖q) ≥ 0，其中 qᵢ=2^{−lᵢ}/Σ2^{−lʲ} 是码长隐含的分布，故 L≥H，等号当 pᵢ=2^{−lᵢ}（概率恰为 2 的整数幂）。上界用 Huffman 算法：每次合并概率最小的两个符号构造二叉树，可证所得 L 满足 H≤L<H+1；长块编码把每符号冗余 1 比特摊薄到趋近 0。",
  "derivation_en": "Lower bound: with Kraft Σ2^{−lᵢ}≤1, one shows L−H = Σ pᵢ(lᵢ+log₂pᵢ) = D(p‖q) ≥ 0, where qᵢ=2^{−lᵢ}/Σ2^{−lʲ} is the length-induced distribution; hence L≥H, equality when pᵢ=2^{−lᵢ}. Upper bound via Huffman's algorithm: repeatedly merge the two least-probable symbols into a binary tree; the resulting L satisfies H≤L<H+1; block coding dilutes the per-symbol 1-bit redundancy toward 0.",
  "examples": [
    {
      "q_zh": "公平硬币信源，无损编码平均码长最小是多少？",
      "q_en": "Fair coin source; minimum lossless average code length?",
      "a_zh": "H=−0.5log₂0.5−0.5log₂0.5=1 bit/符号；Huffman 给 0/1 各 1 bit，正好达到下界。",
      "a_en": "H=1 bit/symbol; Huffman assigns 1 bit to each outcome, exactly meeting the bound."
    },
    {
      "q_zh": "信源概率 {0.5,0.25,0.25}，求 Huffman 平均码长与熵。",
      "q_en": "Source probabilities {0.5,0.25,0.25}; Huffman average length and entropy?",
      "a_zh": "Huffman 码：0.5→'0'(1bit)，0.25→'10'，0.25→'11'(各2bit)。L=0.5·1+0.25·2+0.25·2=1.5 bit；H=1.5 bit，恰好相等（概率都是 2 的幂）。",
      "a_en": "Huffman: 0.5→'0' (1 bit), 0.25→'10', 0.25→'11' (2 bits). L=0.5·1+0.25·2+0.25·2=1.5 bit; H=1.5 bit — equal since probabilities are powers of 2."
    },
    {
      "q_zh": "若某符号概率 0.9、另两个 0.05，为什么 Huffman 仍给 0.9 单独短码？",
      "q_en": "With probs 0.9, 0.05, 0.05, why does Huffman give 0.9 a short code?",
      "a_zh": "高频符号优先短码以最小化 L=Σpᵢlᵢ。此例 L≈0.9·1+0.05·2+0.05·2=1.1 bit，接近 H≈0.569 bit（单符号仍有冗余，需分组逼近）。",
      "a_en": "Frequent symbols get short codes to minimize L. Here L≈1.1 bit vs H≈0.569 bit — single-symbol coding still has redundancy; block coding approaches H."
    }
  ],
  "boundary_zh": "反例与易错点：①“平均码长 ≥ 熵”是无失真的硬下界，任何声称低于 H 的无损压缩都不可信；②Huffman 对单符号保证 <H+1，要逼近 H 需对长序列编码；③概率分布未知时（如通用压缩）需自适应/算术编码，不能直接用静态 Huffman；④Kraft 不等式是前缀码可行性条件，别忽略。",
  "boundary_en": "Pitfalls: (1) L≥H is a hard lossless bound — any claim of lossless compression below H is suspect; (2) Huffman guarantees <H+1 per symbol; approaching H needs block coding; (3) unknown distributions (universal compression) need adaptive/arithmetic coding, not static Huffman; (4) Kraft's inequality is the feasibility condition for prefix codes — don't ignore it.",
  "feynman_zh": "用自己的话说：为什么平均码长不可能低于熵？Huffman 为什么给高频符号短码？单符号 Huffman 为什么要分组才能逼近熵？",
  "feynman_en": "In your own words: why can't average length go below entropy? Why does Huffman give frequent symbols short codes? Why must we block symbols to approach entropy?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "ZIP/gzip（DEFLATE）、Huffman 编码、算术编码都是信源编码定理的直接应用。",
      "scene_en": "ZIP/gzip (DEFLATE), Huffman coding, and arithmetic coding are direct applications of source coding.",
      "why_zh": "它们把平均码长压到接近数据熵，这就是压缩率的理论来源。",
      "why_en": "They push average code length toward the data's entropy — the theoretical source of compression ratios.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "JPEG、MP3、视频编码在量化后用熵编码（Huffman/算术）做无损收尾。",
      "scene_en": "JPEG, MP3, and video codecs end with entropy coding (Huffman/arithmetic) after quantization.",
      "why_zh": "量化负责有损部分，熵编码负责把剩余信息无损压到熵极限。",
      "why_en": "Quantization handles lossy parts; entropy coding losslessly compresses the remainder to the entropy limit.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后陈述信源编码定理与 Huffman 性质；3 天后对给定分布做 Huffman 编码算 L；7 天后说明为何 L≥H 及如何逼近。",
  "review_en": "State the source coding theorem and Huffman properties tomorrow; build a Huffman code for a given distribution in 3 days; explain L≥H and approaching it in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "it_channel_coding",
  "title_zh": "信道编码定理",
  "title_en": "Channel Coding Theorem",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "信道编码定理（香农第二定理）是通信的奇迹：只要信息传输速率 R 小于信道容量 C，就存在一种编码，使得块长足够大时译码错误概率可以任意小。反过来，若 R>C，就不可能做到可靠传输。它把“噪声信道能否可靠通信”这个看似无解的问题，变成了比较 R 与 C 的简单判据。",
  "core_en": "The channel coding theorem (Shannon's second theorem) is the miracle of communication: if the rate R is below capacity C, a code exists making decoding error probability arbitrarily small as block length grows. Conversely R>C makes reliable transmission impossible. It turns the seemingly hopeless question 'can we communicate reliably over noise?' into a simple comparison of R with C.",
  "pro_zh": "对离散无记忆信道，消息数 M、码长 n，速率 R=(log₂M)/n（bit/使用）。定理（正定理）：R<C 时存在 (n,M) 码使最大错误概率 Pe→0（随 n 增大）；（逆定理）R>C 时任何码的 Pe 都远离 0。证明核心是随机编码 + 典型集译码：随机选码字，利用输入序列与输出序列的“联合典型性”译码，并平均掉码集合。代价是块长 n 要大、编码复杂、有延迟。",
  "pro_en": "For a DMC with M messages and block length n, rate R=(log₂M)/n bits/use. Theorem (direct part): for R<C there exist (n,M) codes with max error probability Pe→0 as n grows; (converse) for R>C every code has Pe bounded away from 0. The proof uses random coding + typical-set decoding: pick codewords at random, decode by joint typicality of input/output sequences, and average over the code ensemble. The price is large block length n, complexity, and delay.",
  "analogy_zh": "像在嘈杂的聚会上传话：想让对方听清，你可以把一句话重复很多次、加冗余（比如“重复三遍取多数”）。香农定理保证了：只要你说的速度低于这条“声道容量”，足够长的精心编码几乎不会出错。",
  "analogy_en": "Like talking at a noisy party: to be understood, you repeat and add redundancy (e.g. say it three times, take a majority vote). Shannon guarantees that if you speak slower than the 'channel capacity', a sufficiently long clever code is almost error-free.",
  "analogyLimit_zh": "聚会类比失效：简单“重复三次”效率极低（码率远低于容量），香农定理保证存在好码却没直接告诉你怎么高效构造——找到逼近容量的实用码（LDPC、Turbo、Polar）是后来几十年的工程突破；而且定理是渐近的，有限块长有非零错误。",
  "analogyLimit_en": "The party analogy breaks: simple repetition is inefficient (rate far below capacity); Shannon guarantees good codes exist but doesn't construct them — practical capacity-approaching codes (LDPC, Turbo, Polar) came decades later; and the theorem is asymptotic, with nonzero error at finite block length.",
  "derivation_zh": "思路（随机编码）：按输入分布 p(x) 独立随机生成 M≈2^{nR} 个长度 n 的码字。发送某一码字 xⁿ，收到 yⁿ。译码器找与 yⁿ 联合典型的码字（联合典型集 A*ₙ 含满足 −(1/n)log p(xⁿ,yⁿ)≈H(X,Y) 的对）。若只有发送码字联合典型则正确。错误来自两类：发送对不典型，或其他 2^{nR}−1 个码字碰巧典型。当 R<I(X;Y) 时第二类概率随 n 指数衰减；取 p(x) 使 I=C，则 R<C 时 Pe→0。这就是“速率低于互信息即可靠”。",
  "derivation_en": "Idea (random coding): generate M≈2^{nR} length-n codewords i.i.d. from p(x). Send codeword xⁿ, receive yⁿ. The decoder picks the codeword jointly typical with yⁿ (the jointly typical set A*ₙ holds pairs with −(1/n)log p(xⁿ,yⁿ)≈H(X,Y)). Correct iff only the sent codeword is typical. Errors: the true pair isn't typical, or another of the 2^{nR}−1 codewords happens to be. When R<I(X;Y) the second probability decays exponentially; choosing p(x) with I=C gives Pe→0 for R<C — 'reliable if rate below mutual information'.",
  "examples": [
    {
      "q_zh": "BSC ε=0.1，容量约 0.531 bit/使用。以 R=0.4 传输能可靠吗？",
      "q_en": "BSC ε=0.1, C≈0.531 bits/use. Can we transmit reliably at R=0.4?",
      "a_zh": "能。R=0.4<C=0.531，存在编码使块长足够大时错误率任意小。",
      "a_en": "Yes. R=0.4<C=0.531; a code exists with arbitrarily small error for large enough block length."
    },
    {
      "q_zh": "同一信道若以 R=0.6>C 传输呢？",
      "q_en": "Same channel at R=0.6>C?",
      "a_zh": "不可能可靠：逆定理保证任何码的错误概率都远离 0，必须降速或增强信道。",
      "a_en": "Impossible: the converse guarantees any code's error stays bounded away from 0 — must lower rate or improve the channel."
    },
    {
      "q_zh": "BSC ε=0.5（C=0）能以任何正速率可靠传输吗？",
      "q_en": "BSC ε=0.5 (C=0): any positive reliable rate?",
      "a_zh": "不能。C=0，任何 R>0 都大于容量，输出与输入无关，完全无法通信。",
      "a_en": "No. C=0, any R>0 exceeds capacity; output is independent of input — no communication possible."
    }
  ],
  "boundary_zh": "反例与易错点：①定理是“存在性”而非“构造性”，不告诉你具体怎么编码；②是渐近结论（n→∞），有限块长错误率非零且需考虑块长代价；③R<C 是充分条件，实际系统还要算复杂度与延迟；④容量 C 依赖信道，若反馈/记忆存在，容量公式会变（有些信道反馈可增大容量）。",
  "boundary_en": "Pitfalls: (1) the theorem is existence, not construction — it doesn't give a specific code; (2) it's asymptotic (n→∞); finite block length has nonzero error and delay costs; (3) R<C is sufficient, but real systems must also weigh complexity/delay; (4) capacity depends on the channel — with feedback/memory the formula can change (feedback can increase capacity for some channels).",
  "feynman_zh": "用自己的话说：为什么 R<C 就能“几乎不犯错”？随机编码 + 典型集译码的核心 intuition 是什么？定理为什么没直接给出好码？",
  "feynman_en": "In your own words: why does R<C allow 'almost no errors'? What's the intuition behind random coding + typical-set decoding? Why doesn't the theorem hand us a good code?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "5G/卫星通信、Deep Space 通信用 LDPC、Turbo、Polar 码逼近信道容量。",
      "scene_en": "5G, satellite, and deep-space links use LDPC, Turbo, and Polar codes to approach capacity.",
      "why_zh": "这些码让实际速率贴近香农极限，是信道编码定理的工程兑现。",
      "why_en": "These codes push real rates near the Shannon limit — the engineering payoff of the theorem.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "QR 码、磁盘/SSD 的 ECC、网络前向纠错（FEC）都在容量框架下设计冗余。",
      "scene_en": "QR codes, disk/SSD ECC, and network FEC design redundancy within the capacity framework.",
      "why_zh": "用尽量少的冗余换尽量低的误码率，正是 R<C 思想的体现。",
      "why_en": "Trading minimal redundancy for minimal error rate embodies the R<C idea.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后陈述信道编码定理正逆定理；3 天后用随机编码思路说明 R<C 为何可靠；7 天后辨析“存在性”与“构造性”。",
  "review_en": "State the direct/converse channel coding theorems tomorrow; explain via random coding why R<C is reliable in 3 days; distinguish existence vs construction in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "it_rate_distortion",
  "title_zh": "率失真理论",
  "title_en": "Rate–Distortion Theory",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "率失真理论回答有损压缩的根本权衡：允许一定失真 D，最少需要多少比特率 R？率失真函数 R(D) 就是在平均失真不超过 D 的所有编码方案中，互信息 I(X;X̂) 的最小值。它刻画了“保真度”与“码率”之间不可逾越的曲线：想失真更小（更清晰），就必须花更多比特。",
  "core_en": "Rate–distortion theory answers the basic lossy-compression trade-off: if we allow distortion D, what is the minimum bit rate R? The rate–distortion function R(D) is the minimum mutual information I(X;X̂) over all codes with average distortion ≤ D. It traces the fundamental curve between fidelity and rate: less distortion (higher quality) costs more bits.",
  "pro_zh": "给定信源 X、重现 X̂ 与失真度量 d(x,x̂)（如平方误差、汉明距离），率失真函数 R(D)=min_{p(x̂|x): E[d]≤D} I(X;X̂)。性质：①R(D) 单调不增、凸；②R(D_max)=0（失真大到无需传）；③D→0 时 R(D)→H(X)（退化为无损）；对高斯信源 X~N(0,σ²)、平方误差失真，R(D)=max(0, ½log₂(σ²/D))。这是有损压缩的极限，信源编码定理的有损推广。",
  "pro_en": "Given source X, reproduction X̂, distortion measure d(x,x̂) (e.g. squared error, Hamming), the rate–distortion function is R(D)=min_{p(x̂|x): E[d]≤D} I(X;X̂). Properties: (1) R(D) non-increasing and convex; (2) R(D_max)=0 (distortion so large nothing need be sent); (3) as D→0, R(D)→H(X) (lossless limit). For Gaussian X~N(0,σ²) with squared-error distortion, R(D)=max(0, ½log₂(σ²/D)). It's the lossy counterpart of the source coding theorem.",
  "analogy_zh": "像调节照片的 JPEG 质量滑块：质量越高（失真 D 越小），文件越大（码率 R 越高）；质量调低，文件骤减但画面出现块状模糊。率失真曲线就是这张“质量—体积” trade-off 的理论极限。",
  "analogy_en": "Like a JPEG quality slider: higher quality (smaller distortion D) means a bigger file (higher rate R); lower quality shrinks the file but adds blocky artifacts. The rate–distortion curve is the theoretical limit of this 'quality vs size' trade-off.",
  "analogyLimit_zh": "质量滑块类比失效：实际编解码器未必达到 R(D) 极限（有实现差距），且人眼主观质量不等于平方误差这类数学失真度量；R(D) 是渐近、对长序列的结果，单张图/短信号偏离明显。",
  "analogyLimit_en": "The slider analogy breaks: real codecs don't always reach R(D) (implementation gap), and perceived visual quality differs from mathematical distortion like squared error; R(D) is asymptotic over long sequences, so a single image deviates.",
  "derivation_zh": "直觉推导：有损压缩就是在 X 与 X̂ 之间“只保留必要的依赖”。要把 X 描述到失真 D，编码器只需传输“在 D 容差内区分 X 所需的信息”，即最小化 X 与 X̂ 的互信息——X̂ 对 X 的区分度刚好够满足失真约束即可。对高斯信源用“反向信道”高斯测试信道：令 X̂=X+Z，Z~N(0,D) 独立于 X，则 I(X;X̂)=h(X̂)−h(X̂|X)=½log₂(σ²+D)−½log₂D=½log₂(σ²/D)，且 E[(X−X̂)²]=D，达到下界（高斯最大化熵），故 R(D)=½log₂(σ²/D)。",
  "derivation_en": "Intuition: lossy compression keeps only the necessary dependence between X and X̂. To describe X within distortion D, the encoder transmits just enough info to distinguish X within tolerance D — minimize I(X;X̂) subject to the distortion bound. For Gaussian, use the reverse-channel test: X̂=X+Z, Z~N(0,D) independent, then I(X;X̂)=h(X̂)−h(X̂|X)=½log₂(σ²+D)−½log₂D=½log₂(σ²/D), with E[(X−X̂)²]=D; Gaussian maximizes entropy so it's optimal, giving R(D)=½log₂(σ²/D).",
  "examples": [
    {
      "q_zh": "高斯信源方差 σ²=1，允许均方失真 D=0.25，求 R(D)。",
      "q_en": "Gaussian source σ²=1, allowed MSE distortion D=0.25; find R(D).",
      "a_zh": "R(D)=½log₂(σ²/D)=½log₂(1/0.25)=½·2=1 bit/样本。每样本至少 1 比特。",
      "a_en": "R(D)=½log₂(σ²/D)=½log₂(1/0.25)=1 bit/sample — at least one bit per sample."
    },
    {
      "q_zh": "同信源要求 D=0（无损），R(D) 是多少？",
      "q_en": "Same source, D=0 (lossless); R(D)?",
      "a_zh": "连续高斯源 H 无穷大，R(D)→∞（连续无损需无限比特）；离散源则 R(0)=H(X)。",
      "a_en": "A continuous Gaussian has infinite differential entropy, R(D)→∞ (lossless continuous needs infinite bits); for discrete sources R(0)=H(X)."
    },
    {
      "q_zh": "若允许失真 D≥σ²（直接用一个常数代替全部数据），R(D)=？",
      "q_en": "If distortion D≥σ² (replace everything by a constant), R(D)?",
      "a_zh": "R(D)=max(0,½log₂(σ²/D))=0 bit/样本：失真太大时无需传任何信息。",
      "a_en": "R(D)=max(0,½log₂(σ²/D))=0 bits/sample: when distortion is that large, transmit nothing."
    }
  ],
  "boundary_zh": "反例与易错点：①失真度量依赖于应用，平方误差不等于感知质量，换度量 R(D) 会变；②R(D) 单调凸，不要画出上升段；③高斯公式仅在平方误差下成立，离散源（如汉明失真）是另一条曲线；④R(D) 是极限，实际编码器通常高于它；⑤D→0 时连续源 R→∞，别套离散的 R(0)=H。",
  "boundary_en": "Pitfalls: (1) distortion measure is application-dependent — squared error ≠ perceptual quality; changing it changes R(D); (2) R(D) is monotone convex — no rising segment; (3) the Gaussian formula holds only for squared error; discrete sources (Hamming distortion) give another curve; (4) R(D) is a limit — real codecs sit above it; (5) as D→0 for continuous sources R→∞, don't reuse discrete R(0)=H.",
  "feynman_zh": "用自己的话说：率失真函数 R(D) 为什么是互信息的最小值？为什么 D 越小 R 越大？高斯公式里的 ½log₂(σ²/D) 是什么直觉？",
  "feynman_en": "In your own words: why is R(D) a minimum of mutual information? Why does smaller D force larger R? What's the intuition behind ½log₂(σ²/D)?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "JPEG/MP3/H.264/H.265 等有损压缩就是在人眼/耳可接受的失真下，尽量逼近率失真极限。",
      "scene_en": "JPEG/MP3/H.264/H.265 lossy codecs compress toward the rate–distortion limit at perceptually acceptable distortion.",
      "why_zh": "率失真理论给出“这个画质最少要多少码率”，是码率控制与质量权衡的指南。",
      "why_en": "Rate–distortion gives the minimum rate for a given quality, guiding rate control and quality trade-offs.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "视频会议/流媒体根据带宽动态调整码率与画质，本质上是在 R(D) 曲线上选点。",
      "scene_en": "Video conferencing/streaming adapt bitrate and quality to bandwidth — essentially picking points on R(D).",
      "why_zh": "带宽有限时，按率失真曲线选最优工作点，才能“同样带宽画质最好”。",
      "why_en": "Under limited bandwidth, choosing the optimal point on R(D) yields the best quality for the same rate.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出 R(D) 定义与性质；3 天后推导高斯 R(D)=½log₂(σ²/D)；7 天后辨析失真度量与感知质量的区别。",
  "review_en": "Write R(D)'s definition and properties tomorrow; derive Gaussian R(D) in 3 days; distinguish distortion measure from perceptual quality in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "it_maxent",
  "title_zh": "最大熵原理",
  "title_en": "Maximum Entropy Principle",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "statistics",
  "core_zh": "最大熵原理说：在面对未知时，应选择在已知约束下熵最大的概率分布——因为最大熵的分布对未知部分作出的假设最少、最“公平”。没有其他约束时，它就是均匀分布；只知道均值时，往往得到指数分布；知道均值与方差时，得到高斯分布。它是“最不偏不倚”的推断原则。",
  "core_en": "The maximum entropy principle: when facing uncertainty, choose the distribution with the largest entropy subject to known constraints — the max-entropy distribution makes the fewest assumptions about the unknown, the most 'honest'. With no constraints it's uniform; with a known mean, often exponential; with mean and variance known, Gaussian. It's the principle of least bias.",
  "pro_zh": "问题：max H(P)=−Σ p log p，满足归一化 Σp=1 及矩约束 Σ p fᵢ(x)=aᵢ。用拉格朗日乘子法：最大化 H+λ₀(Σp−1)+Σλᵢ(Σp fᵢ−aᵢ)，对 p 求导得 −log p−1+λ₀+Σλᵢ fᵢ=0 ⇒ p(x)=(1/Z)exp(−Σλᵢ fᵢ(x))，其中 Z=Σexp(−Σλᵢfᵢ) 是配分函数。这就是指数族分布。特例：仅归一化→均匀；固定均值（x≥0）→指数分布；固定均值与方差（x∈ℝ）→高斯分布。",
  "pro_en": "Problem: maximize H(P)=−Σ p log p subject to Σp=1 and moment constraints Σ p fᵢ(x)=aᵢ. Lagrange multipliers: maximize H+λ₀(Σp−1)+Σλᵢ(Σp fᵢ−aᵢ); differentiating gives −log p−1+λ₀+Σλᵢ fᵢ=0 ⇒ p(x)=(1/Z)exp(−Σλᵢ fᵢ(x)), with Z=Σexp(−Σλᵢfᵢ) the partition function. This is the exponential family. Special cases: normalization only → uniform; fixed mean (x≥0) → exponential; fixed mean and variance (x∈ℝ) → Gaussian.",
  "analogy_zh": "像“分蛋糕时尽量平均分”：你只知道这些约束（比如总重量、平均甜度），除此之外一无所知，那就让分布尽可能“均匀散开”，不偏袒任何具体取值——这就是最大熵。一旦你偷偷偏向某个值，就等于加入了你没有依据的额外假设。",
  "analogy_en": "Like dividing a cake as evenly as possible: you know only the constraints (total weight, average sweetness) and nothing else, so you spread the distribution as uniformly as possible, favoring no particular value — that's max entropy. Tilting toward any value smuggles in an assumption you have no basis for.",
  "analogyLimit_zh": "“尽量平均”类比失效：约束不是简单的“均分”，而是“在满足矩约束下指数形式地散开”（可能并不均匀，如固定均值的指数分布是单调递减的）；而且最大熵依赖“选哪些约束”，约束选错（遗漏关键特征）会得到错误分布——这正是最大熵建模的难点。",
  "analogyLimit_en": "The 'spread evenly' analogy breaks: constraints aren't simple equal splits but exponential-form spreading under moment constraints (e.g. fixed-mean exponential is decreasing, not uniform); and max entropy depends on which constraints you choose — omitting key features gives a wrong distribution, the core difficulty of max-ent modeling.",
  "derivation_zh": "拉格朗日推导细节：设 L(p,λ₀,λ)=−Σ p(x)log p(x)+λ₀(Σₓp(x)−1)+Σᵢλᵢ(Σₓp(x)fᵢ(x)−aᵢ)。令 ∂L/∂p(x)=−log p(x)−1+λ₀+Σλᵢfᵢ(x)=0，解得 p(x)=exp(λ₀−1+Σλᵢfᵢ(x))=exp(−Σ(−λᵢ)fᵢ(x))/Z'，写成标准形式 p(x)=(1/Z)e^{−Σλᵢfᵢ(x)}。Z 由归一化定出。与统计物理对照：令 f₁(x)=E(x)（能量），λ₁=β=1/kT，即得玻尔兹曼分布 p∝e^{−E/kT}，Z 就是配分函数，熵最大对应平衡态。",
  "derivation_en": "Lagrange details: L=−Σ p log p+λ₀(Σp−1)+Σᵢλᵢ(Σp fᵢ−aᵢ). Setting ∂L/∂p(x)=−log p−1+λ₀+Σλᵢfᵢ(x)=0 gives p(x)=exp(λ₀−1+Σλᵢfᵢ(x)); rewriting yields p(x)=(1/Z)e^{−Σλᵢfᵢ(x)} with Z fixed by normalization. Link to statistical physics: take f₁(x)=energy E(x), λ₁=β=1/kT ⇒ Boltzmann distribution p∝e^{−E/kT}, Z the partition function; maximum entropy corresponds to equilibrium.",
  "examples": [
    {
      "q_zh": "二元分布只有归一化约束，最大熵分布是什么？",
      "q_en": "Binary distribution with only normalization; max-ent distribution?",
      "a_zh": "p=(0.5,0.5) 均匀分布，H=−0.5log₂0.5−0.5log₂0.5=1 bit，是二元熵的最大值（见二元熵曲线 p=0.5 处峰值）。",
      "a_en": "p=(0.5,0.5) uniform, H=1 bit — the maximum of binary entropy (peak at p=0.5 on the curve)."
    },
    {
      "q_zh": "在 x≥0 上只知道均值 μ，最大熵分布？",
      "q_en": "On x≥0 with only mean μ known; max-ent distribution?",
      "a_zh": "指数分布 p(x)=(1/μ)e^{−x/μ}。它在所有非负、均值为 μ 的分布中熵最大。",
      "a_en": "The exponential p(x)=(1/μ)e^{−x/μ} — maximum entropy among non-negative distributions with mean μ."
    },
    {
      "q_zh": "在 ℝ 上知道均值 μ 与方差 σ²，最大熵分布？",
      "q_en": "On ℝ with mean μ and variance σ² known; max-ent distribution?",
      "a_zh": "高斯分布 N(μ,σ²)。这解释了为何正态假设“最保守”——它只用了均值方差，不引入额外偏见。",
      "a_en": "The Gaussian N(μ,σ²) — explaining why the normal is the 'least biased' assumption: it uses only mean and variance."
    }
  ],
  "boundary_zh": "反例与易错点：①最大熵依赖“约束选得对”，遗漏关键约束会得到错误分布；②连续变量用微分熵，可正可负，且依赖坐标变换，最大熵解会随变量变换变（需指定测度）；③约束必须相容（如均值和方差要满足 σ²≥0、支撑匹配），否则无解；④最大熵不是“数据最可能”，而是“假设最少”，别与极大似然混为一谈。",
  "boundary_en": "Pitfalls: (1) max entropy depends on choosing the right constraints — omitting key ones gives a wrong distribution; (2) continuous differential entropy can be negative and coordinate-dependent, so the max-ent solution depends on the chosen measure; (3) constraints must be consistent (e.g. compatible mean/variance and support) or no solution; (4) max entropy means 'fewest assumptions', not 'most likely data' — don't confuse with maximum likelihood.",
  "feynman_zh": "用自己的话说：为什么“最不确定”的分布在未知情况下最合理？拉格朗日乘子法怎么就导出了指数族？最大熵和统计物理的玻尔兹曼分布有什么联系？",
  "feynman_en": "In your own words: why is the 'most uncertain' distribution most reasonable under ignorance? How do Lagrange multipliers yield the exponential family? How does max entropy connect to Boltzmann's distribution in statistical physics?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "统计物理中，平衡态分布由最大熵（或最小自由能）导出，给出玻尔兹曼分布 p∝e^{−E/kT}。",
      "scene_en": "In statistical physics, equilibrium distributions arise from maximum entropy (or minimum free energy), giving Boltzmann p∝e^{−E/kT}.",
      "why_zh": "最大熵解释了为何宏观系统趋向最概然/最无序的状态，是热力学的微观基础。",
      "why_en": "Max entropy explains why macro systems trend to the most probable/disordered state — the microscopic basis of thermodynamics.",
      "lens": "physics"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "最大熵模型（MaxEnt）与逻辑回归、条件随机场等价，用于 NLP 分类与序列标注。",
      "scene_en": "Maximum entropy models (MaxEnt), equivalent to logistic regression and CRFs, are used in NLP classification and sequence labeling.",
      "why_zh": "它在满足特征约束下最不引入额外假设，是判别式建模的原则性方法。",
      "why_en": "It adds the fewest extra assumptions beyond feature constraints — a principled discriminative modeling approach.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后陈述最大熵原理与三个特例；3 天后用拉格朗日乘子推导指数族；7 天后讲它与玻尔兹曼分布的联系。",
  "review_en": "State the max-ent principle and three special cases tomorrow; derive the exponential family via Lagrange multipliers in 3 days; explain its link to Boltzmann in 7 days.",
  "lenses": [
    "physics",
    "datascience"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "观察二元熵曲线 H(p)=−p·log₂p−(1−p)·log₂(1−p)（横轴 p∈[0.01,0.99]）：它在 p=0.5 处达到最大值 1 bit，在 p→0 或 1 时降到 0。这直观展示了“没有其他约束时，均匀分布（p=0.5）的熵最大”——正是最大熵原理最简单的例子。图中函数为 −x·log(x)−(1−x)·log(1−x)，峰值位置即最大熵点。",
    "prompt_en": "Observe the binary entropy curve H(p)=−p·log₂p−(1−p)·log₂(1−p) (p∈[0.01,0.99]): it peaks at p=0.5 with 1 bit and drops to 0 as p→0 or 1. This visualizes 'with no other constraints the uniform distribution (p=0.5) has maximum entropy' — the simplest case of the max-ent principle. The plotted function −x·log(x)−(1−x)·log(1−x) peaks at the maximum-entropy point.",
    "params": {
      "expr": "-x*log(x)-(1-x)*log(1-x)",
      "xmin": 0.01,
      "xmax": 0.99
    }
  }
},
{
  "id": "entropy_info",
  "title_zh": "熵与信息量",
  "title_en": "Entropy & Information",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "info",
  "level": [
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "信息熵 H(X)=−Σpᵢlog pᵢ 量化“一个随机变量有多不确定/包含多少信息”：越平均（越难猜）熵越大，越确定熵越小。它是数据压缩的下限（香农）与机器学习的散度基础。",
  "core_en": "Information entropy H(X)=−Σpᵢlog pᵢ quantifies 'how uncertain/informative a random variable is': the more uniform (harder to guess), the higher the entropy; the more certain, the lower. It's the lower bound of data compression (Shannon) and the basis of ML divergences.",
  "pro_zh": "熵 H(X)=−Σ pᵢ log pᵢ（常取 log2，单位 bit）。性质：均匀分布熵最大；确定性事件熵 0。KL 散度 D(P‖Q) 度量两分布的“信息差距”（非负、不对称的散度）。",
  "pro_en": "Entropy H(X)=−Σpᵢlog pᵢ (log2 → bits). Uniform maximizes entropy; certain events have 0. KL divergence D(P‖Q) measures 'information gap' between distributions (nonnegative, asymmetric).",
  "analogy_zh": "像“猜谜难度”：结果越平均（抛硬币）越难猜、信息越多；结果越确定（必然发生）毫无惊喜、信息为 0。熵就是“平均猜中所需信息量”。",
  "analogy_en": "Like 'riddle difficulty': a uniform outcome (coin) is hard to guess, high info; a certain outcome has no surprise, zero info. Entropy is the average info needed to guess.",
  "analogyLimit_zh": "猜谜类比失效：熵是精确的期望负对数概率，且取 log 让“独立事件的信息可加”；单位由 log 底决定（bit/nat），类比难表达 KL 散度的不对称。",
  "analogyLimit_en": "The riddle analogy breaks: entropy is the exact expected negative log-probability, and the log makes independent-event info additive; the unit depends on log base (bit/nat); analogy can't show KL's asymmetry.",
  "derivation_zh": "由三条公理（连续性、单调于等概率、可加性）香农唯一确定熵的形式；KL 散度由“用 Q 编码本应 P 的数据多花的 bits”导出 D(P‖Q)=Σp log(p/q)。",
  "derivation_en": "Shannon uniquely fixes entropy's form from three axioms (continuity, monotonic in equiprobable, additivity); KL divergence = 'extra bits to encode P's data using Q' = Σp log(p/q).",
  "examples": [
    {
      "q_zh": "公平硬币（p=0.5）的熵？",
      "q_en": "Entropy of a fair coin (p=0.5)?",
      "a_zh": "−2·0.5log₂0.5=1 bit。",
      "a_en": "−2·0.5log₂0.5 = 1 bit."
    },
    {
      "q_zh": "必然事件的熵？",
      "q_en": "Entropy of a certain event?",
      "a_zh": "0（无不确定、无信息）。",
      "a_en": "0 (no uncertainty, no info)."
    }
  ],
  "boundary_zh": "反例：熵依赖分布而非取值本身；KL(P‖Q)≠KL(Q‖P)（不对称，不能当距离）；熵以 log 底定单位。",
  "boundary_en": "Counterexample: entropy depends on the distribution, not the values; KL(P‖Q)≠KL(Q‖P) (asymmetric, not a metric); the log base sets the unit.",
  "feynman_zh": "用自己的话说：熵在量什么？为什么“均匀分布熵最大”？",
  "feynman_en": "What does entropy measure? Why is the uniform distribution's entropy maximal?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "决策树用信息增益（熵减）选特征；交叉熵是分类损失。",
      "scene_en": "Decision trees use information gain (entropy drop) to pick features; cross-entropy is the classification loss.",
      "why_zh": "熵与 KL 散度是现代 ML 损失/正则的理论根基。",
      "why_en": "Entropy and KL are the theoretical base of modern ML losses.",
      "lens": "datascience"
    },
    {
      "industry_zh": "programming",
      "industry_en": "Programming",
      "scene_zh": "压缩算法（Huffman/算术编码）按熵分配最短码。",
      "scene_en": "Compression (Huffman/arithmetic coding) assigns shortest codes by entropy.",
      "why_zh": "香农极限说：平均码长不可能低于熵。",
      "why_en": "Shannon limit: average code length can't beat entropy.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述熵公式；3 天后算公平硬币熵；7 天后讲 KL 散度不对称。",
  "review_en": "Re-state the entropy formula tomorrow; compute a fair coin's entropy in 3 days; explain KL's asymmetry in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
}
  );
})();
