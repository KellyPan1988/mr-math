/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "opt_gradient",
  "title_zh": "梯度下降法",
  "title_en": "Gradient Descent",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "我们要最小化一个函数 f(x)（比如模型的损失）。如果在某点沿着负梯度 −∇f 的方向走一小步，函数值一定下降——梯度指向上升最快的方向，负梯度就是下降最快的方向。梯度下降法就是反复地“看脚下的坡度、朝下迈一步”，像在雾中下山。这一步走多远，由步长（学习率）α 决定。",
  "core_en": "To minimize a function f(x) (e.g. a model's loss), step a little along −∇f: the gradient points in the direction of steepest increase, so −∇f is the steepest descent direction. Gradient descent repeatedly 'checks the local slope and steps downhill', like descending a mountain in fog. How far we step is set by the step size (learning rate) α.",
  "pro_zh": "设 f 可微，∇f(x) 是由所有偏导数组成的向量。更新公式为 x_{k+1} = x_k − α∇f(x_k)。若 ∇f 是 L-Lipschitz 连续（‖∇f(x)−∇f(y)‖ ≤ L‖x−y‖），取步长 0<α<2/L 可保证函数值单调下降，最优常取 α=1/L。收敛速度：对一般凸函数，函数值差距为 O(1/k)；对 μ-强凸且 L-光滑的函数，呈线性收敛 (1−μ/L)^k。",
  "pro_en": "For differentiable f, ∇f(x) is the vector of all partial derivatives. The update is x_{k+1} = x_k − α∇f(x_k). If ∇f is L-Lipschitz (‖∇f(x)−∇f(y)‖ ≤ L‖x−y‖), a step 0<α<2/L guarantees monotone decrease, commonly α=1/L. Convergence: O(1/k) in function value for convex f, and linear (1−μ/L)^k for μ-strongly convex, L-smooth f.",
  "analogy_zh": "像下山：站在山坡上环顾四周，找到最陡的下坡方向，迈一步，停下再环顾、再迈。雾很大时只能看见脚下的局部坡度——这正对应梯度法“只用一阶局部信息”的特点。",
  "analogy_en": "Like descending a hill: look around for the steepest downhill direction, take a step, stop and look again. In thick fog you only see the local slope — exactly gradient descent's 'first-order local information' character.",
  "analogyLimit_zh": "下山类比会失效：数学里的“山”可能有很多个山谷（局部极小）、鞍点和平坦高原；步长太大反而会越过谷底来回震荡甚至发散；而且负梯度只在步长足够小时才保证下降——雾中“最陡”也未必通向全局最低点。",
  "analogyLimit_en": "The hill analogy breaks: the math 'landscape' may have many valleys (local minima), saddles and flat plateaus; too-large steps overshoot and oscillate or diverge; −∇f only ensures descent for a small enough step — and the locally steepest way in fog need not reach the global bottom.",
  "derivation_zh": "在 x 处作一阶泰勒展开：f(x+Δ) ≈ f(x) + ∇f(x)ᵀΔ。想让 f 下降，需要 ∇fᵀΔ < 0；当步长 ‖Δ‖ 固定时，由柯西–施瓦茨不等式，取 Δ 与 −∇f 同向能让内积最负，于是得到最速下降方向 Δ = −α∇f，即更新 x − α∇f。若 ∇f 是 L-Lipschitz，下降引理给出 f(x−α∇f) ≤ f(x) − α(1−αL/2)‖∇f‖²，所以只要 α<2/L 就一定下降，α=1/L 时下降量最大。这就是步长上限的来源。",
  "derivation_en": "First-order Taylor expansion: f(x+Δ) ≈ f(x) + ∇f(x)ᵀΔ. To decrease f we need ∇fᵀΔ<0; for fixed ‖Δ‖, Cauchy–Schwarz says Δ aligned with −∇f makes the inner product most negative, giving the steepest descent direction Δ = −α∇f, i.e. the update x − α∇f. If ∇f is L-Lipschitz, the descent lemma gives f(x−α∇f) ≤ f(x) − α(1−αL/2)‖∇f‖², so α<2/L always descends and α=1/L descends most — the origin of the step-size limit.",
  "examples": [
    {
      "q_zh": "对 f(x)=(x−3)²，从 x₀=0 出发用 α=0.1 走一步，结果是多少？",
      "q_en": "For f(x)=(x−3)² starting at x₀=0 with α=0.1, what is one step?",
      "a_zh": "f′(x)=2(x−3)，∇f(0)=−6，所以 x₁ = 0 − 0.1×(−6) = 0.6，朝极小点 x=3 靠近了一步。",
      "a_en": "f′(x)=2(x−3), ∇f(0)=−6, so x₁ = 0 − 0.1×(−6) = 0.6 — one step toward the minimum x=3."
    },
    {
      "q_zh": "求 f(x,y)=x²+2y² 在 (1,1) 处的梯度，并用 α=0.1 更新。",
      "q_en": "Find the gradient of f(x,y)=x²+2y² at (1,1) and update with α=0.1.",
      "a_zh": "∇f=(2x, 4y)=(2,4)；(x₁,y₁)=(1,1) − 0.1×(2,4) = (0.8, 0.6)，函数值从 3 降到 0.64+0.72=1.36。",
      "a_en": "∇f=(2x, 4y)=(2,4); (x₁,y₁)=(1,1) − 0.1×(2,4) = (0.8, 0.6), reducing f from 3 to 0.64+0.72=1.36."
    }
  ],
  "boundary_zh": "反例与易错点：非凸函数上梯度下降会卡在局部极小或鞍点（如 f(x,y)=x²−y² 在原点梯度为零，却是鞍点）；学习率过大会发散（f(x)=x² 取 α>1 会越走越远）；梯度为零只是驻点，未必是极小；各坐标尺度相差悬殊时路径呈“之”字形震荡，需要预处理或自适应学习率。",
  "boundary_en": "Counterexamples and traps: on nonconvex f it stalls at local minima or saddles (f(x,y)=x²−y² has ∇f=0 at a saddle); too-large α diverges (f=x² with α>1); ∇f=0 is only a stationary point, not necessarily a minimum; wildly different coordinate scales cause zig-zag oscillation, needing preconditioning or adaptive rates.",
  "feynman_zh": "自检：用自己的话说，为什么负梯度是“下降最快”的方向？学习率太大或太小分别会发生什么？梯度为零时一定到达极小值了吗？",
  "feynman_en": "Self-check: in your own words, why is −∇f the fastest descent direction? What happens when the learning rate is too large or too small? Does ∇f=0 always mean we reached a minimum?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "训练神经网络时，把损失函数对权重的梯度算出来，沿负梯度逐步更新网络参数。",
      "scene_en": "Training neural networks: compute the loss gradient w.r.t. weights and update parameters step by step along −∇f.",
      "why_zh": "反向传播能高效算出梯度，梯度下降（及其变体）是让模型“学习”的核心引擎。",
      "why_en": "Backpropagation computes gradients efficiently; gradient descent (and variants) is the engine that makes models 'learn'.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "投资组合优化中，在预算与风险约束下最小化组合方差或跟踪误差，可用梯度型算法求解。",
      "scene_en": "Portfolio optimization minimizes variance or tracking error under budget/risk constraints via gradient-type methods.",
      "why_zh": "梯度法能扩展到成千上万种资产的大规模问题，比枚举或闭式解更实用。",
      "why_en": "Gradient methods scale to thousands of assets, more practical than enumeration or closed forms.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述更新公式 x−α∇f 与负梯度含义；3 天后独立推导最速下降方向与下降引理；7 天后分析凸/强凸下的收敛率以及学习率大小的权衡。",
  "review_en": "Tomorrow restate x−α∇f and the meaning of −∇f; in 3 days derive steepest descent and the descent lemma; in 7 days analyze convex/strongly-convex rates and the learning-rate trade-off.",
  "lenses": [
    "datascience",
    "finance"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "拖动曲线上的 x，观察梯度（切线斜率）如何指引下降：当斜率为负时往右走、为正时往左走，步长 α 控制每一步的长度，逐步逼近 x=2 处的极小值。",
    "prompt_en": "Drag x along the curve and watch how the gradient (tangent slope) guides descent: step right when the slope is negative, left when positive; the step size α sets each stride, converging to the minimum at x=2.",
    "params": {
      "expr": "x*x-4*x+3",
      "xmin": -1,
      "xmax": 5,
      "target": 2
    }
  }
},
{
  "id": "opt_newton",
  "title_zh": "牛顿法与拟牛顿法",
  "title_en": "Newton & Quasi-Newton Methods",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "derivative",
  "core_zh": "梯度下降只看一阶（坡度），牛顿法还看二阶（曲率）。它在当前点用二阶泰勒展开造一个二次函数近似原函数，然后直接跳到这个二次函数的极小点——曲率大的方向步子小，曲率小的方向步子大。正因为它利用了曲率，在极小点附近收敛极快（二次收敛）。",
  "core_en": "Gradient descent sees only first order (slope); Newton's method also sees second order (curvature). It builds a quadratic approximation via a second-order Taylor expansion at the current point, then jumps straight to that quadratic's minimizer — small steps where curvature is high, big steps where it is low. Using curvature gives very fast (quadratic) convergence near the optimum.",
  "pro_zh": "更新公式为 x_{k+1} = x_k − [∇²f(x_k)]⁻¹ ∇f(x_k)，其中 Hessian 矩阵 H=∇²f 必须正定，牛顿方向才是下降方向。在极小点附近具有二次收敛：‖e_{k+1}‖ ≈ C‖e_k‖²（误差每次大致平方）。拟牛顿法（BFGS、DFP、L-BFGS）不显式求 Hessian 或其逆，而是用相邻两步的位移 s_k=x_{k+1}−x_k 与梯度差 y_k=∇f_{k+1}−∇f_k 逐步近似，满足割线条件 B_{k+1}s_k=y_k；BFGS 的秩-2 更新在精确线搜索下保持正定性。",
  "pro_en": "The update is x_{k+1} = x_k − [∇²f(x_k)]⁻¹ ∇f(x_k), where the Hessian H=∇²f must be positive definite for the Newton direction to be a descent direction. Near the optimum convergence is quadratic: ‖e_{k+1}‖ ≈ C‖e_k‖² (error roughly squares each step). Quasi-Newton methods (BFGS, DFP, L-BFGS) avoid forming the Hessian or its inverse, instead approximating it from the step s_k=x_{k+1}−x_k and gradient difference y_k=∇f_{k+1}−∇f_k, enforcing the secant condition B_{k+1}s_k=y_k; BFGS's rank-2 update preserves positive definiteness under exact line search.",
  "analogy_zh": "像带曲率仪的导航：不仅知道坡朝哪边下（梯度），还知道坡面有多弯（曲率），于是能一次跨到谷底；如果地形本身是标准的碗形（二次函数），它一步就到。",
  "analogy_en": "Like navigation with a curvature sensor: it knows not only which way is downhill (gradient) but how bent the slope is (curvature), so it can leap to the bottom in one go; if the terrain is a perfect bowl (a quadratic), one step suffices.",
  "analogyLimit_zh": "类比失效：真实地形不是二次函数，离谷底远时二阶近似很差，步子可能过大而发散，需要阻尼或线搜索；Hessian 不定时（如在鞍点附近）牛顿步甚至会朝上坡走；高维下求逆成本 O(n³)、存储 O(n²)，因此才有拟牛顿法。",
  "analogyLimit_en": "The analogy breaks: real terrain isn't quadratic, so far from the minimum the quadratic model is poor and steps may diverge without damping/line search; an indefinite Hessian (near a saddle) can even send the Newton step uphill; in high dimensions inversion costs O(n³) and storage O(n²), motivating quasi-Newton methods.",
  "derivation_zh": "在 x_k 处对 f 作二阶泰勒展开：q(x)=f(x_k)+∇fᵀ(x−x_k)+½(x−x_k)ᵀH(x−x_k)。令 ∇q=∇f+H(x−x_k)=0，解得 x = x_k − H⁻¹∇f——这正是 q 的极小点（当 H≻0）。二次收敛的证明：把 ∇f(x*)=0 代入并对 ∇f(x_k) 在 x* 处泰勒展开，得 e_{k+1} ≈ ½H⁻¹∇²f(ξ) e_k²，故误差按平方缩小。拟牛顿法从割线条件出发：∇f(x_{k+1})−∇f(x_k) ≈ H·(x_{k+1}−x_k)，即 y_k ≈ B_{k+1}s_k，由此递推近似 Hessian（或其逆），完全不必计算二阶导数。",
  "derivation_en": "Second-order Taylor at x_k: q(x)=f(x_k)+∇fᵀ(x−x_k)+½(x−x_k)ᵀH(x−x_k). Setting ∇q=∇f+H(x−x_k)=0 gives x = x_k − H⁻¹∇f — the minimizer of q (when H≻0). Quadratic convergence: using ∇f(x*)=0 and Taylor-expanding ∇f(x_k) about x* gives e_{k+1} ≈ ½H⁻¹∇²f(ξ) e_k², so the error squares. Quasi-Newton starts from the secant condition ∇f(x_{k+1})−∇f(x_k) ≈ H·(x_{k+1}−x_k), i.e. y_k ≈ B_{k+1}s_k, recursively approximating the Hessian (or its inverse) with no second derivatives at all.",
  "examples": [
    {
      "q_zh": "用牛顿法求 √2（即解 x²−2=0），从 x₀=2 出发迭代两步。",
      "q_en": "Use Newton's method to find √2 (solve x²−2=0) from x₀=2; do two steps.",
      "a_zh": "迭代式 x←x−(x²−2)/(2x)。x₁=2−2/4=1.5；x₂=1.5−0.25/3≈1.4167，已逼近 √2≈1.4142，两步就精确到小数点后两位。",
      "a_en": "Iteration x←x−(x²−2)/(2x). x₁=2−2/4=1.5; x₂=1.5−0.25/3≈1.4167, already near √2≈1.4142 — two correct decimals in two steps."
    },
    {
      "q_zh": "用牛顿法最小化 f(x)=x²−2，从 x₀=2 出发一步到哪？为什么？",
      "q_en": "Minimize f(x)=x²−2 by Newton from x₀=2; where does one step land and why?",
      "a_zh": "∇f=2x，H=2，x₁ = 2 − 4/2 = 0，正好是极小点。因为 f 本身是二次函数，二阶模型完全精确，所以牛顿法一步收敛。",
      "a_en": "∇f=2x, H=2, x₁ = 2 − 4/2 = 0, exactly the minimizer. Since f is quadratic, the second-order model is exact, so Newton converges in one step."
    }
  ],
  "boundary_zh": "反例与易错点：Hessian 在鞍点附近不定（有负特征值），牛顿方向可能指向上坡而非下降；Hessian 奇异时不可逆；离极小点太远时二次模型失真、步子可能越过极小导致发散（需要阻尼牛顿或线搜索）；把“求根的牛顿法 x−f/f′”和“优化的牛顿法 x−H⁻¹∇f”混为一谈也是常见错误。",
  "boundary_en": "Traps: an indefinite Hessian near a saddle can make the Newton direction point uphill; a singular Hessian is not invertible; far from the optimum the quadratic model is inaccurate and steps may overshoot and diverge (needs damped Newton / line search); confusing root-finding Newton x−f/f′ with optimization Newton x−H⁻¹∇f is another common error.",
  "feynman_zh": "自检：牛顿法凭什么“二次收敛”？为什么对二次函数一步就到位？Hessian 不正定时会发生什么？拟牛顿法到底“拟”在哪里？",
  "feynman_en": "Self-check: why is Newton's method quadratically convergent? Why one step for a quadratic? What goes wrong with an indefinite Hessian? What exactly is 'quasi' in quasi-Newton?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "求解非线性方程组、结构平衡方程与电力系统最优潮流，常把问题化为最小化后用牛顿型迭代。",
      "scene_en": "Solving nonlinear equations, structural equilibrium and optimal power flow often reduces to minimization solved by Newton-type iterations.",
      "why_zh": "二阶收敛意味着迭代次数少，对计算昂贵的工程仿真尤其宝贵。",
      "why_en": "Quadratic convergence means few iterations — especially valuable when each engineering simulation is expensive.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "逻辑回归等模型的二阶优化、大规模机器学习训练中的 L-BFGS，都是拟牛顿法的典型应用。",
      "scene_en": "Second-order optimization for logistic regression and L-BFGS in large-scale ML training are classic quasi-Newton uses.",
      "why_zh": "拟牛顿法用梯度历史近似 Hessian，避免显式存储和求逆，使二阶方法可用于高维参数。",
      "why_en": "Quasi-Newton approximates the Hessian from gradient history, avoiding storage/inversion and enabling second-order methods in high dimensions.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述牛顿更新式与二次收敛；3 天后推导二阶泰勒到 H⁻¹∇f 的过程；7 天后讲清 Hessian 失效的情形与 BFGS 割线条件。",
  "review_en": "Tomorrow restate the Newton update and quadratic convergence; in 3 days derive H⁻¹∇f from second-order Taylor; in 7 days explain Hessian failure cases and the BFGS secant condition.",
  "lenses": [
    "engineering",
    "programming"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "观察牛顿迭代 x←x−(x²−2)/(2x) 如何快速逼近 √2：从 x₀=2 出发，在曲线上画切线，切线与 x 轴的交点就是下一个迭代点，两步就接近 1.414。",
    "prompt_en": "Watch Newton's iteration x←x−(x²−2)/(2x) rapidly approach √2: from x₀=2 draw the tangent; its x-axis intercept is the next iterate, near 1.414 after two steps.",
    "params": {
      "expr": "x*x-2",
      "xmin": -3,
      "xmax": 3
    }
  }
},
{
  "id": "opt_kkt",
  "title_zh": "约束优化与 KKT 条件",
  "title_en": "Constrained Optimization & KKT Conditions",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "linearEquation",
  "core_zh": "现实里的优化往往带约束：预算不能超、资源不能为负。KKT 条件把约束“吸收”进目标——等式约束配一个可正可负的拉格朗日乘子 λ，不等式约束配一个非负乘子 μ，并满足“互补松弛”：约束紧（取等号）时乘子可以非零，约束松时乘子必为零。在一个正则的最优点，KKT 是必须满足的一阶条件。",
  "core_en": "Real optimizations carry constraints: budgets cannot be exceeded, resources cannot be negative. KKT conditions absorb constraints into the objective — equality constraints get a free multiplier λ, inequality constraints a nonnegative multiplier μ, with complementary slackness: a tight constraint may have nonzero multiplier, a slack one must have zero. At a regular optimum, KKT is a necessary first-order condition.",
  "pro_zh": "考虑问题 min f(x) s.t. g_i(x) ≤ 0, h_j(x)=0。拉格朗日函数 L(x,λ,μ)=f(x)+Σμ_i g_i(x)+Σλ_j h_j(x)。KKT 条件包含四组：①驻点性 ∇_x L=0；②原始可行 g_i≤0, h_j=0；③对偶可行 μ_i≥0；④互补松弛 μ_i g_i=0。当问题是凸的（f、g_i 凸，h_j 仿射）且满足 Slater 条件时，KKT 不仅是必要条件，也是充分条件。乘子 λ、μ 有“影子价格”的含义：约束右端放宽一单位，最优值改善的量。",
  "pro_en": "Consider min f(x) s.t. g_i(x) ≤ 0, h_j(x)=0. The Lagrangian is L(x,λ,μ)=f(x)+Σμ_i g_i(x)+Σλ_j h_j(x). KKT has four groups: ① stationarity ∇_x L=0; ② primal feasibility g_i≤0, h_j=0; ③ dual feasibility μ_i≥0; ④ complementary slackness μ_i g_i=0. When the problem is convex (f, g_i convex; h_j affine) and Slater's condition holds, KKT is not only necessary but sufficient. Multipliers λ, μ are 'shadow prices': the improvement in optimal value per unit relaxation of the constraint's right side.",
  "analogy_zh": "像在围栏里找最低点：如果最优点不在围栏边上（约束松），那它其实就是无约束的极小点，围栏“不管事”，乘子为零；如果最优点顶在围栏上（约束紧），围栏就“用力顶住”目标继续往外跑的趋势，这个顶力就是正的乘子——互补松弛描述的就是“要么不接触、要么才用力”。",
  "analogy_en": "Like finding the lowest point inside a fence: if the optimum is not on the fence (slack), it's just the unconstrained minimum and the fence 'does nothing' (multiplier zero); if the optimum presses against the fence (tight), the fence 'pushes back' against the objective's outward pull — that push is the positive multiplier. Complementary slackness says 'either no contact, or a force'.",
  "analogyLimit_zh": "围栏类比失效：高维约束面的法向、非光滑的“角点”、多个约束同时活跃时的退化情形，都超出了直观；更关键的是，非凸问题即便满足 KKT 也可能只是驻点而非最优，而且若约束规范（如 LICQ）不成立，连乘子都未必存在。",
  "analogyLimit_en": "The fence analogy breaks: normals of high-dimensional constraint surfaces, nonsmooth corners and degeneracy with several active constraints defy intuition; more importantly, on nonconvex problems satisfying KKT may still be only a stationary point, and if a constraint qualification (e.g. LICQ) fails, multipliers may not even exist.",
  "derivation_zh": "乘子法的核心几何：在最优 x*，目标继续下降的方向都被约束“挡住”了，于是 ∇f(x*) 必须能被约束梯度的线性组合抵消，即 ∇f = −Σμ_i∇g_i − Σλ_j∇h_j，移项就是把 ∇_x L 置零。对不等式约束：若 g_i<0（约束松），稍微移动不会越界，它不产生阻力，故 μ_i=0；若 g_i=0（紧），它要提供非负的“阻挡力”，故 μ_i≥0。两种情形统一写成 μ_i≥0 且 μ_i g_i=0——这就是互补松弛。可行性要求点本身满足原始约束；对偶可行性要求不等式乘子非负。",
  "derivation_en": "The geometric core: at the optimum x*, every descent direction of the objective is blocked by constraints, so ∇f(x*) must be canceled by a linear combination of constraint gradients: ∇f = −Σμ_i∇g_i − Σλ_j∇h_j; rearranging is ∇_x L=0. For an inequality: if g_i<0 (slack), small moves stay feasible, it exerts no force, so μ_i=0; if g_i=0 (tight), it supplies a nonnegative blocking force, so μ_i≥0. Both cases unify as μ_i≥0 and μ_i g_i=0 — complementary slackness. Primal feasibility requires the point satisfy the original constraints; dual feasibility requires inequality multipliers nonnegative.",
  "examples": [
    {
      "q_zh": "求解 min x² s.t. x ≥ 1，写出 KKT 条件并求最优解。",
      "q_en": "Solve min x² s.t. x ≥ 1; write the KKT conditions and find the optimum.",
      "a_zh": "把约束写成 1−x ≤ 0，L = x² + μ(1−x)。驻点：2x−μ=0；可行：1−x≤0, μ≥0；互补：μ(1−x)=0。若 x>1 则 μ=0 ⇒ x=0 矛盾，故必有 x=1，此时 μ=2。最优解 x*=1，乘子 μ*=2。",
      "a_en": "Write the constraint as 1−x ≤ 0; L = x² + μ(1−x). Stationarity: 2x−μ=0; feasibility: 1−x≤0, μ≥0; complementary: μ(1−x)=0. If x>1 then μ=0 ⇒ x=0, contradiction, so x=1 and μ=2. Optimum x*=1 with multiplier μ*=2."
    },
    {
      "q_zh": "求 min (x−1)²+(y−2)² s.t. x+y=1 的驻点，写出拉格朗日函数。",
      "q_en": "Find the stationary point of min (x−1)²+(y−2)² s.t. x+y=1; write the Lagrangian.",
      "a_zh": "L=(x−1)²+(y−2)²+λ(x+y−1)。由 ∂L/∂x=2(x−1)+λ=0 得 x=1−λ/2；∂L/∂y=2(y−2)+λ=0 得 y=2−λ/2；代入约束 x+y=1 得 3−λ=1，故 λ=2，x=0，y=1。",
      "a_en": "L=(x−1)²+(y−2)²+λ(x+y−1). ∂L/∂x=2(x−1)+λ=0 ⇒ x=1−λ/2; ∂L/∂y=2(y−2)+λ=0 ⇒ y=2−λ/2; substituting x+y=1 gives 3−λ=1, hence λ=2, x=0, y=1."
    }
  ],
  "boundary_zh": "反例与易错点：非凸问题中满足 KKT 的点可能是极大点或鞍点（KKT 只是必要非充分）；约束规范失效（如梯度相关）时乘子可能不存在；互补松弛易写成“g_i<0 才有 μ_i=0”却忽略 g_i=0 时也可 μ_i=0（退化活跃）；把不等式乘子符号写反（约定 g≤0 时应 μ≥0）会得到错误结论。",
  "boundary_en": "Traps: in nonconvex problems a KKT point can be a maximum or saddle (KKT only necessary); when a constraint qualification fails, multipliers may not exist; complementary slackness is often misstated as 'μ_i=0 only if g_i<0' while μ_i=0 with g_i=0 (degenerate active) is allowed; flipping the inequality-multiplier sign (μ≥0 for g≤0) gives wrong answers.",
  "feynman_zh": "自检：为什么不等式约束的乘子必须非负？互补松弛 μ_i g_i=0 到底在表达什么？KKT 在什么条件下才从“必要”升级为“充分”？",
  "feynman_en": "Self-check: why must an inequality multiplier be nonnegative? What does μ_i g_i=0 really express? Under what conditions does KKT upgrade from necessary to sufficient?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "投资组合在最优化权重时带约束：权重之和为 1、禁止卖空（权重≥0）、单一资产上限。",
      "scene_en": "Portfolio optimization imposes constraints: weights sum to 1, no short-selling (weights ≥0), per-asset caps.",
      "why_zh": "KKT 乘子正是这些约束的影子价格，告诉分析师“放松某个上限能多赚多少”。",
      "why_en": "KKT multipliers are the shadow prices, telling analysts 'how much more return a relaxed cap would buy'.",
      "lens": "finance"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构或资源分配在满足强度、安全、预算等约束下最小化用料或成本。",
      "scene_en": "Structures and resource allocation minimize material/cost subject to strength, safety and budget constraints.",
      "why_zh": "把物理限制写成 g_i≤0 后用 KKT 求最优设计，乘子反映哪项约束最“卡脖子”。",
      "why_en": "Writing physical limits as g_i≤0 lets KKT find the optimal design; multipliers reveal which constraint is the real bottleneck.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述 KKT 四组条件；3 天后独立写出一个不等式约束问题的 KKT 并求解；7 天后解释互补松弛的几何意义与 KKT 充分的附加条件。",
  "review_en": "Tomorrow restate the four KKT groups; in 3 days write and solve KKT for an inequality-constrained problem; in 7 days explain the geometry of complementary slackness and the extra conditions for sufficiency.",
  "lenses": [
    "finance",
    "engineering"
  ]
},
{
  "id": "opt_duality",
  "title_zh": "拉格朗日对偶",
  "title_en": "Lagrangian Duality",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "vector",
  "core_zh": "每一个约束优化问题（原问题）都能配出一个“镜像”问题，叫对偶问题：把约束用乘子揉进目标，先对原变量取极小得到对偶函数，再对乘子取极大。对偶总是给原问题的最优值提供一个下界；在一定条件下两者的最优值相等（强对偶）。把一个难解的原问题换成容易的对偶问题，是对偶最强大的地方。",
  "core_en": "Every constrained optimization (the primal) has a 'mirror' problem called the dual: fold constraints into the objective with multipliers, minimize over the original variables to get the dual function, then maximize over the multipliers. The dual always gives a lower bound on the primal optimum; under conditions the two optima coincide (strong duality). Replacing a hard primal by an easier dual is duality's greatest power.",
  "pro_zh": "对偶函数 d(λ,μ) = inf_x L(x,λ,μ) = inf_x [f(x)+Σμ_i g_i(x)+Σλ_j h_j(x)]，其中要求 μ_i≥0。对偶问题为 max_{μ≥0,λ} d(λ,μ)。性质：①d 是凹函数（每个 x 对应的 L 是乘子的仿射函数，仿射函数的下确界仍是凹函数）；②弱对偶恒成立 d*≤p*；③若原问题是凸的且存在严格可行点（Slater 条件：∃x 使 g_i(x)<0），则强对偶成立 d*=p*。对偶变量是影子价格；KKT 的驻点条件把原始与对偶最优解连在一起。",
  "pro_en": "The dual function d(λ,μ) = inf_x L(x,λ,μ) = inf_x [f(x)+Σμ_i g_i(x)+Σλ_j h_j(x)], with μ_i≥0. The dual problem is max_{μ≥0,λ} d(λ,μ). Properties: ① d is concave (each L(x,·) is affine in the multipliers, and the pointwise infimum of affine functions is concave); ② weak duality always holds, d*≤p*; ③ if the primal is convex and a strictly feasible point exists (Slater: ∃x with g_i(x)<0), strong duality holds, d*=p*. Dual variables are shadow prices; the KKT stationarity condition links primal and dual optima.",
  "analogy_zh": "像给同一座山拍“正片”和“底片”：从上面看求得的最高点，和从下面用影子推断出的最低上界，在合适条件下正好重合。弱对偶就像“无论影子怎么摆，它永远在原峰的下方”——给了一个可靠的下界。",
  "analogy_en": "Like shooting a 'positive' and a 'negative' of the same mountain: the peak seen from above and the lowest upper-bound inferred from shadows coincide under the right conditions. Weak duality is like 'no matter how you place the shadow, it stays below the real peak' — a reliable bound.",
  "analogyLimit_zh": "类比失效：对偶不是总“更好求”；非凸问题会有对偶间隙 d*<p*（例如整数规划）；强对偶需要的不仅是凸性，还要约束规范（Slater），缺了严格可行点可能失败；乘子符号约定（g≤0 配 μ≥0）一旦弄反，得到的就是错误的上界而非下界。",
  "analogyLimit_en": "The analogy breaks: the dual isn't always easier; nonconvex problems have a duality gap d*<p* (e.g. integer programs); strong duality needs not just convexity but a constraint qualification (Slater) — without a strictly feasible point it can fail; flip the sign convention (μ≥0 for g≤0) and you get a wrong bound.",
  "derivation_zh": "弱对偶的证明：对任意原可行 x 与任意 μ≥0、λ，有 Σμ_i g_i(x) ≤ 0、Σλ_j h_j(x)=0，故 L(x,λ,μ)=f(x)+Σμ_i g_i+Σλ_j h_j ≤ f(x)。于是 d(λ,μ)=inf_x L ≤ L(x,λ,μ) ≤ f(x)。这对所有原可行 x 都成立，对 x 取下确界便得 d(λ,μ) ≤ p*，再对乘子取上确界即得 d*≤p*——任意对偶可行点都给出原问题最优值的下界。强对偶一则靠凸性+Slater 下的分离定理（或 Fenchel 共轭对偶）：凸函数与其共轭构成鞍点，使 inf sup = sup inf。",
  "derivation_en": "Proof of weak duality: for any primal-feasible x and any μ≥0, λ, we have Σμ_i g_i(x) ≤ 0 and Σλ_j h_j(x)=0, so L(x,λ,μ)=f(x)+Σμ_i g_i+Σλ_j h_j ≤ f(x). Hence d(λ,μ)=inf_x L ≤ L(x,λ,μ) ≤ f(x) for every feasible x; taking the infimum over x gives d(λ,μ) ≤ p*, and the supremum over multipliers gives d*≤p* — any dual-feasible point is a lower bound. Strong duality follows from separation (or Fenchel conjugate duality) under convexity + Slater: a saddle point makes inf sup = sup inf.",
  "examples": [
    {
      "q_zh": "原问题 min x² s.t. x ≥ 1，写出对偶问题并求解，验证强对偶。",
      "q_en": "For the primal min x² s.t. x ≥ 1, write and solve the dual, verifying strong duality.",
      "a_zh": "约束写作 1−x≤0，L=x²+μ(1−x), μ≥0。对偶函数 d(μ)=inf_x [x²−μx+μ]，在 x=μ/2 取极小，d(μ)=μ−μ²/4。对偶问题 max_{μ≥0} μ−μ²/4，在 μ=2 处最大值为 1。原问题最优在 x=1，值也为 1，故 d*=p*=1，强对偶成立。",
      "a_en": "Constraint 1−x≤0; L=x²+μ(1−x), μ≥0. Dual function d(μ)=inf_x [x²−μx+μ], minimized at x=μ/2 giving d(μ)=μ−μ²/4. Dual max_{μ≥0} μ−μ²/4 peaks at μ=2 with value 1. The primal optimum is x=1, value 1, so d*=p*=1 and strong duality holds."
    },
    {
      "q_zh": "弱对偶在算法里有什么实际用途？",
      "q_en": "What is weak duality practically useful for in algorithms?",
      "a_zh": "任意对偶可行点都给出原问题最优值的下界（对最小化），于是可以构造上下界夹逼，用“对偶间隙 p*−d*”作为迭代算法的停止准则与最优性证书。",
      "a_en": "Any dual-feasible point gives a lower bound on the primal optimum (for minimization), so upper and lower bounds can be bracketed and the duality gap p*−d* used as a stopping criterion and optimality certificate for iterative algorithms."
    }
  ],
  "boundary_zh": "反例与易错点：非凸或整数问题常有对偶间隙 d*<p*，此时对偶只能给界而不是精确解；Slater 条件不满足（可行域无内点）时强对偶可能失效；把 inf 与 sup 的顺序弄反会得到另一个（通常更松的）问题；对偶函数 d 是凹的，但“最大化凹函数”仍是凸优化问题，不要误记为非凸。",
  "boundary_en": "Traps: nonconvex/integer problems often have a duality gap d*<p*, where the dual gives only a bound; strong duality can fail when Slater's condition fails (no interior); swapping inf and sup yields a different, usually looser problem; the dual function d is concave, but 'maximizing a concave function' is still a convex optimization problem — don't mislabel it nonconvex.",
  "feynman_zh": "自检：对偶为什么给的是原问题的“下界”？弱对偶和强对偶的本质区别在哪？Slater 条件到底在担保什么？",
  "feynman_en": "Self-check: why does the dual give a 'lower bound' on the primal? What is the essential difference between weak and strong duality? What does Slater's condition guarantee?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "带风险约束的大规模资产配置中，对偶变量给出风险限额的影子价格，并支持把问题按资产或情景分解求解。",
      "scene_en": "In large-scale asset allocation with risk limits, dual variables give shadow prices of risk constraints and enable decomposition by asset or scenario.",
      "why_zh": "对偶把全局约束“定价”成每个子问题都能用的价格信号，使求解可扩展。",
      "why_en": "Duality 'prices' global constraints into signals every subproblem can use, making the solve scalable.",
      "lens": "finance"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "支持向量机（SVM）的对偶形式把样本变成内积，从而可用核技巧；LASSO 的对偶用于设计高效的坐标下降算法。",
      "scene_en": "The dual of SVM turns data into inner products, enabling the kernel trick; the dual of LASSO underlies efficient coordinate-descent algorithms.",
      "why_zh": "对偶形式暴露了问题的结构，让高维甚至无限维特征空间中的求解成为可能。",
      "why_en": "The dual exposes structure, making solving in high- or even infinite-dimensional feature spaces possible.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述对偶函数与弱对偶；3 天后独立证明 d*≤p* 并做 x² 例题；7 天后讲清 Slater 条件与对偶间隙出现的情形。",
  "review_en": "Tomorrow restate the dual function and weak duality; in 3 days prove d*≤p* and do the x² example; in 7 days explain Slater's condition and when duality gaps appear.",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "opt_lp",
  "title_zh": "线性规划与单纯形法",
  "title_en": "Linear Programming & the Simplex Method",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "当目标函数和所有约束都是一次（线性）的时候，这个优化问题叫线性规划。它的可行域是一个多面体（二维时就是多边形），而线性目标的最好值一定出现在多面体的某个顶点（角点）上。单纯形法就是从一个顶点出发，沿着棱走到能让目标更好的相邻顶点，一步一步“爬”到最优顶点——像沿着多面体的骨架找最高点。",
  "core_en": "When the objective and all constraints are linear, the problem is a linear program. Its feasible region is a polyhedron (a polygon in 2D), and a linear objective attains its best value at a vertex (corner). The simplex method starts at a vertex and walks along edges to adjacent vertices that improve the objective, 'climbing' the polyhedron's skeleton to the optimum.",
  "pro_zh": "标准形为 min cᵀx s.t. Ax=b, x≥0（不等式加松弛变量，自由变量拆成两个非负变量之差）。基可行解对应顶点：从 A 中选出 m 个线性无关的列组成基 B，令非基变量为 0，解出 x_B=B⁻¹b≥0。单纯形法用检验数 σ_j = c_j − c_BᵀB⁻¹A_j 判断入基变量（最小化时选 σ_j<0 最大者），用最小比值准则 min{(B⁻¹b)_i / (B⁻¹A_j)_i : (B⁻¹A_j)_i>0} 决定出基变量以保持可行。B⁻¹b 与 c_BᵀB⁻¹ 分别给出当前基本解与对偶价格。",
  "pro_en": "Standard form: min cᵀx s.t. Ax=b, x≥0 (add slacks for inequalities, split free variables into differences of two nonnegatives). A basic feasible solution corresponds to a vertex: choose m linearly independent columns of A as basis B, set nonbasics to 0, solve x_B=B⁻¹b≥0. Simplex uses the reduced cost σ_j = c_j − c_BᵀB⁻¹A_j to pick an entering variable (most negative σ_j for minimization) and the minimum-ratio test min{(B⁻¹b)_i / (B⁻¹A_j)_i : (B⁻¹A_j)_i>0} to pick a leaving variable, preserving feasibility. B⁻¹b and c_BᵀB⁻¹ give the current basic solution and dual prices.",
  "analogy_zh": "像在多面体骨架上爬山：每个顶点是一个“落脚点”，每条棱是一次“换基”操作，检验数告诉你哪条棱是上坡的，最小比值准则告诉你沿这条棱最多能走多远而不会掉出可行域。",
  "analogy_en": "Like climbing on a polyhedron's skeleton: each vertex is a foothold, each edge a 'basis exchange'; the reduced cost tells which edge goes uphill, and the minimum-ratio test tells how far you can walk along it before leaving the feasible region.",
  "analogyLimit_zh": "类比失效：高维多面体无法可视化；退化顶点（某个基变量为 0）会让沿棱“走零距离”而卡住甚至循环，需要 Bland 规则防循环；单纯形法最坏情况是指数复杂度（Klee–Minty 构造），只是实践中通常高效。",
  "analogyLimit_en": "The analogy breaks: high-dimensional polyhedra can't be visualized; a degenerate vertex (a basic variable is 0) can cause zero-length moves and cycling, needing Bland's rule; simplex has exponential worst-case complexity (Klee–Minty) and is merely fast in practice.",
  "derivation_zh": "为什么最优必在顶点：线性函数在可行域上是“平”的，若当前点不是顶点，就能沿着某个不增目标的方向移动直到碰到边界面；反复这么做最终必落在顶点上，故只需搜顶点。单纯形迭代：设当前基 B，目标 z=c_BᵀB⁻¹b；把任一非基变量 x_j 增加 t，则 x_B = B⁻¹b − B⁻¹A_j·t。要使目标改善，需检验数 σ_j=c_j−c_BᵀB⁻¹A_j<0；为保持 x_B≥0，t 不能超过最小比值 min{(B⁻¹b)_i/(B⁻¹A_j)_i}。取该 t 后某一个基变量降为 0 并离基，换基后重复，目标严格改善，顶点有限故算法终止于最优。",
  "derivation_en": "Why an optimum is at a vertex: a linear function is 'flat' on the region, so from a non-vertex point you can move in some non-increasing direction until you hit a boundary face; repeating lands on a vertex, so only vertices need searching. Simplex iteration: with current basis B, objective z=c_BᵀB⁻¹b; increasing a nonbasic x_j by t gives x_B = B⁻¹b − B⁻¹A_j·t. Improvement requires reduced cost σ_j=c_j−c_BᵀB⁻¹A_j<0; feasibility x_B≥0 caps t at the minimum ratio min{(B⁻¹b)_i/(B⁻¹A_j)_i}. At that t a basic variable hits 0 and leaves; after the exchange the objective strictly improves, and since vertices are finite the algorithm terminates optimally.",
  "examples": [
    {
      "q_zh": "把 max 3x+2y s.t. x+y≤4, x≤2, x,y≥0 化为标准形。",
      "q_en": "Convert max 3x+2y s.t. x+y≤4, x≤2, x,y≥0 to standard form.",
      "a_zh": "给两个 ≤ 约束分别加松弛变量 s₁、s₂：max 3x+2y s.t. x+y+s₁=4, x+s₂=2，且 x,y,s₁,s₂≥0。",
      "a_en": "Add slacks s₁, s₂ to the two ≤ constraints: max 3x+2y s.t. x+y+s₁=4, x+s₂=2, with x,y,s₁,s₂≥0."
    },
    {
      "q_zh": "求 x+y≤4, x≤2, x,y≥0 的可行域顶点，并最大化 3x+2y。",
      "q_en": "Find the vertices of x+y≤4, x≤2, x,y≥0 and maximize 3x+2y.",
      "a_zh": "顶点为 (0,0),(2,0),(2,2),(0,4)；目标值分别是 0,6,10,8，所以最优解 (x,y)=(2,2)，最大值 10。",
      "a_en": "Vertices: (0,0),(2,0),(2,2),(0,4); objective values 0,6,10,8, so the optimum is (x,y)=(2,2) with value 10."
    }
  ],
  "boundary_zh": "反例与易错点：可行域无界时线性规划可能无最优解（目标趋于无穷）；约束矛盾时可行域为空；退化顶点会让单纯形空转甚至循环（用 Bland 最小下标规则避免）；单纯形最坏情况指数时间，理论上内点法才是多项式算法；把“最大化”和“最小化”的检验数符号搞反会走错方向。",
  "boundary_en": "Traps: an unbounded feasible region may have no optimum (objective →∞); inconsistent constraints give an empty region; degenerate vertices cause stalling/cycling (use Bland's rule); simplex is exponential in the worst case — interior-point methods are polynomial; flipping the reduced-cost sign between maximization and minimization sends you the wrong way.",
  "feynman_zh": "自检：为什么最优解一定在顶点取得？松弛变量起什么作用？检验数为负意味着什么？最小比值准则在防止什么？",
  "feynman_en": "Self-check: why is an optimum at a vertex? What do slack variables do? What does a negative reduced cost mean? What does the minimum-ratio test prevent?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "资产配置与无套利定价：在预算、仓位上限等线性约束下最大化预期收益。",
      "scene_en": "Asset allocation and arbitrage pricing maximize expected return under linear budget and position-limit constraints.",
      "why_zh": "线性规划能处理大规模约束，单纯形法与内点法都是成熟高效的求解器。",
      "why_en": "LP handles large constraint sets, with mature efficient simplex and interior-point solvers.",
      "lens": "finance"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "生产计划、运输与供应链调度：在产能与供需约束下最小化成本（运输问题是特殊的 LP）。",
      "scene_en": "Production planning, transportation and supply-chain scheduling minimize cost under capacity and supply-demand constraints (transportation is a special LP).",
      "why_zh": "很多工程资源分配天然是线性的，LP 给出可解释的最优方案与影子价格。",
      "why_en": "Many engineering allocations are naturally linear; LP gives interpretable optimal plans and shadow prices.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述标准形与单纯形思路；3 天后把一个问题化标准形并求顶点；7 天后能说清检验数、最小比值、退化与循环。",
  "review_en": "Tomorrow restate standard form and the simplex idea; in 3 days convert a problem to standard form and find vertices; in 7 days explain reduced costs, minimum-ratio, degeneracy and cycling.",
  "lenses": [
    "finance",
    "engineering"
  ]
},
{
  "id": "opt_integer",
  "title_zh": "整数规划",
  "title_en": "Integer Programming",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "如果变量被要求取整数——尤其是 0-1 表示“选或不选”“开或关”——问题就从线性规划变成了整数规划。它的可行域不再是连续的多面体，而是一堆离散的点，所以不能照搬单纯形。核心思路有两个：分支定界（不断把区域一分为二，用松弛问题的界剪掉没希望的分支）和割平面（加一些线性不等式切掉非整数解，但不切掉任何真正的整数解）。",
  "core_en": "When variables must be integers — especially 0-1 for 'choose or not', 'on or off' — a linear program becomes an integer program. Its feasible region is no longer a continuous polyhedron but a scatter of discrete points, so simplex doesn't directly apply. Two core ideas: branch and bound (repeatedly split the region in two and prune branches using bounds from relaxations) and cutting planes (add linear inequalities that cut off non-integer solutions but no genuine integer solution).",
  "pro_zh": "0-1 规划中 x_i∈{0,1}，用来建模选址、背包、排程等“是/否”决策；混合整数规划 MIP 允许部分变量连续。分支定界：先解掉整数限制的 LP 松弛，对最大化它给出上界；若松弛解已是整数，或该支上界 ≤ 已知最好的整数可行值（下界），就剪枝；否则选一个非整数变量 x_i=v，分成 x_i≤⌊v⌋ 与 x_i≥⌈v⌉ 两支继续。割平面（如 Gomory 割）从松弛最优单纯形表导出有效不等式，逐轮收紧可行域。整数规划一般是 NP-难的，求解靠这些框架加启发式。",
  "pro_en": "In 0-1 programming x_i∈{0,1}, modeling yes/no decisions like facility location, knapsack and scheduling; mixed-integer programs (MIP) let some variables stay continuous. Branch and bound: first solve the LP relaxation (drop integrality), which for maximization gives an upper bound; prune a node if its relaxation is integral or its bound ≤ the best known integer feasible value (lower bound); else pick a fractional x_i=v and branch into x_i≤⌊v⌋ and x_i≥⌈v⌉. Cutting planes (e.g. Gomory cuts) derive valid inequalities from the relaxed simplex tableau, tightening the region each round. Integer programming is generally NP-hard, solved by these frameworks plus heuristics.",
  "analogy_zh": "像在棋盘上找格子而不是在平面上任一点：分支定界像“先把棋盘分成两半，证明某一半的最优也不可能比已知最好格更好，就整半扔掉”；割平面像“用尺子画一条线，划掉一片没有合法格子的区域，却一个合法格子都不碰”。",
  "analogy_en": "Like searching grid squares rather than any point in the plane: branch and bound is 'split the board in two, prove one half cannot beat the best square found, then discard that whole half'; cutting planes are 'draw a line that removes a region with no legal squares while touching none of the legal ones'.",
  "analogyLimit_zh": "类比失效：高维整数点的组合数量爆炸，剪枝未必够快；“大 M”建模（用大常数把约束打开/关掉）取值过大会造成数值病态和很弱的松弛；对称的相同物品会让分支树巨大；把 LP 松弛解简单四舍五入通常既不可行又非最优。",
  "analogyLimit_en": "The analogy breaks: the number of high-dimensional integer combinations explodes and pruning may be too slow; 'big-M' modeling with huge constants causes numerical instability and weak relaxations; symmetric identical items bloat the tree; simply rounding the LP relaxation is usually neither feasible nor optimal.",
  "derivation_zh": "分支定界正确性的关键是“松弛给界”：对最大化，LP 松弛的可行域包含全部整数可行点，故其最优值 ≥ 整数最优值，是上界。分枝把可行域拆成两个子域的并集 x_i≤⌊v⌋ ∪ x_i≥⌈v⌉（v 非整数），任何整数解都落在其中一支，不会丢失。若某支的上界 ≤ 当前最好的整数解值，则该支不可能产生更优整数解，可安全剪枝。Gomory 割的推导：取松弛最终单纯形表中一行 x_Bi + Σ a_ij x_j = b_i（b_i 非整数），把每个系数与右端写成整数部分加非负真分数部分，利用 x_j≥0 且整数可推出 Σ frac(a_ij)x_j ≥ frac(b_i)；当前非整数解违反它，而所有整数解满足它，于是加入该割把它切掉。",
  "derivation_en": "Branch and bound correctness rests on 'relaxation gives a bound': for maximization, the LP relaxation's region contains all integer-feasible points, so its optimum ≥ the integer optimum — an upper bound. Branching splits the region into x_i≤⌊v⌋ ∪ x_i≥⌈v⌉ (v fractional); every integer solution lies in one branch, so none is lost. If a node's upper bound ≤ the best integer value found, no better integer solution can hide there, so pruning is safe. Gomory cut derivation: take a row x_Bi + Σ a_ij x_j = b_i (b_i fractional) of the final relaxed tableau; write each coefficient and the right side as integer part plus nonnegative fractional part; using x_j≥0 and integrality one derives Σ frac(a_ij)x_j ≥ frac(b_i). The current fractional solution violates it while every integer solution satisfies it, so adding the cut removes it.",
  "examples": [
    {
      "q_zh": "0-1 背包：容量 10，物品 A(重6,值10)、B(重4,值7)、C(重5,值8)，选哪些使价值最大？",
      "q_en": "0-1 knapsack: capacity 10, items A(w6,v10), B(w4,v7), C(w5,v8); which to pick for max value?",
      "a_zh": "枚举可行组合：A+B 重10 值17；B+C 重9 值15；A+C 重11 超重不可行；单 A 值10。最优是选 A 和 B，总价值 17。",
      "a_en": "Enumerate feasible sets: A+B weight 10 value 17; B+C weight 9 value 15; A+C weight 11 infeasible; A alone value 10. Optimum is A+B with value 17."
    },
    {
      "q_zh": "分支定界：max 3x+2y s.t. x+y≤2.5, x,y≥0 且为整数，简述求解过程。",
      "q_en": "Branch and bound: max 3x+2y s.t. x+y≤2.5, x,y≥0 integers; sketch the solve.",
      "a_zh": "LP 松弛最优在 (2.5,0)，值 7.5（上界）。x 非整数，分枝 x≤2 与 x≥3；x≥3 不可行，剪去。x≤2 的松弛解 (2,0.5) 值 7，仍非整数，再按 y 分枝：y≤0 得 (2,0) 值 6；y≥1 得 (1,1) 值 5。故最优整数解 (2,0)，值 6。",
      "a_en": "LP relaxation optimum (2.5,0), value 7.5 (upper bound). x fractional, branch x≤2 and x≥3; x≥3 infeasible, pruned. x≤2 relaxation (2,0.5) value 7 still fractional; branch on y: y≤0 gives (2,0) value 6; y≥1 gives (1,1) value 5. Optimum integer solution (2,0), value 6."
    }
  ],
  "boundary_zh": "反例与易错点：把 LP 松弛解四舍五入一般不可行或次优（上例中 2.5 直接取 2 看似可行，但并非普遍成立）；松弛界太弱时分支树爆炸；“大 M”取值过大导致求解器数值困难与弱下界；相同物品的对称性会极大拖慢搜索；最大化的“上界”与最小化方向相反，别把剪枝比较符号弄反。",
  "boundary_en": "Traps: rounding the LP relaxation is generally infeasible or suboptimal (rounding 2.5→2 happens to work above, but not in general); weak relaxations explode the tree; an oversized big-M hurts numerics and weakens bounds; symmetry among identical items massively slows search; for maximization the bound is an upper bound — don't flip the pruning inequality.",
  "feynman_zh": "自检：整数规划为什么比线性规划难？分支定界凭什么能安全“剪枝”而不丢最优解？割平面切掉的是什么、又保证不切掉什么？",
  "feynman_en": "Self-check: why is integer programming harder than LP? Why can branch and bound safely prune without losing the optimum? What do cutting planes remove, and what do they guarantee to keep?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "设施选址、车辆路径、排班排程都用 0-1 或混合整数规划建模，交给求解器（如分支定界框架）求解。",
      "scene_en": "Facility location, vehicle routing and staff scheduling are modeled as 0-1 or mixed-integer programs solved by branch-and-bound solvers.",
      "why_zh": "“开/关”“选/不选”这类决策天然是整数变量，MIP 是最贴合现实的表达。",
      "why_en": "On/off and choose/not-choose decisions are naturally integer variables; MIP fits reality best.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电力系统的机组组合（unit commitment）、生产批量与网络设计，涉及大量开停机与选型决策。",
      "scene_en": "Power-system unit commitment, production lot sizing and network design involve many on/off and selection decisions.",
      "why_zh": "用分支定界与割平面可在可接受时间内给出高质量甚至可证明最优的方案。",
      "why_en": "Branch and bound plus cutting planes deliver high-quality, even provably optimal, plans in reasonable time.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述 0-1 建模与分支定界流程；3 天后完整走一遍分支定界例题；7 天后说明松弛、剪枝、割平面与大 M 的注意事项。",
  "review_en": "Tomorrow restate 0-1 modeling and branch-and-bound; in 3 days work a full branch-and-bound example; in 7 days explain relaxation, pruning, cuts and big-M caveats.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "opt_dynamic",
  "title_zh": "动态规划",
  "title_en": "Dynamic Programming",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "动态规划把一个大问题拆成许多互相重叠的小问题：如果大问题的最优解包含子问题的最优解（最优子结构），就可以从最小的子问题算起，把结果“记下来”，再一步步拼出大问题的答案，从而避免重复计算。它的灵魂是贝尔曼方程：当前最优 = 在所有可选动作中，取“即时收益 + 后续最优值”的最大（或最小）。",
  "core_en": "Dynamic programming breaks a big problem into many overlapping subproblems: if an optimal solution contains optimal solutions to subproblems (optimal substructure), solve the smallest ones first, 'remember' their results, and build up — avoiding recomputation. Its soul is the Bellman equation: current optimum = over all actions, the best of 'immediate reward + optimal future value'.",
  "pro_zh": "三要素：状态 s（完整描述一个子问题）、决策/动作 a、状态转移 s′=T(s,a)。贝尔曼最优化方程 V(s)=max_a { R(s,a)+γV(T(s,a)) }（无限期折扣，γ∈[0,1)）或有限期形式 V_k(s)=max_a { R(s,a)+V_{k+1}(T(s,a)) }。无后效性（马尔可夫性）：未来只取决于当前状态，与如何到达无关。实现方式有自顶向下记忆化搜索和自底向上填表；与分治法的区别正在于“子问题重叠”。",
  "pro_en": "Three ingredients: state s (fully describing a subproblem), decision/action a, and transition s′=T(s,a). The Bellman optimality equation is V(s)=max_a { R(s,a)+γV(T(s,a)) } (infinite-horizon discounted, γ∈[0,1)) or the finite-horizon form V_k(s)=max_a { R(s,a)+V_{k+1}(T(s,a)) }. The Markov property (no aftereffect): the future depends only on the current state, not how you got there. Implement via top-down memoization or bottom-up tabulation; unlike divide-and-conquer, subproblems overlap.",
  "analogy_zh": "像走迷宫时做笔记：每到一个岔路口就把“从这个路口到出口的最短距离”记在墙上，下次再经过直接看笔记，不必重走一遍。贝尔曼方程就是“从这个路口的最优 = 1 + 所有相邻路口里最优的那个”。",
  "analogy_en": "Like taking notes in a maze: at each junction write 'shortest distance from here to the exit' on the wall; next time you pass, just read the note instead of walking again. The Bellman equation is 'best from here = 1 + the best among neighboring junctions'.",
  "analogyLimit_zh": "笔记类比失效：如果“从这里到出口”还取决于你怎么来的（有后效性），单凭当前位置的笔记就不够，必须把历史写进状态；状态定义不当会导致状态数爆炸；而且贪心（每次只挑眼前最近的岔路）并不等于动态规划——DP 会比较所有选择的后果。",
  "analogyLimit_en": "The note analogy breaks: if 'distance from here' depends on how you arrived (aftereffect), a note indexed only by location is insufficient — history must be encoded into the state; poor state design causes state explosion; and greedy (always take the nearest-looking junction) is not DP — DP compares the consequences of all choices.",
  "derivation_zh": "最优性原理（贝尔曼）：最优策略的任意“子策略”也是对应子问题的最优策略；否则用更好的子策略替换它就能改进整体。于是 V(s) 必须满足递推 V(s)=max_a{R(s,a)+γV(T(s,a))}。有限期问题从终值条件 V_N(s) 倒推：V_k(s)=max_a{R(s,a)+V_{k+1}(T(s,a))}，逐层填表。复杂度约为“状态数 × 动作数”：例如 0-1 背包朴素枚举是 2ⁿ，DP 填表是 O(nW)，把指数级降到伪多项式级——这正是“记住重叠子问题”的威力。",
  "derivation_en": "Principle of optimality (Bellman): any sub-policy of an optimal policy is itself optimal for its subproblem; otherwise replacing it with a better one would improve the whole. Hence V(s) must satisfy V(s)=max_a{R(s,a)+γV(T(s,a))}. Finite-horizon problems back-propagate from terminal values V_N(s): V_k(s)=max_a{R(s,a)+V_{k+1}(T(s,a))}, filling tables layer by layer. Complexity is roughly states × actions: e.g. 0-1 knapsack is 2ⁿ by brute force but O(nW) by DP — exponential down to pseudo-polynomial, the power of 'remembering overlapping subproblems'.",
  "examples": [
    {
      "q_zh": "用动态规划算斐波那契：f(n)=f(n−1)+f(n−2)，f(0)=0,f(1)=1，求 f(5)。",
      "q_en": "Compute Fibonacci by DP: f(n)=f(n−1)+f(n−2), f(0)=0,f(1)=1; find f(5).",
      "a_zh": "自底向上填表：f(0)=0, f(1)=1, f(2)=1, f(3)=2, f(4)=3, f(5)=5。每个子问题只算一次，比纯递归的指数次调用高效得多。",
      "a_en": "Bottom-up table: f(0)=0, f(1)=1, f(2)=1, f(3)=2, f(4)=3, f(5)=5. Each subproblem computed once, far cheaper than exponential pure recursion."
    },
    {
      "q_zh": "0-1 背包：容量 5，物品（重,值）=(1,2),(3,4),(4,5)，用 DP 求最大价值。",
      "q_en": "0-1 knapsack: capacity 5, items (weight,value)=(1,2),(3,4),(4,5); find max value by DP.",
      "a_zh": "递推 dp[i][w]=max(dp[i−1][w], dp[i−1][w−w_i]+v_i)。可装组合中，物品1+3 重 1+4=5、值 2+5=7 最优，最大价值为 7。",
      "a_en": "Recurrence dp[i][w]=max(dp[i−1][w], dp[i−1][w−w_i]+v_i). Among feasible sets, items 1+3 weigh 5 and value 7 — the maximum value is 7."
    }
  ],
  "boundary_zh": "反例与易错点：问题不具备最优子结构或有后效性时 DP 失效（状态必须包含影响未来的全部信息）；状态维度选太多会状态爆炸；贪心不等于 DP——0-1 背包用贪心按价值密度排会出错；填表时 0-1 背包要逆序更新容量，否则同一物品被重复拿取（变成完全背包）；边界条件与初始状态写错会全表皆错。",
  "boundary_en": "Traps: DP fails without optimal substructure or with aftereffects (the state must contain all future-relevant info); too many state dimensions cause explosion; greedy ≠ DP — sorting knapsack items by value density is wrong; in 0-1 knapsack update capacity in reverse or an item gets reused (becoming unbounded knapsack); wrong boundary/initial conditions corrupt the whole table.",
  "feynman_zh": "自检：DP 和分治的本质区别是什么？贝尔曼方程在递推什么东西？“无后效性”为什么是 DP 成立的关键？",
  "feynman_en": "Self-check: what is the essential difference between DP and divide-and-conquer? What does the Bellman equation recur on? Why is the Markov property key to DP?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "最短路径（Dijkstra、Floyd–Warshall）、编辑距离、最长公共子序列等经典算法本质都是动态规划。",
      "scene_en": "Shortest paths (Dijkstra, Floyd–Warshall), edit distance and longest common subsequence are all essentially dynamic programming.",
      "why_zh": "把子问题结果缓存复用，把指数级搜索降到多项式级，是算法设计的核心武器。",
      "why_en": "Caching subproblem results turns exponential search into polynomial time — a central algorithm-design weapon.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "期权定价的二叉树/三叉树模型、跨期资产配置与消费—储蓄问题，都按时间分期递推求解。",
      "scene_en": "Binomial/trinomial option pricing and multi-period asset allocation / consumption-savings problems are solved by recursion over time periods.",
      "why_zh": "贝尔曼方程天然适合“今天决策影响明天状态”的序列决策问题。",
      "why_en": "The Bellman equation naturally fits sequential decisions where today's choice shapes tomorrow's state.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 DP 三要素与贝尔曼方程；3 天后独立写出背包 DP 递推并填表；7 天后辨析贪心与 DP、无后效性与状态设计。",
  "review_en": "Tomorrow restate DP's three ingredients and the Bellman equation; in 3 days write and fill a knapsack DP; in 7 days contrast greedy vs DP and discuss Markov property and state design.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "opt_convex_set",
  "title_zh": "凸集与凸函数",
  "title_en": "Convex Sets & Convex Functions",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "凸集是“没有凹坑”的集合：集合里任意两点的连线段（凸组合）整条都在集合内。凸函数是“弦在曲线上方”的函数：f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y)。凸性之所以重要，是因为在凸函数上局部最优就是全局最优、一阶驻点条件就充分、支撑超平面与分离定理让对偶理论特别漂亮——整个优化理论的“好性质”几乎都建立在凸性上。",
  "core_en": "A convex set has 'no dents': the segment between any two of its points (a convex combination) lies entirely inside. A convex function is one whose 'chords lie above the graph': f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y). Convexity matters because on convex functions local optima are global, first-order stationarity is sufficient, and supporting hyperplanes/separation make duality elegant — nearly all 'nice' optimization theory rests on convexity.",
  "pro_zh": "凸集 C：对任意 x,y∈C 与 θ∈[0,1]，有 θx+(1−θ)y∈C。凸函数：定义域为凸集且 f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y)；若 x≠y 时取严格小于则为严格凸。等价判定：f 凸 ⟺ 上境图 epi f={(x,t): t≥f(x)} 是凸集 ⟺ 二阶可微时 Hessian ∇²f ⪰ 0（半正定）；一阶刻画 f(y) ≥ f(x)+∇f(x)ᵀ(y−x)（切平面全局在图像下方）。Jensen 不等式：对凸 f，f(E[X]) ≤ E[f(X)]。凸目标 + 凸可行域构成凸优化，此时 KKT 条件充分。",
  "pro_en": "Convex set C: for any x,y∈C and θ∈[0,1], θx+(1−θ)y∈C. Convex function: convex domain and f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y); strictly convex if the inequality is strict for x≠y. Equivalent tests: f convex ⟺ its epigraph epi f={(x,t): t≥f(x)} is convex ⟺ for twice-differentiable f, Hessian ∇²f ⪰ 0 (positive semidefinite); first-order characterization f(y) ≥ f(x)+∇f(x)ᵀ(y−x) (tangent plane lies globally below the graph). Jensen's inequality: for convex f, f(E[X]) ≤ E[f(X)]. A convex objective plus a convex feasible set is a convex optimization problem, where KKT is sufficient.",
  "analogy_zh": "凸集像一块没有缺口的橡皮泥：任意戳两个点，拉直的线段绝不会跑出这块泥；凸函数像一口向上的碗，任意两点连成的弦总在碗壁上方（碗盛得住水）。非凸函数像马鞍或波浪，弦会穿进曲面下方。",
  "analogy_en": "A convex set is like a lump of clay with no dents: pick any two points and the straight segment never leaves the lump; a convex function is like an upward bowl — the chord between any two points stays above the surface (it holds water). A nonconvex function is like a saddle or waves, where chords cut below the surface.",
  "analogyLimit_zh": "类比失效：“没有凹坑”只是二维直观，高维要用凸组合严格定义；凹函数取负才是凸函数；f(x)=x⁴ 在 x=0 处 Hessian 为零却仍严格凸（半正定就够了）；“局部最优即全局”只对凸函数成立，对像 sin x 这样的非凸函数不成立；凸函数之和仍凸，但乘积不一定凸。",
  "analogyLimit_en": "The analogy breaks: 'no dents' is a 2D intuition — higher dimensions need the convex-combination definition; a concave function becomes convex only after negation; f(x)=x⁴ has Hessian zero at 0 yet is still strictly convex (semidefinite suffices); 'local = global' holds only for convex functions, not for nonconvex ones like sin x; sums of convex functions stay convex but products need not.",
  "derivation_zh": "Jensen 不等式的证明（两点情形即凸性定义）：由 f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y)，对多个点归纳得 f(Σθ_i x_i) ≤ Σθ_i f(x_i)（θ_i≥0, Σθ_i=1）；把 θ_i 看作随机变量的概率即得 f(E[X]) ≤ E[f(X)]。Hessian 判定：考虑一维函数 g(t)=f(x+td)，g″(t)=dᵀ∇²f(x+td)d，若 ∇²f ⪰ 0 则 g″≥0，g 凸，于是 f 沿任意方向凸，即 f 凸。一阶刻画与充分性：由凸性 g(t)≥g(0)+g′(0)t 得 f(y)≥f(x)+∇f(x)ᵀ(y−x)；由此若 ∇f(x)=0，则对任意 y 有 f(y)≥f(x)，故 x 是全局极小——这正是一阶条件对凸函数充分的证明。",
  "derivation_en": "Proof of Jensen: the two-point case is the definition f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y); induction gives f(Σθ_i x_i) ≤ Σθ_i f(x_i) for θ_i≥0, Σθ_i=1; reading θ_i as probabilities yields f(E[X]) ≤ E[f(X)]. Hessian test: consider g(t)=f(x+td); g″(t)=dᵀ∇²f(x+td)d, so ∇²f ⪰ 0 ⇒ g″≥0 ⇒ g convex along every direction ⇒ f convex. First-order characterization and sufficiency: convexity gives g(t)≥g(0)+g′(0)t, i.e. f(y)≥f(x)+∇f(x)ᵀ(y−x); hence if ∇f(x)=0 then f(y)≥f(x) for all y, so x is a global minimum — proving first-order conditions are sufficient for convex functions.",
  "examples": [
    {
      "q_zh": "判断 f(x)=x², e^x, −x² 的凸性，并说明理由。",
      "q_en": "Determine the convexity of f(x)=x², e^x, −x² with reasons.",
      "a_zh": "f″(x)=2>0，故 x² 严格凸；f″(x)=e^x>0，故 e^x 严格凸；f″(x)=−2<0，故 −x² 是凹函数（其相反数 x² 凸）。",
      "a_en": "f″=2>0 so x² is strictly convex; f″=e^x>0 so e^x is strictly convex; f″=−2<0 so −x² is concave (its negative x² is convex)."
    },
    {
      "q_zh": "用 Jensen 不等式比较 f((x+y)/2) 与 (f(x)+f(y))/2（f 凸）。",
      "q_en": "Use Jensen to compare f((x+y)/2) and (f(x)+f(y))/2 for convex f.",
      "a_zh": "取 θ=1/2 得 f((x+y)/2) ≤ (f(x)+f(y))/2。例如 f(x)=x² 时 ((x+y)/2)² ≤ (x²+y²)/2，等价于 (x−y)²≥0，恒成立。",
      "a_en": "With θ=1/2, f((x+y)/2) ≤ (f(x)+f(y))/2. For f(x)=x²: ((x+y)/2)² ≤ (x²+y²)/2 is equivalent to (x−y)²≥0, always true."
    }
  ],
  "boundary_zh": "反例与易错点：凸函数要求定义域也是凸集（否则 Jensen 无从谈起）；半正定 Hessian 只保证凸，正定才严格凸，但反过来 f(x)=x⁴ 严格凸却在零点 Hessian=0；“局部最优即全局”仅在凸情形成立（sin x 有无数局部极值）；max(f,g) 在 f,g 凸时仍凸，但凸函数的乘积一般不凸；仿射函数既凸又凹。",
  "boundary_en": "Traps: a convex function needs a convex domain (else Jensen is meaningless); positive semidefinite Hessian gives convexity, positive definiteness gives strict convexity, yet f=x⁴ is strictly convex with zero Hessian at 0; 'local = global' holds only in convex settings (sin x has many local extrema); max(f,g) is convex when f,g are, but products of convex functions generally aren't; affine functions are both convex and concave.",
  "feynman_zh": "自检：凸集“没有凹坑”严格该怎么定义？为什么凸函数上局部最优就是全局最优？Jensen 不等式 f(E[X])≤E[f(X)] 在说什么？",
  "feynman_en": "Self-check: what is the rigorous definition of a 'dent-free' convex set? Why is a local optimum global for convex functions? What does Jensen's inequality f(E[X])≤E[f(X)] say?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "逻辑回归、支持向量机、LASSO 的损失函数都是凸函数（常再加凸正则项），保证优化不会陷入坏局部解。",
      "scene_en": "The losses of logistic regression, SVM and LASSO are convex (often plus a convex regularizer), guaranteeing no bad local traps.",
      "why_zh": "凸性给出全局最优与唯一性（或凸解集），让大规模训练的结果可靠、可解释。",
      "why_en": "Convexity gives global optimality and uniqueness (or a convex solution set), making large-scale training reliable and interpretable.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "马科维茨均值—方差模型在凸可行域上最小化凸的方差目标，求有效前沿。",
      "scene_en": "Markowitz mean-variance minimizes a convex variance objective over a convex feasible set to trace the efficient frontier.",
      "why_zh": "凸性保证解唯一、可用对偶与二次规划高效求解，风险—收益权衡有良好数学结构。",
      "why_en": "Convexity ensures a unique solution solvable via duality and quadratic programming, with clean risk-return structure.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述凸集/凸函数定义与 Jensen；3 天后用 Hessian 判定凸性并证明 f(E[X])≤E[f(X)]；7 天后讲清“局部即全局”的一阶证明与常见误区。",
  "review_en": "Tomorrow restate convex set/function definitions and Jensen; in 3 days test convexity via Hessian and prove f(E[X])≤E[f(X)]; in 7 days explain the first-order proof of 'local = global' and common pitfalls.",
  "lenses": [
    "datascience",
    "finance"
  ]
},
{
  "id": "opt_stochastic",
  "title_zh": "随机优化与 SGD",
  "title_en": "Stochastic Optimization & SGD",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "probability",
  "core_zh": "当目标是期望形式 f(x)=E_ξ[F(x,ξ)] 时——比如数据量大到无法一次算完所有样本的梯度——随机优化每次只抽一个（或一小批）样本，用它算出的“随机梯度”来更新。随机梯度是真实梯度的无偏但有噪声的估计：单次可能很不准，但平均是对的。SGD 用这点噪声换取巨大的计算效率，小批量在噪声与吞吐之间折中，动量则累积历史方向来加速并压住震荡。",
  "core_en": "When the objective is an expectation f(x)=E_ξ[F(x,ξ)] — e.g. data too large to compute a full gradient — stochastic optimization draws one (or a small batch of) sample(s) and updates with the resulting 'stochastic gradient'. It is an unbiased but noisy estimate of the true gradient: a single draw may be off, but on average it's right. SGD trades this noise for huge computational efficiency; mini-batches balance noise against throughput, and momentum accumulates history to accelerate and damp oscillation.",
  "pro_zh": "SGD 更新 x_{k+1}=x_k−α_k∇F(x_k,ξ_k)，其中 E[∇F(x,ξ)]=∇f(x)（无偏性）。小批量 B 用 (1/|B|)Σ_{i∈B}∇F(x,ξ_i)，把梯度噪声的方差降为约 σ²/|B|。动量法 v_{k+1}=βv_k+α∇f(x_k), x_{k+1}=x_k−v_{k+1}（β≈0.9），Nesterov 动量“先看再跳”；Adam 额外做梯度平方的二阶矩估计，逐参数自适应学习率。收敛性：对凸且 L-光滑的目标，O(1/√k)（非强凸）或 O(1/k)（强凸），通常要求步长递减如 α_k∝1/k；固定步长会在极小附近持续抖动。",
  "pro_en": "SGD update x_{k+1}=x_k−α_k∇F(x_k,ξ_k), with E[∇F(x,ξ)]=∇f(x) (unbiasedness). A mini-batch B uses (1/|B|)Σ_{i∈B}∇F(x,ξ_i), reducing gradient-noise variance to about σ²/|B|. Momentum: v_{k+1}=βv_k+α∇f(x_k), x_{k+1}=x_k−v_{k+1} (β≈0.9), with Nesterov momentum 'look before jumping'; Adam additionally tracks a second moment of squared gradients for per-parameter adaptive rates. Convergence: O(1/√k) for convex L-smooth objectives (or O(1/k) strongly convex), typically with decaying steps α_k∝1/k; a fixed step keeps jittering near the minimum.",
  "analogy_zh": "像蒙着眼睛下山，每次只伸手摸一小块地面判断坡向就迈一步：单次判断可能不准（噪声），但只要整体方向没错，多走几步也能到谷底。小批量就像一次多摸几处再平均，判断更稳但要花更多时间；动量像给身体惯性，避免左右乱晃。",
  "analogy_en": "Like descending a mountain blindfolded, feeling only a small patch of ground each time to guess the slope before stepping: any single guess is noisy, but if the overall direction is right, many steps still reach the valley. A mini-batch is feeling several spots and averaging — steadier but slower; momentum is body inertia that avoids side-to-side wobble.",
  "analogyLimit_zh": "类比失效：无偏不等于低方差——单次随机梯度可能离谱到指向反方向，需要梯度裁剪或 warmup；步长不衰减时会在谷底附近来回跳而无法收敛到点；动量太大（β 过高）会冲过极小值；在非凸的深度网络里，SGD 只能保证收敛到某个驻点，不保证全局最优。",
  "analogyLimit_en": "The analogy breaks: unbiased ≠ low variance — a single stochastic gradient can be wildly wrong and point backward, needing gradient clipping or warmup; without step decay it keeps bouncing near the valley without converging to a point; too much momentum (high β) overshoots; in nonconvex deep nets SGD guarantees only convergence to a stationary point, not a global optimum.",
  "derivation_zh": "无偏性来自期望与梯度可交换：E[∇F(x,ξ)]=∇E[F(x,ξ)]=∇f(x)。方差分析：若单样本梯度方差为 σ²，独立抽 b 个取平均后方差降为 σ²/b——这就是 batch 越大越稳、但每步计算量越大的权衡。收敛证明核心：由 L-光滑性 f(x_{k+1}) ≤ f(x_k) − α⟨∇f(x_k), g_k⟩ + (Lα²/2)‖g_k‖²，其中 g_k=∇F(x_k,ξ_k)。取期望，用 E[g_k]=∇f(x_k) 与 E‖g_k‖²=‖∇f(x_k)‖²+σ²，得 E[f(x_{k+1})] ≤ f(x_k) − α(1−Lα/2)‖∇f‖² + (Lα²/2)σ²；适当选 α_k 并对 k 求和，平均梯度范数随 k 增大趋于 0（“噪声项”由递减步长压制）。动量视角：v 是梯度的指数滑动平均，相当于重球法，放大持续同向的梯度、抵消来回震荡的噪声。",
  "derivation_en": "Unbiasedness comes from exchanging expectation and gradient: E[∇F(x,ξ)]=∇E[F(x,ξ)]=∇f(x). Variance: if a single-sample gradient has variance σ², averaging b independent draws gives σ²/b — the trade-off of steadier but costlier steps. Convergence core: by L-smoothness f(x_{k+1}) ≤ f(x_k) − α⟨∇f(x_k), g_k⟩ + (Lα²/2)‖g_k‖² with g_k=∇F(x_k,ξ_k). Taking expectations and using E[g_k]=∇f(x_k), E‖g_k‖²=‖∇f(x_k)‖²+σ² gives E[f(x_{k+1})] ≤ f(x_k) − α(1−Lα/2)‖∇f‖² + (Lα²/2)σ²; with suitable α_k and summing over k, the average gradient norm tends to 0 as k grows (the noise term is tamed by decaying steps). Momentum view: v is an exponential moving average of gradients (heavy-ball), amplifying persistent directions and canceling oscillating noise.",
  "examples": [
    {
      "q_zh": "为什么说 SGD 的随机梯度是“无偏”的？",
      "q_en": "Why is the SGD stochastic gradient 'unbiased'?",
      "a_zh": "因为 E[∇F(x,ξ)] = ∇E[F(x,ξ)] = ∇f(x)，它的期望恰好等于真实梯度；单次估计有噪声，但平均意义下指向正确的方向。",
      "a_en": "Because E[∇F(x,ξ)] = ∇E[F(x,ξ)] = ∇f(x): its expectation equals the true gradient; a single estimate is noisy, but on average it points the right way."
    },
    {
      "q_zh": "小批量大小从 1 增加到 16，梯度估计的方差如何变化？代价是什么？",
      "q_en": "If the mini-batch grows from 1 to 16, how does the gradient-estimate variance change, and at what cost?",
      "a_zh": "独立同分布假设下方差从约 σ² 降到约 σ²/16（降为 1/16），估计更稳；但每一步要算 16 倍样本，计算量增大——这就是噪声与成本的基本权衡。",
      "a_en": "Under i.i.d. sampling the variance drops from about σ² to about σ²/16 (one sixteenth), steadier estimates; but each step costs 16× the samples — the basic noise-versus-cost trade-off."
    }
  ],
  "boundary_zh": "反例与易错点：固定步长时 SGD 在极小附近因噪声持续抖动、不会精确收敛到最优点（需学习率衰减）；梯度噪声过大时可能发散（需梯度裁剪、warmup）；无偏不代表低方差，单次更新可能严重跑偏；动量过大（β 过高）会冲过极小；非凸网络中只保证到驻点，无全局最优保证；小批量样本若不独立（如按类别排序的数据）会引入偏差。",
  "boundary_en": "Traps: with a fixed step SGD keeps jittering near the minimum and won't converge exactly (needs step decay); large gradient noise can cause divergence (needs clipping/warmup); unbiased ≠ low variance — a single update can stray badly; too much momentum (high β) overshoots; nonconvex nets guarantee only a stationary point, no global optimum; non-i.i.d. batches (e.g. class-sorted data) inject bias.",
  "feynman_zh": "自检：既然随机梯度有噪声，为什么还能优化成功？小批量到底在权衡什么？学习率为什么要随训练衰减？动量在“动”什么？",
  "feynman_en": "Self-check: if the stochastic gradient is noisy, why does optimization still work? What does a mini-batch trade off? Why decay the learning rate? What does momentum 'carry over'?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "训练大规模深度学习模型时用小批量 SGD、动量或 Adam，每次只在一小批数据上算梯度更新参数。",
      "scene_en": "Training large deep-learning models uses mini-batch SGD, momentum or Adam, computing gradients on a small batch each step.",
      "why_zh": "全量梯度在海量数据上不可行；随机估计让每次更新成本可控，并能扩展到分布式训练。",
      "why_en": "Full gradients are infeasible on massive datasets; stochastic estimates keep each update cheap and scale to distributed training.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "在线学习与强化学习中的随机更新：数据一条条流式到达，模型边来边学、即时更新。",
      "scene_en": "Online learning and reinforcement learning use stochastic updates: data streams in one by one and the model learns and updates on the fly.",
      "why_zh": "无法回头重算全部历史，SGD 的“来一个样本更一次”正适合流式与实时场景。",
      "why_en": "Recomputing over all history is impossible; SGD's 'one sample, one update' fits streaming and real-time settings.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 SGD 更新式与无偏性；3 天后推导方差 σ²/b 与收敛式中的噪声项；7 天后讲清步长衰减、动量与噪声—成本权衡。",
  "review_en": "Tomorrow restate the SGD update and unbiasedness; in 3 days derive variance σ²/b and the noise term in the convergence bound; in 7 days explain step decay, momentum and the noise-cost trade-off.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "convex_opt",
  "title_zh": "凸优化",
  "title_en": "Convex Optimization",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "optim",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "凸优化研究“在凸集上最小化凸函数”：凸函数的局部极小就是全局极小，且存在高效可靠的算法（梯度下降、内点法）。它是机器学习、控制、金融配置的共同数学框架。",
  "core_en": "Convex optimization minimizes a convex function over a convex set: a local minimum is automatically global, and efficient reliable algorithms exist (gradient descent, interior point). It's the shared framework of ML, control, and portfolio allocation.",
  "pro_zh": "凸函数：f(tx+(1−t)y)≤tf(x)+(1−t)f(y)；凸集：线段仍在集内。性质：任何局部极小=全局极小；KKT 条件是约束优化的充要条件（凸情形）。",
  "pro_en": "Convex f: f(tx+(1−t)y)≤tf(x)+(1−t)f(y); convex set: segment stays inside. Property: any local min = global min; KKT conditions are necessary AND sufficient (convex case).",
  "analogy_zh": "像一个碗状山谷：无论你从哪下滑，都只会到唯一的碗底（全局最小），不会困在半山腰的小坑——凹坑才有多个局部极小。",
  "analogy_en": "Like a bowl-shaped valley: wherever you slide down, you reach the single bowl bottom (global min), never trapped in a hillside dimple — only non-convex terrain has multiple local minima.",
  "analogyLimit_zh": "碗谷类比失效：凸优化是多维且带约束的，目标可能是“凸但非光滑”（如 L1 正则），且“凸”是严格代数定义（上方图是凸集），类比难穷尽。",
  "analogyLimit_en": "The bowl analogy breaks: convex optimization is multidimensional with constraints, the objective may be convex but nonsmooth (e.g. L1), and 'convex' is a strict algebraic definition (epigraph is a convex set).",
  "derivation_zh": "由凸函数的定义推出：若 x* 是局部极小，则对任何 y，沿线段 f 不超过线性插值，迫使 f(y)≥f(x*)——即全局极小。约束情形由 KKT（梯度+拉格朗日乘子）刻画。",
  "derivation_en": "From convexity: if x* is local min, along any segment f stays below the linear interpolation, forcing f(y)≥f(x*) — hence global min. Constrained case uses KKT (gradient + Lagrange multipliers).",
  "examples": [
    {
      "q_zh": "线性回归的最小二乘是凸优化吗？",
      "q_en": "Is least-squares linear regression convex?",
      "a_zh": "是（目标 ‖Ax−b‖² 是凸二次函数）。",
      "a_en": "Yes (objective ‖Ax−b‖² is a convex quadratic)."
    },
    {
      "q_zh": "为什么凸问题“好解”？",
      "q_en": "Why are convex problems 'easy'?",
      "a_zh": "局部极小即全局，且算法保证收敛到它。",
      "a_en": "Local min = global, and algorithms provably converge to it."
    }
  ],
  "boundary_zh": "反例：非凸问题（如神经网络损失）可能有多个局部极小，无全局保证；凸但非光滑需在次梯度层面操作；约束非凸则 KKT 仅为必要。",
  "boundary_en": "Counterexample: non-convex problems (e.g. NN loss) may have many local minima with no global guarantee; convex but nonsmooth needs subgradients; non-convex constraints make KKT merely necessary.",
  "feynman_zh": "用自己的话说：为什么“凸”让优化变简单？KKT 条件在凸情形为什么强？",
  "feynman_en": "Why does 'convex' make optimization easier? Why are KKT conditions strong in the convex case?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "SVM、Lasso、逻辑回归、矩阵补全都是凸优化。",
      "scene_en": "SVM, Lasso, logistic regression, matrix completion are convex.",
      "why_zh": "凸性保证训练收敛到全局最优，可复现。",
      "why_en": "Convexity guarantees training converges to the global optimum, reproducible.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "均值-方差投资组合、风险最小化都在凸框架内求解。",
      "scene_en": "Mean-variance portfolios and risk minimization are solved in the convex framework.",
      "why_zh": "凸性让“最优配置”可高效可靠算出。",
      "why_en": "Convexity makes 'optimal allocation' efficiently and reliably computable.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述凸函数定义；3 天后说明“局部=全局”；7 天后讲 KKT 在凸情形充要。",
  "review_en": "Re-state the convex-function definition tomorrow; show 'local = global' in 3 days; explain KKT sufficient in convex case in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ]
}
  );
})();
