/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "na_interp",
  "title_zh": "插值法（拉格朗日 / 牛顿）",
  "title_en": "Polynomial Interpolation (Lagrange / Newton)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "已知若干个离散数据点，想构造一条函数曲线恰好穿过所有这些点，从而估计点与点之间的未知值——这就是插值。最直观的画面是把散点「连成线」，但这条线不是随手画的，而是满足严格数学条件的唯一多项式。它回答的问题是：我只在一堆孤立位置知道函数值，中间那些位置怎么办？",
  "core_en": "Given scattered data points, construct a function curve that passes exactly through all of them, to estimate unknown values in between — that is interpolation. The intuitive picture is 'connecting the dots', but the curve is a unique polynomial satisfying strict mathematical conditions. It answers: if I only know f at isolated locations, what about the locations in between?",
  "pro_zh": "给定 n+1 个互异节点 (x_i, y_i)，求次数不超过 n 的多项式 P 使 P(x_i)=y_i。存在唯一性来自范德蒙德矩阵可逆（节点互异时行列式非零）。拉格朗日形式：P(x)=Σ_{i=0}^n y_i L_i(x)，其中基函数 L_i(x)=∏_{j≠i}(x−x_j)/(x_i−x_j)，满足 L_i(x_j)=δ_ij；好处是形式对称、一眼看出插值性。牛顿形式：P(x)=c_0+c_1(x−x_0)+…+c_n∏_{j<n}(x−x_j)，系数 c_k=f[x_0,…,x_k] 为 k 阶差商；好处是增加节点时只需添一项，不必全部重算。",
  "pro_en": "Given n+1 distinct nodes (x_i, y_i), find a polynomial P of degree ≤ n with P(x_i)=y_i. Existence/uniqueness follows from the invertible Vandermonde matrix. Lagrange form: P(x)=Σ y_i L_i(x) with L_i(x)=∏_{j≠i}(x−x_j)/(x_i−x_j), so L_i(x_j)=δ_ij — symmetric and interpolation is obvious. Newton form: P(x)=c_0+c_1(x−x_0)+…+c_n∏_{j<n}(x−x_j), with divided-difference coefficients c_k=f[x_0,…,x_k] — adding a node only appends one term.",
  "analogy_zh": "像在地图上标了几个城市的位置和海拔，要画一条等高线穿过每个标记点：拉格朗日像是给每个点配一个「只在本点亮、在别点熄灭」的探照灯再叠加；牛顿像是边走边修正——先定一个点，再根据新点不断微调已有的估计。",
  "analogy_en": "Like marking cities with elevations on a map and drawing a contour through every mark: Lagrange assigns each point a 'spotlight that is on only there' and sums them; Newton is walking and correcting — fix one point, then keep tweaking the estimate as new points arrive.",
  "analogyLimit_zh": "探照灯/叠加类比会失效：多项式插值不是局部的，移动任意一个数据点会改变整条曲线（牵一发动全身）；而且点越多、次数越高未必越准，等距节点下会出现 Runge 振荡。",
  "analogyLimit_en": "The spotlight analogy breaks: polynomial interpolation is global — moving one data point changes the whole curve; more points (higher degree) is not automatically better, and equally spaced nodes cause Runge oscillations.",
  "derivation_zh": "插值余项（误差公式）是最关键的推导。设 f∈C^{n+1}[a,b]，P_n 为插值多项式，则对任意 x 有 f(x)−P_n(x)=f^{(n+1)}(ξ)/(n+1)! · ∏_{i=0}^n(x−x_i)，ξ 在某个含 x 与所有节点的区间内。推导用罗尔定理：构造辅助函数 g(t)=f(t)−P_n(t)−λ∏(t−x_i)，选 λ 使 g(x)=0。由于 g 在 n+2 个点（x 与 n+1 个节点）取零，反复用罗尔定理 n+1 次，得某 ξ 处 g^{(n+1)}(ξ)=0；而 P_n^{(n+1)}=0、∏(t−x_i) 的 (n+1) 阶导为 (n+1)!，故 0=f^{(n+1)}(ξ)−λ(n+1)!，解出 λ，即得余项。这说明误差由 f 的高阶导数与节点乘积共同决定。牛顿差商则由递推 f[x_i,…,x_k]=(f[x_{i+1},…,x_k]−f[x_i,…,x_{k-1}])/(x_k−x_i) 逐层构造，且可证明 f[x_0,…,x_k]=f^{(k)}(ξ)/k!。",
  "derivation_en": "The interpolation remainder is the key result. If f∈C^{n+1} and P_n interpolates, then f(x)−P_n(x)=f^{(n+1)}(ξ)/(n+1)!·∏(x−x_i). Derivation via Rolle: define g(t)=f(t)−P_n(t)−λ∏(t−x_i) with λ chosen so g(x)=0; g vanishes at n+2 points, so applying Rolle n+1 times gives g^{(n+1)}(ξ)=0; since P_n^{(n+1)}=0 and the product's (n+1)st derivative is (n+1)!, we get λ=f^{(n+1)}(ξ)/(n+1)!. Divided differences are built recursively by f[x_i,…,x_k]=(f[x_{i+1},…,x_k]−f[x_i,…,x_{k-1}])/(x_k−x_i), and f[x_0,…,x_k]=f^{(k)}(ξ)/k!.",
  "examples": [
    {
      "q_zh": "构造过 (0,1)、(1,3)、(2,2) 的二次拉格朗日插值多项式，并求 P(0.5)。",
      "q_en": "Build the quadratic Lagrange polynomial through (0,1),(1,3),(2,2) and evaluate P(0.5).",
      "a_zh": "L0=(x−1)(x−2)/2，L1=−x(x−2)，L2=x(x−1)/2，故 P=1·L0+3·L1+2·L2。代入 x=0.5：L0=0.375，L1=0.75，L2=−0.125，P(0.5)=0.375+2.25−0.25=2.375。",
      "a_en": "L0=(x−1)(x−2)/2, L1=−x(x−2), L2=x(x−1)/2, so P=L0+3L1+2L2. At x=0.5: L0=0.375, L1=0.75, L2=−0.125, giving P(0.5)=2.375."
    },
    {
      "q_zh": "用 [0,1] 上 f(x)=e^x 在节点 0、1 的线性插值估计 e^0.5，估计误差上界。",
      "q_en": "Estimate e^0.5 by linear interpolation of f(x)=e^x on [0,1] at nodes 0,1; bound the error.",
      "a_zh": "线性插值 P(x)=1+(e−1)x，P(0.5)≈1.8591。余项=f''(ξ)/2·x(x−1)，|f''|≤e，|x(x−1)|≤0.25（x=0.5），故误差 ≤ e·0.25/2≈0.34（真值 1.6487，实际误差约 0.21）。",
      "a_en": "P(x)=1+(e−1)x, P(0.5)≈1.8591. Remainder=f''(ξ)/2·x(x−1), |f''|≤e, |x(x−1)|≤0.25 at x=0.5, so error ≤ e·0.25/2≈0.34 (true value 1.6487, actual ≈0.21)."
    },
    {
      "q_zh": "为什么增加等距节点到很高次数，插值反而在端点附近变差？",
      "q_en": "Why does high-degree interpolation on equidistant nodes get worse near endpoints?",
      "a_zh": "因为余项中的 ∏(x−x_i) 在端点附近随 n 急剧增大，等距节点的 Lebesgue 常数指数增长，导致 Runge 现象；改用切比雪夫节点可把振荡压到最小。",
      "a_en": "Because ∏(x−x_i) in the remainder grows sharply near endpoints for equidistant nodes and the Lebesgue constant grows exponentially (Runge phenomenon); Chebyshev nodes suppress it."
    }
  ],
  "boundary_zh": "反例：Runge 现象——f(x)=1/(1+25x²) 在 [−1,1] 上用等距节点插值，节点越多端点振荡越剧烈，甚至发散；节点必须互异（重合使范德蒙德奇异）；高次多项式对数据噪声极敏感（过拟合）；节点区间之外做外推通常很不可靠。",
  "boundary_en": "Counterexample: Runge phenomenon — interpolating f(x)=1/(1+25x²) on [−1,1] with equidistant nodes oscillates wildly near endpoints as n grows; nodes must be distinct (coincidence makes Vandermonde singular); high-degree polynomials amplify noise (overfitting); extrapolation outside the node interval is unreliable.",
  "feynman_zh": "用自己的话说：为什么 n+1 个互异节点能唯一确定一个次数≤n 的多项式？插值余项告诉我们误差主要由哪两样东西决定？它为什么提示「节点不是越多越好」？",
  "feynman_en": "In your own words: why do n+1 distinct nodes uniquely determine a degree-≤n polynomial? What two factors dominate the error in the remainder, and why does it hint that 'more nodes is not always better'?",
  "realWorld": [
    {
      "industry_zh": "工程仿真",
      "industry_en": "Engineering Simulation",
      "scene_zh": "把实验测得的离散应力—应变点插值成连续曲线，供有限元程序查值。",
      "scene_en": "Interpolate discrete measured stress–strain points into a continuous curve for finite-element lookup.",
      "why_zh": "必须在测量点之间估计数值，且要控制端点振荡带来的失真。",
      "why_en": "Values between measurements are needed, and endpoint oscillation must be controlled.",
      "lens": "engineering"
    },
    {
      "industry_zh": "图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "字体轮廓与曲线建模中，用少量控制点生成平滑的曲线形状。",
      "scene_en": "Font outlines and curve modeling use a few control points to generate smooth shapes.",
      "why_zh": "插值是几何造型的基础工具，节点选择决定曲线是否「起包」。",
      "why_en": "Interpolation underpins geometric modeling; node choice decides whether curves bulge unnaturally.",
      "lens": "design"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "用少数几个期限的观测利率插值出整条收益率曲线。",
      "scene_en": "Interpolate a few observed maturities into a full yield curve.",
      "why_zh": "需要在未报价的期限上给出合理的利率，且避免虚假振荡。",
      "why_en": "Reasonable rates at unquoted maturities are needed without spurious oscillation.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述拉格朗日基函数 L_i(x_j)=δ_ij；3 天后手写过三点的二次插值并算一点；7 天后推导插值余项并解释 Runge 现象。",
  "review_en": "Re-state L_i(x_j)=δ_ij tomorrow; hand-build a quadratic through three points in 3 days; derive the remainder and explain Runge phenomenon in 7 days.",
  "lenses": [
    "engineering",
    "design",
    "finance"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "观察蓝色插值多项式如何穿过若干采样点并逼近原函数。拖动/改变节点数量，注意等距节点下次数升高时端点附近的 Runge 振荡——这正说明「节点不是越多越好」。",
    "prompt_en": "Watch the interpolating polynomial pass through sample points and approximate the original function. Change the number of nodes and note the Runge oscillation near the endpoints for equidistant nodes — showing 'more nodes is not always better'.",
    "params": {
      "expr": "x*x*x-2*x+1",
      "xmin": -2,
      "xmax": 2
    }
  }
},
{
  "id": "na_spline",
  "title_zh": "样条插值（分段三次与 B 样条）",
  "title_en": "Spline Interpolation (Cubic & B-splines)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "既然一条高次多项式穿所有点会振荡，那就换个思路：每一小段用低次多项式（通常是三次），只在各自区间内负责，然后在节点处光滑地拼接起来。想象绘图员用一根有弹性的细木条（早期叫样条）压过所有标记点，木条自然弯成既过点了又非常平滑的形状——这就是样条插值的直觉。",
  "core_en": "Rather than one high-degree polynomial that oscillates, use a low-degree polynomial (usually cubic) on each subinterval, then splice them smoothly at the knots. Imagine a draftsman bending a flexible strip (a 'spline') through the marked points — it passes through them and is naturally very smooth. That is the intuition behind spline interpolation.",
  "pro_zh": "三次样条 S 满足：在每个子区间 [x_i,x_{i+1}] 上是三次多项式；在内部节点处 S、S′、S″ 都连续（即整体 C²）；并满足端点边界条件（自然边界 S″(x_0)=S″(x_n)=0，或钳位边界给定 S′）。未知系数共 4n 个，插值条件 n+1 个、内部 C² 连续 3(n−1) 个、边界 2 个，合计 4n，方程组适定。B 样条是样条空间的一组基函数，具有局部支撑（一个基只在少数几个区间非零）与良好数值稳定性；任意样条都可写成 B 样条的线性组合，移动一个控制点只影响附近形状。",
  "pro_en": "A cubic spline S is cubic on each subinterval, has S, S′, S″ continuous at interior knots (overall C²), and satisfies endpoint conditions (natural: S″=0 at both ends, or clamped: given S′). The 4n unknowns are fixed by n+1 interpolation, 3(n−1) continuity, and 2 boundary conditions. B-splines form a basis with local support and good numerical stability; any spline is a linear combination of B-splines, so moving one control point affects only nearby shape.",
  "analogy_zh": "像把一根柔软的尺子按在几个钉子上：尺子在每个钉子之间自然弯曲成近似三次曲线，钉子处平滑过渡（没有折角、曲率也连续）。B 样条的「局部支撑」就像只挪动其中一个钉子，只有它附近的曲线段会变形，远处几乎不动。",
  "analogy_en": "Like pressing a flexible ruler onto several nails: between nails it bends roughly cubically, with smooth transitions (no kink, continuous curvature). B-spline local support means moving one nail deforms only nearby segments, leaving distant parts nearly unchanged.",
  "analogyLimit_zh": "尺子类比有局限：物理尺子 minimises 弯曲能量，而数学样条由 C² 连续与边界条件唯一确定，两者只在自然边界情形巧合一致；此外节点必须单调排列，节点分布不均时形状会受影响，边界条件选错会让端点形态明显不同。",
  "analogyLimit_en": "The ruler analogy is limited: a physical strip minimizes bending energy while a mathematical spline is fixed by C² continuity and boundary conditions, coinciding only for natural boundaries; knots must be ordered, uneven spacing changes shape, and a wrong boundary condition visibly alters the endpoints.",
  "derivation_zh": "推导三对角方程是最核心的环节。令 M_i=S″(x_i) 为未知二阶导数，步长 h_i=x_{i+1}−x_i。因 S″ 在 [x_i,x_{i+1}] 上线性，积分两次可得 S(x) 用 M_i、M_{i+1} 表示的表达式；再要求 S′ 在节点 x_i 处左右连续，整理得三对角方程：h_{i-1}M_{i-1}+2(h_{i-1}+h_i)M_i+h_i M_{i+1}=6[(y_{i+1}−y_i)/h_i − (y_i−y_{i-1})/h_{i-1}]，i=1,…,n−1。加上自然边界 M_0=M_n=0，得到对角占优的三对角线性系统，可用追赶法（Thomas 算法）以 O(n) 求解。求出 M_i 后逐段写出三次多项式即可。",
  "derivation_en": "Deriving the tridiagonal system is central. Let M_i=S″(x_i), h_i=x_{i+1}−x_i. Since S″ is linear on each interval, integrating twice expresses S via M_i, M_{i+1}; imposing continuity of S′ at interior knots gives h_{i-1}M_{i-1}+2(h_{i-1}+h_i)M_i+h_i M_{i+1}=6[(y_{i+1}−y_i)/h_i − (y_i−y_{i-1})/h_{i-1}]. With M_0=M_n=0 (natural), a diagonally dominant tridiagonal system results, solvable in O(n) by the Thomas algorithm; then write each cubic piece.",
  "examples": [
    {
      "q_zh": "对三点 (0,0)、(1,1)、(2,0) 求自然三次样条的中间节点二阶导数 M_1。",
      "q_en": "For points (0,0),(1,1),(2,0), find the middle-knot second derivative M_1 of the natural cubic spline.",
      "a_zh": "步长 h_0=h_1=1，自然边界 M_0=M_2=0。方程 2(1+1)M_1=6[(0−1)/1−(1−0)/1]=6(−2)=−12，故 4M_1=−12，M_1=−3。",
      "a_en": "h_0=h_1=1, natural M_0=M_2=0. The equation 4M_1=6[(0−1)−(1−0)]=−12 gives M_1=−3."
    },
    {
      "q_zh": "为什么说 B 样条是「局部可控」的？",
      "q_en": "Why are B-splines 'locally controllable'?",
      "a_zh": "三次 B 样条的支撑只跨约 4 个节点区间，移动一个控制点只改变它支撑范围内的曲线段，远处不受影响；而全局高次多项式插值改一个点会改变整条曲线。",
      "a_en": "A cubic B-spline has support over only about four knot intervals, so moving one control point changes only nearby curve; a global high-degree polynomial changes everywhere."
    },
    {
      "q_zh": "自然边界与钳位边界有什么区别？",
      "q_en": "Natural vs clamped boundary conditions?",
      "a_zh": "自然边界令端点二阶导为 0（端点最「松弛」）；钳位边界指定端点一阶导（如给定斜率）。两者给出不同的三对角右端项，端点形状不同。",
      "a_en": "Natural sets endpoint second derivatives to 0 (loosest); clamped prescribes endpoint first derivatives. They change the tridiagonal right-hand side and hence endpoint shape."
    }
  ],
  "boundary_zh": "反例：若节点不单调或重复过多，样条方程组可能奇异；高次（>3）全局样条同样可能振荡，工程上三次最常用；自然边界在数据端点有强曲率时会强行压平，导致端点失真，此时应改钳位边界；用截断幂基直接求解_cond_很大，宜用 B 样条基。",
  "boundary_en": "Counterexample: non-monotone or overly repeated knots can make the system singular; high-degree ( >3 ) splines can also oscillate so cubics dominate; natural boundaries flatten endpoints that truly have high curvature — use clamped instead; the truncated-power basis is ill-conditioned, prefer B-splines.",
  "feynman_zh": "用自己的话说：三次样条为什么要 C² 连续而不只是 C¹（折角）连续？三对角方程的未知量为什么选二阶导数 M_i 而不是直接选多项式系数？B 样条「局部支撑」为什么数值上更稳定？",
  "feynman_en": "In your own words: why C² rather than merely C¹ (no kink)? Why choose second derivatives M_i as unknowns instead of raw polynomial coefficients? Why is B-spline local support numerically better?",
  "realWorld": [
    {
      "industry_zh": "工业设计",
      "industry_en": "Industrial Design",
      "scene_zh": "汽车车身、飞机外形与字体轮廓都用 B 样条 / NURBS 描述。",
      "scene_en": "Car bodies, aircraft surfaces and font outlines are described by B-splines / NURBS.",
      "why_zh": "局部可控与 C² 光滑让设计师改一处不破坏整体，且曲面光顺。",
      "why_en": "Local control and C² smoothness let designers edit locally while keeping surfaces fair.",
      "lens": "design"
    },
    {
      "industry_zh": "工程制造",
      "industry_en": "Manufacturing",
      "scene_zh": "数控加工用样条拟合测量点，生成平滑刀具路径。",
      "scene_en": "CNC machining fits measured points with splines to generate smooth tool paths.",
      "why_zh": "分段三次避免高次振荡，保证加工轨迹平滑、无过切。",
      "why_en": "Piecewise cubics avoid high-degree oscillation, keeping paths smooth and gouge-free.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "对带噪声的时间序列做样条平滑，提取趋势。",
      "scene_en": "Spline smoothing extracts trends from noisy time series.",
      "why_zh": "兼顾过点与平滑，比高次多项式拟合更稳健。",
      "why_en": "It balances fitting and smoothness, more robust than high-degree fitting.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述三次样条的 C² 条件与未知量计数 4n；3 天后推一遍三对角方程；7 天后说明 B 样条局部性与自然/钳位边界的区别。",
  "review_en": "Re-state C² conditions and the 4n unknown count tomorrow; re-derive the tridiagonal system in 3 days; explain B-spline locality and natural vs clamped boundaries in 7 days.",
  "lenses": [
    "design",
    "engineering",
    "datascience"
  ]
},
{
  "id": "na_root",
  "title_zh": "非线性方程求根（二分 / 牛顿 / 割线）",
  "title_en": "Root Finding (Bisection / Newton / Secant)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "解方程 f(x)=0，就是找函数图像与 x 轴的交点。大多数非线性方程没有求根公式，只能迭代逼近：二分法靠「夹逼」把根关在越来越窄的区间里；牛顿法沿当前点的切线「跳」向根，通常极快；割线法用两点连线代替切线，省掉求导。直观上，这是三种「逐步逼近交点」的策略。",
  "core_en": "Solving f(x)=0 means finding where the graph crosses the x-axis. Most nonlinear equations have no closed form, so we iterate: bisection traps the root in a shrinking interval; Newton follows the tangent and 'jumps' toward the root, usually very fast; the secant method replaces the tangent by a line through two points, avoiding derivatives. Three strategies for approaching a crossing.",
  "pro_zh": "二分法：若 f 连续且 f(a)f(b)<0，则 (a,b) 内有根；每步取中点 c，保留函数值异号的半区间，k 步后误差 |e_k|≤(b−a)/2^{k+1}，线性收敛（公比 1/2），最稳健。牛顿法：x_{k+1}=x_k−f(x_k)/f′(x_k)，在单根附近二次收敛（误差约按平方缩小），但需要导数且依赖初值。割线法：x_{k+1}=x_k−f(x_k)(x_k−x_{k-1})/(f(x_k)−f(x_{k-1}))，不需导数，超线性收敛阶约 1.618（黄金比）。收敛阶定义：若 |e_{k+1}|≈C|e_k|^p，则 p 为收敛阶。",
  "pro_en": "Bisection: if f continuous with f(a)f(b)<0, a root lies in (a,b); keep the sign-changing half each step; error ≤ (b−a)/2^{k+1}, linear (ratio 1/2), most robust. Newton: x_{k+1}=x_k−f(x_k)/f′(x_k), quadratic convergence near a simple root, needs derivative and good initial guess. Secant: x_{k+1}=x_k−f(x_k)(x_k−x_{k-1})/(f(x_k)−f(x_{k-1})), derivative-free, superlinear order ≈1.618 (golden ratio). Order p means |e_{k+1}|≈C|e_k|^p.",
  "analogy_zh": "像在黑暗里找地上的一枚硬币：二分法是每次把搜索范围对半砍，最慢但绝不会丢；牛顿法像根据脚下地面的坡度判断硬币方向大步跨过去，快但遇到平地（导数为 0）会乱跳；割线法像用刚才两步的位置估计坡度再跨，省了「摸坡度」却略慢一点。",
  "analogy_en": "Like finding a coin on the ground in the dark: bisection halves the search region each time — slowest but never loses it; Newton judges direction from the local slope and strides forward — fast but jumps wildly on flat ground (zero derivative); secant estimates slope from the last two positions — no slope-sensing but slightly slower.",
  "analogyLimit_zh": "类比的边界：二分法要求端点异号，遇到偶重根（曲线在 x 轴上方擦过、f 不变号）直接失效；牛顿法在重根处导数趋于 0，二次收敛降为线性甚至发散，初值不佳会跳到别的根或陷入循环；割线法两步函数值相等时分母为零会「除零」崩溃。",
  "analogyLimit_en": "Limits of the analogy: bisection needs opposite signs and fails for even-multiplicity roots (graph just touches the axis); Newton loses quadratic convergence at multiple roots where the derivative vanishes and may diverge or cycle from a poor start; the secant method divides by zero if two successive values coincide.",
  "derivation_zh": "牛顿法的推导来自局部线性化：在 x_k 处一阶泰勒展开 f(x)≈f(x_k)+f′(x_k)(x−x_k)，令其为零解出 x，即得迭代公式。收敛阶推导：记真根 x*、误差 e_k=x_k−x*，把 f(x_k)、f′(x_k) 在 x* 处展开并代入，可得 e_{k+1}≈[f″(x*)/(2f′(x*))]e_k²——误差平方级缩小，这就是二次收敛；若 f′(x*)=0（重根），该系数失效，收敛降阶。二分法误差由区间长度每次减半直接得出。割线法用差商 (f(x_k)−f(x_{k-1}))/(x_k−x_{k-1}) 代替 f′，可证明其误差满足 e_{k+1}≈C e_k e_{k-1}，导出收敛阶为方程 p²=p+1 的正根 (1+√5)/2≈1.618。",
  "derivation_en": "Newton comes from local linearization: the first-order Taylor expansion f(x)≈f(x_k)+f′(x_k)(x−x_k), set to zero, gives the iteration. For the order, let e_k=x_k−x* and expand f,f′ at x*: e_{k+1}≈[f″(x*)/(2f′(x*))]e_k² — quadratic. If f′(x*)=0 (multiple root) this degrades. Bisection's error halves each step. Secant replaces f′ by a divided difference; its error e_{k+1}≈C e_k e_{k-1} yields order (1+√5)/2≈1.618, the positive root of p²=p+1.",
  "examples": [
    {
      "q_zh": "用牛顿法求 √2（解 x²−2=0），取 x_0=1，算两步。",
      "q_en": "Use Newton to find √2 (x²−2=0), x_0=1, two steps.",
      "a_zh": "迭代式化简为 x_{k+1}=(x_k+2/x_k)/2。x_1=(1+2)/2=1.5；x_2=(1.5+2/1.5)/2=(1.5+1.3333)/2≈1.4167（真值≈1.4142，两步已很准）。",
      "a_en": "Iteration simplifies to x_{k+1}=(x_k+2/x_k)/2. x_1=1.5; x_2≈1.4167 (true ≈1.4142 — two steps already accurate)."
    },
    {
      "q_zh": "用二分法求 x³−x−1=0 在 [1,2] 内的根，做两步。",
      "q_en": "Bisect x³−x−1=0 on [1,2], two steps.",
      "a_zh": "f(1)=−1<0，f(2)=5>0，中点 1.5：f(1.5)=0.875>0，根在 [1,1.5]；中点 1.25：f(1.25)=−0.2969<0，根在 [1.25,1.5]。区间已缩为原来四分之一。",
      "a_en": "f(1)=−1, f(2)=5; midpoint 1.5 gives f=0.875>0 → root in [1,1.5]; midpoint 1.25 gives f=−0.2969<0 → root in [1.25,1.5], a quarter of the original width."
    },
    {
      "q_zh": "同样的 √2 问题，割线法为什么比牛顿法慢一点但不用求导？",
      "q_en": "For the same √2 problem, why is secant slightly slower than Newton but derivative-free?",
      "a_zh": "割线法用两点差商近似 f′(x_k)=2x_k，省去解析导数；但近似带来额外误差，收敛阶 1.618 < 2，所以慢一点。",
      "a_en": "Secant uses a two-point difference quotient to approximate f′(x_k)=2x_k, avoiding the analytic derivative; the approximation costs accuracy, order 1.618 < 2, so it is a bit slower."
    }
  ],
  "boundary_zh": "反例：f(x)=x³−2x+2 从 x_0=0 出发，牛顿迭代在 0 与 1 之间来回跳（陷入 2-循环）不收敛；f(x)=x² 在 x=0 是重根，f′(0)=0，牛顿法收敛降为线性；偶重根如 (x−1)² 不变号，二分法失效；割线法若 f(x_k)=f(x_{k-1}) 则分母为零；导数为 0 或接近 0 会让牛顿步巨大而发散。",
  "boundary_en": "Counterexample: f(x)=x³−2x+2 from x_0=0 makes Newton cycle between 0 and 1; f(x)=x² has a multiple root at 0 with f′(0)=0, degrading Newton to linear; even-multiplicity roots like (x−1)² don't change sign, defeating bisection; secant divides by zero if f(x_k)=f(x_{k-1}); a zero/near-zero derivative causes huge divergent Newton steps.",
  "feynman_zh": "用自己的话说：二分法「稳但慢」、牛顿法「快但险」分别险在哪、稳在哪？收敛阶为 2 到底是什么含义？为什么重根会让牛顿法掉速？",
  "feynman_en": "In your own words: why is bisection 'safe but slow' and Newton 'fast but risky'? What does order 2 really mean, and why do multiple roots slow Newton down?",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "由期权市价反解隐含波动率（Black–Scholes 方程无解析反函数）。",
      "scene_en": "Implied volatility is backed out from market option prices (no closed-form inverse of Black–Scholes).",
      "why_zh": "需要稳健的求根器在定价函数上反解参数，牛顿/二分各有用途。",
      "why_en": "A robust root finder is needed to invert the pricing function; Newton and bisection both have roles.",
      "lens": "finance"
    },
    {
      "industry_zh": "图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "光线追踪中求射线与曲面/隐式曲面的交点（求 f(t)=0）。",
      "scene_en": "Ray tracing finds ray–surface intersections by solving f(t)=0.",
      "why_zh": "每个像素都要多次求根，牛顿法快但需处理不收敛的退化情形。",
      "why_en": "Every pixel needs many root solves; Newton is fast but must handle non-convergent degeneracies.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构非线性平衡方程、电路工作点分析都归结为解非线性方程组。",
      "scene_en": "Nonlinear structural equilibrium and circuit operating-point analysis reduce to nonlinear systems.",
      "why_zh": "求根是整个仿真链条的核心求解步骤。",
      "why_en": "Root finding is the core solver inside the whole simulation pipeline.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述三种方法的迭代公式与收敛阶；3 天后手算两步牛顿和两步二分；7 天后解释 Runge 式的失败案例——重根/不异号/循环怎么破。",
  "review_en": "Re-state the three iterations and their orders tomorrow; hand-compute two Newton and two bisection steps in 3 days; explain failure modes (multiple roots, no sign change, cycling) in 7 days.",
  "lenses": [
    "finance",
    "programming",
    "engineering"
  ],
  "interactive": {
    "type": "functionPlot",
    "prompt_zh": "拖动 x 观察对 f(x)=x²−2 的牛顿迭代 x_{k+1}=(x+2/x)/2 如何逐步逼近 √2≈1.4142；target=0 表示目标是找与 x 轴（y=0）的交点。试试从不同起点出发，看迭代轨迹是收敛还是发散。",
    "prompt_en": "Drag x to watch Newton's iteration x_{k+1}=(x+2/x)/2 on f(x)=x²−2 converge step by step to √2≈1.4142; target=0 means finding the crossing with y=0. Try different starting points to see convergence or divergence.",
    "params": {
      "expr": "x*x-2",
      "xmin": 0,
      "xmax": 2,
      "target": 0
    }
  }
},
{
  "id": "na_quad",
  "title_zh": "数值积分（梯形 / 辛普森 / 高斯求积）",
  "title_en": "Numerical Integration (Trapezoid / Simpson / Gaussian Quadrature)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "integral",
  "core_zh": "定积分本意是曲线下的面积。很多函数没有初等原函数，或者只有离散测量值，无法用牛顿-莱布尼茨公式精确算。数值积分的思想就是把面积切成许多窄条，用简单图形（梯形、抛物线）近似每条的面积再求和；切得越细，结果越准。",
  "core_en": "A definite integral is the area under a curve. Many functions have no elementary antiderivative, or only discrete measurements exist, so the Newton–Leibniz formula cannot be applied exactly. Numerical integration slices the area into thin strips, approximates each by a simple shape (trapezoid, parabola) and sums; finer slices mean better accuracy.",
  "pro_zh": "梯形公式把每小段近似为直线：单区间 T=h/2[f(a)+f(b)]；复合梯形 T_n=h/2[f_0+2Σf_i+f_n]，误差 O(h²)。辛普森公式用抛物线：单区间 S=h/6[f(a)+4f(mid)+f(b)]；复合辛普森 S_n=h/3[f_0+4Σ_奇 f_i+2Σ_偶 f_i+f_n]，误差 O(h⁴)。复合求积把 [a,b] 等分为 n 段，h=(b−a)/n。高斯求积不只固定节点，还把节点和权重都作为未知来优化：n 点高斯公式对次数≤2n−1 的多项式精确，节点取 n 阶 Legendre 多项式的零点，区间 [−1,1] 上两点公式为 ∫≈f(−1/√3)+f(1/√3)，对三次多项式精确。龙贝格积分用 Richardson 外推把低阶结果组合成高阶结果。",
  "pro_en": "The trapezoid rule approximates each strip by a line: T=h/2[f(a)+f(b)], composite T_n=h/2[f_0+2Σf_i+f_n], error O(h²). Simpson uses a parabola: S=h/6[f(a)+4f(mid)+f(b)], composite S_n=h/3[f_0+4Σ_odd f_i+2Σ_even f_i+f_n], error O(h⁴). Composite quadrature divides [a,b] into n strips of width h. Gaussian quadrature optimizes both nodes and weights: an n-point rule is exact for polynomials of degree ≤2n−1, with nodes at roots of the degree-n Legendre polynomial; the two-point rule on [−1,1] is ∫≈f(−1/√3)+f(1/√3), exact for cubics. Romberg integration applies Richardson extrapolation to boost order.",
  "analogy_zh": "像用尺子量一块不规则土地的面积：梯形法是把边界当成一条条直线围成的梯形来算；辛普森法是假设边界是光滑的抛物线弧，更贴合曲线；高斯法则是「聪明地挑几个测量点」——不是均匀量，而是把尺子放在最能代表这块地的位置，用很少几次测量就得到极准的结果。",
  "analogy_en": "Like measuring an irregular plot: the trapezoid rule treats each boundary piece as a straight-edged trapezoid; Simpson assumes smooth parabolic arcs, fitting curves better; Gaussian quadrature 'smartly picks measurement spots' — not equally spaced, but where they best represent the plot, giving high accuracy from very few samples.",
  "analogyLimit_zh": "类比有限：梯形/辛普森的误差估计依赖被积函数有界的高阶导数，函数有奇点或剧烈振荡时会失效；等距节点的高阶牛顿-科茨公式（如 n≥8）会出现负权重，放大舍入误差而不稳定；高斯节点依赖权函数与区间，换区间要变换节点和权重，并非任意点都行。",
  "analogyLimit_en": "The analogy is limited: trapezoid/Simpson error bounds need bounded higher derivatives and fail near singularities or for wild oscillation; high-order equispaced Newton–Cotes rules (n≥8) develop negative weights that amplify roundoff; Gaussian nodes depend on the weight and interval and must be transformed — not arbitrary points.",
  "derivation_zh": "梯形误差来自线性插值余项：在 [a,b] 上用线性函数 p_1 近似 f，f−p_1=f″(ξ)/2·(x−a)(x−b)，积分并利用 ∫(x−a)(x−b)dx=−h³/6，得单区间误差 =−h³/12 f″(ξ)；对 n 个区间求和、取平均，复合梯形误差 ≈−(b−a)h²/12 f″(ξ)，故 O(h²)。辛普森用二次插值，余项含 f^{(4)}，单区间误差 −h⁵/90 f^{(4)}(ξ)，复合后 O(h⁴)。高斯求积的推导是待定系数法：要求公式 Σw_i f(x_i) 对 1,x,…,x^{2n−1} 这 2n 个基函数都精确，得到 2n 个方程解出 n 个节点与 n 个权重；可以证明这些节点正是 n 次正交多项式（Legendre 多项式在 [−1,1] 上）的零点——正交性保证了双精度。",
  "derivation_en": "Trapezoid error comes from linear interpolation: f−p_1=f″(ξ)/2·(x−a)(x−b); integrating with ∫(x−a)(x−b)dx=−h³/6 gives single-interval error −h³/12 f″(ξ), and the composite error −(b−a)h²/12 f″(ξ), i.e. O(h²). Simpson uses quadratic interpolation with remainder in f^{(4)}: single-interval error −h⁵/90 f^{(4)}, composite O(h⁴). Gaussian quadrature uses undetermined coefficients: require Σw_i f(x_i) exact for 1,x,…,x^{2n−1} (2n equations) to solve for n nodes and n weights; these nodes are the roots of the degree-n orthogonal (Legendre) polynomial on [−1,1].",
  "examples": [
    {
      "q_zh": "用复合梯形公式（h=0.5，n=2）算 ∫_0^1 e^x dx。",
      "q_en": "Composite trapezoid (h=0.5, n=2) for ∫_0^1 e^x dx.",
      "a_zh": "T=0.25[e^0+2e^0.5+e^1]=0.25[1+2·1.6487+2.7183]=0.25·7.0157≈1.7539（真值 e−1≈1.7183，误差≈0.0356）。",
      "a_en": "T=0.25[1+2·1.6487+2.7183]≈1.7539 (true e−1≈1.7183, error ≈0.0356)."
    },
    {
      "q_zh": "同样积分用辛普森公式（n=2）算一次。",
      "q_en": "Same integral with Simpson (n=2).",
      "a_zh": "S=(0.5)/3[e^0+4e^0.5+e^1]=(1/6)[1+4·1.6487+2.7183]≈1.7189，几乎与真值 1.7183 一致——体现 O(h⁴) 的高精度。",
      "a_en": "S=(0.5)/3[1+4·1.6487+2.7183]≈1.7189, nearly the true 1.7183 — showing O(h⁴) accuracy."
    },
    {
      "q_zh": "用两点高斯公式算 ∫_{−1}^1 (x²+x+1) dx。",
      "q_en": "Two-point Gaussian rule for ∫_{−1}^1 (x²+x+1) dx.",
      "a_zh": "节点 ±1/√3，权重均为 1：f(−1/√3)+f(1/√3)=(1/3−1/√3+1)+(1/3+1/√3+1)=2/3+2=8/3≈2.6667。真值 ∫(x²+1)dx=2/3+2=8/3，对二次多项式精确。",
      "a_en": "Nodes ±1/√3, weights 1: sum=(1/3−1/√3+1)+(1/3+1/√3+1)=8/3≈2.6667, exactly the true value — exact for quadratics (indeed up to cubics)."
    }
  ],
  "boundary_zh": "反例：∫_0^1 x^{−1/2} dx 在 0 处有无穷导数，梯形/辛普森误差公式失效（收敛变慢），需变量替换或奇异点专门处理；高阶等距牛顿-科茨公式出现负权重，舍入误差被放大；被积函数高频振荡（如 sin(1000x)）时步长不够会严重欠采样，高斯求积也可能失效。",
  "boundary_en": "Counterexample: ∫_0^1 x^{−1/2} dx has unbounded derivative at 0, breaking error formulas (slow convergence) — use substitution or singularity handling; high-order equispaced Newton–Cotes rules get negative weights that amplify roundoff; highly oscillatory integrands (sin(1000x)) are undersampled unless the step is small enough, and Gaussian rules may also fail.",
  "feynman_zh": "用自己的话说：梯形、辛普森、高斯三种公式「精度差」体现在哪一层？为什么复合求积把区间切细就能降误差？高斯公式「最优」到底优化的是什么？",
  "feynman_en": "In your own words: where exactly do trapezoid, Simpson and Gaussian differ in accuracy? Why does refining the mesh reduce error? What does the Gaussian rule actually optimize?",
  "realWorld": [
    {
      "industry_zh": "工程仿真",
      "industry_en": "Engineering Simulation",
      "scene_zh": "有限元法在每个单元上做数值积分，组装刚度矩阵。",
      "scene_en": "Finite elements integrate over each cell to assemble stiffness matrices.",
      "why_zh": "高斯求积用最少的积分点达到高精度，是 FEM 的标准配置。",
      "why_en": "Gaussian quadrature reaches high accuracy with few points — a standard FEM ingredient.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "计算概率密度、量子力学期望值等定积分。",
      "scene_en": "Computing definite integrals of probability densities and quantum expectation values.",
      "why_zh": "解析解少见，可靠的数值积分是定量预测的基础。",
      "why_en": "Analytic solutions are rare, so reliable quadrature underpins quantitative prediction.",
      "lens": "physics"
    },
    {
      "industry_zh": "图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "全局光照中按 BRDF 对半球上的光能做数值积分。",
      "scene_en": "Global illumination numerically integrates light over a hemisphere weighted by the BRDF.",
      "why_zh": "蒙特卡洛/求积决定渲染的真实感与噪声水平。",
      "why_en": "Quadrature/Monte Carlo determines realism and noise in rendering.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后复述梯形、辛普森、复合公式与误差阶；3 天后手算 e^x 的梯形与辛普森近似；7 天后推导梯形余项并解释高斯节点为何是 Legendre 零点。",
  "review_en": "Re-state the trapezoid/Simpson formulas and error orders tomorrow; hand-compute trapezoid and Simpson for e^x in 3 days; derive the trapezoid remainder and explain Legendre roots in 7 days.",
  "lenses": [
    "engineering",
    "physics",
    "design"
  ]
},
{
  "id": "na_ode_num",
  "title_zh": "常微分方程数值解（欧拉 / RK4 / 稳定性）",
  "title_en": "Numerical ODE Solvers (Euler / RK4 / Stability)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "derivative",
  "core_zh": "初值问题 y′=f(t,y)、y(t_0)=y_0 描述了「已知现在的状态和变化规律，预测未来」。只有少数方程能解析求解，其余只能以小步长 h 一步一步往前走。欧拉法沿当前切线走一步，改进欧拉先预测再校正，龙格-库塔 RK4 用四个斜率的加权平均走一步，精度高得多。直观上就是「在向量场里小步追踪一条轨迹」。",
  "core_en": "An initial value problem y′=f(t,y), y(t_0)=y_0 says 'given the present state and the law of change, predict the future'. Few equations solve analytically, so we step forward with small h. Euler steps along the current tangent; improved Euler predicts then corrects; Runge–Kutta RK4 takes a weighted average of four slopes for far better accuracy. Intuitively, tracing a trajectory through a vector field in small steps.",
  "pro_zh": "显式欧拉：y_{n+1}=y_n+h f(t_n,y_n)，局部截断误差 O(h²)、全局误差 O(h)（一阶）。改进欧拉（Heun）：先预测 ỹ_{n+1}=y_n+h f_n，再校正 y_{n+1}=y_n+h/2(f_n+f(t_{n+1},ỹ_{n+1}))，全局 O(h²)。经典四阶龙格-库塔 RK4：k1=f(t_n,y_n)，k2=f(t_n+h/2,y_n+h k1/2)，k3=f(t_n+h/2,y_n+h k2/2)，k4=f(t_n+h,y_n+h k3)，y_{n+1}=y_n+h(k1+2k2+2k3+k4)/6，全局 O(h⁴)。稳定性：对试验方程 y′=λy，显式欧拉的稳定条件是 |1+hλ|≤1（λ<0 时要求 h<2/|λ|）；显式方法稳定域有限，刚性问题（快变与慢变尺度差异极大）需要隐式方法（如后向欧拉、隐式 RK）。",
  "pro_en": "Explicit Euler: y_{n+1}=y_n+h f(t_n,y_n), local error O(h²), global O(h) (first order). Improved Euler (Heun): predict ỹ=y_n+h f_n, then correct y_{n+1}=y_n+h/2(f_n+f(t_{n+1},ỹ)), global O(h²). Classical RK4: k1=f(t_n,y_n), k2=f(t_n+h/2,y_n+h k1/2), k3=f(t_n+h/2,y_n+h k2/2), k4=f(t_n+h,y_n+h k3), y_{n+1}=y_n+h(k1+2k2+2k3+k4)/6, global O(h⁴). Stability: for y′=λy, explicit Euler is stable iff |1+hλ|≤1 (λ<0 needs h<2/|λ|); explicit methods have bounded stability regions, so stiff problems need implicit methods (backward Euler, implicit RK).",
  "analogy_zh": "像在山谷里沿着坡度指示牌下山：欧拉法只看脚下这一点的坡度就迈一步，路弯了就会偏离；改进欧拉先按当前坡度走一步「探路」，再回头用起点和终点的平均坡度正式走；RK4 则在起点、两个中点、终点共四处看坡度，加权平均后迈出更稳更准的一步。",
  "analogy_en": "Like hiking downhill following slope signs: Euler takes a step using only the slope underfoot and drifts on curves; improved Euler takes a probe step, then re-walks using the average slope of start and probe; RK4 looks at four slopes — start, two midpoints, end — and steps with a weighted average, much steadier and more accurate.",
  "analogyLimit_zh": "类比有边界：步长太大时，即使坡度指示正确，欧拉也会跨过谷底来回震荡甚至越震越大（数值不稳定）；「局部误差小」不等于「全局误差小」，误差会逐步累积；高阶方法在解不光滑（如碰撞、间断）时会丧失精度优势，此时应减小步长而不是盲目提高阶数。",
  "analogyLimit_en": "The analogy has limits: with too large a step, even correct slope signs make Euler overshoot the valley and oscillate/grow (instability); small local error does not guarantee small global error since errors accumulate; high-order methods lose their edge on nonsmooth solutions (impacts, discontinuities), where reducing h beats raising order.",
  "derivation_zh": "欧拉法来自泰勒展开：y(t_{n+1})=y(t_n)+h y′(t_n)+h²/2 y″(ξ)，丢掉二阶及以上项，用 f 代替 y′，就得到显式欧拉，局部截断误差 O(h²)，累积 n≈(b−a)/h 步后全局 O(h)。RK4 的推导是「用多个点的斜率组合去匹配泰勒展开」：把 k1…k4 在设计的位置展开，选择权重使组合在 h、h²、h³ 项上与真解的泰勒展开完全一致，消到 h⁴ 局部误差 O(h⁵)，全局 O(h⁴)。稳定性推导用线性化：对 y′=λy 代入显式欧拉得 y_{n+1}=(1+hλ)y_n，若 |1+hλ|>1 则误差每步被放大——这就是为什么刚性方程（λ 很负）要求极小步长，催生了隐式方法。",
  "derivation_en": "Euler comes from Taylor: y(t_{n+1})=y(t_n)+h y′+h²/2 y″(ξ); dropping higher terms gives explicit Euler with local error O(h²) and global O(h) after ~(b−a)/h steps. RK4 is derived by matching Taylor terms with a combination of slopes: expand k1…k4 and choose weights cancelling through h³, giving local O(h⁵), global O(h⁴). Stability comes from linearizing: y′=λy into Euler yields y_{n+1}=(1+hλ)y_n; if |1+hλ|>1 errors grow each step — hence stiff equations (very negative λ) force tiny steps and motivate implicit methods.",
  "examples": [
    {
      "q_zh": "用欧拉法（h=0.1）解 y′=y, y(0)=1，算一步。",
      "q_en": "Euler (h=0.1) for y′=y, y(0)=1, one step.",
      "a_zh": "y_1=y_0+h f(t_0,y_0)=1+0.1·1=1.1（真值 e^0.1≈1.10517，误差约 0.005）。",
      "a_en": "y_1=1+0.1·1=1.1 (true e^0.1≈1.10517, error ≈0.005)."
    },
    {
      "q_zh": "同样问题用改进欧拉算一步。",
      "q_en": "Same problem, one improved-Euler step.",
      "a_zh": "预测 ỹ=1+0.1·1=1.1；校正 y_1=1+0.05[f(0,1)+f(0.1,1.1)]=1+0.05(1+1.1)=1.105（更接近 1.10517）。",
      "a_en": "Predict ỹ=1.1; correct y_1=1+0.05(1+1.1)=1.105 (closer to 1.10517)."
    },
    {
      "q_zh": "对 y′=−100y, y(0)=1，为什么显式欧拉取 h=0.1 会炸？",
      "q_en": "For y′=−100y, y(0)=1, why does explicit Euler with h=0.1 blow up?",
      "a_zh": "λ=−100，稳定需 h<2/100=0.02；h=0.1 时 1+hλ=1−10=−9，|−9|>1，误差每步放大 9 倍：y_1=−9，y_2=81…迅速发散，而真解 e^{−100t} 应衰减。",
      "a_en": "λ=−100 needs h<0.02; with h=0.1, 1+hλ=−9, |−9|>1, errors grow 9× per step: y_1=−9, y_2=81… diverging, while the true e^{−100t} decays — a stiff problem."
    }
  ],
  "boundary_zh": "反例：刚性方程 y′=−1000y 用显式欧拉，步长必须 <0.002 才稳，否则震荡发散，即便解本身很平滑；步长过大会让高阶 RK4 也失稳；局部误差阶与全局误差阶相差 1，别混淆；自适应步长虽能控精度，但遇到刚性仍治标不治本，要用隐式/多尺度方法。",
  "boundary_en": "Counterexample: stiff y′=−1000y forces explicit Euler to use h<0.002 or it oscillates and diverges although the solution is smooth; too-large a step destabilizes even RK4; local order is one higher than global order — don't confuse them; adaptive stepping controls accuracy but not stiffness, which needs implicit/multiscale methods.",
  "feynman_zh": "用自己的话说：一阶、二阶、四阶方法中的「阶」到底衡量什么？为什么解看起来很光滑，显式欧拉还是会发散（稳定性与精度是两回事）？刚性问题的本质困难在哪？",
  "feynman_en": "In your own words: what does the 'order' of a method measure? Why can Euler diverge even when the solution looks smooth (stability vs accuracy)? What is the essential difficulty of stiffness?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构动力学、车辆碰撞的瞬态仿真靠 ODE 求解器推进。",
      "scene_en": "Transient simulation of structural dynamics and crash tests advances via ODE solvers.",
      "why_zh": "稳定性决定仿真是否会「数值爆炸」，精度决定结果可信度。",
      "why_en": "Stability decides whether the simulation blows up; accuracy decides trustworthiness.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "N 体引力、分子动力学用辛积分器长期积分轨道。",
      "scene_en": "N-body gravity and molecular dynamics integrate orbits with symplectic integrators.",
      "why_zh": "长期能量守恒比单步精度更重要，需专门几何积分方法。",
      "why_en": "Long-term energy conservation matters more than single-step accuracy — geometric integrators.",
      "lens": "physics"
    },
    {
      "industry_zh": "生物",
      "industry_en": "Biology",
      "scene_zh": "种群动力学、传染病模型（SIR）用数值方法预测演化。",
      "scene_en": "Population dynamics and epidemic (SIR) models predict evolution numerically.",
      "why_zh": "刚性（快慢过程并存）在化学反应网络中很常见，需隐式求解。",
      "why_en": "Stiffness (coexisting fast/slow processes) is common in reaction networks, needing implicit solvers.",
      "lens": "bio"
    }
  ],
  "review_zh": "1 天后写出欧拉/改进欧拉/RK4 的公式与全局阶；3 天后手算 y′=y 的一步三种方法；7 天后推导稳定性条件 |1+hλ|≤1 并解释刚性。",
  "review_en": "Write the Euler/improved-Euler/RK4 formulas and global orders tomorrow; hand-compute one step for y′=y by all three in 3 days; derive |1+hλ|≤1 and explain stiffness in 7 days.",
  "lenses": [
    "engineering",
    "physics",
    "bio"
  ]
},
{
  "id": "na_eigen",
  "title_zh": "特征值数值计算（幂法 / QR / 瑞利商）",
  "title_en": "Computing Eigenvalues (Power Method / QR / Rayleigh Quotient)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "grad"
  ],
  "diagram": "eigenvector",
  "core_zh": "求 Ax=λx 的特征值与特征向量。理论上解特征多项式 det(A−λI)=0，但高次多项式的根对系数扰动极其敏感，数值上不可靠。实际做法是用迭代：反复用 A 乘一个向量，方向会被「模最大特征值」对应的特征向量吸引（幂法）；想求别的特征值就用反幂法或带位移；一次性求全部则用 QR 分解。直观上，迭代把向量「筛」向最重要的特征方向。",
  "core_en": "Find eigenvalues/vectors of Ax=λx. In theory solve det(A−λI)=0, but roots of high-degree polynomials are extremely sensitive to coefficient perturbations — numerically unreliable. In practice use iteration: repeatedly multiply a vector by A and its direction is attracted to the eigenvector of the largest-modulus eigenvalue (power method); use inverse/shifted iteration for others; use QR to get all at once. Iteration 'sieves' a vector toward dominant eigen-directions.",
  "pro_zh": "幂法：x_{k+1}=Ax_k/‖Ax_k‖，在 |λ_1|>|λ_2| 时收敛到主特征向量，收敛比 |λ_2/λ_1|；配合瑞利商 R(x)=x^T A x/x^T x 估计特征值（在特征向量处恰等于 λ，收敛阶约为特征向量收敛阶的两倍）。反幂法：对 (A−μI)^{-1} 做幂迭代，收敛到离位移 μ 最近的特征值，位移取得好可极快。QR 算法：A_k=Q_k R_k（QR 分解），A_{k+1}=R_k Q_k；因 A_{k+1}=Q_k^T A_k Q_k 与 A_k 相似，特征值不变，反复迭代收敛到上三角（实 Schur 形），对角元即特征值；实用中先化 Hessenberg 形、再加位移加速到 O(n²) 每次迭代。对称矩阵用 Jacobi 或对称 QR。",
  "pro_en": "Power method: x_{k+1}=Ax_k/‖Ax_k‖ converges to the dominant eigenvector when |λ_1|>|λ_2|, at ratio |λ_2/λ_1|; the Rayleigh quotient R(x)=x^TAx/x^Tx estimates the eigenvalue (exact at an eigenvector, converging about twice as fast). Inverse iteration applies the power method to (A−μI)^{-1}, targeting the eigenvalue nearest shift μ. QR algorithm: A_k=Q_kR_k, A_{k+1}=R_kQ_k=Q_k^TA_kQ_k is similar so eigenvalues persist; iteration converges to upper-triangular (real Schur form) with eigenvalues on the diagonal; in practice reduce to Hessenberg form and use shifts for O(n²) per step. Symmetric matrices use Jacobi/symmetric QR.",
  "analogy_zh": "像在一群人里找「最有影响力的人」：幂法就像让每个人反复去认识「最厉害的人」，几轮之后大家的注意力都集中到同一个人（主特征向量）身上，这个人的影响力就是最大特征值。反幂法像把焦点锁定在某个特定人物附近去找次厉害的人；QR 则像一次性把所有人的影响力排名都排出来。",
  "analogy_en": "Like finding the 'most influential person' in a crowd: the power method has everyone repeatedly look toward the most impressive person; after a few rounds attention concentrates on one individual (dominant eigenvector) whose influence is the largest eigenvalue. Inverse iteration zooms near a chosen person to find the next; QR ranks everyone at once.",
  "analogyLimit_zh": "类比失效之处：若有两个同样「厉害」的人（|λ_1|=|λ_2|，如实正交/旋转矩阵），幂法不会收敛到单一方向；矩阵若亏损（不可对角化）收敛会很慢；位移 μ 恰好取到某特征值时 A−μI 奇异、反幂法无法直接求解；QR 对一般稠密矩阵每次 O(n³)，必须结合 Hessenberg 化；复特征值要以 2×2 实块形式处理。",
  "analogyLimit_en": "Where the analogy breaks: if two people are equally impressive (|λ_1|=|λ_2|, e.g. rotation matrices), the power method won't settle on one direction; defective (non-diagonalizable) matrices converge slowly; if the shift μ hits an eigenvalue, A−μI is singular; QR costs O(n³) per step on dense matrices and needs Hessenberg reduction; complex eigenvalues appear as 2×2 real blocks.",
  "derivation_zh": "幂法收敛性推导：把初始向量按特征向量展开 x_0=Σ c_i v_i，则 A^k x_0=Σ c_i λ_i^k v_i=λ_1^k[c_1 v_1+Σ_{i≥2} c_i (λ_i/λ_1)^k v_i]。当 |λ_1|>|λ_2| 且 c_1≠0 时，括号内后项趋于 0，方向收敛到 v_1，收敛速率为 |λ_2/λ_1|^k；瑞利商 R(A^k x_0)→λ_1，误差约 O(|λ_2/λ_1|^{2k})。QR 一步保持特征值的推导：由 A=QR 得 R=Q^T A，于是 A_{k+1}=RQ=Q^T A Q，是相似变换，特征值不变；反复做会逐步把 A 上三角化（对称情形对角化）。反幂法的收敛比是 |λ_近−μ|/|λ_次近−μ|，位移越接近目标特征值，比值越小、越快。",
  "derivation_en": "Power-method convergence: expand x_0=Σ c_i v_i, then A^k x_0=λ_1^k[c_1 v_1+Σ_{i≥2}c_i(λ_i/λ_1)^k v_i]; with |λ_1|>|λ_2|, the tail vanishes and direction → v_1 at rate |λ_2/λ_1|^k; the Rayleigh quotient → λ_1 with error O(|λ_2/λ_1|^{2k}). QR preserves eigenvalues since A=QR ⇒ A_{k+1}=RQ=Q^TAQ (similarity); iteration triangularizes A. Inverse iteration's ratio is |λ_near−μ|/|λ_next−μ| — the closer the shift, the faster.",
  "examples": [
    {
      "q_zh": "对 A=[[2,1],[1,2]]、x_0=(1,0) 做一步幂法并用瑞利商估计特征值。",
      "q_en": "One power step and Rayleigh estimate for A=[[2,1],[1,2]], x_0=(1,0).",
      "a_zh": "Ax_0=(2,1)，归一化得 x_1=(2,1)/√5≈(0.894,0.447)。用未归一向量估计：R=(2,1)·A(2,1)/( (2,1)·(2,1) )=(2,1)·(5,4)/5=14/5=2.8。真特征值为 3 和 1，2.8 已接近主特征值 3。",
      "a_en": "Ax_0=(2,1), normalized x_1≈(0.894,0.447). Rayleigh: R=(2,1)·(5,4)/5=14/5=2.8. True eigenvalues are 3 and 1; 2.8 already nears 3."
    },
    {
      "q_zh": "为什么要先化 Hessenberg 形再做 QR？",
      "q_en": "Why reduce to Hessenberg form before QR?",
      "a_zh": "一般稠密矩阵一次 QR 分解要 O(n³)；上 Hessenberg 形（仅次对角线下为零）一次 QR 只要 O(n²)，且 QR 迭代保持 Hessenberg 结构，于是每一步成本从 O(n³) 降到 O(n²)。",
      "a_en": "A dense QR costs O(n³); an upper-Hessenberg matrix (zero below first subdiagonal) costs O(n²) per QR, and QR iteration preserves that structure — reducing each step from O(n³) to O(n²)."
    },
    {
      "q_zh": "瑞利商 R(x)=x^TAx/x^Tx 为什么能估计特征值？",
      "q_en": "Why does the Rayleigh quotient estimate an eigenvalue?",
      "a_zh": "若 x 是特征向量 Ax=λx，则 R(x)=x^T(λx)/x^Tx=λ 恰好是特征值；若 x 接近特征向量，由展开可知 R 的误差是特征向量误差的平方量级，因此收敛更快。",
      "a_en": "If Ax=λx then R(x)=λ exactly; if x is close to an eigenvector, the error in R is quadratic in the eigenvector error, hence faster convergence."
    }
  ],
  "boundary_zh": "反例：正交矩阵（如旋转 90°）所有特征值模都为 1，|λ_1|=|λ_2|，幂法永远在两个方向间打转不收敛；亏损矩阵（如 [[1,1],[0,1]] 只有一个线性无关特征向量）幂法收敛极慢；位移 μ 落在特征值上使 A−μI 奇异；对非对称矩阵直接套对称 QR 会丢半结构；特征值非常接近时 QR 收敛慢，需要更精细的位移策略。",
  "boundary_en": "Counterexample: orthogonal matrices (e.g. 90° rotation) have all |λ_i|=1 so the power method cycles forever; defective matrices (e.g. [[1,1],[0,1]]) converge very slowly; a shift hitting an eigenvalue makes A−μI singular; applying symmetric QR to a nonsymmetric matrix loses structure; nearly equal eigenvalues slow QR convergence, requiring better shifts.",
  "feynman_zh": "用自己的话说：为什么反复乘 A 就能「筛出」最大特征值？收敛比 |λ_2/λ_1| 说明什么？QR 迭代 A_{k+1}=R_kQ_k 为什么特征值不变？瑞利商为什么比向量本身收敛更快？",
  "feynman_en": "In your own words: why does repeated multiplication by A 'sieve out' the dominant eigenvalue? What does the ratio |λ_2/λ_1| mean? Why does QR keep eigenvalues? Why does the Rayleigh quotient converge faster than the vector?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "PCA 与主成分分析用协方差矩阵的特征值/特征向量降维。",
      "scene_en": "PCA uses eigenvalues/vectors of the covariance matrix for dimensionality reduction.",
      "why_zh": "幂法/ Lanczos 只需Top-k 特征对，避免分解整个大矩阵。",
      "why_en": "Power/Lanczos methods need only top-k eigenpairs, avoiding full decomposition of huge matrices.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构振动的固有频率与振型由刚度/质量矩阵广义特征值问题给出。",
      "scene_en": "Natural frequencies and mode shapes of structures come from a generalized eigenproblem.",
      "why_zh": "特征值=频率平方，特征向量=振型，是抗震设计的核心。",
      "why_en": "Eigenvalues are frequency-squared and eigenvectors are mode shapes — core to seismic design.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中哈密顿算子的特征值就是能级。",
      "scene_en": "Eigenvalues of the Hamiltonian are energy levels in quantum mechanics.",
      "why_zh": "数值求谱是模拟分子与材料性质的关键。",
      "why_en": "Numerical eigensolvers are key to simulating molecular and material properties.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后写出幂法、反幂法、QR 迭代与瑞利商公式；3 天后手算一步幂法+瑞利商；7 天后推导幂法收敛比与 QR 保谱性。",
  "review_en": "Write power/inverse iteration, QR and Rayleigh quotient tomorrow; hand-compute one power step + Rayleigh estimate in 3 days; derive the convergence ratio and QR similarity in 7 days.",
  "lenses": [
    "datascience",
    "engineering",
    "physics"
  ]
},
{
  "id": "na_iterative",
  "title_zh": "迭代法解线性方程组（雅可比 / GS / SOR）",
  "title_en": "Iterative Solvers for Linear Systems (Jacobi / Gauss–Seidel / SOR)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "linearEquation",
  "core_zh": "解 Ax=b，直接高斯消元对大规模稀疏矩阵（几十万行）太慢也太占内存。迭代法从一个初始猜测 x^(0) 出发，反复套用简单公式把猜测改进，直到变化很小。雅可比每一轮同时用上一轮所有旧值；高斯-赛德尔边算边用本轮刚更新的新值；SOR 在此基础上再加一个松弛因子加速。直观上就是「从每个方程里解出一个变量，再不断代回去」。",
  "core_en": "Solving Ax=b by Gaussian elimination is too slow and memory-hungry for huge sparse systems. Iterative methods start from a guess x^(0) and repeatedly apply a simple update until it stops changing. Jacobi uses all old values simultaneously; Gauss–Seidel uses freshly updated values as soon as available; SOR adds a relaxation factor to accelerate. Intuitively: 'solve each equation for one variable, then keep substituting back'.",
  "pro_zh": "把 A 分裂为 D+L+U（对角、严格下三角、严格上三角）。雅可比：x^{(k+1)}=D^{-1}(b−(L+U)x^{(k)})，分量形式 x_i^{new}=(b_i−Σ_{j≠i}a_{ij}x_j^{old})/a_{ii}。高斯-赛德尔（GS）：x^{(k+1)}=(D+L)^{-1}(b−U x^{(k)})，即用已更新的 x_j (j<i)。SOR：x_i^{new}=(1−ω)x_i^{old}+ω(b_i−Σ_{j<i}a_{ij}x_j^{new}−Σ_{j>i}a_{ij}x_j^{old})/a_{ii}，0<ω<2（收敛必要条件），ω>1 为超松弛、ω<1 为低松弛。三者的迭代矩阵分别为 G_J=D^{-1}(L+U)、G_GS=−(D+L)^{-1}U、G_SOR=(D+ωL)^{-1}[(1−ω)D−ωU]；收敛的充要条件是谱半径 ρ(G)<1。充分条件：A 严格对角占优，或 A 对称正定时 GS 与 SOR(0<ω<2) 收敛。",
  "pro_en": "Split A=D+L+U. Jacobi: x^{(k+1)}=D^{-1}(b−(L+U)x^{(k)}), i.e. x_i^{new}=(b_i−Σ_{j≠i}a_{ij}x_j^{old})/a_{ii}. Gauss–Seidel: x^{(k+1)}=(D+L)^{-1}(b−U x^{(k)}), using updated x_j (j<i). SOR: x_i^{new}=(1−ω)x_i^{old}+ω(b_i−Σ_{j<i}a_{ij}x_j^{new}−Σ_{j>i}a_{ij}x_j^{old})/a_{ii}, with 0<ω<2 necessary for convergence; ω>1 over-relaxes. Iteration matrices G_J=D^{-1}(L+U), G_GS=−(D+L)^{-1}U, G_SOR=(D+ωL)^{-1}[(1−ω)D−ωU]; convergence iff spectral radius ρ(G)<1. Sufficient: A strictly diagonally dominant, or symmetric positive definite for GS/SOR.",
  "analogy_zh": "像一群人各自根据邻居的最新意见调整自己的决定：雅可比像「大家同时举旧牌子、统一换新」，信息慢一拍但整齐；GS 像「按顺序发言，后面的人立刻用前面人的新意见」，信息更新更快；SOR 像「不只采纳新意见，还往前多迈一步（ω>1）」，对了就收敛更快，迈太大（ω≥2）就过头振荡。",
  "analogy_en": "Like a committee adjusting opinions from neighbors: Jacobi is 'everyone holds up old cards and swaps together' — orderly but one beat behind; GS is 'speaking in turn, later members use earlier updates' — fresher information; SOR 'not only adopts the new opinion but leans further (ω>1)' — faster if right, overshooting and oscillating if ω≥2.",
  "analogyLimit_zh": "类比的边界：不是所有分裂都收敛——矩阵不对角占优也不正定时，ρ(G) 可能 ≥1，迭代会发散（大家越调越离谱）；GS 通常比雅可比快，但并非绝对（存在反例）；SOR 的最优 ω 依赖矩阵，选错反而更慢；即使收敛，ρ(G) 接近 1 时收敛极慢，需要预条件加速。",
  "analogyLimit_en": "Limits: not every splitting converges — without diagonal dominance or positive definiteness ρ(G) may be ≥1 and the iteration diverges; GS is usually faster than Jacobi but not always; the optimal SOR ω depends on A and a bad choice hurts; even when convergent, ρ(G)≈1 gives painfully slow convergence, needing preconditioning.",
  "derivation_zh": "分裂推导：从 Ax=b 即 (D+L+U)x=b 出发，雅可比把 (L+U)x 移到右边、D 留左边得 x=D^{-1}(b−(L+U)x)，据此迭代；GS 把 (D+L)x 留左边（因为算第 i 个分量时前 i−1 个已更新），得 x=(D+L)^{-1}(b−Ux)，通常 ρ(G_GS)≈ρ(G_J)²，所以更快。SOR 在 GS 的新值与旧值间做外推：x^{new}=x^{old}+ω(x^{GS}−x^{old})，整理得上式。收敛的谱半径判据来源：记误差 e^{(k)}=x^{(k)}−x*，由 x*=Gx*+f 得 e^{(k+1)}=G e^{(k)}，故 e^{(k)}=G^k e^{(0)}；当且仅当 G 的所有特征值模 <1（即 ρ(G)<1）时 e^{(k)}→0 对任意初值成立；G^k 的渐近衰减率由 ρ(G) 决定。严格对角占优保证 ρ(G_J)<1 由 Gershgorin 圆盘定理可证。",
  "derivation_en": "Splitting: from (D+L+U)x=b, Jacobi moves (L+U)x right to get x=D^{-1}(b−(L+U)x); GS keeps (D+L) left using updated components, x=(D+L)^{-1}(b−Ux), typically ρ(G_GS)≈ρ(G_J)² so faster; SOR extrapolates x^{new}=x^{old}+ω(x^{GS}−x^{old}). The spectral-radius criterion: with e^{(k)}=x^{(k)}−x* and x*=Gx*+f, e^{(k+1)}=Ge^{(k)} so e^{(k)}=G^k e^{(0)}→0 for all starts iff ρ(G)<1, the asymptotic decay rate; strict diagonal dominance implies ρ(G_J)<1 by Gershgorin's theorem.",
  "examples": [
    {
      "q_zh": "对方程组 10x−y=9，−x+11y=−11（真解约为 x≈0.807，y≈−0.927），从 (0,0) 做一步雅可比和一步 GS。",
      "q_en": "For 10x−y=9, −x+11y=−11 (true ≈(0.807,−0.927)), one Jacobi and one GS step from (0,0).",
      "a_zh": "雅可比：x_1=(9+y_0)/10=0.9，y_1=(−11+x_0)/11=−1。GS 用新 x_1：x_1=0.9，y_1=(−11+0.9)/11≈−0.918——GS 的 y 已更接近真解 −0.927。",
      "a_en": "Jacobi: x_1=0.9, y_1=−1. GS uses the new x_1: y_1=(−11+0.9)/11≈−0.918 — closer to the true −0.927."
    },
    {
      "q_zh": "为什么严格对角占优矩阵用雅可比一定收敛？",
      "q_en": "Why does Jacobi converge for a strictly diagonally dominant matrix?",
      "a_zh": "若 |a_ii|>Σ_{j≠i}|a_ij|，则 G_J=D^{-1}(L+U) 每行元素绝对值之和 <1，由 Gershgorin 圆盘定理其特征值都落在单位圆内，故 ρ(G_J)<1，迭代收敛。",
      "a_en": "If |a_ii|>Σ_{j≠i}|a_ij|, each row of G_J sums to <1 in absolute value; by Gershgorin all eigenvalues lie inside the unit disk, so ρ(G_J)<1 and Jacobi converges."
    },
    {
      "q_zh": "SOR 的 ω 为什么要限制在 (0,2)？",
      "q_en": "Why must SOR's ω lie in (0,2)?",
      "a_zh": "可证明 G_SOR 的谱半径 ρ≥|ω−1|；若 ω≥2 或 ω≤0，则 ρ≥1，迭代必发散。只有 0<ω<2 才有收敛可能，且存在最优 ω 使收敛最快。",
      "a_en": "One can show ρ(G_SOR)≥|ω−1|; if ω≥2 or ω≤0 then ρ≥1 and iteration must diverge. Only 0<ω<2 can converge, with an optimal ω for fastest convergence."
    }
  ],
  "boundary_zh": "反例：矩阵 [[1,2],[2,1]] 不对角占优也不正定，雅可比迭代矩阵谱半径=2>1，任意初值都发散；SOR 取 ω=2.5 时 ρ≥|ω−1|=1.5，必发散；ρ(G)=0.999 虽收敛但每步误差只减 0.1%，慢到不可用（需预条件）；病态矩阵即便收敛，舍入误差也会被放大。",
  "boundary_en": "Counterexample: [[1,2],[2,1]] is neither diagonally dominant nor positive definite; Jacobi's G has ρ=2>1 and diverges from any start; SOR with ω=2.5 has ρ≥1.5 and must diverge; ρ(G)=0.999 converges but shrinks error only 0.1% per step (needs preconditioning); ill-conditioned matrices amplify roundoff even when convergent.",
  "feynman_zh": "用自己的话说：雅可比和 GS 的「同步/异步更新」为什么通常让 GS 更快？谱半径 ρ(G)<1 为什么是收敛的关键？SOR 的松弛因子 ω 在做什么、为什么必须 0<ω<2？",
  "feynman_en": "In your own words: why does GS's asynchronous updating usually beat Jacobi? Why is ρ(G)<1 the key to convergence? What does SOR's ω do and why must 0<ω<2?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "有限元/有限差分离散出的大型稀疏线性系统（泊松方程等）。",
      "scene_en": "Large sparse systems from FEM/FDM discretizations (e.g. Poisson's equation).",
      "why_zh": "矩阵稀疏且巨大，迭代法（配合多重网格预条件）内存友好、可并行。",
      "why_en": "Matrices are huge and sparse; iterative methods (with multigrid preconditioning) are memory-friendly and parallelizable.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "PageRank、图拉普拉斯线性系统本质是迭代求解。",
      "scene_en": "PageRank and graph-Laplacian systems are essentially iterative solves.",
      "why_zh": "图规模巨大，只能靠迭代传播（幂法/GS 类思想）求稳态。",
      "why_en": "Graphs are enormous, so only iterative propagation yields the steady state.",
      "lens": "datascience"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "热传导、电磁场的稳态/隐式时间推进需求解稀疏线性系统。",
      "scene_en": "Steady heat conduction and implicit time stepping for EM fields need sparse linear solves.",
      "why_zh": "隐式格式稳定但每步要解大系统，迭代法是唯一可行路径。",
      "why_en": "Implicit schemes are stable but need a large solve each step — iteration is the only feasible route.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后写出 Jacobi/GS/SOR 的分裂与迭代矩阵；3 天后手算一步雅可比和 GS；7 天后推导误差传播 e^{(k)}=G^k e^(0) 与谱半径判据。",
  "review_en": "Write the Jacobi/GS/SOR splittings and iteration matrices tomorrow; hand-compute one Jacobi and GS step in 3 days; derive e^{(k)}=G^k e^{(0)} and the spectral-radius criterion in 7 days.",
  "lenses": [
    "engineering",
    "datascience",
    "physics"
  ]
},
{
  "id": "na_fft",
  "title_zh": "快速傅里叶变换（DFT 与 FFT）",
  "title_en": "Fast Fourier Transform (DFT & FFT)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "傅里叶变换把信号从「时间域」搬到「频率域」，告诉你信号里含有哪些频率、各占多少。离散版本 DFT 直接算要 O(n²) 次运算，太慢。FFT 利用复指数的对称性与周期性，用分治把问题不断拆成奇偶两半，把复杂度降到 O(n log n)——这一个算法让数字信号处理、图像压缩、快速卷积成为可能。",
  "core_en": "The Fourier transform moves a signal from the time domain to the frequency domain, revealing which frequencies are present. The discrete DFT costs O(n²) directly — too slow. The FFT exploits symmetry and periodicity of complex exponentials, splitting the problem into even/odd halves by divide-and-conquer to reach O(n log n) — the algorithm enabling DSP, image compression and fast convolution.",
  "pro_zh": "DFT 定义：对长度 n 的序列 x_j，X_k=Σ_{j=0}^{n−1} x_j e^{−2πi jk/n}，k=0,…,n−1；逆变换 IDFT：x_j=(1/n)Σ_k X_k e^{+2πi jk/n}。Cooley–Tukey FFT（n=2^m）：设 W_n=e^{−2πi/n}，把输入按奇偶拆成两个长度 n/2 的序列，其 DFT 记为 E_k、O_k，则蝶形公式 X_k=E_k+W_n^k O_k，X_{k+n/2}=E_k−W_n^k O_k，k=0,…,n/2−1。每一级有 n/2 个蝶形，共 log₂n 级，故 O(n log n)；递归实现常配合位反转重排做原位计算。卷积定理：时域卷积 = 频域逐点相乘，因此 FFT 可把多项式/序列卷积从 O(n²) 降到 O(n log n)。",
  "pro_en": "DFT: for a length-n sequence x_j, X_k=Σ_{j=0}^{n−1} x_j e^{−2πi jk/n}; inverse x_j=(1/n)Σ_k X_k e^{+2πi jk/n}. Cooley–Tukey FFT (n=2^m): with W_n=e^{−2πi/n}, split input into even/odd subsequences of length n/2 with DFTs E_k, O_k; the butterfly is X_k=E_k+W_n^k O_k, X_{k+n/2}=E_k−W_n^k O_k. Each stage has n/2 butterflies over log₂n stages → O(n log n); recursive versions use bit-reversal for in-place computation. Convolution theorem: time-domain convolution = pointwise product in frequency, so FFT speeds convolution from O(n²) to O(n log n).",
  "analogy_zh": "像把一首混音拆成各乐器的音轨：DFT 是逐音符拆解的完整账本，但重复算了太多相同音符；FFT 像先按「偶数拍/奇数拍」把乐谱对折，利用对称把两次计算合成一次「蝶形」，层层对折后，工作量从「每个音符对每根音轨」降到「每层层数×点数」，快了几十上百倍。",
  "analogy_en": "Like splitting a mixed song into instrument tracks: the DFT is a full ledger that recomputes the same notes many times; the FFT folds the score by 'even/odd beats', using symmetry to merge two computations into one butterfly, and folding repeatedly — work drops from 'every note × every track' to 'levels × points', tens to hundreds of times faster.",
  "analogyLimit_zh": "类比有限：标准 Cooley–Tukey 要求 n 是 2 的幂，非 2 幂要补零或改用 Bluestein/素因子算法；有限精度下 FFT 误差约 O(log n)，数值上并非精确；原位算法要位反转重排，容易写错；更重要的是，混叠（采样率不足）和频谱泄漏（非整周期截断）是 DFT 本身的坑，FFT 再快也救不了——那要靠加窗与提高采样率。",
  "analogyLimit_en": "Limits: standard Cooley–Tukey needs n a power of two; other sizes need zero-padding or Bluestein/prime-factor methods; finite-precision error grows like O(log n); in-place algorithms need bit-reversal and are error-prone; crucially, aliasing (low sampling rate) and spectral leakage (non-integer-period truncation) are DFT's own pitfalls — FFT's speed cannot fix them; use windowing and higher sampling rates.",
  "derivation_zh": "分治推导是核心：把求和下标 j 拆成偶 j=2r 与奇 j=2r+1。则 X_k=Σ_r x_{2r} W_n^{2rk}+Σ_r x_{2r+1} W_n^{(2r+1)k}。注意 W_n^{2}=W_{n/2}，于是第一项正是偶子序列的 DFT：E_k=Σ_r x_{2r} W_{n/2}^{rk}；第二项提出 W_n^k 后是奇子序列 DFT：W_n^k O_k。故 X_k=E_k+W_n^k O_k。再利用周期性 E_{k+n/2}=E_k、O_{k+n/2}=O_k 和 W_n^{k+n/2}=−W_n^k，得 X_{k+n/2}=E_k−W_n^k O_k。这就是蝶形运算：两个 n/2 点 DFT 合成一个 n 点 DFT，只需额外 n/2 次复乘。复杂度递推 T(n)=2T(n/2)+O(n)，由主定理得 T(n)=O(n log n)。",
  "derivation_en": "Divide-and-conquer derivation: split j into even 2r and odd 2r+1. Then X_k=Σ_r x_{2r}W_n^{2rk}+Σ_r x_{2r+1}W_n^{(2r+1)k}. Since W_n²=W_{n/2}, the first sum is the even subsequence's DFT E_k=Σ_r x_{2r}W_{n/2}^{rk}, and the second is W_n^k O_k. So X_k=E_k+W_n^k O_k. Using periodicity E_{k+n/2}=E_k, O_{k+n/2}=O_k and W_n^{k+n/2}=−W_n^k gives X_{k+n/2}=E_k−W_n^k O_k — the butterfly combining two n/2-point DFTs with n/2 extra complex multiplies. The recurrence T(n)=2T(n/2)+O(n) gives O(n log n).",
  "examples": [
    {
      "q_zh": "用 FFT（n=4）计算 x=(1,2,3,4) 的 DFT。",
      "q_en": "FFT (n=4) of x=(1,2,3,4).",
      "a_zh": "偶序列(1,3)：E_0=4，E_1=1−3=−2；奇序列(2,4)：O_0=6，O_1=−2。W_4=e^{−2πi/4}=−i，故 X_0=E_0+O_0=10；X_1=E_1+W_4 O_1=−2+(−i)(−2)=−2+2i；X_2=E_0−O_0=−2；X_3=E_1−W_4 O_1=−2−2i。",
      "a_en": "Even (1,3): E_0=4,E_1=−2; odd (2,4): O_0=6,O_1=−2. W_4=−i, so X_0=10, X_1=−2+2i, X_2=−2, X_3=−2−2i."
    },
    {
      "q_zh": "n=1024 时直接 DFT 与 FFT 的运算量大约差多少？",
      "q_en": "Roughly how much less work is FFT than direct DFT for n=1024?",
      "a_zh": "直接 DFT 约 n²≈10^6 次复乘，FFT 约 (n/2)log₂n=512×10≈5×10^3 次，相差约 200 倍；n 越大差距越惊人。",
      "a_en": "Direct DFT ≈n²≈10⁶ complex multiplies; FFT ≈(n/2)log₂n≈5×10³ — about 200× fewer, and the gap grows with n."
    },
    {
      "q_zh": "FFT 为什么能加速多项式乘法？",
      "q_en": "Why does FFT speed up polynomial multiplication?",
      "a_zh": "多项式系数向量的卷积=乘积多项式系数；由卷积定理，把两向量各做 FFT，频域逐点相乘再做逆 FFT 即得卷积，把 O(n²) 的乘法降到 O(n log n)。",
      "a_en": "The convolution of coefficient vectors gives the product polynomial; by the convolution theorem, FFT each vector, multiply pointwise, then inverse FFT — reducing O(n²) to O(n log n)."
    }
  ],
  "boundary_zh": "反例：n 不是 2 的幂（如 n=1000）时标准基-2 FFT 不能直接套，需补零到 1024 会改变频谱分辨率；对非周期信号直接 DFT 会因截断产生频谱泄漏，旁瓣掩盖真实频率（要加 Hann 窗）；采样率低于信号最高频率两倍会混叠，FFT 会把高频误报成低频；浮点误差使反变换不严格等于原信号。",
  "boundary_en": "Counterexample: if n isn't a power of two (e.g. 1000), radix-2 FFT can't apply directly; zero-padding to 1024 changes resolution; direct DFT of a non-periodic signal leaks, with sidelobes masking real peaks (use a Hann window); sampling below twice the max frequency causes aliasing, so high frequencies masquerade as low ones; floating error makes the inverse not exactly the original.",
  "feynman_zh": "用自己的话说：FFT「快」的本质是消除了什么重复计算？蝶形公式为什么能把两半的 DFT 合成整体？卷积定理为什么让 FFT 能加速多项式乘法？混叠和泄漏是 FFT 的错吗？",
  "feynman_en": "In your own words: what redundancy does FFT eliminate? How does the butterfly merge two half-DFTs? Why does the convolution theorem let FFT speed polynomial multiplication? Are aliasing and leakage FFT's fault?",
  "realWorld": [
    {
      "industry_zh": "编程与数据科学",
      "industry_en": "Programming & Data Science",
      "scene_zh": "JPEG 图像压缩、MP3 音频编码、语音识别中的频谱分析。",
      "scene_en": "Spectral analysis in JPEG compression, MP3 audio coding and speech recognition.",
      "why_zh": "把信号转到频域才能去冗余、做感知编码，FFT 是实时处理的前提。",
      "why_en": "Only in the frequency domain can redundancy be removed for perceptual coding; FFT makes it real-time.",
      "lens": "programming"
    },
    {
      "industry_zh": "通信工程",
      "industry_en": "Communications",
      "scene_zh": "4G/5G 的 OFDM 调制解调、Wi-Fi 信号处理都靠 FFT。",
      "scene_en": "OFDM modulation/demodulation in 4G/5G and Wi-Fi signal processing rely on FFT.",
      "why_zh": "OFDM 本质上用 IFFT/FFT 在多载波上并行传输数据。",
      "why_en": "OFDM essentially transmits data in parallel over many subcarriers via IFFT/FFT.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "光谱仪数据分析、引力波信号的时频分析。",
      "scene_en": "Spectrometer data analysis and time-frequency analysis of gravitational-wave signals.",
      "why_zh": "从噪声中提取微弱周期信号，FFT 是基础工具。",
      "why_en": "Extracting weak periodic signals from noise makes FFT foundational.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后写出 DFT 定义与蝶形公式；3 天后手算一个 n=4 的 FFT；7 天后推导分治式与 O(n log n) 复杂度，并说明混叠/泄漏的成因。",
  "review_en": "Write the DFT definition and butterfly tomorrow; hand-compute an n=4 FFT in 3 days; derive the divide-and-conquer formula and O(n log n) in 7 days, and explain aliasing/leakage.",
  "lenses": [
    "programming",
    "engineering",
    "physics"
  ]
},
{
  "id": "na_approx",
  "title_zh": "函数逼近与最小二乘（正交多项式）",
  "title_en": "Function Approximation & Least Squares (Orthogonal Polynomials)",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "statistics",
  "core_zh": "插值要求曲线「穿过每个点」，但当数据带噪声时，穿过每个点反而是坏事（把噪声也学进去了）。逼近论换一个目标：不要求逐点相等，只要求「整体误差尽量小」。最小二乘让误差的平方和最小；最佳一致逼近让最大误差最小；正交多项式则提供一组「互不干扰」的基函数，让拟合系数的计算变得异常干净。",
  "core_en": "Interpolation forces the curve through every point — a bad idea when data are noisy (you fit the noise). Approximation changes the goal: don't require pointwise equality, just make the overall error as small as possible. Least squares minimizes the sum of squared errors; best uniform approximation minimizes the maximum error; orthogonal polynomials supply 'non-interfering' basis functions that make computing coefficients remarkably clean.",
  "pro_zh": "最小二乘问题：min_x ‖Ax−y‖₂，若 A 列满秩，解由正规方程 A^T A x=A^T y 唯一给出；几何上是把 y 正交投影到 A 的列空间。最佳一致逼近（切比雪夫/极小极大）：求 p 使 max_{x∈[a,b]}|f(x)−p(x)| 最小；切比雪夫交错定理给出刻画：n 次最佳逼近多项式使误差在至少 n+2 个点上等幅交替取正负。正交多项式：在权函数 w 与区间上满足 ⟨φ_i,φ_j⟩=∫w φ_i φ_j=0 (i≠j)，如 Legendre（[−1,1], w=1）、Chebyshev、Hermite；用正交基做最小二乘时系数解耦：c_i=⟨f,φ_i⟩/⟨φ_i,φ_i⟩，无需解方程组。Weierstrass 定理保证闭区间上连续函数可被多项式一致逼近。",
  "pro_en": "Least squares: min_x ‖Ax−y‖₂; with full column rank the unique solution satisfies the normal equations A^TA x=A^Ty — geometrically an orthogonal projection of y onto the column space of A. Best uniform (minimax/Chebyshev) approximation minimizes max|f−p|; Chebyshev's alternation theorem characterizes the best degree-n polynomial by equal-magnitude alternating errors at ≥n+2 points. Orthogonal polynomials satisfy ⟨φ_i,φ_j⟩=∫w φ_iφ_j=0 (i≠j), e.g. Legendre ([−1,1], w=1), Chebyshev, Hermite; with an orthogonal basis the least-squares coefficients decouple: c_i=⟨f,φ_i⟩/⟨φ_i,φ_i⟩, no system to solve. Weierstrass guarantees uniform polynomial approximation of continuous functions on a closed interval.",
  "analogy_zh": "像裁缝做衣服：插值像硬要布料穿过身上每一个点（包括衣服上的污渍/噪声），结果全是褶皱；最小二乘像追求「整体最合身」——不要求每寸贴合，但总偏差最小；正交基像用「互相垂直的尺子」量尺寸，每把尺子只量自己的方向，读数互不干扰，拼起来就是完整形状。",
  "analogy_en": "Like tailoring: interpolation forces the cloth through every point (including stains/noise), causing wrinkles; least squares aims for 'best overall fit' — not every inch exact but total deviation minimal; orthogonal bases are like 'mutually perpendicular rulers' — each measures only its own direction, readings don't interfere, and together they reconstruct the shape.",
  "analogyLimit_zh": "类比有边界：正规方程的条件数约是 cond(A)²，A 列近线性相关时会严重病态，实际应改用 QR 分解或 SVD；正交性依赖特定权函数与区间，换区间要重新正交化，而 Gram–Schmidt 直接实现会数值失稳（用修正 GS）；最小二乘对异常值（outlier）敏感，因为平方放大了大残差，此时稳健拟合（如 L1）更合适；高次多项式拟合仍可能振荡，需降次/样条/正则化。",
  "analogyLimit_en": "Limits: the normal equations have condition number ≈cond(A)², badly ill-conditioned when columns are nearly dependent — use QR or SVD instead; orthogonality depends on the weight and interval, requiring re-orthogonalization, and naive Gram–Schmidt is unstable (use modified GS); least squares is sensitive to outliers because squaring magnifies large residuals (robust L1 fitting may be better); high-degree fits still oscillate — lower degree, splines or regularization help.",
  "derivation_zh": "正规方程推导：令 S(x)=‖Ax−y‖²=(Ax−y)^T(Ax−y)，对 x 求梯度并令零：∇S=2A^T(Ax−y)=0，得 A^TA x=A^T y；A 列满秩时 A^TA 正定可逆，解唯一，且这正是 y 在 col(A) 上的正交投影（残差 Ay−y 与每列正交）。正交基推导：设 f≈Σ_{j=0}^n c_j φ_j，令残差与每个 φ_i 正交：⟨f−Σc_jφ_j, φ_i⟩=0，由 ⟨φ_i,φ_j⟩=0 (i≠j) 得 ⟨f,φ_i⟩−c_i⟨φ_i,φ_i⟩=0，故 c_i=⟨f,φ_i⟩/⟨φ_i,φ_i⟩，各系数独立算出，无需解线性方程组。切比雪夫节点的来源：插值余项含 ∏(x−x_i)，极小化它的最大模可降振荡，其最优节点正是切比雪夫多项式零点。",
  "derivation_en": "Normal equations: S(x)=‖Ax−y‖², gradient ∇S=2A^T(Ax−y)=0 gives A^TAx=A^Ty; with full rank, A^TA is positive definite so the solution is unique and is the orthogonal projection of y onto col(A). Orthogonal basis: require the residual orthogonal to each φ_i, ⟨f−Σc_jφ_j, φ_i⟩=0; orthogonality makes all but one term vanish, so c_i=⟨f,φ_i⟩/⟨φ_i,φ_i⟩ — coefficients computed independently. Chebyshev nodes arise by minimizing the max of ∏(x−x_i) in the remainder; the optimal nodes are the roots of Chebyshev polynomials.",
  "examples": [
    {
      "q_zh": "用最小二乘为 (0,1)、(1,3)、(2,2) 拟合直线 y=a+bx。",
      "q_en": "Least-squares fit y=a+bx to (0,1),(1,3),(2,2).",
      "a_zh": "A=[[1,0],[1,1],[1,2]]，y=(1,3,2)^T；A^TA=[[3,3],[3,5]]，A^Ty=(6,7)^T。解 3a+3b=6、3a+5b=7 得 a=1.5，b=0.5，即 y=1.5+0.5x。残差 −0.5、1、−0.5，平方和 1.5 为最小。",
      "a_en": "A=[[1,0],[1,1],[1,2]], y=(1,3,2); A^TA=[[3,3],[3,5]], A^Ty=(6,7). Solving gives a=1.5, b=0.5, i.e. y=1.5+0.5x; residuals −0.5, 1, −0.5 with minimal sum of squares 1.5."
    },
    {
      "q_zh": "Legendre 多项式在 [−1,1]（w=1）上为什么正交？举前三个验证 P_0 与 P_2。",
      "q_en": "Why are Legendre polynomials orthogonal on [−1,1] (w=1)? Verify P_0 vs P_2.",
      "a_zh": "P_0=1，P_1=x，P_2=(3x²−1)/2。∫_{−1}^1 P_0 P_2 dx=∫(3x²−1)/2 dx=[(x³−x)/2]_{−1}^1=0，确实正交；P_0 与 P_1 积分为 ∫x dx=0。",
      "a_en": "P_0=1, P_1=x, P_2=(3x²−1)/2. ∫_{−1}^1 P_0P_2 dx=[(x³−x)/2]_{−1}^1=0; ∫P_0P_1=∫x dx=0 — orthogonal."
    },
    {
      "q_zh": "数据带噪声时，为什么最小二乘优于高次插值？",
      "q_en": "With noisy data, why is least squares better than high-degree interpolation?",
      "a_zh": "高次插值强迫曲线穿过每个含噪点，把噪声当信号（过拟合、Runge 振荡）；最小二乘用低次模型让整体平方误差最小，平滑掉噪声，泛化更好。",
      "a_en": "High-degree interpolation fits every noisy point, learning noise as signal (overfitting/Runge); least squares uses a low-degree model minimizing total squared error, smoothing noise and generalizing better."
    }
  ],
  "boundary_zh": "反例：A 的两列几乎共线（如拟合 y=a+bx+c(2x+ε)）时 cond(A)² 巨大，正规方程解严重失真（用 QR/SVD）；含一个极端异常值时，平方误差被主导，拟合被拉偏（改用 L1/稳健回归）；切比雪夫交错点不足 n+2 个说明还没到最优；高次正交多项式拟合阶数过高仍会振荡，需交叉验证选阶。",
  "boundary_en": "Counterexample: nearly collinear columns (e.g. fitting y=a+bx+c(2x+ε)) make cond(A)² huge and normal-equation solutions distort (use QR/SVD); a single extreme outlier dominates squared error and skews the fit (use L1/robust regression); fewer than n+2 alternation points means not yet optimal; too high an orthogonal-polynomial degree still oscillates — choose degree by cross-validation.",
  "feynman_zh": "用自己的话说：插值和最小二乘拟合的根本区别是什么？正规方程 A^TAx=A^Ty 为什么在几何上是「正交投影」？正交基为什么让拟合系数互不干扰、无需解方程组？为什么它又不稳定？",
  "feynman_en": "In your own words: the fundamental difference between interpolation and least-squares fitting? Why is A^TAx=A^Ty an orthogonal projection geometrically? Why do orthogonal bases decouple coefficients with no system to solve — and why are normal equations unstable?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "线性回归、多项式回归、机器学习里的模型拟合都是最小二乘。",
      "scene_en": "Linear/polynomial regression and model fitting in ML are least squares.",
      "why_zh": "它给出可解析、可计算的「最佳拟合」准则，是统计学习的基石。",
      "why_en": "It gives an analytic, computable 'best fit' criterion — the bedrock of statistical learning.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "用实验数据拟合传感器标定曲线、材料本构关系。",
      "scene_en": "Fit sensor calibration curves and material constitutive relations from experiments.",
      "why_zh": "测量有噪声，拟合比插值更能反映真实规律。",
      "why_en": "Measurements are noisy; fitting reveals the true law better than interpolation.",
      "lens": "engineering"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "用历史数据拟合收益率曲线、因子模型（如 CAPM 回归）。",
      "scene_en": "Fit yield curves and factor models (e.g. CAPM regression) from historical data.",
      "why_zh": "最小二乘估计因子暴露与风险溢价，是量化投资的标准工具。",
      "why_en": "Least squares estimates factor exposures and risk premia — a standard quant tool.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述最小二乘、正规方程、切比雪夫交错、正交多项式；3 天后手算一个三点直线拟合；7 天后推导正规方程与正交基系数解耦，并说明 cond(A)² 问题。",
  "review_en": "Re-state least squares, normal equations, Chebyshev alternation and orthogonal polynomials tomorrow; hand-fit a line to three points in 3 days; derive normal equations and coefficient decoupling, and explain cond(A)² in 7 days.",
  "lenses": [
    "datascience",
    "engineering",
    "finance"
  ]
},
{
  "id": "num_error",
  "title_zh": "数值误差与稳定性",
  "title_en": "Numerical Error & Stability",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "数值计算永远有误差：舍入（有限位小数）、截断（用有限步近似无限过程）。稳定性描述“误差会不会被算法放大”——一个稳定的算法让小扰动只引起小变化；病态问题本身对扰动敏感，与算法无关。",
  "core_en": "Numerical computation always has errors: rounding (finite digits) and truncation (finite steps approximating an infinite process). Stability asks whether errors get amplified — a stable algorithm keeps small perturbations small; an ill-conditioned problem is sensitive regardless of algorithm.",
  "pro_zh": "误差来源：舍入（机器精度 ε）、截断（如泰勒余项）。条件数 cond(A) 度量问题本身敏感度；算法的稳定性看“计算解与真解的偏差是否被放大”。",
  "pro_en": "Error sources: rounding (machine ε), truncation (e.g. Taylor remainder). Condition number cond(A) measures intrinsic sensitivity; algorithm stability checks if the computed-vs-true deviation is amplified.",
  "analogy_zh": "像用有误差的尺子量布：尺子刻度粗（舍入）、只量几段就估（截断）；稳定算法像“量错了也不至于裁歪”，病态问题像“原本就差一点就差很多”。",
  "analogy_en": "Like measuring cloth with an imperfect ruler: coarse ticks (rounding), estimating after a few segments (truncation); a stable algorithm 'won't cut crooked from small errors', an ill-conditioned problem 'small input change ⇒ big output change'.",
  "analogyLimit_zh": "尺子类比失效：数值误差会随迭代“指数放大”（不稳定算法），且条件数是问题固有属性（如接近奇异的矩阵），类比难表达“误差传播”的量化。",
  "analogyLimit_en": "The ruler analogy breaks: numerical errors can amplify exponentially (unstable algorithms), and condition number is intrinsic (e.g. near-singular matrices); analogy can't quantify error propagation.",
  "derivation_zh": "由浮点算术模型 fl(x)=x(1+δ)（|δ|≤ε）推出基本运算的相对误差有界；稳定性分析追踪误差在算法各步的传播（如递推中的误差放大因子）。",
  "derivation_en": "From the floating-point model fl(x)=x(1+δ) (|δ|≤ε), basic ops have bounded relative error; stability analysis tracks error propagation step-by-step (e.g. error-amplification factors in recurrences).",
  "examples": [
    {
      "q_zh": "为什么“大数减大数”会丢精度？",
      "q_en": "Why does 'big minus big' lose precision?",
      "a_zh": "两近相等数相减，有效数字大量抵消，相对误差剧增（灾难性抵消）。",
      "a_en": "Subtracting near-equal numbers cancels significant digits, spiking relative error (catastrophic cancellation)."
    },
    {
      "q_zh": "病态问题与不稳定算法区别？",
      "q_en": "Ill-conditioned problem vs unstable algorithm?",
      "a_zh": "前者是问题本身敏感（条件数大），后者是算法放大误差。",
      "a_en": "Former: intrinsic sensitivity (large condition number); latter: algorithm amplifying error."
    }
  ],
  "boundary_zh": "反例：稳定算法不能拯救病态问题（只能减小算法引入的误差）；双精度 ε≈10⁻¹⁶，但迭代仍可能累积；条件数接近 1 最稳健。",
  "boundary_en": "Counterexample: a stable algorithm can't save an ill-conditioned problem (only reduces algorithmic error); double precision ε≈10⁻¹⁶ yet iterations accumulate; condition number ≈1 is best.",
  "feynman_zh": "用自己的话说：舍入误差和截断误差分别是什么？为什么“稳定”不等于“问题好解”？",
  "feynman_en": "What are rounding vs truncation errors? Why is 'stable' ≠ 'problem is easy'?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构/流体仿真要选稳定算法，否则误差爆炸出假结果。",
      "scene_en": "Structural/fluid simulations need stable algorithms or errors explode into false results.",
      "why_zh": "稳定性决定仿真可信与否。",
      "why_en": "Stability decides whether a simulation is trustworthy.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "编译器/数值库要规避灾难性抵消、用稳定公式。",
      "scene_en": "Compilers/numerical libs avoid catastrophic cancellation and use stable formulas.",
      "why_zh": "一行不稳的运算可能毁掉整个科学计算。",
      "why_en": "One unstable operation can ruin a whole scientific computation.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述两类误差；3 天后解释灾难性抵消；7 天后区分病态与不稳定。",
  "review_en": "Re-state the two error types tomorrow; explain catastrophic cancellation in 3 days; distinguish ill-conditioned vs unstable in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "lin_solve_num",
  "title_zh": "线性方程组数值解",
  "title_en": "Numerical Linear Solve",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "courseId": "numerical",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "实际的大规模线性方程组（百万维度）无法直接用高斯消元（O(n³) 太慢）。数值方法用迭代：从猜测解出发，逐步逼近——如雅可比/高斯-赛德尔迭代、共轭梯度法。核心权衡是“速度 vs 精度 vs 内存”。",
  "core_en": "Real large linear systems (millions of dimensions) can't use Gaussian elimination (O(n³) too slow). Numerical methods iterate: start from a guess and refine — Jacobi/Gauss–Seidel, conjugate gradient. The core trade-off: speed vs accuracy vs memory.",
  "pro_zh": "直接法（高斯消元/LU）精确但 O(n³)；迭代法（Jacobi、Gauss–Seidel、CG）每步 O(n) 且只需矩阵-向量乘，适合稀疏大系统；收敛性依赖系数矩阵性质（如对角占优、对称正定）。",
  "pro_en": "Direct (Gaussian/LU) is exact but O(n³); iterative (Jacobi, Gauss–Seidel, CG) costs O(n) per step and only needs matrix-vector products, suiting sparse big systems; convergence depends on matrix properties (diagonal dominance, SPD).",
  "analogy_zh": "像调收音机：直接法像拆开精确校准（慢但准）；迭代法像反复微调旋钮直到清晰（快、近似、可中途停）。",
  "analogy_en": "Like tuning a radio: direct = take it apart and calibrate precisely (slow but exact); iterative = nudge knobs until clear (fast, approximate, stoppable midway).",
  "analogyLimit_zh": "收音机类比失效：迭代法可能不收敛（取决于矩阵），且“收敛多快”由谱半径决定；稀疏矩阵的特殊结构（非对称/病态）类比覆盖不了。",
  "analogyLimit_en": "The radio analogy breaks: iteration may not converge (depends on the matrix), and 'how fast' is set by the spectral radius; sparse/ill-structured matrices exceed the analogy.",
  "derivation_zh": "把 Ax=b 改写成 x=Bx+c 的迭代形式（如雅可比：对角部分单独留 x，其余移项）；收敛 ⇔ 迭代矩阵谱半径 <1。CG 利用对称正定结构的共轭方向，最快下降且不走回头路。",
  "derivation_en": "Rewrite Ax=b as x=Bx+c (Jacobi: isolate the diagonal part); convergence ⇔ spectral radius of the iteration matrix <1. CG uses conjugate directions for SPD matrices — steepest descent without backtracking.",
  "examples": [
    {
      "q_zh": "为什么百万维方程组要用迭代法？",
      "q_en": "Why iterate for a million-dimensional system?",
      "a_zh": "直接法 O(n³) 与 O(n²) 内存都受不了；迭代法每步 O(n) 且可中途停。",
      "a_en": "Direct is O(n³) and O(n²) memory; iteration is O(n) per step and stoppable."
    },
    {
      "q_zh": "迭代法一定会收敛吗？",
      "q_en": "Does iteration always converge?",
      "a_zh": "不一定；如雅可比对对角占优矩阵收敛，否则可能发散。",
      "a_en": "No; Jacobi converges for diagonally dominant matrices, else may diverge."
    }
  ],
  "boundary_zh": "反例：迭代法收敛性依赖矩阵（谱半径<1），并非万能；预处理（preconditioning）常决定实际快慢；病态系统即便收敛也慢。",
  "boundary_en": "Counterexample: iteration convergence depends on the matrix (spectral radius<1), not universal; preconditioning often decides real speed; ill-conditioned systems converge slowly even when they do.",
  "feynman_zh": "用自己的话说：直接法和迭代法各自在权衡什么？为什么“收敛”不是必然？",
  "feynman_en": "What do direct vs iterative methods each trade off? Why is 'convergence' not guaranteed?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "有限元/CFD 求解的线性系统达千万维，只能用迭代+预处理。",
      "scene_en": "FEM/CFD linear systems hit tens of millions of dims; only iterative + preconditioning works.",
      "why_zh": "这是把物理仿真跑通的数学引擎。",
      "why_en": "This is the math engine that makes physical simulation feasible.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "大规模回归、图算法、PageRank 都靠稀疏迭代求解。",
      "scene_en": "Large-scale regression, graph algorithms, PageRank rely on sparse iterative solves.",
      "why_zh": "数据太大，直接法内存爆掉。",
      "why_en": "Data is too big; direct methods blow memory.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述直接法 vs 迭代法；3 天后说明收敛条件（谱半径<1）；7 天后讲预处理。",
  "review_en": "Re-state direct vs iterative tomorrow; explain convergence (spectral radius<1) in 3 days; discuss preconditioning in 7 days.",
  "lenses": [
    "engineering",
    "datascience"
  ]
}
  );
})();
