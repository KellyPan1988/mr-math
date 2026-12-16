/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "separable_ode",
  "title_zh": "可分离变量方程",
  "title_en": "Separable ODEs",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "functionMachine",
  "courseId": "ode",
  "core_zh": "若微分方程能写成 y′=f(x)g(y)，就把 y 的一边移到左边、x 的一边移到右边，两边各自积分。",
  "core_en": "If y′=f(x)g(y), collect y-terms on one side and x-terms on the other, then integrate each side.",
  "pro_zh": "当 g(y)≠0 时分离为 dy/g(y)=f(x)dx，积分得 G(y)=F(x)+C；常值解 y≡y₀（g(y₀)=0）需单独补上。",
  "pro_en": "For g(y)≠0, dy/g(y)=f(x)dx gives G(y)=F(x)+C; constant solutions with g(y₀)=0 must be added separately.",
  "analogy_zh": "像把混在一起的两股水流分开，各自过筛（积分）后再合起来。",
  "analogy_en": "Like separating two mixed streams, sifting (integrating) each, then recombining.",
  "analogyLimit_zh": "除以 g(y) 会丢掉 g(y)=0 的常值解；这是最常见的漏解来源。",
  "analogyLimit_en": "Dividing by g(y) loses constant solutions where g(y)=0 — the most common source of missing solutions.",
  "derivation_zh": "从 dy/dx=f(x)g(y) 出发，形式地乘 dx 并除以 g(y)，两边积分，再用链式法则验证所得隐式解。",
  "derivation_en": "Start from dy/dx=f(x)g(y), multiply by dx and divide by g(y), integrate both sides, verify by the chain rule.",
  "examples": [
    {
      "q_zh": "解 y′=xy。",
      "q_en": "Solve y′=xy.",
      "a_zh": "y=0 或 y=Ce^{x²/2}。分离后 ln|y|=x²/2+C。",
      "a_en": "y=0 or y=Ce^{x²/2}; separation gives ln|y|=x²/2+C."
    }
  ],
  "boundary_zh": "只适用于能因式分解为 f(x)g(y) 的方程；不可粗暴对任意 y′=F(x,y) 使用。",
  "boundary_en": "Only works when F factors as f(x)g(y); never apply blindly to general F(x,y).",
  "feynman_zh": "为什么先学它？因为它展示了微分方程的核心思路：通过变换把未知函数变成可积分的量。",
  "feynman_en": "Why learn it first? It shows the core strategy: transform until the unknown becomes integrable.",
  "realWorld": [
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "指数增长模型 dN/dt=rN 是可分离方程，描述早期种群或传染病扩散。",
      "scene_en": "The exponential model dN/dt=rN is separable and describes early populations or epidemics.",
      "why_zh": "知道常数解 N=0 的含义，才能正确解释\"无感染\"平衡态。",
      "why_en": "Understanding the N=0 solution explains the disease-free equilibrium.",
      "lens": "bio"
    }
  ],
  "review_zh": "自问：我的分离过程有没有丢掉常值解？",
  "review_en": "Ask: did my separation discard any constant solution?",
  "lenses": [
    "physics",
    "bio"
  ]
},
{
  "id": "linear_first_order",
  "title_zh": "一阶线性方程",
  "title_en": "First-Order Linear ODEs",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad"
  ],
  "diagram": "functionMachine",
  "courseId": "ode",
  "core_zh": "形如 y′+p(x)y=q(x) 的方程，乘上一个\"积分因子\"后左边恰好变成乘积的导数。",
  "core_en": "For y′+p(x)y=q(x), multiplying by an integrating factor turns the left side into a single derivative.",
  "pro_zh": "积分因子 μ=e^{∫p dx}；通解 y=(∫μq dx + C)/μ。",
  "pro_en": "Integrating factor μ=e^{∫p dx}; general solution y=(∫μq dx + C)/μ.",
  "analogy_zh": "像给左边\"补上缺失的一块\"，让它从零散两项拼成一个完整的导数。",
  "analogy_en": "Like supplying a missing piece so two scattered terms snap into one complete derivative.",
  "analogyLimit_zh": "积分因子不唯一（差一个常数倍），但通解相同；p(x) 不连续时公式需分段使用。",
  "analogyLimit_en": "Factors differ by a constant yet give the same solution; discontinuities in p require piecewise treatment.",
  "derivation_zh": "希望 (μy)′=μ(y′+py)，比较系数得 μ′=pμ，解出 μ 后两边积分即得公式。",
  "derivation_en": "Demand (μy)′=μ(y′+py), match coefficients to get μ′=pμ, solve and integrate.",
  "examples": [
    {
      "q_zh": "解 y′+2y=x。",
      "q_en": "Solve y′+2y=x.",
      "a_zh": "μ=e^{2x}，y=x/2−1/4+Ce^{−2x}。",
      "a_en": "μ=e^{2x}, y=x/2−1/4+Ce^{−2x}."
    }
  ],
  "boundary_zh": "齐次解与特解叠加只对线性方程成立；非线性方程没有这种叠加原理。",
  "boundary_en": "Superposition of homogeneous and particular solutions is linear-only; nonlinear equations lack it.",
  "feynman_zh": "为什么重要？因为它是所有线性系统理论的种子：响应=暂态+稳态。",
  "feynman_en": "Why important? It seeds all linear systems theory: response = transient + steady state.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "连续复利下的资产积累满足 dV/dt=rV+ deposits(t)，是一阶线性方程。",
      "scene_en": "Asset growth under continuous compounding, dV/dt=rV+deposits(t), is first-order linear.",
      "why_zh": "区分暂时波动与长期趋势，靠的正是齐次解与特解的分解。",
      "why_en": "Separating transient noise from long-term trend is exactly the homogeneous/particular split.",
      "lens": "finance"
    }
  ],
  "review_zh": "复习：为什么 μ 要取 e^{∫p dx} 而不是随便一个函数？",
  "review_en": "Review: why must μ be e^{∫p dx} rather than an arbitrary function?",
  "lenses": [
    "engineering",
    "finance"
  ]
},
{
  "id": "phase_portrait",
  "title_zh": "相图",
  "title_en": "Phase Portraits",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "vector",
  "courseId": "ode",
  "core_zh": "相图把二维系统的所有解轨迹画在同一个平面上，每一点的速度由向量场给出，不必先解出显式解。",
  "core_en": "A phase portrait draws all solution curves of a 2D system in one plane, with velocity given by a vector field — no explicit solution needed.",
  "pro_zh": "对 x′=f(x,y), y′=g(x,y)，平衡点满足 f=g=0；线性化矩阵的特征值决定局部类型（结点/鞍点/焦点/中心）。",
  "pro_en": "For x′=f, y′=g, equilibria solve f=g=0; eigenvalues of the linearization classify local behavior (node, saddle, focus, center).",
  "analogy_zh": "像看一张风向图：不用知道粒子最终去哪，就能看出它会顺哪条流线走。",
  "analogy_en": "Like a wind map: without knowing the final destination you can still see which streamline a particle follows.",
  "analogyLimit_zh": "线性化只能判断双曲平衡点；中心/退化情形需要更高阶信息，不能直接下结论。",
  "analogyLimit_en": "Linearization only decides hyperbolic equilibria; centers and degenerate cases need higher-order analysis.",
  "derivation_zh": "在平衡点取雅可比矩阵，求特征值；按实部符号与是否复根分类，再补全局轨迹走向。",
  "derivation_en": "Compute the Jacobian at equilibrium, classify by eigenvalue signs and complexness, then sketch global trajectories.",
  "examples": [
    {
      "q_zh": "系统 x′=y, y′=−x 的平衡点是什么类型？",
      "q_en": "What type is the equilibrium of x′=y, y′=−x?",
      "a_zh": "原点是中心，特征值 ±i，轨迹为同心椭圆，解封闭但不渐近稳定。",
      "a_en": "The origin is a center with eigenvalues ±i; concentric closed orbits, stable but not asymptotically."
    }
  ],
  "boundary_zh": "三维以上相图难以直接画；需要截面或投影技巧。",
  "boundary_en": "Phase portraits are hard to draw in 3D or higher; use sections or projections.",
  "feynman_zh": "为什么有用？因为定性行为常常比精确公式更能回答问题：\"系统会不会崩？\"",
  "feynman_en": "Why useful? Qualitative behavior often answers \"will it collapse?\" better than an exact formula.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "倒立摆与电路振荡器的稳定性分析先画相图，再看控制输入如何改变向量场。",
      "scene_en": "Stability of inverted pendulums and oscillators is analyzed via phase portraits before designing control input.",
      "why_zh": "控制器本质是重塑向量场，而不是逐条修改轨迹。",
      "why_en": "A controller reshapes the vector field rather than editing individual trajectories.",
      "lens": "engineering"
    }
  ],
  "review_zh": "自问：鞍点的稳定流形方向怎么找？",
  "review_en": "Ask: how do you find the stable manifold direction of a saddle?",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "stability_lyapunov",
  "title_zh": "稳定性与李雅普诺夫",
  "title_en": "Stability and Lyapunov",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "grad"
  ],
  "diagram": "derivative",
  "courseId": "ode",
  "core_zh": "稳定性问的是\"小扰动会不会越跑越远\"。李雅普诺夫方法用能量函数直接判断，不必求解微分方程。",
  "core_en": "Stability asks whether small perturbations grow. Lyapunov functions decide via an energy-like quantity without solving the ODE.",
  "pro_zh": "若存在 V>0 且 V′<0（除平衡点），则渐近稳定；V′≤0 只给稳定，不保证收敛。",
  "pro_en": "If V>0 and V′<0 away from equilibrium, it is asymptotically stable; V′≤0 gives stability only.",
  "analogy_zh": "像看碗里的弹珠：只要高度总在下降，它最终会停在碗底，不用追踪每条路径。",
  "analogy_en": "Like a marble in a bowl: if height always decreases it ends at the bottom, no need to track the path.",
  "analogyLimit_zh": "构造李雅普诺夫函数没有通用算法；找不到不等于不稳定。",
  "analogyLimit_en": "There is no general algorithm for finding a Lyapunov function; failure to find one proves nothing.",
  "derivation_zh": "沿系统轨迹对 V 求全导数 V̇=∇V·f，若能证明其负定，则由不变集原理得到渐近稳定。",
  "derivation_en": "Differentiate V along trajectories: V̇=∇V·f; negative definiteness plus invariance gives asymptotic stability.",
  "examples": [
    {
      "q_zh": "对 x′=−x−y³, y′=x−y 取 V=x²+y²，判断稳定性。",
      "q_en": "For x′=−x−y³, y′=x−y take V=x²+y²; decide stability.",
      "a_zh": "V̇=−2x²−2y⁴≤0，且不变集只剩原点，故原点渐近稳定。",
      "a_en": "V̇=−2x²−2y⁴≤0 and the only invariant set is the origin, so it is asymptotically stable."
    }
  ],
  "boundary_zh": "局部与全局要分清；V 的定义域决定结论覆盖范围。",
  "boundary_en": "Distinguish local from global; the domain of V bounds the conclusion.",
  "feynman_zh": "为什么强大？因为它绕过\"解方程\"直接回答\"系统安全吗\"这一工程核心问题。",
  "feynman_en": "Why powerful? It bypasses solving to answer the engineering question: is the system safe?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电网与飞行控制的稳定性证明依赖构造能量型李雅普诺夫函数。",
      "scene_en": "Stability proofs for power grids and flight control rely on constructing energy-like Lyapunov functions.",
      "why_zh": "这决定了控制器能否在扰动下保证不失控。",
      "why_en": "It decides whether a controller can guarantee no loss of control under disturbance.",
      "lens": "engineering"
    }
  ],
  "review_zh": "复习：V̇≤0 与 V̇<0 的结论差别是什么？",
  "review_en": "Review: what is the difference between V̇≤0 and V̇<0?",
  "lenses": [
    "engineering",
    "physics"
  ]
},
{
  "id": "laplace_transform",
  "title_zh": "拉普拉斯变换",
  "title_en": "Laplace Transforms",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "courseId": "ode",
  "core_zh": "拉普拉斯变换把时间域的微分方程变成复频域的代数方程，解完再变回去。",
  "core_en": "The Laplace transform converts differential equations in time into algebraic equations in frequency, then transforms back.",
  "pro_zh": "L{f}=∫₀^∞ e^{−st}f(t)dt；L{f′}=sF(s)−f(0)，初值自动进入代数方程。",
  "pro_en": "L{f}=∫₀^∞ e^{−st}f(t)dt and L{f′}=sF(s)−f(0), so initial conditions enter algebraically.",
  "analogy_zh": "像把\"求导\"这台复杂机器翻译成\"乘以 s\"的简单机器，修好后再翻译回来。",
  "analogy_en": "Like translating the complex machine \"differentiate\" into the simple machine \"multiply by s\", then translating back.",
  "analogyLimit_zh": "要求函数指数阶增长且分段连续；不是所有函数都有变换。",
  "analogyLimit_en": "Requires exponential order and piecewise continuity; not every function has a transform.",
  "derivation_zh": "对 f′ 的变换分部积分得 sF(s)−f(0)；反复应用即可处理高阶导数与卷积定理。",
  "derivation_en": "Integrate L{f′} by parts to get sF(s)−f(0); iterate for higher derivatives and derive convolution.",
  "examples": [
    {
      "q_zh": "用拉普拉斯变换解 y′+2y=1, y(0)=0。",
      "q_en": "Solve y′+2y=1, y(0)=0 via Laplace transform.",
      "a_zh": "sY+2Y=1/s，Y=1/(s(s+2))，反变换得 y=(1−e^{−2t})/2。",
      "a_en": "sY+2Y=1/s, Y=1/(s(s+2)), inverse gives y=(1−e^{−2t})/2."
    }
  ],
  "boundary_zh": "反变换常需查表或部分分式；数值反演是不适定问题。",
  "boundary_en": "Inversion usually needs tables or partial fractions; numerical inversion is ill-posed.",
  "feynman_zh": "为什么工程师爱用？因为传递函数、阶跃响应、控制系统全靠这套语言。",
  "feynman_en": "Why engineers love it: transfer functions, step responses and control systems all speak this language.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "控制系统的传递函数就是拉普拉斯域的输入输出比，用来设计滤波器。",
      "scene_en": "A control transfer function is the input/output ratio in Laplace domain, used to design filters.",
      "why_zh": "看懂极点在复平面的位置，就能预判系统响应快慢与振荡。",
      "why_en": "Reading pole locations predicts speed and oscillation of the response.",
      "lens": "engineering"
    }
  ],
  "review_zh": "复习：卷积定理为什么把时域卷积变成频域乘积？",
  "review_en": "Review: why does convolution become multiplication in frequency?",
  "lenses": [
    "engineering",
    "finance"
  ]
},
{
  "id": "power_series_solution",
  "title_zh": "幂级数解",
  "title_en": "Power Series Solutions",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "grad"
  ],
  "diagram": "limit",
  "courseId": "ode",
  "core_zh": "当方程没有初等函数解时，假设解是幂级数 ∑aₙxⁿ，代入后比较系数，得到递推关系。",
  "core_en": "When no elementary solution exists, assume y=∑aₙxⁿ, substitute and match coefficients to get a recurrence.",
  "pro_zh": "在常点附近解解析；递推式由最低次幂开始逐项确定 aₙ，收敛半径由系数比值判断。",
  "pro_en": "Solutions are analytic near ordinary points; the recurrence fixes aₙ successively and the ratio test gives the radius.",
  "analogy_zh": "像用无限位小数逼近一个无理数：每一位都由前一位决定。",
  "analogy_en": "Like approximating an irrational by infinitely many decimals: each digit is determined by the previous ones.",
  "analogyLimit_zh": "奇点附近幂级数可能失效，需要 Frobenius 方法引入 xʳ 型因子。",
  "analogyLimit_en": "Near singular points a plain power series may fail; Frobenius method with xʳ is needed.",
  "derivation_zh": "把 y、y′、y″ 都写成级数，平移指标使同次幂对齐，令各次幂系数为零得递推式。",
  "derivation_en": "Write y, y′, y″ as series, shift indices to align powers, set each coefficient to zero for a recurrence.",
  "examples": [
    {
      "q_zh": "用级数法解 y′=y 并写出前三项。",
      "q_en": "Solve y′=y by series and give the first three terms.",
      "a_zh": "递推 (n+1)a_{n+1}=aₙ，得 y=a₀(1+x+x²/2+⋯)=a₀eˣ。",
      "a_en": "Recurrence (n+1)a_{n+1}=aₙ gives y=a₀(1+x+x²/2+⋯)=a₀eˣ."
    }
  ],
  "boundary_zh": "级数解是局部表示；超出收敛半径不能外推。",
  "boundary_en": "Series solutions are local; do not extrapolate beyond the radius of convergence.",
  "feynman_zh": "为什么有用？因为大量特殊函数（贝塞尔、勒让德）就是这样被定义出来的。",
  "feynman_en": "Why useful? Many special functions (Bessel, Legendre) are defined exactly this way.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "贝塞尔函数来自圆柱坐标下的波动方程级数解，用于波导与热传导。",
      "scene_en": "Bessel functions arise as series solutions of wave equations in cylindrical coordinates, used in waveguides and heat flow.",
      "why_zh": "知道级数来源，才能理解为什么这些函数有特定的正交性。",
      "why_en": "Knowing the series origin explains their orthogonality properties.",
      "lens": "physics"
    }
  ],
  "review_zh": "自问：常点与奇点如何判别？",
  "review_en": "Ask: how do you distinguish ordinary from singular points?",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "predator_prey",
  "title_zh": "捕食者—猎物模型",
  "title_en": "Predator–Prey Model",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad"
  ],
  "diagram": "functionMachine",
  "courseId": "ode",
  "core_zh": "洛特卡—沃尔泰拉方程用两个耦合方程描述猎物与捕食者数量的此消彼长，产生周期振荡。",
  "core_en": "Lotka–Volterra equations use two coupled ODEs to describe prey and predator populations oscillating over time.",
  "pro_zh": "x′=ax−bxy, y′=cxy−dy；存在守恒量 H=cx−d ln x+by−a ln y，轨迹为闭曲线。",
  "pro_en": "x′=ax−bxy, y′=cxy−dy; a conserved H=cx−d ln x+by−a ln y gives closed orbits.",
  "analogy_zh": "像两个互相追赶的种群：猎物多→捕食者增→猎物少→捕食者饿→猎物又多。",
  "analogy_en": "Like two chasing populations: more prey → more predators → fewer prey → starving predators → more prey.",
  "analogyLimit_zh": "模型忽略环境容量与时滞；加入逻辑斯蒂项后闭轨可能变成稳定平衡点。",
  "analogyLimit_en": "It ignores carrying capacity and delays; adding logistic terms can turn cycles into a stable equilibrium.",
  "derivation_zh": "把守恒量沿轨迹求导验证为零；再利用相平面画出闭轨并读出滞后相位关系。",
  "derivation_en": "Differentiate the conserved quantity along trajectories to verify constancy, then sketch closed orbits and phase lag.",
  "examples": [
    {
      "q_zh": "若 a=1,b=0.1,c=0.075,d=1.5，平衡点在何处？",
      "q_en": "With a=1,b=0.1,c=0.075,d=1.5, where is the equilibrium?",
      "a_zh": "非零平衡点 (d/c, a/b)=(20,10)，此外还有绝灭点 (0,0)。",
      "a_en": "Nonzero equilibrium (d/c, a/b)=(20,10), plus the extinction point (0,0)."
    }
  ],
  "boundary_zh": "平衡点的稳定性由线性化给出的是中心，但结构不稳定，微小建模改动就会改变结论。",
  "boundary_en": "Linearization gives a center, but it is structurally fragile — small modeling changes alter the verdict.",
  "feynman_zh": "为什么经典？因为它第一次用微分方程解释了\"为什么自然界会有周期性\"。",
  "feynman_en": "Why classic? It was the first ODE explanation of why nature has cycles.",
  "realWorld": [
    {
      "industry_zh": "生命数学",
      "industry_en": "Life & Health",
      "scene_zh": "生态与流行病模型用耦合方程预测种群周期与干预时机。",
      "scene_en": "Ecological and epidemic models use coupled ODEs to predict cycles and intervention timing.",
      "why_zh": "理解相位滞后，才知道干预应该提前多久而不是事后补救。",
      "why_en": "Understanding phase lag tells you how early to intervene rather than reacting late.",
      "lens": "bio"
    }
  ],
  "review_zh": "自问：捕食者峰值为什么滞后于猎物峰值？",
  "review_en": "Ask: why does the predator peak lag the prey peak?",
  "lenses": [
    "bio",
    "datascience"
  ]
}
  );
})();
