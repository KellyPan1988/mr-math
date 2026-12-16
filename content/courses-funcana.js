/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "fa_metric",
  "title_zh": "度量空间与完备性",
  "title_en": "Metric Spaces & Completeness",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "泛函分析第一步，是把“距离”这件事从具体的数轴和平面里抽象出来。只要一个集合 X 上能定义一个距离函数 d，满足“非负、两点重合距离为零、对称、三角不等式”这几条我们 intuitively 认可的性质，我们就能在它上面谈“逼近”“收敛”“柯西列”。而“完备性”问的是一个更深刻的问题：所有看起来在不断靠拢的点列（柯西列），它们的极限是否真的还落在这个空间里？如果答案是肯定的，这个空间就没有“洞”；否则就有洞，很多分析论证会在洞边掉下去。",
  "core_en": "The first step in functional analysis is to abstract 'distance' away from concrete lines and planes. If a set X carries a function d satisfying the properties we intuitively accept — nonnegativity, zero distance iff identical points, symmetry, and the triangle inequality — then we can speak of 'approximation', 'convergence', and 'Cauchy sequences' on it. Completeness asks a deeper question: for every sequence of points that visibly cluster together (a Cauchy sequence), does its limit actually lie in the space? If yes, the space has no 'holes'; if not, it does, and many analytic arguments fall through those holes.",
  "pro_zh": "度量空间是二元组 (X,d)，其中 d: X×X→[0,∞) 满足：①正定性 d(x,y)=0 当且仅当 x=y；②对称性 d(x,y)=d(y,x)；③三角不等式 d(x,z)≤d(x,y)+d(y,z)（连同 d(x,x)=0 与非负性）。点列 {xₙ} 称为柯西列，若对任意 ε>0 存在 N，使 n,m>N 时 d(xₙ,xₘ)<ε。空间 (X,d) 完备，若每个柯西列都收敛到 X 中某点。注意“收敛”本身要用到度量：xₙ→x 指 d(xₙ,x)→0。同一个集合换一个度量，完备性可能改变。",
  "pro_en": "A metric space is a pair (X,d) with d: X×X→[0,∞) satisfying: (1) positivity, d(x,y)=0 iff x=y; (2) symmetry, d(x,y)=d(y,x); (3) triangle inequality d(x,z)≤d(x,y)+d(y,z) (together with d(x,x)=0 and nonnegativity). A sequence {xₙ} is Cauchy if for every ε>0 there is N with d(xₙ,xₘ)<ε for all n,m>N. (X,d) is complete if every Cauchy sequence converges to a point of X. Convergence itself uses the metric: xₙ→x means d(xₙ,x)→0. The same set with a different metric may change completeness.",
  "analogy_zh": "像用尺子量任意两点距离：尺子只要满足“自己到自己是0、来回量一样长、绕路不会更短”这三条，就能当作合法的距离工具。完备性则像问：一个地点若一步步逼近某个“应该存在”的终点，那个终点是否真的在地图上标着——有理数地图就漏标了 √2 这个点。",
  "analogy_en": "Like measuring distance with a ruler: as long as it satisfies 'self-distance 0, symmetric, detour never shorter', it is a legitimate distance tool. Completeness is like asking: if a location steps closer and closer to an 'expected' endpoint, is that endpoint actually drawn on the map — the rational-number map is missing the point √2.",
  "analogyLimit_zh": "尺子类比失效：度量可以是抽象的（如函数之间的距离、字符串编辑距离），并不对应物理长度；而且“看起来收敛”必须精确定义为柯西列，靠直觉判断会出错——有理数列逼近 √2 时，在有理数世界里它永远到不了终点，可它确实是柯西列。",
  "analogyLimit_en": "The ruler analogy breaks: a metric can be abstract (distance between functions, edit distance between strings) with no physical length; and 'looks convergent' must be defined precisely as Cauchy — intuition fails, since a rational sequence approaching √2 never arrives in the rational world yet is genuinely Cauchy.",
  "derivation_zh": "为什么 Q（有理数）不完备？取十进制截数列 1, 1.4, 1.41, 1.414, …（依次是 √2 的近似）。在实数里它收敛到 √2，故对任意 ε 足够靠后的两项距离小于 ε，所以它是 Q 中的柯西列；但它的极限 √2 是无理数，不在 Q 里，于是这个柯西列在 Q 中不收敛——Q 有洞。为什么 R 完备？实数的最小上界（确界）性质保证：任一柯西列有界，取其上确界 x*，可证 xₙ→x*，故极限存在且在 R 内。离散度量 d(x,y)=0（x=y）否则 1，则任何柯西列最终常值，故任意集合配离散度量都完备。",
  "derivation_en": "Why is Q (rationals) incomplete? Take the decimal truncations 1, 1.4, 1.41, 1.414, … (successive approximations to √2). In R it converges to √2, so for any ε sufficiently late terms are within ε — it is Cauchy in Q; but its limit √2 is irrational, not in Q, so this Cauchy sequence does not converge in Q — Q has a hole. Why is R complete? The least-upper-bound property guarantees: any Cauchy sequence is bounded, take its supremum x*, and one shows xₙ→x*, so the limit exists inside R. With the discrete metric d(x,y)=0 if x=y else 1, any Cauchy sequence is eventually constant, so any set with the discrete metric is complete.",
  "examples": [
    {
      "q_zh": "验证 d(x,y)=|x−y| 是 R 上的度量。",
      "q_en": "Verify d(x,y)=|x−y| is a metric on R.",
      "a_zh": "非负且 |x−y|=0 当且仅当 x=y；对称 |x−y|=|y−x|；三角不等式 |x−z|≤|x−y|+|y−z| 来自绝对值的三角不等式。三条成立，故为度量。",
      "a_en": "Nonnegative and |x−y|=0 iff x=y; symmetric; triangle inequality |x−z|≤|x−y|+|y−z| from absolute values. All hold, so it is a metric."
    },
    {
      "q_zh": "数列 1, 1.4, 1.41, 1.414, … 在 Q 中是柯西列吗？在 Q 中收敛吗？",
      "q_en": "Is 1, 1.4, 1.41, … Cauchy in Q? Does it converge in Q?",
      "a_zh": "是柯西列（在 R 中收敛到 √2，故项间距离趋于0）；但在 Q 中不收敛，因为极限 √2∉Q。这说明 Q 不完备。",
      "a_en": "Yes, Cauchy (it converges to √2 in R, so terms cluster); but it does not converge in Q because √2∉Q. Hence Q is incomplete."
    },
    {
      "q_zh": "整数集 Z 配通常距离 d(m,n)=|m−n| 完备吗？",
      "q_en": "Is Z with d(m,n)=|m−n| complete?",
      "a_zh": "完备。Z 中的柯西列当 n,m 足够大时距离小于 1，而距离为整数，故必为0，即柯西列最终常值，收敛到某个整数。",
      "a_en": "Yes. A Cauchy sequence in Z eventually has distance <1, an integer, hence 0 — so it is eventually constant and converges to an integer."
    }
  ],
  "boundary_zh": "反例一：开区间 (0,1) 配通常距离不完备——数列 1/n 是柯西列但极限 0 不在区间内。反例二：同一集合可因度量不同而改变完备性，如 (0,1) 与 R 等势，可赋予使其完备的度量（如 d(x,y)=|arctan(1/x−1)−arctan(1/y−1)| 之类的拉回），说明完备性不是集合的绝对属性，而是“集合+度量”的属性。反例三：柯西列必须有界，但有界列未必是柯西列（如 (−1)ⁿ）。",
  "boundary_en": "Counterexample 1: the open interval (0,1) with the usual metric is incomplete — 1/n is Cauchy but its limit 0 is outside. Counterexample 2: the same set can change completeness with the metric; (0,1) is bijective to R and can carry a metric making it complete, so completeness belongs to 'set + metric', not the set alone. Counterexample 3: Cauchy implies bounded, but bounded need not be Cauchy (e.g. (−1)ⁿ).",
  "feynman_zh": "请用自己的话回答：(1) 柯西列和收敛列的区别是什么？为什么在完备空间里两者等价？(2) 为什么说 Q 有“洞”而 R 没有？你能再举一个 Q 中的柯西列极限跑到 Q 外的例子吗？(3) 如果把度量改成离散度量，原来的柯西列会发生什么变化？",
  "feynman_en": "Answer in your own words: (1) What is the difference between a Cauchy sequence and a convergent sequence, and why are they equivalent in a complete space? (2) Why does Q have 'holes' but R does not — give another Cauchy sequence in Q whose limit escapes Q. (3) If we switch to the discrete metric, what happens to the original Cauchy sequences?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值迭代算法（如牛顿法、梯度下降）产生一列近似解，工程师需要判断它是否会收敛到一个真实存在的解。",
      "scene_en": "Numerical iterations (Newton's method, gradient descent) produce a sequence of approximate solutions; engineers must judge whether it converges to a genuinely existing solution.",
      "why_zh": "若所处的空间完备，证明迭代列是柯西列就足以保证极限存在，从而算法“有解可收敛到”；这正是收敛性证明的落脚点。",
      "why_en": "In a complete space, proving the iterate is Cauchy already guarantees the limit exists, so the algorithm 'has something to converge to' — the落脚点 of convergence proofs.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "在力学与场论中，物理量常是函数（如位移场），要谈“两个场有多接近”必须先定义函数空间上的距离。",
      "scene_en": "In mechanics and field theory, physical quantities are often functions (e.g. displacement fields); discussing 'how close two fields are' first requires a metric on the function space.",
      "why_zh": "度量为函数空间的收敛提供语言，完备性则保证能量极小化等变分问题中“极限场”确实存在。",
      "why_en": "A metric gives language for convergence in function spaces, and completeness ensures the 'limiting field' in variational problems really exists.",
      "lens": "physics"
    }
  ],
  "review_zh": "第 1 天：默写度量三条公理与柯西列、完备的定义；第 3 天：独立证明 Q 不完备、R 完备的思路；第 7 天：说明为什么“柯西列必有界但反之不然”，并解释完备性是“集合+度量”的属性。",
  "review_en": "Day 1: write the three metric axioms and the definitions of Cauchy/completeness; Day 3: reproduce the proofs that Q is incomplete and R complete; Day 7: explain why 'Cauchy implies bounded but not conversely' and why completeness is a property of 'set + metric'.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "fa_normed",
  "title_zh": "赋范线性空间",
  "title_en": "Normed Linear Spaces",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "vector",
  "core_zh": "度量只告诉你“两点多远”，但分析里我们还需要“一个向量多长”。赋范线性空间就是在向量空间上装了一把“长度尺子”——范数。它比度量多了线性结构，并要求长度与加法、数乘相容（齐次与三角不等式）。一旦有了范数，距离就自动生成：d(x,y)=‖x−y‖。于是线性代数和极限理论被缝在同一件衣服上，我们终于可以既做线性运算，又做收敛分析。",
  "core_en": "A metric tells you only 'how far two points are', but analysis also needs 'how long one vector is'. A normed linear space puts a 'length ruler' — a norm — on a vector space. It adds linear structure beyond a metric and requires length to be compatible with addition and scaling (homogeneity and triangle inequality). Once a norm exists, distance is automatic: d(x,y)=‖x−y‖. Linear algebra and limit theory are thus sewn together, letting us do both linear operations and convergence analysis.",
  "pro_zh": "设 X 是数域 𝕂（ℝ 或 ℂ）上的线性空间。范数是函数 ‖·‖: X→[0,∞)，满足：①正定 ‖x‖=0 当且仅当 x=0；②齐次 ‖αx‖=|α|‖x‖；③三角不等式 ‖x+y‖≤‖x‖+‖y‖。由范数诱导度量 d(x,y)=‖x−y‖：验证 d(x,y)=0⟺x=y、d(x,y)=‖x−y‖=‖−(y−x)‖=‖y−x‖=d(y,x)、d(x,z)=‖(x−y)+(y−z)‖≤‖x−y‖+‖y−z‖。两个范数 ‖·‖ₐ,‖·‖ᵦ 等价，若存在常数 c,C>0 使 c‖x‖ₐ≤‖x‖ᵦ≤C‖x‖ₐ 对所有 x 成立。",
  "pro_en": "Let X be a vector space over 𝕂 (ℝ or ℂ). A norm is ‖·‖: X→[0,∞) with: (1) positivity ‖x‖=0 iff x=0; (2) homogeneity ‖αx‖=|α|‖x‖; (3) triangle inequality ‖x+y‖≤‖x‖+‖y‖. The induced metric is d(x,y)=‖x−y‖: check d(x,y)=0 iff x=y, d(x,y)=‖x−y‖=‖−(y−x)‖=‖y−x‖=d(y,x), and d(x,z)=‖(x−y)+(y−z)‖≤‖x−y‖+‖y−z‖. Two norms ‖·‖ₐ,‖·‖ᵦ are equivalent if constants c,C>0 exist with c‖x‖ₐ≤‖x‖ᵦ≤C‖x‖ₐ for all x.",
  "analogy_zh": "像给平面上每个向量配一把“长度尺”：欧氏范数是直线距离（勾股），曼哈顿范数是“只能走横平竖直的街道距离”，最大范数是“棋盘上国王走一步的最远距离”。同一组点，换一把尺子，长度的数值就变了，但都合法。",
  "analogy_en": "Like giving every vector a 'length ruler': the Euclidean norm is straight-line distance (Pythagoras), the Manhattan norm is 'city-block street distance', the max norm is 'a king's furthest one-step reach on a chessboard'. The same points get different length numbers with different rulers, yet all are legitimate.",
  "analogyLimit_zh": "尺子类比失效：在无限维空间不同范数的差别是本质而非数值微调——有些范数让空间完备、有些不让，锥的收敛性也不同；有限维里“所有范数等价”的舒适结论在无限维彻底失效，这是泛函分析必须警惕的。",
  "analogyLimit_en": "The ruler analogy breaks: in infinite dimensions different norms differ essentially, not just by rescaling — some make the space complete, others not, and convergence of series changes; the comfortable finite-dimensional fact 'all norms are equivalent' fails completely, a key caution in functional analysis.",
  "derivation_zh": "为什么范数能诱导度量？核心是“平移不变性”：两点距离只依赖差向量 x−y。由齐次 ‖−(y−x)‖=|−1|‖y−x‖=‖y−x‖ 得对称；由三角 ‖x−z‖=‖(x−y)+(y−z)‖≤‖x−y‖+‖y−z‖ 得三角不等式；正定给分离性。有限维范数等价的证明思路：取欧氏单位球面（紧集），任意范数 ‖·‖ 在其上连续且处处为正，故取到最小值 c>0 与最大值 C，缩放即得 c‖x‖₂≤‖x‖≤C‖x‖₂。这一证明在无限维失效，因为单位球不再紧。",
  "derivation_en": "Why does a norm induce a metric? The key is translation invariance: distance depends only on the difference x−y. Homogeneity gives ‖−(y−x)‖=|−1|‖y−x‖=‖y−x‖ (symmetry); the triangle inequality gives ‖x−z‖=‖(x−y)+(y−z)‖≤‖x−y‖+‖y−z‖; positivity gives separation. Proof that finite-dimensional norms are equivalent: on the compact Euclidean unit sphere any norm is continuous and positive, hence attains a minimum c>0 and maximum C; scaling yields c‖x‖₂≤‖x‖≤C‖x‖₂. This proof fails in infinite dimensions because the unit sphere is no longer compact.",
  "examples": [
    {
      "q_zh": "验证 ‖x‖₂=√(x₁²+⋯+xₙ²) 是 Rⁿ 上的范数。",
      "q_en": "Verify ‖x‖₂=√(x₁²+⋯+xₙ²) is a norm on Rⁿ.",
      "a_zh": "正定：平方和为 0 当且仅当各分量为 0；齐次：‖αx‖₂=|α|‖x‖₂；三角不等式即欧氏距离的三角不等式（也可由柯西-施瓦茨 ‖x+y‖₂²=‖x‖₂²+2<x,y>+‖y‖₂²≤(‖x‖₂+‖y‖₂)² 得出）。",
      "a_en": "Positivity: sum of squares is 0 iff all components vanish; homogeneity ‖αx‖₂=|α|‖x‖₂; triangle inequality via Cauchy–Schwarz ‖x+y‖₂²≤(‖x‖₂+‖y‖₂)²."
    },
    {
      "q_zh": "证明 Rⁿ 上 ‖·‖₁、‖·‖₂、‖·‖∞ 彼此等价（给出 ‖·‖∞ 与 ‖·‖₂ 的不等式）。",
      "q_en": "Show ‖·‖₁, ‖·‖₂, ‖·‖∞ are equivalent on Rⁿ (give inequalities for ‖·‖∞ and ‖·‖₂).",
      "a_zh": "对任意 x，有 ‖x‖∞≤‖x‖₂≤√n‖x‖∞（下界因最大分量不超过平方和开根；上界因 ‖x‖₂²=Σxᵢ²≤n·maxᵢxᵢ²=n‖x‖∞²）。故取 c=1,C=√n 得等价。",
      "a_en": "For all x, ‖x‖∞≤‖x‖₂≤√n‖x‖∞ (lower bound: largest component ≤ root of sum of squares; upper: ‖x‖₂²≤n·max xᵢ²). So with c=1, C=√n they are equivalent."
    },
    {
      "q_zh": "函数空间 C[0,1] 上 ‖f‖∞=max|f| 与 ‖f‖₁=∫₀¹|f| 是否等价？",
      "q_en": "Are ‖f‖∞ and ‖f‖₁ equivalent on C[0,1]?",
      "a_zh": "不等价。虽有 ‖f‖₁≤‖f‖∞，但不存在 c>0 使 ‖f‖∞≤c‖f‖₁：取 fₙ 为底宽 1/n、高 1 的三角峰，则 ‖fₙ‖∞=1 而 ‖fₙ‖₁≈1/(2n)→0，比值无界。这是无限维范数不等价的典型例。",
      "a_en": "No. Although ‖f‖₁≤‖f‖∞, no c>0 gives ‖f‖∞≤c‖f‖₁: take fₙ a triangular spike of base 1/n, height 1; then ‖fₙ‖∞=1 while ‖fₙ‖₁≈1/(2n)→0, ratio unbounded — a typical infinite-dimensional failure."
    }
  ],
  "boundary_zh": "反例一：半范数 p(x)=|x₁| 在 R² 上满足齐次与三角，但 p(0,1)=0 而 (0,1)≠0，故不是范数——正定性不可省。反例二：无限维范数不等价（见上例三角峰），“所有范数等价”只限有限维。反例三：在 Lᵖ 空间中严格说 ‖f‖ₚ=0 只意味着 f 几乎处处为 0，须把几乎处处相等的函数视为同一个元素才是范数，否则只是半范数。",
  "boundary_en": "Counterexample 1: p(x)=|x₁| on R² satisfies homogeneity and triangle inequality but p(0,1)=0 while (0,1)≠0 — semidefiniteness is not enough. Counterexample 2: infinite-dimensional norms are not equivalent (spike example); 'all norms equivalent' holds only in finite dimensions. Counterexample 3: in Lᵖ, ‖f‖ₚ=0 only means f=0 almost everywhere; one must identify a.e.-equal functions to get a genuine norm, otherwise it is merely a seminorm.",
  "feynman_zh": "请自检：(1) 范数的三条公理分别对应“尺子”的什么直观？为什么齐次性必须对负数也成立（‖−x‖=‖x‖）？(2) 为什么说“范数诱导度量”，反过来度量能诱导范数吗？需要什么额外结构？(3) 有限维所有范数等价的证明为什么在无限维垮掉——是哪一步用到了紧性？",
  "feynman_en": "Self-check: (1) What intuitive ruler property corresponds to each norm axiom, and why must homogeneity hold for negative scalars (‖−x‖=‖x‖)? (2) Why does a norm induce a metric — can a metric induce a norm, and what extra structure is needed? (3) Why does the proof that all finite-dimensional norms are equivalent collapse in infinite dimensions — which step used compactness?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "机器学习正则化中，L1 正则（LASSO）用 ‖w‖₁ 促使权重稀疏，L2 正则（岭回归）用 ‖w‖₂² 促使权重小而分散。",
      "scene_en": "In ML regularization, L1 (LASSO) uses ‖w‖₁ to induce sparsity, L2 (ridge) uses ‖w‖₂² to keep weights small and spread out.",
      "why_zh": "不同范数的几何形状不同（L1 是菱形、L2 是圆盘），决定了优化解落在何处，从而决定模型是否稀疏。",
      "why_en": "Different norms have different geometries (L1 diamond, L2 disk), deciding where the optimum lands and hence whether the model is sparse.",
      "lens": "datascience"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中态矢量的归一化用 ℓ² 范数：波函数模方在全空间积分（L² 范数平方）必须等于 1，表示总概率为 1。",
      "scene_en": "In quantum mechanics, state normalization uses the ℓ²/L² norm: the integral of |ψ|² (norm squared) must equal 1, encoding total probability 1.",
      "why_zh": "范数给出“态的大小”，归一化与内积一起保证概率诠释自洽。",
      "why_en": "The norm gives the 'size' of a state; normalization with the inner product keeps the probabilistic interpretation consistent.",
      "lens": "physics"
    }
  ],
  "review_zh": "第 1 天：默写范数三条公理并写出诱导度量；第 3 天：证明 Rⁿ 上 ‖·‖∞≤‖·‖₂≤√n‖·‖∞；第 7 天：讲清“有限维范数等价、无限维不等价”及三角峰反例。",
  "review_en": "Day 1: write the three norm axioms and the induced metric; Day 3: prove ‖·‖∞≤‖·‖₂≤√n‖·‖∞ on Rⁿ; Day 7: explain 'equivalent in finite dimensions, not in infinite dimensions' with the spike example.",
  "lenses": [
    "datascience",
    "physics"
  ]
},
{
  "id": "fa_banach",
  "title_zh": "巴拿赫空间",
  "title_en": "Banach Spaces",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "巴拿赫空间就是“完备的赋范线性空间”——把上一节的范数与完备性合并起来。它看似只是两个条件的叠加，却是整个泛函分析的主战场：只有在巴拿赫空间里，极限运算才保证封闭，压缩映射、一致有界、开映射这些基石定理才成立。可以说，完备性是分析学家对抗“极限跑到空间外”的护身符。",
  "core_en": "A Banach space is simply a 'complete normed linear space' — merging the norm and completeness from the last sections. Though it looks like two conditions stacked together, it is the main arena of functional analysis: only in Banach spaces is the limit operation guaranteed to stay inside, and only there do the cornerstone theorems (contraction, uniform boundedness, open mapping) hold. Completeness is the analyst's charm against 'limits escaping the space'.",
  "pro_zh": "赋范线性空间 (X,‖·‖) 若其诱导度量 d(x,y)=‖x−y‖ 是完备的，即每个柯西列依范数收敛到 X 中某点，则称为巴拿赫空间。标准例子：ℝⁿ 与 ℂⁿ（任意范数）、C[a,b] 配上确界范数 ‖f‖∞=max|f|、ℓᵖ（1≤p≤∞）、Lᵖ、索伯列夫空间 W^{k,p}。常见非例子：C[a,b] 配 L¹ 范数 ‖f‖₁=∫|f|（不完备，完备化是 L¹）；多项式空间 P[0,1] 配 ‖·‖∞（不完备，完备化是 C[0,1]，由魏尔斯特拉斯逼近定理）。",
  "pro_en": "A normed linear space (X,‖·‖) is Banach if its induced metric d(x,y)=‖x−y‖ is complete — every Cauchy sequence converges in norm to a point of X. Standard examples: Rⁿ and Cⁿ (any norm), C[a,b] with the sup norm ‖f‖∞=max|f|, ℓᵖ (1≤p≤∞), Lᵖ, Sobolev spaces W^{k,p}. Non-examples: C[a,b] with the L¹ norm (incomplete; completion is L¹); the polynomial space P[0,1] with ‖·‖∞ (incomplete; completion is C[0,1] by Weierstrass approximation).",
  "analogy_zh": "像建一栋“封闭”的大楼：巴拿赫空间要求任何一列不断靠拢的施工点，最终都有一个真实房间（极限点）落脚，而不是掉进楼道里的洞。有限维欧氏空间像结构完整的小楼，天然满足；无穷维函数空间要小心检查有没有“漏风的洞”。",
  "analogy_en": "Like building a 'closed' house: a Banach space requires that any sequence of construction points clustering together eventually lands in a real room (a limit point), not into a hole in the corridor. Finite-dimensional Euclidean spaces are sound small buildings; infinite-dimensional function spaces need checking for 'drafty holes'.",
  "analogyLimit_zh": "大楼类比失效：完备性依赖你选的“尺子”（范数）——同一批函数用上确界范数是巴拿赫空间，换成 L¹ 范数就漏了洞（连续函数的 L¹ 柯西列可能收敛到不连续的 L¹ 函数）。所以不能只问“这个空间完不完整”，必须问“配这个范数完不完整”。",
  "analogyLimit_en": "The building analogy breaks: completeness depends on your ruler (norm) — the same functions are Banach under the sup norm but leak under L¹ (an L¹-Cauchy sequence of continuous functions may converge to a discontinuous L¹ function). So one must ask 'complete with which norm?', not just 'is it complete?'.",
  "derivation_zh": "如何证明 C[a,b] 配上确界范数是巴拿赫空间？取柯西列 {fₙ}。第一步：对每个固定 t∈[a,b]，|fₙ(t)−fₘ(t)|≤‖fₙ−fₘ‖∞→0，故 {fₙ(t)} 是数域中的柯西列，收敛到某 f(t)——定义出逐点极限 f。第二步：柯西列一致有界，且由上确界估计可得 fₙ→f 在 [a,b] 上一致收敛。第三步：一致极限保持连续性（著名的 ε/3 论证：|f(t)−f(t₀)|≤|f−fₙ|+|fₙ(t)−fₙ(t₀)|+|fₙ(t₀)−f(t₀)|，三项各小于 ε/3），故 f∈C[a,b]。于是每个柯西列依范数收敛到空间内的 f，完备性得证。",
  "derivation_en": "How to prove C[a,b] with the sup norm is Banach? Take a Cauchy sequence {fₙ}. Step 1: for each fixed t, |fₙ(t)−fₘ(t)|≤‖fₙ−fₘ‖∞→0, so {fₙ(t)} is Cauchy in the scalar field and converges to some f(t) — a pointwise limit. Step 2: the Cauchy sequence is uniformly bounded and the sup estimate gives fₙ→f uniformly. Step 3: a uniform limit of continuous functions is continuous (the classic ε/3 argument), so f∈C[a,b]. Hence every Cauchy sequence converges in norm to an f inside the space — completeness proved.",
  "examples": [
    {
      "q_zh": "证明 C[0,1] 配 ‖f‖∞=max|f| 是巴拿赫空间（给出关键步骤）。",
      "q_en": "Prove C[0,1] with ‖f‖∞ is Banach (key steps).",
      "a_zh": "取柯西列 {fₙ}；逐点极限 f(t)=lim fₙ(t) 存在（数域完备）；由 ‖fₙ−fₘ‖∞<ε 对 n,m>N 令 m→∞ 得 ‖fₙ−f‖∞≤ε，故一致收敛；一致极限连续，故 f∈C[0,1]；于是 fₙ→f 依范数，完备。",
      "a_en": "Take Cauchy {fₙ}; pointwise limit f exists (scalar completeness); let m→∞ in ‖fₙ−fₘ‖∞<ε to get ‖fₙ−f‖∞≤ε, i.e. uniform convergence; a uniform limit is continuous so f∈C[0,1]; hence complete."
    },
    {
      "q_zh": "说明多项式空间 P[0,1] 配 ‖·‖∞ 不是巴拿赫空间。",
      "q_en": "Show P[0,1] with ‖·‖∞ is not Banach.",
      "a_zh": "由魏尔斯特拉斯逼近定理，连续函数 |x−1/2| 可被多项式一致逼近，故存在 P[0,1] 中的柯西列一致收敛到 |x−1/2|；但 |x−1/2| 在 1/2 处不可导，不是多项式，故该柯西列在 P[0,1] 中无极限——不完备。",
      "a_en": "By Weierstrass, the continuous function |x−1/2| is a uniform limit of polynomials, giving a Cauchy sequence in P[0,1]; but |x−1/2| is not a polynomial (nondifferentiable at 1/2), so the sequence has no limit in P[0,1] — incomplete."
    },
    {
      "q_zh": "在无限维巴拿赫空间中，有界闭集一定紧吗？",
      "q_en": "In an infinite-dimensional Banach space, must a closed bounded set be compact?",
      "a_zh": "不一定。取 ℓ² 的单位球中的标准基列 eₙ=(0,…,1,…)，‖eₙ‖=1 有界且闭（单位球闭），但 ‖eₙ−eₘ‖=√2 对 n≠m，故无收敛子列，不列紧。里斯引理更表明：单位球紧当且仅当空间有限维。",
      "a_en": "No. In ℓ² take standard basis eₙ, ‖eₙ‖=1 in the closed unit ball, but ‖eₙ−eₘ‖=√2 for n≠m, so no convergent subsequence — not compact. Riesz's lemma: the unit ball is compact iff the space is finite-dimensional."
    }
  ],
  "boundary_zh": "反例一：C[0,1] 配 L¹ 范数不完备——取在 0 附近陡升的连续函数列逼近阶跃函数，它是 L¹ 柯西列但极限不连续，故不在 C[0,1] 中。反例二：无限维巴拿赫空间的有界闭集未必紧（单位球中 eₙ 无收敛子列），这与有限维海涅-博雷尔定理形成尖锐对比。反例三：巴拿赫空间的线性子空间未必是巴拿赫空间（需闭才完备，如 P[0,1] 作为 C[0,1] 的子空间不闭）。",
  "boundary_en": "Counterexample 1: C[0,1] with the L¹ norm is incomplete — a continuous sequence approximating a step function is L¹-Cauchy but the limit is discontinuous, hence outside C[0,1]. Counterexample 2: in infinite-dimensional Banach spaces a closed bounded set need not be compact (eₙ has no convergent subsequence), sharply contrasting Heine–Borel in finite dimensions. Counterexample 3: a linear subspace of a Banach space need not be Banach (it must be closed; P[0,1] is a non-closed subspace of C[0,1]).",
  "feynman_zh": "请自检：(1) 巴拿赫空间=赋范线性空间+完备，其中“完备”到底补上了什么？(2) 证明 C[a,b] 完备时，“逐点收敛”够不够？为什么要额外证明“一致收敛”和“极限连续”？(3) 为什么有限维空间自动是巴拿赫空间，而无限维函数空间要逐案检查？",
  "feynman_en": "Self-check: (1) Banach = normed + complete — what exactly does completeness add? (2) In proving C[a,b] complete, is pointwise convergence enough? Why prove uniform convergence and continuity of the limit? (3) Why is every finite-dimensional space automatically Banach while infinite-dimensional function spaces need case-by-case checks?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中希尔伯特空间（完备的内积空间，是巴拿赫空间的特例）是态空间的数学模型，薛定谔方程的解在其中演化。",
      "scene_en": "In quantum mechanics, Hilbert space (a complete inner-product space, a special Banach space) models the state space in which Schrödinger evolution takes place.",
      "why_zh": "完备性保证“态的极限仍是合法态”，使谱分解、自伴算符等工具成立。",
      "why_en": "Completeness ensures 'a limit of states is still a legal state', enabling spectral decomposition and self-adjoint operators.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "数值求解偏微分方程时，有限元/谱方法在索伯列夫空间（巴拿赫空间）中建立弱解的存在唯一性。",
      "scene_en": "In numerical PDE solving, finite-element/spectral methods establish existence and uniqueness of weak solutions in Sobolev spaces (Banach spaces).",
      "why_zh": "在完备空间中，构造的近似解列若是柯西列，就能保证它收敛到一个真实存在的弱解。",
      "why_en": "In a complete space, if the constructed approximate solution sequence is Cauchy, it converges to a genuinely existing weak solution.",
      "lens": "engineering"
    }
  ],
  "review_zh": "第 1 天：写出巴拿赫空间定义并举 3 例 2 反例；第 3 天：复述 C[a,b] 完备的 ε/3 三步证明；第 7 天：解释“无限维有界闭集不紧”及其与有限维的对比。",
  "review_en": "Day 1: state the definition and give 3 examples / 2 non-examples; Day 3: reproduce the three-step ε/3 proof for C[a,b]; Day 7: explain 'closed bounded not compact in infinite dimensions' and contrast with finite dimensions.",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "fa_operator",
  "title_zh": "有界线性算子",
  "title_en": "Bounded Linear Operators",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "如果说巴拿赫空间是舞台，线性算子就是舞台上的“演员”——把一个空间的向量搬到另一个空间，同时保持加法和数乘。分析学家最关心的是“连续”的算子：输入稍微变一点，输出也只稍微变一点。对线性算子来说，连续、在零点连续、有界这三件事竟然完全等价，而有界性的强度可以用一个数——算子范数——精确量出来。",
  "core_en": "If Banach spaces are the stage, linear operators are the actors — moving vectors from one space to another while preserving addition and scaling. Analysts care most about 'continuous' operators: a small change in input yields only a small change in output. For linear operators, continuity, continuity at zero, and boundedness turn out to be equivalent, and the strength of boundedness is measured by a single number — the operator norm.",
  "pro_zh": "设 X,Y 为赋范空间，T:X→Y 线性，即 T(αx+βy)=αTx+βTy。T 有界，指存在 M≥0 使 ‖Tx‖≤M‖x‖ 对所有 x 成立。算子范数定义为 ‖T‖=sup_{‖x‖≤1}‖Tx‖=sup_{x≠0}‖Tx‖/‖x‖（=sup_{‖x‖=1}‖Tx‖），它本身是一个范数，使有界线性算子全体 B(X,Y) 成为赋范空间（X,Y 巴拿赫时 B(X,Y) 也是巴拿赫）。关键等价：T 有界 ⟺ T 连续 ⟺ T 在 0 连续 ⟺ T 把有界集映为有界集。且有基本不等式 ‖Tx‖≤‖T‖‖x‖。",
  "pro_en": "Let X,Y be normed spaces and T:X→Y linear, i.e. T(αx+βy)=αTx+βTy. T is bounded if some M≥0 satisfies ‖Tx‖≤M‖x‖ for all x. The operator norm is ‖T‖=sup_{‖x‖≤1}‖Tx‖=sup_{x≠0}‖Tx‖/‖x‖ (=sup_{‖x‖=1}‖Tx‖); it is itself a norm making the space B(X,Y) of bounded linear operators normed (Banach when X,Y are). Key equivalence: T bounded ⟺ T continuous ⟺ T continuous at 0 ⟺ T maps bounded sets to bounded sets. Fundamental inequality: ‖Tx‖≤‖T‖‖x‖.",
  "analogy_zh": "像一台“线性放大器”：输入一个信号向量，输出按比例放大后的信号。有界性就是说“放大倍数有上限”——再大的输入也不会被无限放大到失控；算子范数就是这台机器的“最大增益”。线性保证“先加再放大=先放大再加”。",
  "analogy_en": "Like a 'linear amplifier': feed in a signal vector, get a proportionally scaled output. Boundedness means 'the gain has a ceiling' — no input is amplified without limit; the operator norm is the machine's 'maximum gain'. Linearity guarantees 'amplify after adding = add after amplifying'.",
  "analogyLimit_zh": "放大器类比失效：线性算子可以作用在函数、序列等无穷维对象上，放大行为远比“乘一个常数”复杂（如积分算子是平滑，微分算子是放大高频）；而且无界线性算子确实存在（如微分），所以“线性”绝不自动等于“有界/连续”，这是有限维矩阵不会遇到的现象。",
  "analogyLimit_en": "The amplifier analogy breaks: linear operators act on infinite-dimensional objects like functions and sequences, far richer than 'multiply by a constant' (integration smooths, differentiation amplifies high frequencies); unbounded linear operators genuinely exist (e.g. differentiation), so 'linear' never automatically means 'bounded/continuous' — a phenomenon finite-dimensional matrices never show.",
  "derivation_zh": "为什么“有界⟺连续”？(⇒) 若 ‖Tx‖≤M‖x‖，则 ‖Txₙ−Tx‖=‖T(xₙ−x)‖≤M‖xₙ−x‖→0，故 T 连续。(⇐) 若 T 在 0 连续，取 ε=1，存在 δ>0 使 ‖x‖<δ 时 ‖Tx‖<1。对任意 x≠0，令 y=(δ/2)·x/‖x‖（‖y‖=δ/2<δ），则 ‖Ty‖<1，即 (δ/(2‖x‖))‖Tx‖<1，故 ‖Tx‖≤(2/δ)‖x‖——有界。算子范数公式：由 ‖Tx‖≤M‖x‖ 知 M 的下确界满足 ‖Tx‖≤‖T‖‖x‖；又对 ‖x‖=1 有 ‖Tx‖≤‖T‖，取上确界得 ‖T‖ 是最小这样的 M。",
  "derivation_en": "Why 'bounded ⟺ continuous'? (⇒) If ‖Tx‖≤M‖x‖, then ‖Txₙ−Tx‖=‖T(xₙ−x)‖≤M‖xₙ−x‖→0, so T is continuous. (⇐) If T is continuous at 0, take ε=1: some δ>0 gives ‖Tx‖<1 whenever ‖x‖<δ. For x≠0 set y=(δ/2)·x/‖x‖ (‖y‖<δ); then ‖Ty‖<1, i.e. (δ/(2‖x‖))‖Tx‖<1, hence ‖Tx‖≤(2/δ)‖x‖ — bounded. Operator-norm formula: from ‖Tx‖≤M‖x‖ the infimum of such M satisfies ‖Tx‖≤‖T‖‖x‖; and for ‖x‖=1, sup gives ‖T‖ as the smallest such M.",
  "examples": [
    {
      "q_zh": "求恒等算子 I:X→X 的算子范数。",
      "q_en": "Find the operator norm of the identity I:X→X.",
      "a_zh": "‖Ix‖=‖x‖，故 sup_{‖x‖≤1}‖Ix‖=sup_{‖x‖≤1}‖x‖=1；又 ‖Ix‖≤1·‖x‖ 显然。故 ‖I‖=1。",
      "a_en": "‖Ix‖=‖x‖, so sup_{‖x‖≤1}‖Ix‖=1; also ‖Ix‖≤1·‖x‖. Hence ‖I‖=1."
    },
    {
      "q_zh": "积分算子 (Tf)(x)=∫₀ˣ f(t)dt 作用在 C[0,1]（上确界范数）上，求 ‖T‖。",
      "q_en": "For the integration operator (Tf)(x)=∫₀ˣ f(t)dt on C[0,1] (sup norm), find ‖T‖.",
      "a_zh": "|(Tf)(x)|≤∫₀ˣ|f(t)|dt≤x‖f‖∞≤‖f‖∞，故 ‖Tf‖∞≤‖f‖∞，即 ‖T‖≤1；取 f≡1（‖f‖∞=1），Tf(x)=x，‖Tf‖∞=1，故 ‖T‖≥1。综上 ‖T‖=1。",
      "a_en": "|(Tf)(x)|≤∫₀ˣ|f|≤x‖f‖∞≤‖f‖∞ so ‖T‖≤1; take f≡1 (‖f‖∞=1), Tf(x)=x has ‖Tf‖∞=1 so ‖T‖≥1. Thus ‖T‖=1."
    },
    {
      "q_zh": "求导算子 D:C¹[0,1]→C[0,1] 配 ‖·‖∞ 是否有界？",
      "q_en": "Is the differentiation operator D:C¹[0,1]→C[0,1] with ‖·‖∞ bounded?",
      "a_zh": "无界。取 fₙ(x)=sin(nx)，‖fₙ‖∞=1，而 Dfₙ=n cos(nx)，‖Dfₙ‖∞=n→∞。不存在 M 使 ‖Df‖∞≤M‖f‖∞。这也说明 C¹ 配上确界范数不是巴拿赫空间（否则闭图像定理会推出 D 有界，见后）。",
      "a_en": "Unbounded. Take fₙ(x)=sin(nx), ‖fₙ‖∞=1, but Dfₙ=n cos(nx), ‖Dfₙ‖∞=n→∞. No M works. This also reflects that C¹ with the sup norm is not Banach (else the closed graph theorem would force D bounded)."
    }
  ],
  "boundary_zh": "反例一：线性算子未必有界——求导算子 D 在 C¹[0,1] 配上确界范数下无界（高频函数 sin(nx) 被放大 n 倍）。反例二：把有界线性算子全体 B(X,Y) 配上算子范数后，若 Y 完备则 B(X,Y) 完备——但若 Y 不完备，即使算子都“有界”，B(X,Y) 也可能不完备。反例三：有界不等于紧——恒等算子在无限维空间有界却不紧（单位球像不预紧），紧算子是更强的概念。",
  "boundary_en": "Counterexample 1: linear operators need not be bounded — differentiation on C¹[0,1] with the sup norm is unbounded (sin(nx) amplified n-fold). Counterexample 2: B(X,Y) with the operator norm is Banach if Y is complete — but if Y is incomplete, B(X,Y) may fail completeness. Counterexample 3: bounded ≠ compact — the identity on an infinite-dimensional space is bounded but not compact (image of the unit ball is not precompact); compact operators are strictly stronger.",
  "feynman_zh": "请自检：(1) 为什么说“线性算子在一点连续就在处处连续”？这依赖线性结构的哪一步？(2) 算子范数 ‖T‖=sup_{‖x‖=1}‖Tx‖ 为什么等于“最小放大常数 M”？(3) 你能举一个有界但非紧的算子，和一个线性但无界的算子吗？两者区别说明了什么？",
  "feynman_en": "Self-check: (1) Why does 'a linear operator continuous at one point is continuous everywhere' — which step uses linearity? (2) Why is ‖T‖=sup_{‖x‖=1}‖Tx‖ the 'smallest amplification constant M'? (3) Can you give a bounded but non-compact operator, and a linear but unbounded one — what does the contrast show?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中可观测量用自伴线性算子表示，位置算子、动量算子都是作用在希尔伯特空间上的线性算子。",
      "scene_en": "In quantum mechanics, observables are represented by self-adjoint linear operators; position and momentum are linear operators on Hilbert space.",
      "why_zh": "有界性决定算子是否处处定义、谱是否良好；无界算子（如动量）需要精细的定义域处理。",
      "why_en": "Boundedness determines whether an operator is everywhere-defined and has a nice spectrum; unbounded operators (like momentum) need careful domain treatment.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值线性代数中，矩阵就是有限维的线性算子，条件数 cond(A)=‖A‖‖A⁻¹‖ 衡量求解 Ax=b 时对误差的放大。",
      "scene_en": "In numerical linear algebra, a matrix is a finite-dimensional linear operator; the condition number cond(A)=‖A‖‖A⁻¹‖ measures error amplification in solving Ax=b.",
      "why_zh": "算子范数给出“误差最坏能放大多少”，是算法稳定性的核心指标。",
      "why_en": "The operator norm gives 'how badly errors can be amplified', a core stability metric for algorithms.",
      "lens": "programming"
    }
  ],
  "review_zh": "第 1 天：写出线性、有界、算子范数定义与基本不等式；第 3 天：证明“有界⟺连续”双向；第 7 天：计算积分算子范数，并说明微分算子为何无界。",
  "review_en": "Day 1: write definitions of linearity, boundedness, operator norm and the basic inequality; Day 3: prove 'bounded ⟺ continuous' both ways; Day 7: compute the integration operator norm and explain why differentiation is unbounded.",
  "lenses": [
    "physics",
    "programming"
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动输入向量 x 观察线性算子 T 如何把它变成输出向量 Tx；试着让 x 沿不同方向旋转，看看输出长度与输入长度的比值最大能到多少——这个最大值就是算子范数 ‖T‖。",
    "prompt_en": "Drag the input vector x to see how the linear operator T maps it to the output Tx; rotate x in different directions and watch the largest ratio of output length to input length — that maximum is the operator norm ‖T‖.",
    "params": {}
  }
},
{
  "id": "fa_contraction",
  "title_zh": "压缩映射原理",
  "title_en": "Contraction Mapping Principle",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "这是巴拿赫空间送给我们最实用的礼物。若一个映射 T 把任意两点的距离都至少缩小一个固定比例 k<1，那么从任何起点出发，反复作用 T 产生的迭代序列必然收敛到一个唯一的“不动点”x*（满足 T(x*)=x*）。它厉害在哪？它同时给出解的存在性、唯一性，还有一个可计算的逼近算法——一次搞定三件事。",
  "core_en": "This is the most practical gift of Banach spaces. If a map T shrinks the distance between any two points by a fixed factor k<1, then iterating T from any starting point converges to a unique 'fixed point' x* (with T(x*)=x*). Its power: it delivers existence, uniqueness, and a concrete approximating algorithm all at once — three things for the price of one.",
  "pro_zh": "设 (X,d) 是完备度量空间，T:X→X 是压缩映射，即存在常数 k∈[0,1) 使对所有 x,y∈X 有 d(Tx,Ty)≤k·d(x,y)。则：(1) T 存在唯一不动点 x*；(2) 对任意初始值 x₀，迭代 x_{n+1}=T(xₙ) 收敛到 x*；(3) 误差估计 d(xₙ,x*)≤ kⁿ/(1−k)·d(x₁,x₀)（先验）与 d(xₙ,x*)≤ k/(1−k)·d(xₙ,x_{n−1})（后验）。注意 k<1 严格；“压缩”要求自映射 X→X 且空间完备。",
  "pro_en": "Let (X,d) be a complete metric space and T:X→X a contraction: some k∈[0,1) satisfies d(Tx,Ty)≤k·d(x,y) for all x,y. Then: (1) T has a unique fixed point x*; (2) for any x₀ the iteration x_{n+1}=T(xₙ) converges to x*; (3) error bounds d(xₙ,x*)≤ kⁿ/(1−k)·d(x₁,x₀) (a priori) and d(xₙ,x*)≤ k/(1−k)·d(xₙ,x_{n−1}) (a posteriori). Note k<1 strictly; 'contraction' requires a self-map X→X and a complete space.",
  "analogy_zh": "像在搅拌一杯咖啡：每次搅拌都把任何两滴咖啡的距离缩小一半（k=0.5），搅足够多次，所有点都聚到同一个中心点——这个点搅完还在原地（不动点）。而且无论从哪滴开始搅，最终都汇到同一点，所以不动点唯一。",
  "analogy_en": "Like stirring a cup of coffee: each stir halves the distance between any two drops (k=0.5); after enough stirs all points gather at one center — a point that stays put after stirring (the fixed point). And no matter which drop you start from, everything converges to the same point, so the fixed point is unique.",
  "analogyLimit_zh": "咖啡类比失效：现实搅拌不会严格按比例缩小每一对点的距离，而定理要求对“所有点”一致成立；而且若 k=1（不缩小）或空间有洞（不完备），结论就垮掉——比如迭代 x↦x+1 永远找不到不动点。所以比例严格小于1与完备性两个条件都不可少。",
  "analogyLimit_en": "The coffee analogy breaks: real stirring doesn't shrink every pair of points by a fixed ratio, while the theorem needs it uniformly for 'all pairs'; and if k=1 (no shrink) or the space has holes (incomplete), the conclusion collapses — e.g. x↦x+1 has no fixed point. So both k<1 and completeness are indispensable.",
  "derivation_zh": "存在性：令 x_{n+1}=T(xₙ)。先证相邻项距离 d(x_{n+1},xₙ)=d(Txₙ,Tx_{n−1})≤k·d(xₙ,x_{n−1})≤⋯≤kⁿd(x₁,x₀)。对 m>n，用三角不等式 d(xₘ,xₙ)≤Σ_{j=n}^{m−1}d(x_{j+1},xₙ+j)≤Σ_{j=n}^{m−1}k^j d(x₁,x₀)=kⁿ(1−k^{m−n})/(1−k)·d(x₁,x₀)→0（n→∞），故 {xₙ} 是柯西列；由完备性收敛到某 x*；T 压缩必连续，对 x_{n+1}=T(xₙ) 取极限得 x*=T(x*)。唯一性：若 x*,y* 都是不动点，则 d(x*,y*)=d(Tx*,Ty*)≤k·d(x*,y*)，因 k<1 只能 d=0，故 x*=y*。误差估计：d(xₙ,x*)=d(Tⁿx₀,Tⁿx*)≤kⁿd(x₀,x*)，再以 d(x₀,x*)≤d(x₀,x₁)/(1−k) 代入即得先验估计。",
  "derivation_en": "Existence: set x_{n+1}=T(xₙ). First d(x_{n+1},xₙ)≤k·d(xₙ,x_{n−1})≤⋯≤kⁿd(x₁,x₀). For m>n, triangle inequality gives d(xₘ,xₙ)≤Σ_{j=n}^{m−1}k^j d(x₁,x₀)=kⁿ(1−k^{m−n})/(1−k)·d(x₁,x₀)→0, so {xₙ} is Cauchy; completeness gives a limit x*; T is continuous (contraction), so passing to the limit in x_{n+1}=T(xₙ) yields x*=T(x*). Uniqueness: if x*,y* are fixed points, d(x*,y*)=d(Tx*,Ty*)≤k·d(x*,y*), forcing d=0 since k<1. Error bound: d(xₙ,x*)≤kⁿd(x₀,x*), and d(x₀,x*)≤d(x₀,x₁)/(1−k) gives the a priori estimate.",
  "examples": [
    {
      "q_zh": "在 R 上 T(x)=0.5x+1，求不动点并从 x₀=0 迭代几步验证收敛。",
      "q_en": "On R, T(x)=0.5x+1: find the fixed point and iterate from x₀=0 to verify convergence.",
      "a_zh": "解 x=0.5x+1 得 x*=2。T 是压缩（|T(x)−T(y)|=0.5|x−y|，k=0.5）。迭代：x₀=0, x₁=1, x₂=1.5, x₃=1.75, x₄=1.875, … 逐渐逼近 2；误差 d(xₙ,2)=2/2ⁿ→0。",
      "a_en": "Solve x=0.5x+1 → x*=2. T is a contraction (|T(x)−T(y)|=0.5|x−y|). Iterates: 0,1,1.5,1.75,1.875,… approach 2; error 2/2ⁿ→0."
    },
    {
      "q_zh": "用压缩映射证明方程 x=cos x 在 [0,1] 有唯一解。",
      "q_en": "Use contraction mapping to prove x=cos x has a unique solution in [0,1].",
      "a_zh": "取 T(x)=cos x，映 [0,1] 到自身（cos 把 [0,1] 映入 [cos1,1]⊂[0,1]）。由中值定理 |T(x)−T(y)|=|sin ξ||x−y|≤sin1·|x−y|，而 sin1≈0.84<1，故 k=sin1 是压缩。[0,1] 完备，故存在唯一不动点（约 0.739）。",
      "a_en": "Take T(x)=cos x mapping [0,1] into itself. By MVT |T(x)−T(y)|=|sin ξ||x−y|≤sin1·|x−y| with sin1≈0.84<1, a contraction on the complete space [0,1] — unique fixed point ≈0.739."
    },
    {
      "q_zh": "常微分方程 y'=f(x,y), y(0)=y₀ 的解存在唯一（Picard 迭代）如何用压缩映射得到？",
      "q_en": "How does contraction mapping give existence/uniqueness for y'=f(x,y), y(0)=y₀ (Picard iteration)?",
      "a_zh": "把方程改写为积分方程 y(x)=y₀+∫₀ˣ f(t,y(t))dt，定义算子 (Ty)(x) 为右边。在足够小的区间 [−h,h] 上，若 f 对 y 利普希茨（常数 L），则 ‖Ty₁−Ty₂‖∞≤Lh‖y₁−y₂‖∞，取 h<1/L 使 Lh<1 即成压缩；在完备空间 C[−h,h] 上得唯一不动点即唯一解。这是皮卡-林德勒夫定理的核心。",
      "a_en": "Rewrite as y(x)=y₀+∫₀ˣf(t,y(t))dt and define Ty as the right side. On a small interval [−h,h], if f is Lipschitz in y with constant L, then ‖Ty₁−Ty₂‖∞≤Lh‖y₁−y₂‖∞; choosing h<1/L makes it a contraction on complete C[−h,h] — unique fixed point = unique solution (Picard–Lindelöf)."
    }
  ],
  "boundary_zh": "反例一：k=1 不行——T(x)=x+1 在 R 上是等距（d(Tx,Ty)=d(x,y)），无不动点；T(x)=x 有无穷多不动点，唯一性失效。反例二：完备性不可少——在开区间 (0,1] 上取 T(x)=x/2，它是压缩（k=0.5），迭代趋于 0 但 0 不在空间内，故无不动点。反例三：必须是自映射——若 T:X→Y 且 X≠Y，迭代无法进行，定理不适用。",
  "boundary_en": "Counterexample 1: k=1 fails — T(x)=x+1 on R is an isometry with no fixed point; T(x)=x has infinitely many, losing uniqueness. Counterexample 2: completeness is necessary — on (0,1] take T(x)=x/2 (contraction); iterates tend to 0 which is outside, so no fixed point. Counterexample 3: it must be a self-map — if T:X→Y with X≠Y, iteration is impossible and the theorem doesn't apply.",
  "feynman_zh": "请自检：(1) 压缩映射原理为什么能一次性给出“存在+唯一+算法”三件事？三者的证明各靠哪一步？(2) 条件 k<1 若改成“每次迭代距离都在变小，但缩小比例可趋于1”，定理还成立吗？举反例说明。(3) 误差估计里为什么会出现分母 (1−k)？它来自哪个求和？",
  "feynman_en": "Self-check: (1) Why does the contraction principle give 'existence + uniqueness + algorithm' at once — which step proves each? (2) If k<1 is weakened to 'distance shrinks each step but the ratio may tend to 1', does the theorem still hold? Give a counterexample. (3) Why does (1−k) appear in the error bound — which summation produces it?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "迭代式数值求解器（如求解大型线性方程组的雅可比/高斯-塞德尔迭代）把解看作不动点，用压缩映射判定收敛速度。",
      "scene_en": "Iterative numerical solvers (Jacobi/Gauss–Seidel for large linear systems) view the solution as a fixed point and use contraction to judge convergence rate.",
      "why_zh": "k 越小收敛越快；压缩条件给出算法“必定收敛到唯一解”的保证和误差界。",
      "why_en": "Smaller k means faster convergence; the contraction condition guarantees convergence to a unique solution plus error bounds.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "求解非线性方程与微分方程的数值方法（皮卡迭代、牛顿法的收敛分析）本质是不动点迭代。",
      "scene_en": "Numerical methods for nonlinear equations and ODEs (Picard iteration, Newton convergence analysis) are fixed-point iterations at heart.",
      "why_zh": "压缩映射给出“解存在唯一”且迭代可逼近，是仿真软件可靠性的理论基石。",
      "why_en": "Contraction guarantees a unique solution approximable by iteration — the theoretical bedrock of simulation reliability.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "强化学习中的值迭代（Bellman 期望算子是压缩映射）保证价值函数收敛到唯一最优解。",
      "scene_en": "In reinforcement learning, value iteration relies on the Bellman optimality operator being a contraction, guaranteeing convergence to a unique optimal value function.",
      "why_zh": "折扣因子 γ<1 正是压缩系数 k，解释了“为什么值迭代一定收敛”。",
      "why_en": "The discount factor γ<1 is the contraction coefficient k, explaining 'why value iteration must converge'.",
      "lens": "datascience"
    }
  ],
  "review_zh": "第 1 天：写出压缩映射定义与不动点定理三条结论；第 3 天：独立推导柯西列与误差估计；第 7 天：用定理证 x=cos x 有唯一解，并说出完备性/自映射/k<1 三个条件各怎么不可少。",
  "review_en": "Day 1: state the contraction definition and the three conclusions; Day 3: derive the Cauchy estimate and error bound; Day 7: prove x=cos x has a unique solution and explain why completeness/self-map/k<1 are each necessary.",
  "lenses": [
    "programming",
    "engineering",
    "datascience"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "图中画出 y=0.5x+1 与 y=x。拖动起点 x₀ 并观察迭代 xₙ₊₁=0.5·xₙ+1：在图上“锯齿般”在两条线之间逼近，最终收敛到交点 x*=2——这就是压缩映射的不动点（压缩系数 k=0.5<1）。",
    "prompt_en": "The plot shows y=0.5x+1 and y=x. Drag the starting point x₀ and watch the iteration xₙ₊₁=0.5·xₙ+1 zigzag between the two lines, converging to their intersection x*=2 — the fixed point of this contraction (coefficient k=0.5<1).",
    "params": {
      "expr": "0.5*x+1",
      "xmin": -5,
      "xmax": 5
    }
  }
},
{
  "id": "fa_hahn_banach",
  "title_zh": "哈恩-巴拿赫定理",
  "title_en": "Hahn–Banach Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "有时候我们只在一个小子空间上知道一个线性泛函（把向量映成数的函数），想把它扩张到整个空间，同时又不想让它“变大”。哈恩-巴拿赫定理说：只要这个泛函在子空间上有界，就总能保范地延拓到全空间——延拓后范数一点不增加。它保证了巴拿赫空间的“对偶空间”足够丰富，是分离、对偶、凸分析的大后方。",
  "core_en": "Sometimes we know a linear functional (a function mapping vectors to scalars) only on a small subspace, and want to extend it to the whole space without making it 'bigger'. The Hahn–Banach theorem says: if the functional is bounded on the subspace, it can always be extended to the whole space with norm preserved — the norm doesn't increase. It guarantees that the dual space of a Banach space is rich enough, underpinning separation, duality, and convex analysis.",
  "pro_zh": "实形式：设 Y 是实赋范空间 X 的线性子空间，f:Y→ℝ 是有界线性泛函，则存在定义于整个 X 上的有界线性泛函 F:X→ℝ，使 F|_Y=f（在 Y 上与 f 一致）且 ‖F‖_{X*}=‖f‖_{Y*}（保范延拓）。复形式需从实部恢复：若 f:Y→ℂ 有界线性，存在 F:X→ℂ 延拓 f 且 ‖F‖=‖f‖，构造为 F(x)=f̃(x)−i·f̃(ix)，其中 f̃ 是 Re f 的实延拓。定理依赖选择公理（佐恩引理），一般不可构造，且延拓通常不唯一。",
  "pro_en": "Real form: let Y be a linear subspace of a real normed space X and f:Y→ℝ a bounded linear functional; then there exists a bounded linear functional F:X→ℝ with F|_Y=f (agreeing with f on Y) and ‖F‖_{X*}=‖f‖_{Y*} (norm-preserving extension). The complex form is recovered from the real part: for bounded linear f:Y→ℂ there is F:X→ℂ extending f with ‖F‖=‖f‖, built as F(x)=f̃(x)−i·f̃(ix) where f̃ is a real extension of Re f. The theorem relies on the axiom of choice (Zorn's lemma), is generally non-constructive, and the extension is usually not unique.",
  "analogy_zh": "像把一小块地图上画的等高线，延伸到整张地图，且延伸时不能让坡度（范数）变陡。原区域的高度必须保持不变，新区域怎么画可以有很多种，但最陡的地方不能超过原来的坡度。",
  "analogy_en": "Like extending contour lines drawn on a small patch of a map to the whole map without making the slope (norm) steeper. Heights on the original patch stay fixed; the new region can be filled in many ways, but the steepest slope must not exceed the original one.",
  "analogyLimit_zh": "地图类比失效：延拓依赖选择公理，是“存在但造不出来”的——定理不告诉你延拓的具体公式；而且保范是关键：若只要求连续延拓而不要求 ‖F‖=‖f‖，结论平凡得多，定理的力量恰恰在“不增大范数”上。",
  "analogyLimit_en": "The map analogy breaks: extension relies on the axiom of choice — it 'exists but cannot be constructed', giving no explicit formula; and norm-preservation is essential: a merely continuous extension is far easier, and the theorem's power lies precisely in 'not increasing the norm'.",
  "derivation_zh": "核心思路是“单步延拓+佐恩引理”。单步：给定子空间 Y 与 x₀∉Y，欲把 f 延拓到 Z=Y+span{x₀}，定义 F(y+αx₀)=f(y)+αa。选 a 使保范：需对所有 y 有 |f(y)+αa|≤‖f‖‖y+αx₀‖，等价于 a 落在区间 [ sup_y(−‖f‖‖y+x₀‖−f(y)), inf_y(‖f‖‖y−x₀‖−f(y)) ]。此区间非空，因为对任意 y₁,y₂，由三角不等式 ‖y₁+x₀‖+‖y₂−x₀‖≥‖y₁−y₂‖ 可推出下界≤上界。故可取这样的 a 完成单步保范延拓。再用佐恩引理：把所有包含 Y、延拓 f 且保范的子空间按包含关系排序，任一链有上界（取并），故有极大元；极大元必为全空间（否则还能再单步延拓，矛盾）。于是得到全空间上的保范延拓。",
  "derivation_en": "The idea is 'one-step extension + Zorn's lemma'. One step: given Y and x₀∉Y, extend f to Z=Y+span{x₀} by F(y+αx₀)=f(y)+αa. Choose a for norm preservation: need |f(y)+αa|≤‖f‖‖y+αx₀‖ for all y, equivalent to a lying in [ sup_y(−‖f‖‖y+x₀‖−f(y)), inf_y(‖f‖‖y−x₀‖−f(y)) ]. This interval is nonempty because for any y₁,y₂ the triangle inequality ‖y₁+x₀‖+‖y₂−x₀‖≥‖y₁−y₂‖ gives lower≤upper. So such an a completes the step. Then Zorn's lemma: order all subspaces containing Y with norm-preserving extensions of f by inclusion; every chain has an upper bound (the union), so a maximal element exists; it must be all of X (else extend one more step). Hence a norm-preserving extension on X.",
  "examples": [
    {
      "q_zh": "在 R²（欧氏范数）中，Y=span{(1,0)}，f(y₁,y₂)=y₁，求保范延拓到 R² 的 F。",
      "q_en": "In R² (Euclidean norm), Y=span{(1,0)}, f(y₁,y₂)=y₁; find a norm-preserving extension F to R².",
      "a_zh": "取 F(x₁,x₂)=x₁。它限制在 Y 上等于 f（F(t,0)=t=f(t,0)）；‖f‖=sup_{|t|≤1}|t|=1，‖F‖=sup_{x₁²+x₂²≤1}|x₁|=1，保范。延拓不唯一，例如也可取 F(x₁,x₂)=x₁+c·x₂ 需重算范数，一般不等于1。",
      "a_en": "Take F(x₁,x₂)=x₁; it restricts to f on Y (F(t,0)=t); ‖f‖=1 and ‖F‖=sup_{x₁²+x₂²≤1}|x₁|=1, preserving norm. Extensions need not be unique."
    },
    {
      "q_zh": "用哈恩-巴拿赫证明：对巴拿赫空间中任意非零 x，存在 F∈X* 使 ‖F‖=1 且 F(x)=‖x‖。",
      "q_en": "Use Hahn–Banach to show: for any nonzero x in a Banach space there is F∈X* with ‖F‖=1 and F(x)=‖x‖.",
      "a_zh": "在子空间 Y=span{x} 上定义 f(αx)=α‖x‖，则 ‖f‖=1 且 f(x)=‖x‖。由哈恩-巴拿赫保范延拓到全空间得 F，‖F‖=‖f‖=1 且 F(x)=f(x)=‖x‖。这是“泛函分离点与零”的推论。",
      "a_en": "On Y=span{x} define f(αx)=α‖x‖; then ‖f‖=1 and f(x)=‖x‖. Hahn–Banach extends it norm-preservingly to F with ‖F‖=1 and F(x)=‖x‖ — the functional separates x from 0."
    }
  ],
  "boundary_zh": "反例一：延拓不唯一——上例中 F(x₁,x₂)=x₁ 是一个保范延拓，但在更大空间或不同子空间上常有多种延拓，定理只保证存在。反例二：不可能“构造性”地给出延拓——定理依赖佐恩引理（选择公理），在一般巴拿赫空间找不到显式公式，这与压缩映射能显式迭代形成对比。反例三：保范不可弱化为任意连续延拓时谈“范数不增”的结论——若子空间上泛函无界，则无法延拓为全空间上的有界泛函。",
  "boundary_en": "Counterexample 1: extensions are not unique — in the example F=x₁ works, but many spaces/subspaces admit multiple extensions; the theorem only asserts existence. Counterexample 2: no constructive formula — the theorem uses Zorn's lemma (axiom of choice), unlike the explicit iteration of contraction mapping. Counterexample 3: norm-preservation is not automatic — an unbounded functional on a subspace cannot be extended to a bounded one on the whole space.",
  "feynman_zh": "请自检：(1) 哈恩-巴拿赫定理“保范”二字为什么是灵魂？若去掉它定理还剩多少力量？(2) 单步延拓中，为什么选 a 的区间一定非空？请用三角不等式自己推一遍。(3) 佐恩引理在这里起什么作用？为什么极大子空间必然是整个空间？",
  "feynman_en": "Self-check: (1) Why is 'norm-preserving' the soul of Hahn–Banach — how much power remains without it? (2) In the one-step extension, why is the interval for a nonempty? Derive it with the triangle inequality. (3) What role does Zorn's lemma play — why must a maximal subspace be the whole space?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "无套利定价与凸优化中的“分离超平面”论证依赖哈恩-巴拿赫：若两个凸集不相交，可用连续线性泛函把它们分开。",
      "scene_en": "No-arbitrage pricing and separation arguments in convex optimization rely on Hahn–Banach: disjoint convex sets can be separated by a continuous linear functional.",
      "why_zh": "分离定理保证“存在支持超平面”，从而存在等价鞅测度、影子价格等对偶对象。",
      "why_en": "Separation guarantees 'existence of supporting hyperplanes', hence dual objects like equivalent martingale measures and shadow prices.",
      "lens": "finance"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "在量子场论与统计力学的对偶性讨论中，需要知道态空间上有足够多的连续线性泛函来区分不同的态。",
      "scene_en": "In duality discussions in QFT and statistical mechanics, one needs enough continuous linear functionals on the state space to distinguish states.",
      "why_zh": "哈恩-巴拿赫保证对偶空间丰富，使“用可观测量区分态”在数学上可行。",
      "why_en": "Hahn–Banach ensures a rich dual space, making 'distinguishing states by observables' mathematically feasible.",
      "lens": "physics"
    }
  ],
  "review_zh": "第 1 天：写出哈恩-巴拿赫定理（实形式）陈述；第 3 天：复述单步延拓中 a 的区间与三角不等式论证；第 7 天：说明佐恩引理的作用、延拓不唯一与不可构造性。",
  "review_en": "Day 1: state the real form of Hahn–Banach; Day 3: reproduce the interval for a and the triangle-inequality argument; Day 7: explain Zorn's lemma's role, non-uniqueness and non-constructiveness.",
  "lenses": [
    "finance",
    "physics"
  ]
},
{
  "id": "fa_uniform_bounded",
  "title_zh": "一致有界原理",
  "title_en": "Uniform Boundedness Principle",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "measureBar",
  "core_zh": "有一族线性算子，对每个单独的点 x，输出都不会无限大（逐点有界）。直觉上你可能会想：那它们的“总体放大能力”应该也有个统一上限吧？一致有界原理说：在巴拿赫空间上，是的——逐点有界自动升级为一致有界。这个“以点带面”的升级靠的是完备空间的贝瑞纲定理，是泛函分析“自动”现象的第一个范例。",
  "core_en": "Consider a family of linear operators; for each individual point x, the output never blows up (pointwise boundedness). Intuition suggests their 'overall amplification' should have a uniform ceiling. The uniform boundedness principle says: on a Banach space, yes — pointwise boundedness automatically upgrades to uniform boundedness. This 'from points to all' leap uses the Baire category theorem of complete spaces, the first example of an 'automatic' phenomenon in functional analysis.",
  "pro_zh": "设 X 是巴拿赫空间，Y 是赋范空间，{T_α}_{α∈A}⊂B(X,Y) 是一族有界线性算子。若对每个 x∈X 都有 sup_α‖T_α x‖<∞（逐点有界），则 sup_α‖T_α‖<∞（算子范数一致有界）。结论依赖 X 的完备性；用贝瑞纲定理证明。等价表述：若 sup_α‖T_α‖=∞，则存在 x∈X 使 sup_α‖T_αx‖=∞（共鸣：某点发生爆炸），故又称“共鸣定理”（Banach–Steinhaus 定理）。",
  "pro_en": "Let X be Banach, Y normed, and {T_α}_{α∈A}⊂B(X,Y) a family of bounded linear operators. If for every x∈X, sup_α‖T_αx‖<∞ (pointwise bounded), then sup_α‖T_α‖<∞ (uniformly bounded operator norms). Completeness of X is essential; the proof uses the Baire category theorem. Equivalently: if sup_α‖T_α‖=∞, then some x has sup_α‖T_αx‖=∞ (a 'resonance' at that point) — hence the name 'uniform boundedness / Banach–Steinhaus theorem'.",
  "analogy_zh": "像检查一群举重运动员：逐点有界相当于“让每个人举自己最擅长的重量都不会受伤”，一致有界则说“存在一个所有人都扛得住的统一重量上限”。定理说：只要场地（空间）足够完整（完备），前者就能保证后者——不会出现“人人单看都行，合起来却有人被压垮”的怪事。",
  "analogy_en": "Like examining a group of weightlifters: pointwise bounded means 'each can lift his own best weight without injury'; uniform bounded says 'there is one weight ceiling all can bear'. The theorem says: if the venue (space) is complete enough, the former guarantees the latter — no paradox where 'everyone is fine individually yet someone gets crushed collectively'.",
  "analogyLimit_zh": "举重类比失效：逐点有界并不“显然”推出一致有界——若无完备性，反例真实存在（在不完备空间上，算子范数可趋于无穷但每个点最终不受影响）。定理的威力恰恰在于完备性把这种反例排除，而不是靠“每个人都行所以整体也行”的朴素直觉。",
  "analogyLimit_en": "The weightlifter analogy breaks: pointwise bounded does NOT 'obviously' imply uniform bounded — without completeness, counterexamples exist (on incomplete spaces operator norms can blow up while every point is eventually unaffected). The theorem's power is that completeness rules such counterexamples out, not naive 'each is fine so all are fine' intuition.",
  "derivation_zh": "用贝瑞纲定理：完备度量空间不能表示成可数个无处稠密集之并（即是第二纲）。定义 Eₙ={x∈X: sup_α‖T_αx‖≤n}。每个 Eₙ 闭（因为 Eₙ=∩_α{x: ‖T_αx‖≤n}，连续函数原像的交）。逐点有界意味着 X=∪_{n=1}^∞Eₙ。由贝瑞纲，某个 E_{n₀} 含有内点，即存在开球 B(x₀,r)⊂E_{n₀}。于是对任意 ‖h‖<r，点 x₀+h 与 x₀−h 都在 E_{n₀}，故 ‖T_αh‖=‖T_α(x₀+h)−T_αx₀‖ 的一半形式：用 T_αh=(T_α(x₀+h)−T_α(x₀−h))/2，得 ‖T_αh‖≤(‖T_α(x₀+h)‖+‖T_α(x₀−h)‖)/2≤n₀。对任意 ‖h‖≤1，令 h′=(r/2)h 有 ‖h′‖<r，故 ‖T_αh‖=(2/r)‖T_αh′‖≤2n₀/r。取上确界得 sup_α‖T_α‖≤2n₀/r<∞。",
  "derivation_en": "Use Baire: a complete metric space is not a countable union of nowhere-dense sets (it is of second category). Define Eₙ={x: sup_α‖T_αx‖≤n}; each Eₙ is closed (intersection of preimages of closed balls under continuous maps). Pointwise boundedness gives X=∪Eₙ. By Baire some E_{n₀} has interior: a ball B(x₀,r)⊂E_{n₀}. For any ‖h‖<r, both x₀+h and x₀−h lie in E_{n₀}; writing T_αh=(T_α(x₀+h)−T_α(x₀−h))/2 gives ‖T_αh‖≤n₀. For ‖h‖≤1 set h′=(r/2)h so ‖h′‖<r, giving ‖T_αh‖=(2/r)‖T_αh′‖≤2n₀/r; taking sup yields sup_α‖T_α‖≤2n₀/r<∞.",
  "examples": [
    {
      "q_zh": "设 Tₙ 是连续函数的傅里叶级数部分和算子（在 C[0,2π] 上，‖·‖∞），说明共鸣定理推出“存在连续函数其傅里叶级数在一点发散”。",
      "q_en": "Let Tₙ be Fourier partial-sum operators on C[0,2π] with ‖·‖∞; explain how uniform boundedness yields 'some continuous function has a divergent Fourier series at a point'.",
      "a_zh": "已知算子范数 ‖Tₙ‖=Lₙ（勒贝格常数）且 Lₙ→∞（不一致有界）。若对每个 f∈C[0,2π] 都有 supₙ‖Tₙf‖∞<∞（逐点有界），则共鸣定理会推出 supₙ‖Tₙ‖<∞，矛盾。故存在 f 使 supₙ|Tₙf(0)|=∞，即其傅里叶级数在 0 处发散。这是共鸣定理的经典应用。",
      "a_en": "The operator norms ‖Tₙ‖=Lₙ (Lebesgue constants) satisfy Lₙ→∞ (not uniformly bounded). If every f had supₙ‖Tₙf‖∞<∞, uniform boundedness would force supₙ‖Tₙ‖<∞ — contradiction. Hence some f has supₙ|Tₙf(0)|=∞: its Fourier series diverges at 0, a classic application."
    },
    {
      "q_zh": "在不完备空间上举例说明完备性不可少：取 X=c₀₀（只有有限个非零项的序列）配 ‖·‖∞，定义 Tₙ(x)=n·xₙ（取第 n 个坐标乘 n）。",
      "q_en": "Give an example on an incomplete space showing completeness is needed: X=c₀₀ (finitely supported sequences) with ‖·‖∞, Tₙ(x)=n·xₙ.",
      "a_zh": "对每个固定 x∈c₀₀，x 只有有限个非零项，故对足够大的 n 有 xₙ=0，从而 supₙ|Tₙ(x)|=supₙ n|xₙ|<∞（逐点有界）。但算子范数 ‖Tₙ‖=n→∞（取 x=eₙ，‖eₙ‖∞=1，Tₙ(eₙ)=n）。故在不完备的 c₀₀ 上逐点有界推不出一致有界——完备性确不可少。",
      "a_en": "For fixed x∈c₀₀ only finitely many xₙ are nonzero, so supₙ n|xₙ|<∞ (pointwise bounded). But ‖Tₙ‖=n→∞ (take x=eₙ). Thus on incomplete c₀₀ pointwise bounded does not imply uniform boundedness — completeness is essential."
    }
  ],
  "boundary_zh": "反例一：完备性不可少（上面 c₀₀ 的例子——逐点有界但算子范数无界）。反例二：Y 不必完备（定理只要求 X 完备，Y 任意赋范空间即可），这与闭图像/开映射定理要求两边都完备不同。反例三：定理是“存在性”的（靠贝瑞纲），不能构造出使 sup 爆炸的那个具体点 x，只能保证它存在——这与压缩映射给出显式迭代形成对比。",
  "boundary_en": "Counterexample 1: completeness is necessary (the c₀₀ example — pointwise bounded but unbounded norms). Counterexample 2: Y need not be complete (only X must be Banach), unlike open-mapping/closed-graph which need both sides complete. Counterexample 3: the theorem is existential (via Baire) — it cannot construct the point x where sup explodes, only assert it exists, contrasting with the explicit iteration of contraction mapping.",
  "feynman_zh": "请自检：(1) “逐点有界”与“一致有界”量词顺序有何不同？为什么后者更强？(2) 贝瑞纲定理在证明的哪一步登场？若 X 不完备（如 c₀₀），这步如何失效？(3) 为什么定理只能保证“存在某个坏点”，却给不出它的具体位置？",
  "feynman_en": "Self-check: (1) How do the quantifiers differ between 'pointwise bounded' and 'uniformly bounded' — why is the latter stronger? (2) At which step does Baire enter, and how does that step fail if X is incomplete (e.g. c₀₀)? (3) Why does the theorem guarantee 'some bad point exists' without locating it?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中一族可观测量若对每个态的期望都有界，则算子范数有一致上界；这关系到物理量测量的稳定性。",
      "scene_en": "In quantum mechanics, if a family of observables has bounded expectation for every state, their operator norms are uniformly bounded — relevant to measurement stability.",
      "why_zh": "一致有界排除了“每个态单看都稳定、整族算子却在某态上爆炸”的情况，是谱与测量理论的基础。",
      "why_en": "Uniform boundedness rules out 'each state stable yet the family explodes on some state', underlying spectral and measurement theory.",
      "lens": "physics"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "数值分析中，一族逼近算子若对每个函数都逐点收敛且有界，共鸣定理保证它们整体稳定；傅里叶部分和的发散正是反例。",
      "scene_en": "In numerical analysis, if a family of approximation operators is pointwise bounded, uniform boundedness ensures overall stability; Fourier partial-sum divergence is the cautionary case.",
      "why_zh": "它提醒我们：逐点表现良好不等于算法族有一致稳定性，需检查算子范数。",
      "why_en": "It warns that good pointwise behavior does not imply uniform stability of an algorithm family — one must check operator norms.",
      "lens": "datascience"
    }
  ],
  "review_zh": "第 1 天：写出一致有界原理陈述与“逐点/一致”的量词区别；第 3 天：复述贝瑞纲+Eₙ+开球的证明骨架；第 7 天：讲傅里叶发散例子与 c₀₀ 反例（完备性的作用）。",
  "review_en": "Day 1: state the principle and the quantifier difference; Day 3: reproduce the Baire + Eₙ + ball proof skeleton; Day 7: explain the Fourier divergence example and the c₀₀ counterexample (role of completeness).",
  "lenses": [
    "physics",
    "datascience"
  ]
},
{
  "id": "fa_open_map",
  "title_zh": "开映射与闭图像定理",
  "title_en": "Open Mapping & Closed Graph Theorems",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "这两个定理是泛函分析里“自动连续性”的双子星：它们说在某些完备性条件下，一个线性算子只要满足很弱的条件，就“自动”是有界（连续）的。开映射定理说：巴拿赫空间之间满的有界线性算子是开映射（把开集映成开集）。由此立刻得到逆算子定理与闭图像定理——后者让“图像闭”这种几何条件就能推出连续性，是判断算子有界的强力工具。",
  "core_en": "These two theorems are the twin stars of 'automatic continuity' in functional analysis: under certain completeness conditions, a linear operator satisfying only weak conditions is automatically bounded (continuous). The open mapping theorem says a surjective bounded linear operator between Banach spaces is open (maps open sets to open sets). This immediately yields the inverse operator theorem and the closed graph theorem — the latter lets a geometric condition ('closed graph') imply continuity, a powerful test for boundedness.",
  "pro_zh": "开映射定理：X,Y 是巴拿赫空间，T∈B(X,Y) 满射，则 T 是开映射（对 X 中开集 U，T(U) 是 Y 中开集）。逆算子定理：若 T 还是双射，则逆 T⁻¹:Y→X 也是有界线性算子（从而 T 是同构）。闭图像定理：X,Y 是巴拿赫空间，T:X→Y 线性（不预设有界），若其图像 Γ(T)={(x,Tx):x∈X} 在积空间 X×Y 中是闭集，则 T 有界。三者都深度依赖两边空间完备与贝瑞纲定理。",
  "pro_en": "Open mapping theorem: for Banach spaces X,Y and a surjective T∈B(X,Y), T is an open map (U open in X ⇒ T(U) open in Y). Inverse operator theorem: if T is bijective, then T⁻¹:Y→X is also bounded linear (so T is an isomorphism). Closed graph theorem: for Banach X,Y and a linear (not a priori bounded) T:X→Y, if its graph Γ(T)={(x,Tx):x∈X} is closed in X×Y, then T is bounded. All three rely deeply on completeness of both spaces and the Baire category theorem.",
  "analogy_zh": "开映射像“把一张有弹性的网铺到另一张网上”：满射保证铺满目标，开映射保证原来网上的“小孔（开集）”铺过去仍是孔，不会被压扁成一条线。逆算子定理则说：若铺法是一一对应的，那“反着铺回去”也不会把小孔压坏。",
  "analogy_en": "An open map is like 'laying an elastic net onto another net': surjectivity ensures full coverage, openness ensures small holes (open sets) in the source remain holes after laying, not squashed into a line. The inverse theorem says: if the covering is one-to-one, 'laying it back' won't crush holes either.",
  "analogyLimit_zh": "网的类比失效：这些定理的完备性条件极其关键——若目标或定义域不完备，满射有界算子可以不是开映射，闭图像线性算子可以无界（如求导算子）。所以“弱条件自动推出连续性”只在巴拿赫舞台上成立，换到不完备空间立刻失效。",
  "analogyLimit_en": "The net analogy breaks: the completeness hypotheses are critical — if domain or codomain is incomplete, a surjective bounded operator need not be open, and a closed-graph linear operator can be unbounded (e.g. differentiation). So 'weak conditions automatically give continuity' holds only on the Banach stage and collapses in incomplete spaces.",
  "derivation_zh": "开映射定理思路：设 T 满射。因 X=∪_{n≥1} n·T⁻¹(B̄_Y(0,1))（用满射把每个 y 表为 T 的像并缩放），且 X 完备，由贝瑞纲知某个 n·T⁻¹(B̄_Y(0,1)) 的闭包有内点，从而 T(B_X(0,1)) 的闭包含某球 B̄_Y(0,ε)。进一步用迭代（把 B_Y(0,ε/2) 中的点表为 T(B_X(0,1)) 中元素的和，用几何级数控制范数）可去掉闭包：B_Y(0,ε)⊂T(B_X(0,R))。于是 T 把以 0 为中心的球映为含 0 邻域的集合，由线性与平移即得任意开集的像是开集。逆算子：若 T 双射且开，则 T⁻¹ 把开集映为开集，故连续，即 ‖T⁻¹y‖≤C‖y‖。闭图像：Γ(T) 是 X×Y（巴拿赫）的闭子空间，故本身巴拿赫；投影 p₂:Γ(T)→Y 是连续双射（‖(x,Tx)‖≥‖Tx‖），由逆算子定理其逆 y↦(x,Tx) 有界，故 ‖x‖≤C‖Tx‖，推出 T 有下界、从而有界。",
  "derivation_en": "Open mapping idea: with T surjective, X=∪_{n≥1} n·T⁻¹(B̄_Y(0,1)); by Baire some closed set has interior, so the closure of T(B_X(0,1)) contains a ball B̄_Y(0,ε). An iterative argument (expressing points of B_Y(0,ε/2) as sums of images of unit-ball elements, controlled by a geometric series) removes the closure: B_Y(0,ε)⊂T(B_X(0,R)). Hence T maps balls to sets containing a 0-neighborhood, and linearity gives openness. Inverse: a bijective open map has continuous inverse, ‖T⁻¹y‖≤C‖y‖. Closed graph: Γ(T) is a closed subspace of Banach X×Y, hence Banach; the projection p₂:Γ(T)→Y is a continuous bijection, so by the inverse theorem its inverse is bounded, giving ‖x‖≤C‖Tx‖, hence T bounded.",
  "examples": [
    {
      "q_zh": "恒等映射 id:(C[0,1],‖·‖∞)→(C[0,1],‖·‖₁) 是双射且连续，但逆不连续。为什么这不违反逆算子定理？",
      "q_en": "The identity id:(C[0,1],‖·‖∞)→(C[0,1],‖·‖₁) is bijective and continuous but its inverse is not — why no contradiction with the inverse theorem?",
      "a_zh": "因为目标空间 (C[0,1],‖·‖₁) 配 L¹ 范数不完备（其完备化是 L¹），不是巴拿赫空间。逆算子定理要求两边都是巴拿赫空间，条件不满足，故逆可以不连续（三角峰函数列说明 ‖f‖∞ 无法被 ‖f‖₁ 控制）。",
      "a_en": "Because the codomain (C[0,1],‖·‖₁) is incomplete (completion L¹), not Banach. The inverse theorem needs both spaces Banach; the hypothesis fails, so the inverse may be discontinuous (spike functions show ‖f‖∞ is not controlled by ‖f‖₁)."
    },
    {
      "q_zh": "求导算子 D:C¹[0,1]→C[0,1] 配 ‖·‖∞，其图像是闭的，但 D 无界。为什么不违反闭图像定理？",
      "q_en": "The differentiation operator D:C¹[0,1]→C[0,1] with ‖·‖∞ has closed graph but is unbounded — why no contradiction with the closed graph theorem?",
      "a_zh": "定义域 C¹[0,1] 配上确界范数不完备（比如一致收敛到不可微的 |x−1/2|），不是巴拿赫空间。闭图像定理要求 X 与 Y 都完备；这里 X 不完备（若改用 C¹ 范数 ‖f‖∞+‖f'‖∞ 则完备，此时 D 有界）。图像闭是因为：若 fₙ→f 一致且 fₙ'→g 一致，则由微积分基本定理 f(x)−f(0)=∫₀ˣ g，故 f'=g=Df。",
      "a_en": "The domain C¹[0,1] with the sup norm is incomplete (uniform limits may be nondifferentiable, e.g. |x−1/2|), not Banach; the theorem needs both complete. The graph is closed: if fₙ→f uniformly and fₙ'→g uniformly, then f(x)−f(0)=∫₀ˣg, so f'=g=Df."
    }
  ],
  "boundary_zh": "反例一：开映射定理的“满射”不可少——把 R² 中的向量映到 x 轴的投影是满射算子吗？投影到 x 轴是满射且开；但嵌入 T:R→R², T(x)=(x,0) 是有界线性、不是满射，也不是开映射（R 的开集映成 x 轴上的线段，在 R² 中无内点）。反例二：完备性不可少（上面两个例子——不完备时逆可不连续、闭图像算子可无界）。反例三：闭图像定理中 T 预先不假设有界，正是它好用之处；但若图像不闭，则既可能有界也可能无界，定理不适用。",
  "boundary_en": "Counterexample 1: surjectivity matters — the embedding T:R→R², T(x)=(x,0) is bounded linear but not surjective and not open (an interval maps to a segment with empty interior in R²). Counterexample 2: completeness matters (the two examples above — without it inverses can be discontinuous and closed-graph operators unbounded). Counterexample 3: the closed graph theorem does not assume T bounded in advance — that's its utility; but if the graph isn't closed, T may be bounded or unbounded and the theorem says nothing.",
  "feynman_zh": "请自检：(1) 开映射、逆算子、闭图像三个定理之间是什么逻辑关系？为什么说后两个可由第一个推出？(2) “图像闭”是什么几何条件？为什么它能替代“连续”的验证——“闭图像+两边巴拿赫”怎么就“自动连续”了？(3) 两个反例为什么都不违反定理——它们各违反了哪条假设？",
  "feynman_en": "Self-check: (1) What is the logical relation among open mapping, inverse operator, and closed graph — why do the latter two follow from the first? (2) What geometric condition is 'closed graph', and why can it replace checking continuity? (3) Why don't the two counterexamples contradict the theorems — which hypothesis does each violate?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "偏微分方程解的稳定性：若边值问题的解算子图像闭且空间巴拿赫，则解算子自动有界，意味着“输入扰动小则解变化小”。",
      "scene_en": "PDE solution stability: if a boundary-value problem's solution operator has closed graph on Banach spaces, it is automatically bounded — small input perturbations cause small solution changes.",
      "why_zh": "闭图像定理把验证连续性简化为验证图像闭，为数值格式稳定性分析提供捷径。",
      "why_en": "The closed graph theorem reduces continuity verification to graph-closedness, a shortcut for numerical stability analysis.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中，自伴算子的定义域与闭性密切相关；闭算子理论保证很多无界算子（如哈密顿量）仍有良好的谱。",
      "scene_en": "In quantum mechanics, self-adjoint operators are tied to domains and closedness; closed-operator theory ensures many unbounded operators (e.g. Hamiltonians) still have good spectra.",
      "why_zh": "闭图像/闭算子概念是无界算子谱定理的基石，支撑量子力学数学基础。",
      "why_en": "Closed-graph / closed-operator notions underpin the spectral theorem for unbounded operators, supporting QM's foundations.",
      "lens": "physics"
    }
  ],
  "review_zh": "第 1 天：写出三个定理的陈述与逻辑关系；第 3 天：复述开映射→闭图像的推导骨架；第 7 天：解释两个不完备空间反例为何不违反定理。",
  "review_en": "Day 1: state the three theorems and their logical relation; Day 3: reproduce the open-mapping ⇒ closed-graph derivation; Day 7: explain why the two incomplete-space examples don't contradict the theorems.",
  "lenses": [
    "engineering",
    "physics"
  ]
},
{
  "id": "fa_spectral",
  "title_zh": "谱理论",
  "title_en": "Spectral Theory",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "eigenvector",
  "core_zh": "矩阵的特征值是它的“共振频率”：某些特殊方向被矩阵只拉伸不转向。谱理论把这件事搬到无限维——算子 T 的谱就是使 λI−T 不可逆的那些 λ。它统一了特征值（点谱）、连续谱、剩余谱，是量子力学（可观测量=自伴算子，谱=可能测量值）、振动分析、积分方程的共同语言。一句话：谱是矩阵特征值在无限维的正确继承人。",
  "core_en": "Eigenvalues of a matrix are its 'resonant frequencies': special directions the matrix only stretches, not rotates. Spectral theory lifts this to infinite dimensions — the spectrum of an operator T is the set of λ for which λI−T is non-invertible. It unifies eigenvalues (point spectrum), continuous spectrum, and residual spectrum, and is the common language of quantum mechanics (observables = self-adjoint operators, spectrum = possible measurement values), vibration analysis, and integral equations. In short: the spectrum is the right heir of matrix eigenvalues in infinite dimensions.",
  "pro_zh": "设 T∈B(X) 是复巴拿赫空间 X 上的有界线性算子。谱 σ(T)={λ∈ℂ: λI−T 不可逆}；预解集 ρ(T)=ℂ∖σ(T)；预解式 R(λ,T)=(λI−T)⁻¹（λ∈ρ(T)），满足预解恒等式 R(λ,T)−R(μ,T)=(μ−λ)R(λ,T)R(μ,T)。谱分为：点谱（λI−T 不单射，λ 是特征值）、连续谱（单射非满、值域稠密）、剩余谱（单射非满、值域不稠密）。对复巴拿赫空间，σ(T) 是非空紧集；谱半径 r(T)=sup{|λ|:λ∈σ(T)}=lim_{n→∞}‖Tⁿ‖^{1/n}≤‖T‖。紧算子的非零谱都是孤立特征值（有限重数），只能以 0 为唯一聚点——这正是有限维矩阵最忠实的推广（Riesz–Schauder 理论）。",
  "pro_en": "Let T∈B(X) be a bounded linear operator on a complex Banach space X. The spectrum σ(T)={λ∈ℂ: λI−T not invertible}; resolvent set ρ(T)=ℂ∖σ(T); resolvent R(λ,T)=(λI−T)⁻¹ for λ∈ρ(T), satisfying the resolvent identity R(λ)−R(μ)=(μ−λ)R(λ)R(μ). The spectrum splits into point spectrum (λI−T not injective, λ an eigenvalue), continuous spectrum (injective, not surjective, dense range), and residual spectrum (injective, not surjective, non-dense range). For complex Banach X, σ(T) is nonempty compact; spectral radius r(T)=sup{|λ|:λ∈σ(T)}=lim‖Tⁿ‖^{1/n}≤‖T‖. For compact operators every nonzero spectral value is an isolated eigenvalue of finite multiplicity, with 0 the only possible accumulation point — the most faithful infinite-dimensional analogue of a matrix (Riesz–Schauder theory).",
  "analogy_zh": "像分析一座桥梁的固有振动：桥梁有若干个“固有频率”，外界激励接近这些频率时就共振（振幅剧增）。谱里的特征值就是这些固有频率（有具体的振动模态），连续谱则像一段连续的频率带（没有单一模态却仍响应）。量子力学里原子的离散能级正是特征值。",
  "analogy_en": "Like analyzing a bridge's natural vibrations: a bridge has 'natural frequencies', and excitation near them causes resonance (large amplitude). Eigenvalues in the spectrum are these natural frequencies (with concrete mode shapes); continuous spectrum is like a continuous band of frequencies (no single mode yet still responsive). An atom's discrete energy levels are eigenvalues.",
  "analogyLimit_zh": "桥梁类比失效：无限维算子的谱可以没有特征值——“共振”发生了却没有对应的振动模态（如移位算子的谱是单位圆盘但点谱为空）；这与有限维矩阵截然不同（复矩阵必有特征值）。所以“谱=特征值集合”的直觉在无限维必须修正为“谱=λI−T 不可逆的 λ 集合”。",
  "analogyLimit_en": "The bridge analogy breaks: an infinite-dimensional operator's spectrum can have no eigenvalues — 'resonance' occurs with no corresponding mode (the shift operator's spectrum is the unit disk yet its point spectrum is empty), unlike finite matrices (which always have eigenvalues over ℂ). So the intuition 'spectrum = set of eigenvalues' must be revised to 'set of λ where λI−T is not invertible'.",
  "derivation_zh": "与矩阵类比出发：有限维中 λI−A 不可逆当且仅当 det(λI−A)=0，当且仅当 λ 是特征值。无限维没有行列式，改用“可逆性”定义谱。预解式解析性：由诺伊曼级数，当 |λ|>‖T‖ 时 R(λ,T)=Σ_{n≥0}λ^{-n-1}Tⁿ 收敛，说明预解集包含 {|λ|>‖T‖}，从而 σ(T) 有界；再由 R(λ) 的解析性与 Liouville 定理可证 σ(T) 非空（否则 R 是有界整函数推出矛盾），且 σ(T) 闭，故紧。谱半径公式：由诺伊曼级数知 |λ|>r(T) 时 λ∈ρ(T)；Gelfand 公式 r(T)=lim‖Tⁿ‖^{1/n} 由次可加性（‖T^{m+n}‖≤‖Tᵐ‖‖Tⁿ‖）取极限得到。紧算子谱：紧算子的非零谱值只能是特征值，否则可构造无收敛子列的单位球序列，与紧性矛盾；特征值只能聚于 0（否则对应特征向量线性无关，破坏紧性）。",
  "derivation_en": "Start from matrices: in finite dimensions λI−A is non-invertible iff det(λI−A)=0 iff λ is an eigenvalue. Infinite dimensions lack determinants; use invertibility to define the spectrum. Resolvent analyticity: by the Neumann series, for |λ|>‖T‖, R(λ,T)=Σλ^{-n-1}Tⁿ converges, so ρ(T) contains {|λ|>‖T‖} and σ(T) is bounded; analyticity plus Liouville gives σ(T) nonempty (else R would be a bounded entire function), and σ(T) is closed, hence compact. Spectral radius: Neumann series shows |λ|>r(T) ⇒ λ∈ρ(T); Gelfand's formula r(T)=lim‖Tⁿ‖^{1/n} follows from subadditivity ‖T^{m+n}‖≤‖Tᵐ‖‖Tⁿ‖. Compact-operator spectrum: nonzero spectral values must be eigenvalues (else build a unit-ball sequence with no convergent subsequence, contradicting compactness), and eigenvalues accumulate only at 0 (else linearly independent eigenvectors break compactness).",
  "examples": [
    {
      "q_zh": "求恒等算子 I 与零算子 0 的谱。",
      "q_en": "Find the spectra of the identity I and the zero operator 0.",
      "a_zh": "λI−I=(λ−1)I，当 λ=1 时不可逆，λ≠1 时逆为 (λ−1)⁻¹I，故 σ(I)={1}。λI−0=λI，仅 λ=0 不可逆，故 σ(0)={0}。两者都只有特征值。",
      "a_en": "λI−I=(λ−1)I is noninvertible only at λ=1, so σ(I)={1}; λI−0=λI noninvertible only at λ=0, so σ(0)={0}. Both are pure point spectra."
    },
    {
      "q_zh": "右移位算子 S:ℓ²→ℓ²，S(x₁,x₂,…)=(0,x₁,x₂,…)，求其点谱与谱。",
      "q_en": "For the right shift S:ℓ²→ℓ², S(x₁,x₂,…)=(0,x₁,x₂,…), find its point spectrum and spectrum.",
      "a_zh": "S 单射（Sx=0⇒x=0），故 0 不是特征值；若 Sx=λx，则 (0,x₁,x₂,…)=(λx₁,λx₂,…)，由第一式 λx₁=0 得 x₁=0，递推得 x=0，故点谱为空。但 ‖S‖=1，谱半径 r(S)=1，且可证 σ(S)=闭单位圆盘 {|λ|≤1}。这说明“谱非空但可无特征值”——无限维与矩阵的本质区别。",
      "a_en": "S is injective so 0 is not an eigenvalue; Sx=λx forces x₁=0 and by induction x=0, so the point spectrum is empty. Yet ‖S‖=1, r(S)=1, and σ(S)=closed unit disk {|λ|≤1}. So 'spectrum nonempty but possibly no eigenvalues' — the essential difference from matrices."
    },
    {
      "q_zh": "紧对角算子 T:ℓ²→ℓ²，T(x₁,x₂,…)=(x₁, x₂/2, x₃/3, …)，求谱。",
      "q_en": "For the compact diagonal operator T(x₁,x₂,…)=(x₁, x₂/2, x₃/3, …) on ℓ², find the spectrum.",
      "a_zh": "T 是对角算子，特征值（对角元）为 1, 1/2, 1/3, …，每个都是特征值（取对应基向量 eₙ）。T 紧（对角元→0），故非零谱为孤立特征值 {1,1/2,1/3,…}，唯一聚点 0；而 0 也是谱（T 不可逆，因值域非满）。故 σ(T)={0}∪{1/n:n∈ℕ}。这是有限维矩阵谱最忠实的无限维翻版。",
      "a_en": "T is diagonal with eigenvalues 1,1/2,1/3,… (take basis vectors). T is compact (diagonal entries →0), so nonzero spectrum = isolated eigenvalues {1/n}, with 0 the only accumulation point; 0 is also in the spectrum (T not invertible). Hence σ(T)={0}∪{1/n} — the most faithful infinite-dimensional copy of a matrix spectrum."
    }
  ],
  "boundary_zh": "反例一：复巴拿赫空间保证谱非空，但实巴拿赫空间不然——实平面上的 90° 旋转算子 R（R² 上）满足 λI−R 对一切实数 λ 可逆，实谱为空；复化后谱为 {±i}。故谱理论通常在复数域上展开。反例二：谱半径可严格小于算子范数——幂零算子 T（T²=0 但 T≠0）有 r(T)=0<‖T‖；只有正规算子（含自伴、酉）才保证 r(T)=‖T‖。反例三：无限维可有空点谱（移位算子），谱≠特征值集合。",
  "boundary_en": "Counterexample 1: complex Banach spaces guarantee nonempty spectrum, but real ones don't — the 90° rotation on R² has λI−R invertible for all real λ, so empty real spectrum; complexification gives {±i}. Hence spectral theory is usually done over ℂ. Counterexample 2: spectral radius can be strictly less than the norm — a nilpotent T (T²=0, T≠0) has r(T)=0<‖T‖; only normal operators (self-adjoint, unitary) ensure r(T)=‖T‖. Counterexample 3: infinite dimensions can have empty point spectrum (shift), so spectrum ≠ set of eigenvalues.",
  "feynman_zh": "请自检：(1) 为什么用“λI−T 不可逆”来定义谱，而不直接说“特征值”？后者在无限维哪里不够用？(2) 为什么复空间上谱必非空、必紧？诺伊曼级数和 Liouville 定理各用在哪？(3) 紧算子的谱为什么最像矩阵？移位算子为什么给出了反直觉的例子？",
  "feynman_en": "Self-check: (1) Why define the spectrum as 'λI−T non-invertible' rather than 'eigenvalues' — where does the latter fall short in infinite dimensions? (2) Why is the spectrum nonempty and compact over ℂ — where do the Neumann series and Liouville's theorem enter? (3) Why is a compact operator's spectrum most matrix-like, and why is the shift operator counterintuitive?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中，可观测物理量（能量、动量）用自伴算子表示，其谱就是测量的可能取值；氢原子能级的离散谱正是算子特征值。",
      "scene_en": "In quantum mechanics, observables (energy, momentum) are self-adjoint operators whose spectra are the possible measurement values; the discrete energy levels of hydrogen are operator eigenvalues.",
      "why_zh": "自伴算子谱定理保证谱是实数且可用投影值测度分解，使“测量值概率”有严格数学意义。",
      "why_en": "The spectral theorem for self-adjoint operators ensures a real spectrum and decomposition via projection-valued measures, giving rigorous meaning to 'measurement probabilities'.",
      "lens": "physics"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "主成分分析（PCA）与谱聚类依赖协方差矩阵/拉普拉斯矩阵的特征分解；大数据下推广为算子谱（核方法、图拉普拉斯谱）。",
      "scene_en": "PCA and spectral clustering rely on eigendecomposition of covariance/Laplacian matrices; at scale these generalize to operator spectra (kernel methods, graph Laplacian spectra).",
      "why_zh": "谱给出数据的“主方向/聚类结构”，紧算子的离散谱理论保证可用有限个主成分近似。",
      "why_en": "Spectra give 'principal directions/cluster structure'; compact-operator discrete spectrum justifies approximating with finitely many components.",
      "lens": "datascience"
    }
  ],
  "review_zh": "第 1 天：写出谱、预解集、谱半径定义与谱的三分类；第 3 天：复述“谱非空紧”的证明思路（诺伊曼级数+Liouville）；第 7 天：对比恒等/移位/紧对角算子的谱，说明无限维与矩阵的同与异。",
  "review_en": "Day 1: write definitions of spectrum, resolvent, spectral radius and the three spectral parts; Day 3: reproduce the 'nonempty compact' proof idea; Day 7: contrast spectra of identity/shift/compact-diagonal operators and the similarities/differences from matrices.",
  "lenses": [
    "physics",
    "datascience"
  ]
},
{
  "id": "hilbert_space",
  "title_zh": "希尔伯特空间与内积",
  "title_en": "Hilbert Space & Inner Product",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "funcana",
  "level": [
    "grad"
  ],
  "diagram": "vector",
  "core_zh": "希尔伯特空间是把“向量空间+内积+完备”三件事合起来的舞台：它有长度、有夹角、还能取极限不“漏”出去。它是量子力学、傅里叶分析、机器学习（核方法）的数学家底。",
  "core_en": "A Hilbert space combines three things: a vector space + an inner product + completeness. It has length, angle, and 'limits don't leak out'. It's the mathematical home of quantum mechanics, Fourier analysis, and ML (kernel methods).",
  "pro_zh": "希尔伯特空间 H 是带内积 ⟨·,·⟩ 的完备赋范空间（‖x‖=√⟨x,x⟩）；任意两元素有夹角，正交基可数或不可数；投影定理：闭凸集上最近点存在唯一。",
  "pro_en": "A Hilbert space H is a complete normed space with inner product ⟨·,·⟩ (‖x‖=√⟨x,x⟩); elements have angles, orthonormal bases (countable or not); projection theorem: unique nearest point in a closed convex set.",
  "analogy_zh": "像一栋“既能量长度、又能测夹角、还密不透风（极限不出界）”的无限维公寓——每个维度是一支正交基，函数也能住进去当“向量”。",
  "analogy_en": "Like an 'infinite-dimensional apartment' that measures length and angle and is leak-proof (limits stay in): each dimension is an orthogonal basis; even functions live in as 'vectors'.",
  "analogyLimit_zh": "公寓类比失效：希尔伯特空间常是无限维（如 L² 函数空间），且“完备”是分析学严格条件（柯西列必有极限），类比难表达。",
  "analogyLimit_en": "The apartment analogy breaks: Hilbert spaces are often infinite-dimensional (e.g. L² function space), and 'completeness' is a strict analytic condition (every Cauchy sequence converges).",
  "derivation_zh": "由内积定义范数，要求空间对“依范数收敛”完备（不漏极限）；正交基让任意元素可展开为“无限级数”，投影定理由正交分解得到。",
  "derivation_en": "The inner product defines a norm; require completeness under norm-convergence (no leaking limits); an orthonormal basis expands any element as an infinite series; the projection theorem comes from orthogonal decomposition.",
  "examples": [
    {
      "q_zh": "L²（平方可积函数）是希尔伯特空间吗？",
      "q_en": "Is L² (square-integrable functions) a Hilbert space?",
      "a_zh": "是（内积 ⟨f,g⟩=∫f·ḡ，且完备）。",
      "a_en": "Yes (inner product ⟨f,g⟩=∫f·ḡ, and complete)."
    },
    {
      "q_zh": "希尔伯特空间比普通内积空间多了什么？",
      "q_en": "What does Hilbert add beyond an inner-product space?",
      "a_zh": "完备性——极限不出界，保证级数/投影收敛有意义。",
      "a_en": "Completeness — limits stay in, so series/projections converge meaningfully."
    }
  ],
  "boundary_zh": "反例：内积空间未必完备（如多项式空间配 L² 内积不完备）；巴拿赫空间有范数未必有内积（如 L¹）；正交基可不可数。",
  "boundary_en": "Counterexample: an inner-product space needn't be complete (polynomials with L² inner product aren't); a Banach space has a norm but not necessarily an inner product (e.g. L¹); orthonormal bases may be uncountable.",
  "feynman_zh": "用自己的话说：希尔伯特空间比“带内积的向量空间”强在哪？为什么函数也能当向量？",
  "feynman_en": "How is a Hilbert space stronger than 'a vector space with inner product'? Why can functions be vectors?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "核方法、PCA、小波都建在希尔伯特空间（如函数/特征空间）。",
      "scene_en": "Kernel methods, PCA, wavelets live in Hilbert spaces (function/feature spaces).",
      "why_zh": "内积让“相似度/投影”在无限维仍定义良好。",
      "why_en": "Inner product keeps 'similarity/projection' well-defined in infinite dimensions.",
      "lens": "datascience"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子态空间是希尔伯特空间，内积=概率幅。",
      "scene_en": "Quantum state space is a Hilbert space; inner product = probability amplitude.",
      "why_zh": "完备性保证物理演化不跑出状态空间。",
      "why_en": "Completeness keeps physical evolution inside the state space.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述希尔伯特三要素；3 天后举例 L²；7 天后讲“完备性”为什么重要。",
  "review_en": "Re-state Hilbert's three ingredients tomorrow; give L² as an example in 3 days; explain why 'completeness' matters in 7 days.",
  "lenses": [
    "datascience",
    "physics"
  ]
}
  );
})();
