/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "seq_limit",
  "title_zh": "数列极限",
  "title_en": "Sequence Limit",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "limit",
  "core_zh": "数列极限回答“当 n 越来越大，aₙ 会无限逼近哪个数 L”。ε–N 定义把它说严谨：无论你要求多近（ε），总能找到足够大的 n（N），使之后所有项都落在 L 的 ε 邻域内。",
  "core_en": "A sequence limit asks: as n grows, does aₙ approach some L? The ε–N definition: for any closeness ε you demand, there's an N so all later terms sit within ε of L.",
  "pro_zh": "lim aₙ=L ⇔ ∀ε>0, ∃N, 当 n>N 时 |aₙ−L|<ε。极限唯一；四则运算、夹逼定理是主要工具。",
  "pro_en": "lim aₙ=L ⇔ ∀ε>0 ∃N: n>N ⇒ |aₙ−L|<ε. Limits are unique; arithmetic rules and the squeeze theorem are key tools.",
  "analogy_zh": "像跑步逼近终点线：无论你要求离终点多近（ε），总有一段之后选手都待在终点附近。",
  "analogy_en": "Like a runner approaching a finish line: no matter how close (ε) you demand, eventually the runner stays near it.",
  "analogyLimit_zh": "跑步类比失效：极限是“无限逼近”不是“到达”，且 ε–N 是任意小任意近的严格量化，类比无法表达这种任意性。",
  "analogyLimit_en": "The running analogy breaks: a limit is 'approach infinitely' not 'arrive', and ε–N quantifies arbitrary closeness the analogy can't capture.",
  "derivation_zh": "从直觉“越来越近”提炼：把“任意近”写成 ε，“足够大”写成 N，得到 ε–N 定义。夹逼定理：若 aₙ≤bₙ≤cₙ 且两端同趋 L，则 bₙ 也趋 L。",
  "derivation_en": "Refine 'getting closer' into ε (arbitrary nearness) and N (large enough). Squeeze theorem: if aₙ≤bₙ≤cₙ and ends →L, then bₙ→L too.",
  "examples": [
    {
      "q_zh": "aₙ=1/n 的极限？",
      "q_en": "Limit of aₙ=1/n?",
      "a_zh": "0（n越大越接近0）。",
      "a_en": "0 (approaches 0 as n grows)."
    },
    {
      "q_zh": "aₙ=(−1)ⁿ 有极限吗？",
      "q_en": "Does aₙ=(−1)ⁿ have a limit?",
      "a_zh": "无（在±1间跳，不逼近任何数）。",
      "a_en": "No (oscillates ±1, approaches nothing)."
    }
  ],
  "boundary_zh": "反例：振荡、发散到∞都不算有（有限）极限；极限唯一，不能有两个不同的 L 同时满足定义。",
  "boundary_en": "Counterexample: oscillation or divergence to ∞ isn't a (finite) limit; the limit, if it exists, is unique.",
  "feynman_zh": "用自己的话说：ε 和 N 分别在定义里扮演什么角色？为什么极限唯一？",
  "feynman_en": "Explain the roles of ε and N; why is the limit unique?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "数值迭代收敛性判定本质是看数列极限是否存在。",
      "scene_en": "Convergence of numerical iterations checks whether a sequence has a limit.",
      "why_zh": "迭代解是否逼近真解，靠极限定义把关。",
      "why_en": "Whether an iterative solution approaches the truth is governed by limits.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "算法循环的“收敛”即状态数列趋于不动点。",
      "scene_en": "An algorithm's 'convergence' is its state sequence approaching a fixed point.",
      "why_zh": "判断循环何时停，等价于极限是否存在且足够近。",
      "why_en": "Deciding when to stop a loop = whether the limit exists and is close enough.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 ε–N 定义；3 天后用夹逼证一个极限；7 天后讲极限唯一性。",
  "review_en": "Re-state the ε–N definition tomorrow; prove a limit by squeeze in 3 days; explain uniqueness in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "func_limit",
  "title_zh": "函数极限",
  "title_en": "Function Limit",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "limit",
  "core_zh": "函数极限问“当 x 趋近 a（但不必等于 a）时，f(x) 趋近哪个值”。ε–δ 定义：无论要求多近（ε），总有一个去心邻域半径 δ，使邻域内 x 的函数值都落进 ε 范围。",
  "core_en": "A function limit asks: as x approaches a (not necessarily equal), what value does f(x) approach? ε–δ: for any ε, there's a radius δ so all x in the punctured neighborhood give f(x) within ε.",
  "pro_zh": "lim_{x→a}f(x)=L ⇔ ∀ε>0 ∃δ>0, 当 0<|x−a|<δ 时 |f(x)−L|<ε。左/右极限存在且相等才称极限存在。",
  "pro_en": "lim_{x→a}f(x)=L ⇔ ∀ε>0 ∃δ>0: 0<|x−a|<δ ⇒ |f(x)−L|<ε. The limit exists iff left and right limits agree.",
  "analogy_zh": "像走近一面墙上的画：从左边或右边靠近，看到的画越来越清楚、收敛到同一幅——左右极限不一致则“看不清”哪幅。",
  "analogy_en": "Like approaching a painting: from left or right, the view converges to the same image; mismatched one-sided limits mean 'which image?' is unclear.",
  "analogyLimit_zh": "看画类比失效：极限不关心 f(a) 本身（可无定义），只关心“趋近过程”；ε–δ 的任意小是数学严格，类比无法承载。",
  "analogyLimit_en": "The painting analogy breaks: the limit ignores f(a) itself (may be undefined), caring only about the approach; ε–δ's arbitrariness is beyond analogy.",
  "derivation_zh": "把数列极限的 N 换成邻域半径 δ、把 n→∞ 换成 x→a，即得 ε–δ。左右极限分别考虑 x<a、x>a；一致收敛等更细概念由此展开。",
  "derivation_en": "Swap sequence's N for neighborhood radius δ and n→∞ for x→a to get ε–δ. One-sided limits consider x<a, x>a separately; uniform convergence extends from here.",
  "examples": [
    {
      "q_zh": "f(x)=(x²−1)/(x−1)，x→1 的极限？",
      "q_en": "Limit of (x²−1)/(x−1) as x→1?",
      "a_zh": "化简为 x+1 → 2（虽然 x=1 时无定义）。",
      "a_en": "Simplify to x+1 → 2 (though undefined at x=1)."
    },
    {
      "q_zh": "为什么 f(1) 是否存在不影响极限？",
      "q_en": "Why doesn't f(1)'s existence affect the limit?",
      "a_zh": "极限只看趋近过程，不在意那一点的值（甚至可无定义）。",
      "a_en": "The limit only watches the approach, not the point's value (may be undefined)."
    }
  ],
  "boundary_zh": "反例：左极限≠右极限（如符号函数 x=0）极限不存在；∞ 不是数，极限为∞属“发散”；δ 依赖 ε 也依赖 a。",
  "boundary_en": "Counterexample: unequal one-sided limits (e.g. sign at 0) ⇒ no limit; ∞ is divergence, not a number; δ depends on both ε and a.",
  "feynman_zh": "用自己的话说：ε–δ 里 ε 和 δ 谁先选？为什么极限不关心 f(a)？",
  "feynman_en": "In ε–δ, which is chosen first, ε or δ? Why doesn't the limit care about f(a)?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "瞬时速度、瞬时密度都是函数极限（Δt→0）。",
      "scene_en": "Instantaneous velocity/density are function limits (Δt→0).",
      "why_zh": "极限让“瞬时”这个物理概念有了严格数学定义。",
      "why_en": "Limits give 'instantaneous' a rigorous definition.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "浮点误差分析里用极限理解“趋近某值”。",
      "scene_en": "Floating-point error analysis uses limits to understand 'approaching a value'.",
      "why_zh": "判断算法在输入趋近某点时行为是否稳定。",
      "why_en": "Checks whether an algorithm behaves stably as input approaches a point.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 ε–δ 定义；3 天后做一道化简求极限；7 天后讲左右极限不一致。",
  "review_en": "Re-state ε–δ tomorrow; simplify-and-limit in 3 days; explain mismatched one-sided limits in 7 days.",
  "lenses": [
    "physics",
    "programming"
  ]
},
{
  "id": "continuity",
  "title_zh": "连续性",
  "title_en": "Continuity",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "limit",
  "core_zh": "函数在 a 连续 = “极限值 = 函数值”，即 lim_{x→a}f(x)=f(a)。直观说：图形在 a 处“没有断点、没有跳”。连续是微积分几乎所有定理的前提。",
  "core_en": "A function is continuous at a if limit equals value: lim_{x→a}f(x)=f(a). Intuitively: no break, no jump in the graph at a. Continuity is the premise of almost every calculus theorem.",
  "pro_zh": "f 在 a 连续 ⇔ ∀ε>0 ∃δ>0 使 |x−a|<δ ⇒ |f(x)−f(a)|<ε。闭区间连续函数有最大值/最小值（极值定理）与介值性（介值定理）。",
  "pro_en": "Continuous at a ⇔ ∀ε>0 ∃δ: |x−a|<δ ⇒ |f(x)−f(a)|<ε. Continuous on a closed interval ⇒ attains max/min (Extreme Value Theorem) and intermediate values (IVT).",
  "analogy_zh": "像一根不断开的线：你沿着线走，不会突然掉到别处或跳过一段；断点/跳变就是“不连续”。",
  "analogy_en": "Like an unbroken thread: walking along it, you never suddenly drop or skip; a break/jump is 'discontinuity'.",
  "analogyLimit_zh": "线类比失效：连续是逐点定义（每点都连续才算连续），且允许“锯齿般密集小波动仍连续”；类比掩盖了 ε–δ 的严格性。",
  "analogyLimit_en": "The thread analogy breaks: continuity is pointwise (continuous everywhere); dense tiny wiggles can still be continuous; analogy hides ε–δ rigor.",
  "derivation_zh": "由极限定义直接得：连续 ⇔ lim_{x→a}f(x)=f(a) ⇔ 左右极限相等且等于 f(a)。介值定理：连续函数取遍 f(a) 与 f(b) 之间所有值——是方程有根的保证。",
  "derivation_en": "Directly: continuous ⇔ lim=f(a) ⇔ one-sided limits equal f(a). IVT: a continuous function takes every value between f(a) and f(b) — guarantees a root exists.",
  "examples": [
    {
      "q_zh": "f(x)=1/x 在 x=0 连续吗？",
      "q_en": "Is f(x)=1/x continuous at x=0?",
      "a_zh": "不（x=0 无定义且极限为∞）。",
      "a_en": "No (undefined at 0, limit ∞)."
    },
    {
      "q_zh": "为什么介值定理能证明方程有根？",
      "q_en": "How does IVT prove a root exists?",
      "a_zh": "若 f(a)<0<f(b) 且连续，则必在 (a,b) 穿过 0。",
      "a_en": "If f(a)<0<f(b) and continuous, it must cross 0 in (a,b)."
    }
  ],
  "boundary_zh": "反例：可去间断（极限存在但≠f(a)）、跳跃间断、无穷间断都是不连续；连续函数复合仍连续，但连续≠可导。",
  "boundary_en": "Counterexample: removable, jump, infinite discontinuities; continuous composition stays continuous, but continuous ≠ differentiable.",
  "feynman_zh": "用自己的话说：连续和“极限存在”差在哪？介值定理在说什么？",
  "feynman_en": "How does 'continuous' differ from 'limit exists'? What does IVT say?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "连续介质、场量都假设连续，才能用微积分。",
      "scene_en": "Continuous media and fields assume continuity to use calculus.",
      "why_zh": "不连续处物理定律（如守恒）需特殊处理。",
      "why_en": "At discontinuities, physical laws (e.g. conservation) need special handling.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "控制系统稳定性分析依赖信号连续性。",
      "scene_en": "Control-system stability analysis relies on signal continuity.",
      "why_zh": "断点常意味着系统突变/故障。",
      "why_en": "Breaks often mean system jumps/failures.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述连续的定义；3 天后举三类间断点；7 天后讲介值定理。",
  "review_en": "Re-state continuity's definition tomorrow; give three discontinuity types in 3 days; explain IVT in 7 days.",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "derivative_calc",
  "title_zh": "导数",
  "title_en": "Derivative",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "导数衡量“函数在某点变化有多快”：它是割线斜率当两点无限靠近时的极限 f'(a)=lim_{h→0}[f(a+h)−f(a)]/h。几何上就是切线斜率，物理上就是瞬时速度。",
  "core_en": "The derivative measures 'how fast f changes at a point': the limit of secant slope as two points merge, f'(a)=lim_{h→0}[f(a+h)−f(a)]/h. Geometrically the tangent slope; physically the instantaneous velocity.",
  "pro_zh": "f'(a)=lim_{h→0}(f(a+h)−f(a))/h = lim_{x→a}(f(x)−f(a))/(x−a)。可导必连续；导数描述局部线性近似 f(a+h)≈f(a)+f'(a)h。",
  "pro_en": "f'(a)=lim_{h→0}(f(a+h)−f(a))/h. Differentiable ⇒ continuous; the derivative gives a local linear approximation f(a+h)≈f(a)+f'(a)h.",
  "analogy_zh": "像汽车仪表盘上的瞬时速度：不是“这一段平均多快”，而是“这一刻指针指多少”——导数就是函数在那一瞬的“速度”。",
  "analogy_en": "Like the speedometer's instantaneous speed: not 'average over this stretch' but 'what the needle shows this instant' — the derivative is the function's speed at that moment.",
  "analogyLimit_zh": "速度类比失效：导数还能是“变化率”的统称（温度、价格、坡度），不止速度；且在尖点（如|x|在0）不可导，仪表盘类比难表达。",
  "analogyLimit_en": "The speed analogy breaks: derivative generalizes to any rate of change (temperature, price, slope), not just speed; at a corner (|x| at 0) it's undefined.",
  "derivation_zh": "从平均变化率 [f(a+h)−f(a)]/h 出发，令 h→0 取极限即得瞬时变化率 = 切线斜率。局部用切线代替曲线，就是“以直代曲”的微分思想。",
  "derivation_en": "From average rate [f(a+h)−f(a)]/h, take h→0 to get the instantaneous rate = tangent slope. Locally replacing the curve by its tangent is the 'linearize the curve' idea of differentials.",
  "examples": [
    {
      "q_zh": "f(x)=x² 的导数是？",
      "q_en": "Derivative of f(x)=x²?",
      "a_zh": "f'(x)=2x（用定义 (x+h)²−x² /h = 2x+h → 2x）。",
      "a_en": "f'(x)=2x (from ((x+h)²−x²)/h=2x+h→2x)."
    },
    {
      "q_zh": "|x| 在 x=0 可导吗？",
      "q_en": "Is |x| differentiable at 0?",
      "a_zh": "不可导（左斜率−1、右斜率1，不相等）。",
      "a_en": "No: left slope −1, right slope 1, unequal."
    }
  ],
  "boundary_zh": "反例：可导必连续，但连续未必可导（如 |x|、魏尔斯特拉斯处处连续无处可导函数）；尖点、竖直切线处导数不存在。",
  "boundary_en": "Counterexample: differentiable ⇒ continuous, but not conversely (|x|, Weierstrass's everywhere-continuous-nowhere-differentiable); corners/vertical tangents aren't differentiable.",
  "feynman_zh": "用自己的话说：导数是“斜率的极限”还是“变化率”？为什么“可导必连续”？",
  "feynman_en": "Is the derivative 'limit of slope' or 'rate of change'? Why does differentiable ⇒ continuous?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "速度是位移导数，加速度是速度导数，导数贯穿力学。",
      "scene_en": "Velocity is derivative of position, acceleration of velocity — derivatives pervade mechanics.",
      "why_zh": "没有导数就没有“瞬时”运动描述。",
      "why_en": "Without derivatives there's no 'instantaneous' motion description.",
      "lens": "physics"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "敏感度（希腊字母 Δ/Γ）就是衍生品价格对参数的导数。",
      "scene_en": "Sensitivities (Greeks Δ/Γ) are derivatives of option price wrt parameters.",
      "why_zh": "导数告诉“市场动一点，我的头寸变多少”。",
      "why_en": "Derivatives tell 'if the market moves a bit, how much does my position change'.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述导数定义；3 天后用定义求 x² 导数；7 天后讲“可导必连续、反之不必然”。",
  "review_en": "Re-state the derivative definition tomorrow; derive x² by definition in 3 days; explain 'differentiable ⇒ continuous, not conversely' in 7 days.",
  "lenses": [
    "physics",
    "finance"
  ]
},
{
  "id": "diff_rules",
  "title_zh": "求导法则",
  "title_en": "Differentiation Rules",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "不必每次用极限定义，导数有一套“公式包”：常数/幂/和差积商法则、链式法则（复合函数）、隐函数与对数求导。掌握它们，绝大多数函数的导数都能机械算出。",
  "core_en": "You rarely use the limit definition; derivatives have a toolkit: constant/power/sum/difference/product/quotient rules, the chain rule (composite), implicit and logarithmic differentiation. Most derivatives become mechanical.",
  "pro_zh": "核心公式：(xⁿ)'=nxⁿ⁻¹；(f±g)'=f'±g'；(fg)'=f'g+fg'；(f/g)'=(f'g−fg')/g²；(f∘g)'=(f'∘g)·g'（链式法则）；(eˣ)'=eˣ，(ln x)'=1/x。",
  "pro_en": "Key formulas: (xⁿ)'=nxⁿ⁻¹; (f±g)'=f'±g'; (fg)'=f'g+fg'; (f/g)'=(f'g−fg')/g²; (f∘g)'=(f'∘g)·g' (chain); (eˣ)'=eˣ, (ln x)'=1/x.",
  "analogy_zh": "像做菜有标准步骤：切、炒、调味各有套路（法则），复杂菜（复合函数）就是把套路嵌套着用（链式法则）。",
  "analogy_en": "Like standard cooking steps: chop, fry, season each have a routine (rule); a complex dish (composite) nests the routines (chain rule).",
  "analogyLimit_zh": "做菜类比失效：求导法则有严格代数推导，不是经验套路；链式法则的“内外层”顺序错一点结果就错，类比掩盖了严谨性。",
  "analogyLimit_en": "The cooking analogy breaks: rules are rigorously derived, not经验 routines; the chain rule's inner/outer order is exact, not approximate.",
  "derivation_zh": "链式法则由局部线性近似推导：f(g(x)+h)≈f(g(x))+f'(g(x))·g'(x)h，故整体增量率 = f'(g(x))·g'(x)。乘积法则由 (fg)(x+h)−fg(x) 拆出两项极限得到。",
  "derivation_en": "Chain rule from local linearization: f(g(x)+h)≈f(g)+f'(g)·g'(x)h, so overall rate = f'(g)·g'(x). Product rule comes from expanding (fg)(x+h)−fg(x) into two limits.",
  "examples": [
    {
      "q_zh": "f(x)=sin(x²) 的导数？",
      "q_en": "Derivative of sin(x²)?",
      "a_zh": "链式法则：cos(x²)·2x。",
      "a_en": "Chain rule: cos(x²)·2x."
    },
    {
      "q_zh": "(x²·eˣ)'=？",
      "q_en": "(x²·eˣ)'=?",
      "a_zh": "2x·eˣ + x²·eˣ = eˣ(2x+x²)。",
      "a_en": "2x eˣ + x² eˣ = eˣ(2x+x²)."
    }
  ],
  "boundary_zh": "反例：链式法则顺序不能反（先外后内）；商法则易漏负号；分段函数分界点仍需用定义验证可导性。",
  "boundary_en": "Counterexample: chain rule order matters (outer then inner); quotient rule easily drops the minus; at piecewise boundaries still check differentiability by definition.",
  "feynman_zh": "用自己的话说：链式法则到底在“链”什么？为什么乘积法则有两项？",
  "feynman_en": "Explain what the chain rule 'chains'; why the product rule has two terms.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "自动微分（深度学习）就是把链式法则程序化。",
      "scene_en": "Automatic differentiation (deep learning) programs the chain rule.",
      "why_zh": "反向传播本质是一遍链式法则。",
      "why_en": "Backpropagation is essentially one pass of the chain rule.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "相关变化率问题（如气球体积随时间变）靠链式法则。",
      "scene_en": "Related rates (e.g. balloon volume over time) use the chain rule.",
      "why_zh": "多变量随时间耦合时，链式法则连起各自变化率。",
      "why_en": "When variables couple through time, the chain rule links their rates.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述三大法则；3 天后用链式法则求一个复合导数；7 天后讲自动微分与链式法则。",
  "review_en": "Re-state the three main rules tomorrow; apply the chain rule in 3 days; link autodiff to the chain rule in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "mean_value",
  "title_zh": "微分中值定理",
  "title_en": "Mean Value Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "中值定理说：闭区间连续、开区间可导的函数，必有一点切线平行于两端连线（f'(c)=[f(b)−f(a)]/(b−a)）。它是“函数增量≈导数×步长”的严格依据，也是证明不等式、判定单调的利器。",
  "core_en": "The Mean Value Theorem: a function continuous on [a,b], differentiable on (a,b), has some c where the tangent is parallel to the secant: f'(c)=[f(b)−f(a)]/(b−a). It rigorously justifies 'increment ≈ derivative × step' and proves inequalities / monotonicity.",
  "pro_zh": "MVT：∃c∈(a,b), f'(c)=[f(b)−f(a)]/(b−a)。特例：罗尔定理（f(a)=f(b)⇒f'(c)=0）。推论：f'≡0 ⇒ f 常数；f'≥0 ⇒ f 单调增。",
  "pro_en": "MVT: ∃c∈(a,b), f'(c)=[f(b)−f(a)]/(b−a). Special case Rolle (f(a)=f(b)⇒f'(c)=0). Corollaries: f'≡0⇒f constant; f'≥0⇒f increasing.",
  "analogy_zh": "像开车从 A 到 B：平均速度 = 总路程/总时间，路上必有某一刻瞬时速度正好等于这个平均速度。",
  "analogy_en": "Like driving A to B: average speed = total/time; somewhere your instantaneous speed exactly equals that average.",
  "analogyLimit_zh": "开车类比失效：MVT 要求“连续+可导”（路不能断、速度不能跳），且 c 存在但不唯一、也不告诉你 c 在哪。",
  "analogyLimit_en": "The driving analogy breaks: MVT needs continuity + differentiability (no broken road, no speed jumps), and c exists but isn't unique or located.",
  "derivation_zh": "构造辅助函数 g(x)=f(x)−直线(x)，则 g(a)=g(b)=0，由罗尔定理得 g'(c)=0 ⇒ f'(c)=直线斜率。罗尔是 MVT 的特例与证明核心。",
  "derivation_en": "Set g(x)=f(x)−secant(x); g(a)=g(b)=0, so by Rolle, g'(c)=0 ⇒ f'(c)=secant slope. Rolle is both a special case and the proof core of MVT.",
  "examples": [
    {
      "q_zh": "f(x)=x² 在 [0,2]，找到 c？",
      "q_en": "f(x)=x² on [0,2]: find c?",
      "a_zh": "f'(c)=2c=[4−0]/2=2 ⇒ c=1。",
      "a_en": "f'(c)=2c=2 ⇒ c=1."
    },
    {
      "q_zh": "MVT 怎么证明“导数非负则单调增”？",
      "q_en": "How does MVT prove 'nonnegative derivative ⇒ increasing'?",
      "a_zh": "对任 x<y，f(y)−f(x)=f'(c)(y−x)≥0。",
      "a_en": "For any x<y, f(y)−f(x)=f'(c)(y−x)≥0."
    }
  ],
  "boundary_zh": "反例：端点不连续或内部不可导则 MVT 不成立（如 |x| 在 [−1,1]）；MVT 只保证 c 存在，给不出具体位置。",
  "boundary_en": "Counterexample: discontinuity or non-differentiability voids MVT (e.g. |x| on [−1,1]); MVT assures c exists but gives no location.",
  "feynman_zh": "用自己的话说：中值定理在“保证”什么？罗尔定理是它的什么情况？",
  "feynman_en": "What does MVT guarantee? What case is Rolle's theorem?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "误差界估计用 MVT 把函数增量绑在导数上。",
      "scene_en": "Error bounds use MVT to bound a function's increment by its derivative.",
      "why_zh": "数值方法稳定性分析离不开它。",
      "why_en": "Numerical stability analysis relies on it.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "梯度下降的收敛证明用到“导数控制增量”的思想。",
      "scene_en": "Gradient-descent convergence proofs use 'derivative bounds increment'.",
      "why_zh": "MVT 是“一阶近似可信”的理论根。",
      "why_en": "MVT is the root of 'first-order approximation is trustworthy'.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述 MVT 结论；3 天后用它证一个不等式；7 天后讲罗尔定理与 MVT 的关系。",
  "review_en": "Re-state MVT tomorrow; prove an inequality with it in 3 days; relate Rolle to MVT in 7 days.",
  "lenses": [
    "engineering",
    "datascience"
  ]
},
{
  "id": "taylor",
  "title_zh": "泰勒展开",
  "title_en": "Taylor Expansion",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "泰勒展开用“在某点的各阶导数”把任意光滑函数近似成多项式：f(x)≈f(a)+f'(a)(x−a)+f''(a)(x−a)²/2!+…。越多项越精确，且带余项（误差）控制。它是“以多项式代复杂函数”的万能工具。",
  "core_en": "Taylor expansion approximates any smooth function by a polynomial using its derivatives at a point: f(x)≈f(a)+f'(a)(x−a)+f''(a)(x−a)²/2!+…. More terms = more precise, with a remainder controlling error. The universal 'replace complexity by a polynomial' tool.",
  "pro_zh": "泰勒公式：f(x)=Σ_{k=0}ⁿ f⁽ᵏ⁾(a)(x−a)ᵏ/k! + Rₙ，余项 Rₙ=f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)!（拉格朗日余项）。a=0 时称麦克劳林展开。",
  "pro_en": "Taylor: f(x)=Σ_{k=0}ⁿ f⁽ᵏ⁾(a)(x−a)ᵏ/k! + Rₙ, with Lagrange remainder Rₙ=f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)!. At a=0 it's the Maclaurin series.",
  "analogy_zh": "像用“快照+速度+加速度+…”重建一段运动轨迹：在某点拍下各阶信息，就能在附近把曲线逼真地描出来。",
  "analogy_en": "Like reconstructing a trajectory from 'position + velocity + acceleration + …' at one instant: snapshot all orders at a point, then redraw the curve nearby.",
  "analogyLimit_zh": "快照类比失效：泰勒只在其“收敛半径”内精确，远处会跑偏；且要求各阶导数存在，尖点函数展不开。",
  "analogyLimit_en": "The snapshot analogy breaks: Taylor is exact only within its radius of convergence and fails far away; it needs all derivatives to exist.",
  "derivation_zh": "从一阶近似 f(x)≈f(a)+f'(a)(x−a) 出发，不断用“剩余量仍可用其导数近似”递推得高阶项；余项由 MVT 的高阶形式给出，量化截断误差。",
  "derivation_en": "From first-order f(x)≈f(a)+f'(a)(x−a), recursively approximate the remainder by its own derivative to get higher terms; the remainder (from a higher-order MVT) quantifies truncation error.",
  "examples": [
    {
      "q_zh": "eˣ 在 0 处的二阶泰勒？",
      "q_en": "2nd-order Taylor of eˣ at 0?",
      "a_zh": "1 + x + x²/2（因各阶导数在0均为1）。",
      "a_en": "1 + x + x²/2 (all derivatives =1 at 0)."
    },
    {
      "q_zh": "泰勒展开有什么用？",
      "q_en": "What is Taylor expansion for?",
      "a_zh": "把难算的函数换成多项式（好算、好微分、好积分），也是数值计算与近似理论根基。",
      "a_en": "Replace hard functions with polynomials (easy to compute/diff/integrate); foundation of numerics & approximation."
    }
  ],
  "boundary_zh": "反例：收敛半径外级数不收敛（如 1/(1+x) 在 |x|<1）；函数必须无穷可导；余项不可忽略时近似有偏。",
  "boundary_en": "Counterexample: outside the radius of convergence the series diverges; the function must be infinitely differentiable; ignoring the remainder biases the approximation.",
  "feynman_zh": "用自己的话说：泰勒展开在“用导数拼出函数”；为什么带余项很重要？",
  "feynman_en": "Explain how Taylor 'rebuilds a function from derivatives'; why the remainder matters?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "GPU/数值库用泰勒（或极小极大）近似 sin/cos/exp。",
      "scene_en": "GPU/numerical libs approximate sin/cos/exp via Taylor (or minimax).",
      "why_zh": "硬件只懂加减乘，多项式近似让超越函数可算。",
      "why_en": "Hardware only knows +−×; polynomial approx makes transcendental functions computable.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "小振动、微扰论都用泰勒在平衡点展开到二阶。",
      "scene_en": "Small oscillations and perturbation theory expand to 2nd order at equilibrium.",
      "why_zh": "二阶近似把非线性系统局部变成简谐振子。",
      "why_en": "The 2nd-order approx turns a nonlinear system locally into a harmonic oscillator.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述泰勒公式；3 天后写出 eˣ 的麦克劳林；7 天后讲收敛半径。",
  "review_en": "Re-state Taylor's formula tomorrow; write eˣ's Maclaurin in 3 days; explain radius of convergence in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "integral_indef",
  "title_zh": "不定积分",
  "title_en": "Indefinite Integral",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "integral",
  "core_zh": "不定积分是导数的“反操作”：求一个函数 F，使其导数等于已知 f，记作 ∫f dx = F + C。C 是任意常数——因为导数会“抹掉”常数项。它是求面积、求总量的第一步。",
  "core_en": "The indefinite integral reverses differentiation: find F whose derivative is f, written ∫f dx = F + C. C is an arbitrary constant — since derivatives erase constants. It's the first step to area and accumulation.",
  "pro_zh": "基本公式：∫xⁿdx=xⁿ⁺¹/(n+1)+C (n≠−1)，∫eˣdx=eˣ+C，∫1/x dx=ln|x|+C。换元积分与分部积分是两大技巧（对应链式法则、乘积法则的逆）。",
  "pro_en": "Basics: ∫xⁿdx=xⁿ⁺¹/(n+1)+C (n≠−1), ∫eˣdx=eˣ+C, ∫1/x dx=ln|x|+C. Substitution and integration-by-parts are the two main techniques (inverses of chain/product rules).",
  "analogy_zh": "像把“速度曲线”倒推“走过的路程”：知道每刻速度（导数），累加回去得到路程函数（差一个起点 C）。",
  "analogy_en": "Like reversing a 'speed curve' to 'distance traveled': knowing instantaneous speed (derivative), accumulate back to the distance function (up to a start C).",
  "analogyLimit_zh": "路程类比失效：不定积分是“一族”函数（+C），不是单一值；很多函数（如 e^{x²}）没有初等原函数，类比让人以为“总能反推”。",
  "analogyLimit_en": "The distance analogy breaks: an indefinite integral is a family (+C), not a single value; many functions (e.g. e^{x²}) have no elementary antiderivative.",
  "derivation_zh": "由 (F+C)'=f 得 ∫f dx=F+C。换元 ∫f(g(x))g'(x)dx=∫f(u)du（链式法则逆）；分部 ∫u dv=uv−∫v du（乘积法则逆）。",
  "derivation_en": "Since (F+C)'=f, ∫f dx=F+C. Substitution ∫f(g)g'dx=∫f(u)du (chain rule inverse); parts ∫u dv=uv−∫v du (product rule inverse).",
  "examples": [
    {
      "q_zh": "∫2x dx=？",
      "q_en": "∫2x dx=?",
      "a_zh": "x²+C。",
      "a_en": "x²+C."
    },
    {
      "q_zh": "∫cos x dx=？",
      "q_en": "∫cos x dx=?",
      "a_zh": "sin x + C。",
      "a_en": "sin x + C."
    }
  ],
  "boundary_zh": "反例：∫1/x dx=ln|x|+C（注意绝对值，x<0 也成立）；并非所有函数都有初等原函数；分部积分可能循环。",
  "boundary_en": "Counterexample: ∫1/x dx=ln|x|+C (note absolute value); not all functions have elementary antiderivatives; integration by parts can loop.",
  "feynman_zh": "用自己的话说：为什么不定积分要加 C？换元/分部分别“逆”了哪条求导法则？",
  "feynman_en": "Why add C to an indefinite integral? Which differentiation rules do substitution/parts reverse?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "由加速度积出速度、再积出位移。",
      "scene_en": "Integrate acceleration to velocity, then to displacement.",
      "why_zh": "运动是“导数链”的逆过程，积分一步步还原。",
      "why_en": "Motion is the inverse of a derivative chain; integration restores it step by step.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "由电流积出电荷，由功率积出能量。",
      "scene_en": "Integrate current to charge, power to energy.",
      "why_zh": "累计量本质是积分。",
      "why_en": "Accumulated quantities are integrals at heart.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述不定积分定义；3 天后用换元/分部做一题；7 天后讲“为什么有些函数积不出来”。",
  "review_en": "Re-state the indefinite integral tomorrow; do a substitution/parts problem in 3 days; explain 'why some functions can't be integrated elementarily' in 7 days.",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "integral_def",
  "title_zh": "定积分",
  "title_en": "Definite Integral",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "integral",
  "core_zh": "定积分是“在一段区间上把无穷多细条面积加起来”：∫_aᵇ f(x)dx = 这些细条面积之和的极限。它算的是有符号面积（图形在 x 轴下时为负）。",
  "core_en": "A definite integral sums infinitely many thin slices over an interval: ∫_aᵇ f(x)dx = the limit of their areas. It computes signed area (negative where the graph is below the x-axis).",
  "pro_zh": "黎曼和：把 [a,b] 细分成 n 段，取每段样本高 × 段宽求和再取极限。可积条件（有界且间断点“不多”）保证极限存在。∫_aᵇ = −∫_bᵃ，∫_aᵇ=∫_aᶜ+∫_cᵇ。",
  "pro_en": "Riemann sum: partition [a,b], sum (sample height × width), take the limit. Integrability (bounded, 'few' discontinuities) guarantees the limit. ∫_aᵇ=−∫_bᵃ, additive over subintervals.",
  "analogy_zh": "像把一块异形土地切成无数细长条，每条约“高×宽”面积，再全部加起来得到总面积。",
  "analogy_en": "Like slicing oddly-shaped land into countless thin strips, each ≈ height×width, summed to total area.",
  "analogyLimit_zh": "土地类比失效：定积分是“有符号”面积（轴下为负），不是几何总面积；且是极限过程，不是真把无穷条加完。",
  "analogyLimit_en": "The land analogy breaks: the definite integral is signed (below axis = negative), not geometric total area; it's a limit, not literally summing infinitely many strips.",
  "derivation_zh": "从黎曼和 Sₙ=Σf(xᵢ*)Δx 出发，令最大段宽→0 取极限，若存在且与分法无关则定义定积分。连续函数必可积。",
  "derivation_en": "From Riemann sum Sₙ=Σf(xᵢ*)Δx, let the max width→0; if the limit exists independent of partition, that's the definite integral. Continuous functions are integrable.",
  "examples": [
    {
      "q_zh": "∫_0^1 x dx=？",
      "q_en": "∫_0^1 x dx=?",
      "a_zh": "三角形面积 = 1/2。",
      "a_en": "Triangle area = 1/2."
    },
    {
      "q_zh": "∫_0^2π sin x dx=？",
      "q_en": "∫_0^2π sin x dx=?",
      "a_zh": "0（上下面积相消，有符号面积）。",
      "a_en": "0 (areas cancel, signed)."
    }
  ],
  "boundary_zh": "反例：无界函数（如 1/x 在0附近）可能发散；定积分是数不是函数；∫_aᵇ 与积分路径（一元时固定）无关但多维要注意。",
  "boundary_en": "Counterexample: unbounded functions may diverge; the definite integral is a number, not a function; in 1D it's path-independent but be careful in higher dims.",
  "feynman_zh": "用自己的话说：定积分和黎曼和的关系？为什么它会有“负号”？",
  "feynman_en": "Relate the definite integral to Riemann sums; why can it be negative?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "位移=速度对时间的定积分；功=力沿路径的积分。",
      "scene_en": "Displacement = integral of velocity over time; work = integral of force along path.",
      "why_zh": "“累计量”几乎都是定积分。",
      "why_en": "'Accumulated quantity' is almost always a definite integral.",
      "lens": "physics"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "连续复利下，现金流的现值是利率对时间的积分。",
      "scene_en": "Under continuous compounding, the present value of cash flow is an integral over time.",
      "why_zh": "把“每一瞬的折现”加起来就是积分。",
      "why_en": "Summing 'discount at each instant' is integration.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述定积分=黎曼和极限；3 天后算 ∫_0^1 x dx；7 天后讲“有符号面积”。",
  "review_en": "Re-state 'definite integral = Riemann-sum limit' tomorrow; compute ∫_0^1 x dx in 3 days; explain 'signed area' in 7 days.",
  "lenses": [
    "physics",
    "finance"
  ]
},
{
  "id": "ftc",
  "title_zh": "微积分基本定理",
  "title_en": "Fundamental Theorem of Calculus",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "integral",
  "core_zh": "微积分基本定理把“导数”和“积分”这对反操作正式连起来：①若 F'(x)=f(x)，则 ∫_aᵇ f = F(b)−F(a)；②变上限积分 G(x)=∫_aˣ f 的导数就是 f(x)。它让“求面积”变成“找原函数”。",
  "core_en": "The Fundamental Theorem of Calculus formally links derivative and integral: ① if F'(x)=f(x) then ∫_aᵇ f = F(b)−F(a); ② the derivative of the variable-upper-limit integral G(x)=∫_aˣ f is f(x). It turns 'find area' into 'find an antiderivative'.",
  "pro_zh": "FTCⅠ：∫_aᵇ f = F(b)−F(a)（F 为 f 的任一个原函数）。FTCⅡ：d/dx ∫_aˣ f(t)dt = f(x)。两半合起来说明微分与积分互为逆。",
  "pro_en": "FTCⅠ: ∫_aᵇ f = F(b)−F(a) (F any antiderivative). FTCⅡ: d/dx ∫_aˣ f(t)dt = f(x). Together they show differentiation and integration are inverses.",
  "analogy_zh": "像把“记账”和“查余额”打通：积分是逐笔记账累加，导数查某一刻的进账速率；定理说“期末余额−期初=总账”，且“余额曲线斜率=进账率”。",
  "analogy_en": "Like linking 'bookkeeping' and 'checking balance': integration tallies entries; differentiation reads the instant deposit rate; the theorem says 'end−start = total' and 'balance slope = deposit rate'.",
  "analogyLimit_zh": "记账类比失效：FTCⅠ要求 f 连续（或至少可积且 F 是原函数），类比掩盖了“存在原函数”的条件；且是分析学的深刻结果，不是经验对账。",
  "analogyLimit_en": "The bookkeeping analogy breaks: FTCⅠ needs f continuous (or integrable with F an antiderivative); it's a deep result, not empirical reconciliation.",
  "derivation_zh": "FTCⅡ由导数定义与积分中值：G(x+h)−G(x)=∫_x^{x+h}f≈f(c)h，除以 h 取极限得 f(x)。FTCⅠ令 x=b、用 G(a)=0 即得。",
  "derivation_en": "FTCⅡ from the derivative definition + integral MVT: G(x+h)−G(x)=∫_x^{x+h}f≈f(c)h, divide by h → f(x). FTCⅠ sets x=b with G(a)=0.",
  "examples": [
    {
      "q_zh": "∫_0^π sin x dx=？用 FTC。",
      "q_en": "∫_0^π sin x dx via FTC?",
      "a_zh": "−cos x |₀^π = −(−1)−(−1)=2。",
      "a_en": "−cos x |₀^π = 2."
    },
    {
      "q_zh": "d/dx ∫_0ˣ t² dt=？",
      "q_en": "d/dx ∫_0ˣ t² dt=?",
      "a_zh": "x²（FTCⅡ）。",
      "a_en": "x² (FTCⅡ)."
    }
  ],
  "boundary_zh": "反例：f 不连续处 FTCⅠ可能失效；变上限积分要求被积函数可积；FTC 不解决“无初等原函数”的显式求值（仍需数值积分）。",
  "boundary_en": "Counterexample: FTCⅠ can fail where f is discontinuous; the variable-limit integral needs integrability; FTC doesn't give explicit values when no elementary antiderivative exists.",
  "feynman_zh": "用自己的话说：微积分基本定理把哪两件事连起来了？为什么它那么重要？",
  "feynman_en": "What two things does the FTC connect? Why is it so important?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "从速率曲线直接算累计量（如流量×时间），靠 FTC。",
      "scene_en": "Computing accumulation from a rate curve (flow×time) relies on FTC.",
      "why_zh": "它是所有“积分表/数值积分”的理论根。",
      "why_en": "It's the root of all integral tables / numerical integration.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "概率密度求累积分布（CDF）就是定积分，反导即 FTC。",
      "scene_en": "A PDF's CDF is a definite integral; antiderivatives use FTC.",
      "why_zh": "概率、统计里 CDF/期望全靠这条定理。",
      "why_en": "Probability/statistics CDFs and expectations all rest on it.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 FTC 两半；3 天后用 FTCⅠ算一个定积分；7 天后讲“微分积分互为逆”。",
  "review_en": "Re-state both halves of FTC tomorrow; compute an integral via FTCⅠ in 3 days; explain 'differentiation and integration are inverses' in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "series",
  "title_zh": "级数",
  "title_en": "Series",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "integral",
  "core_zh": "级数是“把无穷多项加起来”：Σaₙ。它是否收敛（和趋向有限值）由部分和 Sₙ=a₁+…+aₙ 的极限决定。幂级数（Σcₙxⁿ）更是把函数写成无穷多项式，是近似与解析延拓的工具。",
  "core_en": "A series adds infinitely many terms: Σaₙ. Whether it converges (sum tends to a finite value) is decided by the limit of partial sums Sₙ=a₁+…+aₙ. Power series Σcₙxⁿ write functions as infinite polynomials — tools for approximation and analytic continuation.",
  "pro_zh": "正项级数用比较/比值/根值判别法；交错级数用莱布尼茨判别法。幂级数有收敛半径 R（|x|<R 收敛）；泰勒级数即某点的幂级数展开。",
  "pro_en": "Positive series: comparison/ratio/root tests; alternating: Leibniz test. A power series has radius R (converges for |x|<R); a Taylor series is the power series at a point.",
  "analogy_zh": "像往杯里不断加越来越小的一滴水：加得够快收敛（水满而不溢），加得太慢就溢出（发散到∞）。",
  "analogy_en": "Like adding ever-smaller drops to a cup: fast enough → converges (fills without overflow); too slow → overflows (diverges to ∞).",
  "analogyLimit_zh": "水滴类比失效：级数收敛不靠“项变小”就够（调和级数项→0却发散），需更精的判别；且收敛是“有限和”，不是真加无穷次。",
  "analogyLimit_en": "The drop analogy breaks: shrinking terms aren't enough (harmonic series terms→0 yet diverges); convergence is a finite limit, not literally infinite addition.",
  "derivation_zh": "从部分和 Sₙ 出发，lim Sₙ 存在即收敛。比值判别法看 |aₙ₊₁/aₙ|→L：L<1 收敛、L>1 发散。幂级数在收敛圆内可逐项微分/积分。",
  "derivation_en": "From partial sums Sₙ: convergence = lim Sₙ exists. Ratio test: |aₙ₊₁/aₙ|→L, L<1 converges, L>1 diverges. Power series can be differentiated/integrated term-by-term inside its circle.",
  "examples": [
    {
      "q_zh": "等比级数 1+1/2+1/4+… 收敛到？",
      "q_en": "Geometric series 1+1/2+1/4+… converges to?",
      "a_zh": "1/(1−1/2)=2。",
      "a_en": "1/(1−1/2)=2."
    },
    {
      "q_zh": "调和级数 1+1/2+1/3+… 收敛吗？",
      "q_en": "Does the harmonic series 1+1/2+1/3+… converge?",
      "a_zh": "发散（虽项→0）。",
      "a_en": "Diverges (though terms→0)."
    }
  ],
  "boundary_zh": "反例：项→0 是必要非充分（调和级数反例）；级数重排在条件收敛时可改变和（黎曼重排定理）；幂级数只在收敛圆内有效。",
  "boundary_en": "Counterexample: terms→0 is necessary not sufficient (harmonic); rearranging a conditionally convergent series can change its sum (Riemann rearrangement); power series only valid inside its circle.",
  "feynman_zh": "用自己的话说：为什么“项越来越小”还不够保证收敛？调和级数为什么发散？",
  "feynman_en": "Why isn't 'terms shrink' enough for convergence? Why does the harmonic series diverge?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "编译器/库用级数（如 eˣ、sin）做函数近似，截断到精度即可。",
      "scene_en": "Compilers/libs approximate functions (eˣ, sin) via series, truncated to precision.",
      "why_zh": "级数把超越函数变成可算的多项式。",
      "why_en": "Series turn transcendental functions into computable polynomials.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "微扰展开、路径积分都用级数表达解。",
      "scene_en": "Perturbation expansions and path integrals express solutions via series.",
      "why_zh": "解析解难求时，级数给可控近似。",
      "why_en": "When exact solutions are hard, series give controlled approximations.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述级数收敛定义；3 天后用比值判别法；7 天后讲调和级数发散。",
  "review_en": "Re-state series convergence tomorrow; use the ratio test in 3 days; explain harmonic divergence in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "multivar",
  "title_zh": "多元函数与偏导",
  "title_en": "Multivariable & Partial Derivatives",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "多元函数 f(x,y,…) 的输入是一组数。偏导数 ∂f/∂x 是“只让 x 变、其余冻结”时的变化率——像只沿一条坐标轴方向看斜率。梯度 ∇f 把所有偏导打包成指向“上升最快方向”的向量。",
  "core_en": "A multivariable function f(x,y,…) takes several inputs. The partial derivative ∂f/∂x is the rate of change 'letting only x vary, freezing the rest' — the slope along one axis. The gradient ∇f packs all partials into the vector pointing 'steepest ascent'.",
  "pro_zh": "∂f/∂x = lim_{h→0}[f(x+h,y)−f(x,y)]/h。梯度 ∇f=(∂f/∂x,∂f/∂y,…)。链式法则扩展到多变量；全微分 df=Σ(∂f/∂xᵢ)dxᵢ。",
  "pro_en": "∂f/∂x = lim_{h→0}[f(x+h,y)−f(x,y)]/h. Gradient ∇f=(∂f/∂x,∂f/∂y,…). Chain rule extends to many variables; total differential df=Σ(∂f/∂xᵢ)dxᵢ.",
  "analogy_zh": "像爬一座山：偏导是“只朝东西/南北走时的坡度”，梯度是“此刻最陡的上坡方向”。",
  "analogy_en": "Like climbing a hill: a partial derivative is the slope 'walking only east-west / north-south'; the gradient is 'the steepest uphill direction right now'.",
  "analogyLimit_zh": "爬山类比失效：多元函数可在某方向不可导但沿坐标轴可导（偏导存在≠全微分存在）；且“最陡方向”是局部线性近似，陡坡可能只是局部。",
  "analogyLimit_en": "The hill analogy breaks: a function can be non-differentiable in some direction yet have axis partials (partials exist ≠ differentiable); 'steepest' is a local linear approximation.",
  "derivation_zh": "把一元导数定义逐个变量推广得偏导；梯度由各偏导组成，方向导数 = ∇f·u（u 为单位方向）。全微分是增量的一阶线性近似。",
  "derivation_en": "Generalize the 1D derivative to each variable for partials; the gradient collects them, and the directional derivative = ∇f·u (unit u). The total differential is the first-order linear approximation of the increment.",
  "examples": [
    {
      "q_zh": "f(x,y)=x²y，∂f/∂x、∂f/∂y？",
      "q_en": "f(x,y)=x²y: ∂f/∂x, ∂f/∂y?",
      "a_zh": "∂f/∂x=2xy，∂f/∂y=x²。",
      "a_en": "∂f/∂x=2xy, ∂f/∂y=x²."
    },
    {
      "q_zh": "为什么偏导存在不一定可微？",
      "q_en": "Why can partials exist yet f be non-differentiable?",
      "a_zh": "只沿坐标轴方向存在斜率，不代表所有方向都“平滑”（如尖脊沿轴平、斜向突变）。",
      "a_en": "Axis slopes existing doesn't mean all directions are smooth (a ridge can be flat on axes but jump obliquely)."
    }
  ],
  "boundary_zh": "反例：偏导存在≠可微（需全增量可线性逼近）；混合偏导 ∂²f/∂x∂y 在连续时与顺序无关；多变量链式法则维度多易错。",
  "boundary_en": "Counterexample: partials exist ≠ differentiable (needs full increment linearly approximable); mixed partials commute when continuous; multivariable chain rule is error-prone with dimensions.",
  "feynman_zh": "用自己的话说：偏导和梯度分别在干什么？为什么“偏导存在≠可微”？",
  "feynman_en": "What do partials and the gradient each do? Why 'partials exist ≠ differentiable'?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "梯度下降就是沿 −∇(损失) 找最小值，训练神经网络的基石。",
      "scene_en": "Gradient descent follows −∇(loss) to minima — the bedrock of training neural nets.",
      "why_zh": "梯度把所有参数的“该怎么调”一次性指出来。",
      "why_en": "The gradient tells how to adjust every parameter at once.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "温度场、应力场的梯度指示热流/力流方向。",
      "scene_en": "Gradients of temperature/stress fields indicate heat/force flow direction.",
      "why_zh": "∇T 指向热往哪流，是传热设计的依据。",
      "why_en": "∇T points where heat flows; basis of heat-transfer design.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述偏导与梯度；3 天后算一个 ∇f；7 天后讲“偏导存在≠可微”。",
  "review_en": "Re-state partials and gradient tomorrow; compute a ∇f in 3 days; explain 'partials exist ≠ differentiable' in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ]
},
{
  "id": "ode_intro",
  "title_zh": "常微分方程初步",
  "title_en": "Introduction to ODEs",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "calculus",
  "level": [
    "undergrad"
  ],
  "diagram": "derivative",
  "core_zh": "常微分方程（ODE）是“含未知函数及其导数”的方程，描述“变化规律”：dy/dx = f(x,y) 说“下一步怎么变取决于现在”。求解就是找出满足这规律的函数。一阶线性方程、可分离变量是最基础的两类。",
  "core_en": "An ODE is an equation involving an unknown function and its derivatives, describing a 'law of change': dy/dx = f(x,y) says 'how it changes next depends on now'. Solving means finding functions satisfying the law. First-order linear and separable equations are the most basic types.",
  "pro_zh": "可分离：dy/dx = g(x)h(y) ⇒ ∫dy/h = ∫g dx。一阶线性：y'+p(x)y=q(x)，用积分因子 e^{∫p} 求解。解含任意常数，由初值确定（初值问题）。",
  "pro_en": "Separable: dy/dx=g(x)h(y) ⇒ ∫dy/h=∫g dx. First-order linear: y'+p(x)y=q(x), solved by integrating factor e^{∫p}. Solutions hold arbitrary constants fixed by initial values (IVP).",
  "analogy_zh": "像“导航仪只告诉你此刻该往哪拐（导数），你沿它走就得到整条路线（解）”。",
  "analogy_en": "Like a GPS that only tells your current turn (derivative); following it yields the whole route (solution).",
  "analogyLimit_zh": "导航类比失效：ODE 的解可能不唯一、可能爆炸（解在有限时间趋于∞），且多数 ODE 没有解析解，只能数值求解——类比让人以为总有一条漂亮路线。",
  "analogyLimit_en": "The GPS analogy breaks: ODE solutions may be non-unique, may blow up (reach ∞ in finite time), and most ODEs have no analytic solution (numerical only).",
  "derivation_zh": "一阶线性 y'+py=q 两边乘积分因子 μ=e^{∫p}，左端恰为 (μy)'，积分即得 y=(1/μ)(∫μq + C)。可分离型直接把变量分到方程两边积分。",
  "derivation_en": "For y'+py=q, multiply by μ=e^{∫p}; the left becomes (μy)', integrate to get y=(1/μ)(∫μq+C). Separable types split variables to opposite sides then integrate.",
  "examples": [
    {
      "q_zh": "dy/dx = ky（指数增长）的解？",
      "q_en": "Solution of dy/dx = ky (exponential growth)?",
      "a_zh": "y=Ce^{kx}（分离变量：dy/y=k dx）。",
      "a_en": "y=Ce^{kx} (separate: dy/y=k dx)."
    },
    {
      "q_zh": "初值 y(0)=1 怎么定 C？",
      "q_en": "How does y(0)=1 fix C?",
      "a_zh": "代入得 1=C·1 ⇒ C=1，故 y=e^{kx}。",
      "a_en": "1=C ⇒ C=1, so y=e^{kx}."
    }
  ],
  "boundary_zh": "反例：dy/dx=y² 的解会在有限时间爆炸（y=−1/(x−C)）；解的唯一性需满足利普希茨条件，否则多解（如 y'=√|y| 过原点有多解）。",
  "boundary_en": "Counterexample: dy/dx=y² blows up in finite time (y=−1/(x−C)); uniqueness needs Lipschitz (else multiple solutions, e.g. y'=√|y| through origin).",
  "feynman_zh": "用自己的话说：ODE 在描述什么？为什么很多 ODE 只能数值求解？",
  "feynman_en": "What does an ODE describe? Why can many ODEs only be solved numerically?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "牛顿第二定律 F=ma 就是二阶 ODE，描述几乎所有运动。",
      "scene_en": "Newton's F=ma is a 2nd-order ODE governing nearly all motion.",
      "why_zh": "从天体到弹簧，ODE 是动力学语言。",
      "why_en": "From celestial to springs, ODEs are the language of dynamics.",
      "lens": "physics"
    },
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "药物浓度在体内随时间变化用 ODE（药代动力学）建模。",
      "scene_en": "Drug concentration over time is modeled by ODEs (pharmacokinetics).",
      "why_zh": "给药方案靠解 ODE 预测血药浓度曲线。",
      "why_en": "Dosing schedules predict concentration curves by solving ODEs.",
      "lens": "bio"
    }
  ],
  "review_zh": "1 天后复述 ODE 是什么；3 天后解 dy/dx=ky；7 天后讲“解可能不唯一/爆炸”。",
  "review_en": "Re-state what an ODE is tomorrow; solve dy/dx=ky in 3 days; explain 'solutions may be non-unique/blow up' in 7 days.",
  "lenses": [
    "physics",
    "bio"
  ]
}
  );
})();
