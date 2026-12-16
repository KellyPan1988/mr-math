/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "analytic_func",
  "title_zh": "解析函数与全纯",
  "title_en": "Analytic & Holomorphic Functions",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "复可导不是实可导的简单翻版：要求 (f(z)−f(z₀))/(z−z₀) 当 z 从任意方向趋近 z₀ 时都趋于同一极限，这个约束极强。若 f 在点 z₀ 的某个邻域内处处复可导，称 f 在 z₀ 全纯（holomorphic）；若还能在 z₀ 附近写成收敛幂级数，称解析（analytic）——在复分析里这两者奇迹般等价。",
  "core_en": "Complex differentiability is far stronger than real differentiability: the quotient (f(z)−f(z₀))/(z−z₀) must tend to the same limit as z approaches z₀ from every direction. If f is complex differentiable at every point of a neighborhood of z₀ we call f holomorphic there; if it can also be written as a convergent power series near z₀ we call it analytic — in complex analysis these two notions miraculously coincide.",
  "pro_zh": "定义：f 在 z₀ 复可导，若存在复数 L 使 f(z₀+h)=f(z₀)+L·h+o(|h|)（h→0）；记 L=f′(z₀)。f 在开集 D 上全纯，指每点复可导；整函数（entire）指在整个复平面全纯。解析指每点存在邻域可展为幂级数 Σaₙ(z−z₀)ⁿ。核心定理：全纯 ⇒ 解析 ⇒ 无限次可导，三者等价，这是复分析区别于实分析的灵魂。",
  "pro_en": "Definition: f is complex differentiable at z₀ if there is L∈C with f(z₀+h)=f(z₀)+L·h+o(|h|) as h→0; write L=f′(z₀). f is holomorphic on an open set D if differentiable everywhere there; entire means holomorphic on all of C. Analytic means locally expandable as a power series Σaₙ(z−z₀)ⁿ. Key theorem: holomorphic ⇒ analytic ⇒ infinitely differentiable, all equivalent — the soul of complex analysis versus real analysis.",
  "analogy_zh": "实可导像只在东西南北四个方向看一座山都平顺；复可导则要求你从任意斜角、任意曲线滑过来，切平面都严丝合缝地对上。正因方向无穷多，复可导比实可导苛刻得多，一旦满足就“全身光滑”。",
  "analogy_en": "Real differentiability is like a mountain looking smooth from the four compass directions; complex differentiability demands that from any slanted angle or curvy path the tangent plane fits perfectly. With infinitely many directions, complex differentiability is so rigid that once it holds, the function is smooth everywhere.",
  "analogyLimit_zh": "方向类比失效：它只解释“为什么强”，却说不清“为何全纯必等于解析”。后者要靠柯西积分公式才能证明，是积分层面的奇迹，不是几何直观能替代的；此外在一点可导完全不等于在邻域全纯。",
  "analogyLimit_en": "The direction analogy breaks: it explains 'why strong' but not 'why holomorphic equals analytic'. That needs Cauchy's integral formula — an integral-level miracle geometry can't replace. Also, differentiable at a single point is not holomorphic on a neighborhood.",
  "derivation_zh": "从定义 f(z₀+h)=f(z₀)+Lh+o(|h|) 出发：先令 h 沿实轴趋于 0，得 L=uₓ+ivₓ；再令 h 沿虚轴（h=it）趋于 0，得 L=v_y−iu_y。两式实部虚部分别相等，就逼出柯西-黎曼方程 uₓ=v_y、u_y=−vₓ——所以复可导比实可导多了两条偏导约束。反过来，若偏导连续且满足 CR，则增量可写成 Lh+o(|h|)，故可导。再由柯西积分公式可证全纯函数在圆盘内等于其泰勒级数，从而解析；这一链条把“可导”一路升级到“任意阶可导”。",
  "derivation_en": "Start from f(z₀+h)=f(z₀)+Lh+o(|h|): let h→0 along the real axis gives L=uₓ+ivₓ; along the imaginary axis (h=it) gives L=v_y−iu_y. Equating real and imaginary parts forces the Cauchy–Riemann equations uₓ=v_y, u_y=−vₓ — so complex differentiability adds two PDE constraints. Conversely, continuous partials satisfying CR make the increment Lh+o(|h|), giving differentiability. Cauchy's integral formula then shows a holomorphic function equals its Taylor series on disks, hence analytic; this chain upgrades 'differentiable' all the way to 'infinitely differentiable'.",
  "examples": [
    {
      "q_zh": "f(z)=z² 在何处全纯？f′=？",
      "q_en": "Where is f(z)=z² holomorphic? f′=?",
      "a_zh": "处处全纯（整函数）。(z+h)²−z²=2zh+h²，除以 h 得 2z+h→2z，故 f′(z)=2z。",
      "a_en": "Everywhere (entire). ((z+h)²−z²)/h=2z+h→2z, so f′(z)=2z."
    },
    {
      "q_zh": "f(z)=共轭 z 复可导吗？",
      "q_en": "Is f(z)=conjugate(z) complex differentiable?",
      "a_zh": "处处不可导。沿实轴商为 1，沿虚轴商为 −1，方向极限不一致。",
      "a_en": "Nowhere. The quotient is 1 along the real axis but −1 along the imaginary axis — directional limits disagree."
    },
    {
      "q_zh": "f(z)=|z|² 在哪些点复可导？",
      "q_en": "Where is f(z)=|z|² complex differentiable?",
      "a_zh": "仅在 z=0 可导（且导数 0），但不在任何邻域全纯，因此处处不解析。",
      "a_en": "Only at z=0 (with derivative 0); not holomorphic on any neighborhood, so nowhere analytic."
    }
  ],
  "boundary_zh": "最易错点：把“在一点可导”当成“在该点解析”。|z|² 在 0 点可导却在 0 的任何邻域都不全纯，所以不解析；解析要求一个开邻域处处可导。另一陷阱：实分析里 C¹ 不等于无限可导，复分析里全纯自动无限可导——不要用实分析直觉套复分析。",
  "boundary_en": "Classic trap: confusing 'differentiable at a point' with 'analytic at a point'. |z|² is differentiable at 0 but not holomorphic in any neighborhood, hence not analytic there. Another trap: in real analysis C¹ is not C∞, but in complex analysis holomorphic is automatically infinitely differentiable — don't import real intuition.",
  "feynman_zh": "自检：为什么“沿任意方向极限相同”能逼出两条偏导方程？能举出一个“在一点可导但不解析”的函数吗？",
  "feynman_en": "Self-check: why does 'same limit from all directions' force two PDE constraints? Can you give a function differentiable at a point but not analytic there?",
  "realWorld": [
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "二维理想流体的速度场可写成 f′(z) 的共轭，全纯条件正好保证无旋且无源（不可压）。",
      "scene_en": "The velocity field of 2D ideal flow is the conjugate of f′(z); holomorphy encodes irrotational, incompressible flow.",
      "why_zh": "复势的解析性让流线、等势线自动正交，可用复分析工具解流体问题。",
      "why_en": "Analyticity of the complex potential makes streamlines and equipotentials orthogonal, enabling complex-analytic flow solutions.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电路与信号的相量法用复指数表示正弦稳态，系统函数 H(s) 的解析区域决定稳定性。",
      "scene_en": "Phasor methods use complex exponentials for sinusoidal steady state; the analytic region of H(s) determines stability.",
      "why_zh": "极点在右半平面意味着不稳定，本质是解析性与奇点位置的判读。",
      "why_en": "Right-half-plane poles mean instability — essentially reading analyticity and singularity locations.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值解析延拓与复步长微分（complex-step differentiation）用复可导性精确求导。",
      "scene_en": "Numerical analytic continuation and complex-step differentiation exploit complex differentiability for exact derivatives.",
      "why_zh": "沿虚轴的小步长能避开差分抵消误差，得到机器精度导数。",
      "why_en": "A tiny imaginary step avoids cancellation error, yielding machine-precision derivatives.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述复可导定义与 CR 方程的来由；3 天后验证 z²/共轭 z/|z|² 的可导性；7 天后讲清“全纯=解析”为何是复分析特有的奇迹。",
  "review_en": "Re-state the definition and origin of CR equations tomorrow; verify differentiability of z², conjugate(z), |z|² in 3 days; explain why 'holomorphic = analytic' is uniquely complex in 7 days.",
  "lenses": [
    "physics",
    "engineering",
    "programming"
  ],
  "interactive": {
    "type": "complexPlane",
    "prompt_zh": "在复平面上拖动点 z，观察映射 w=z² 如何随 z 变化：注意雪茄形的角度被加倍、模长被平方，并试着把 z 沿不同方向靠近原点，看看为什么在 z=0 处映射不保角。",
    "prompt_en": "Drag the point z on the complex plane and watch the map w=z² respond: angles are doubled and moduli squared. Try approaching the origin from different directions to see why the map fails to be conformal at z=0.",
    "params": {}
  }
},
{
  "id": "cauchy_riemann",
  "title_zh": "柯西-黎曼方程",
  "title_en": "Cauchy–Riemann Equations",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "把 f=u+iv 拆成实部与虚部，复可导这个“一个复数条件”其实等价于“两个实数偏导关系”：uₓ=v_y、u_y=−vₓ，这就是柯西-黎曼方程。它把复分析的问题翻译成偏微分方程，并立刻推出 u、v 都是调和函数（满足拉普拉斯方程）。",
  "core_en": "Write f=u+iv; the single complex condition of differentiability is equivalent to two real PDE relations: uₓ=v_y and u_y=−vₓ — the Cauchy–Riemann equations. They translate complex analysis into PDE language and immediately imply u and v are harmonic (satisfying Laplace's equation).",
  "pro_zh": "若 f=u+iv 在 z₀=x₀+iy₀ 可导，则 uₓ=v_y 且 u_y=−vₓ（在 z₀ 成立）；且 f′=uₓ+ivₓ=v_y−iu_y。反过来，若 u、v 在邻域内偏导连续并满足 CR，则 f 在该邻域全纯。对 CR 再求偏导（设混合偏导相等）得 u_xx+u_yy=v_yx−v_xy=0，同理 Δv=0，即 u、v 调和，互为调和共轭。极坐标形式为 u_r=(1/r)v_θ、v_r=−(1/r)u_θ。",
  "pro_en": "If f=u+iv is differentiable at z₀=x₀+iy₀, then uₓ=v_y and u_y=−vₓ at z₀; moreover f′=uₓ+ivₓ=v_y−iu_y. Conversely, if u,v have continuous partials satisfying CR on a neighborhood, f is holomorphic there. Differentiating CR again (equal mixed partials) gives u_xx+u_yy=v_yx−v_xy=0 and similarly Δv=0, so u,v are harmonic and harmonic conjugates. In polar form: u_r=(1/r)v_θ, v_r=−(1/r)u_θ.",
  "analogy_zh": "像两个人抬一张桌子走钢丝：复可导要求桌子始终水平，于是两人的步伐被绑死——前面人的横向速度必须等于后面人的纵向速度，且符号相反。CR 方程就是这条“步伐同步约束”。",
  "analogy_en": "Like two people carrying a table on a tightrope: differentiability requires the table stay level, so their steps are locked — the front person's sideways speed must equal the back person's forward speed, with opposite sign. CR is that synchronization constraint.",
  "analogyLimit_zh": "抬桌子类比失效：CR 只在“一点”成立还不够保证可导，偏导还必须连续；“两人同步”不能表达“偏导连续”这层技术条件。经典反例在原点满足 CR 却不可导，类比无法揭示。",
  "analogyLimit_en": "The table analogy breaks: CR holding at a single point is not enough — partials must also be continuous; 'two people in sync' cannot express that technical condition. Classic counterexamples satisfy CR at the origin yet aren't differentiable.",
  "derivation_zh": "必要性：可导即极限 L 与路径无关。沿实方向 h→0：f′=lim (u(x+h,y)+iv(x+h,y)−u−iv)/h=uₓ+ivₓ。沿虚方向 h=it：f′=lim (u(x,y+t)+iv(x,y+t)−u−iv)/(it)=(v_y−iu_y)。两式相等，实部对实部、虚部对虚部 ⇒ uₓ=v_y、u_y=−vₓ。充分性：设 u、v 在 z₀ 可微（偏导连续蕴含可微），其增量分别是 uₓΔx+u_yΔy+o(r) 与 vₓΔx+v_yΔy+o(r)；代入 CR 后 f 的增量恰为 (uₓ+ivₓ)(Δx+iΔy)+o(r)，即 LΔz+o(|Δz|)，故可导。调和性：对 uₓ=v_y 关于 x 求导、对 u_y=−vₓ 关于 y 求导，相加并用 v_xy=v_yx 得 Δu=0。",
  "derivation_en": "Necessity: differentiability means the limit L is path-independent. Along real h: f′=uₓ+ivₓ. Along imaginary h=it: f′=v_y−iu_y. Equating real and imaginary parts gives uₓ=v_y, u_y=−vₓ. Sufficiency: if u,v are differentiable at z₀ (continuous partials imply this), their increments are uₓΔx+u_yΔy+o(r) and vₓΔx+v_yΔy+o(r); substituting CR makes the increment of f equal (uₓ+ivₓ)(Δx+iΔy)+o(|Δz|)=LΔz+o, so f is differentiable. Harmonicity: differentiate uₓ=v_y in x and u_y=−vₓ in y, add, and use v_xy=v_yx to get Δu=0.",
  "examples": [
    {
      "q_zh": "验证 f(z)=z² 满足 CR 并求 f′。",
      "q_en": "Verify f(z)=z² satisfies CR and find f′.",
      "a_zh": "u=x²−y², v=2xy；uₓ=2x=v_y, u_y=−2y=−vₓ，满足。f′=uₓ+ivₓ=2x+i2y=2z。",
      "a_en": "u=x²−y², v=2xy; uₓ=2x=v_y, u_y=−2y=−vₓ, holds. f′=uₓ+ivₓ=2x+i2y=2z."
    },
    {
      "q_zh": "f(z)=共轭 z 满足 CR 吗？",
      "q_en": "Does f(z)=conjugate(z) satisfy CR?",
      "a_zh": "u=x, v=−y；uₓ=1 而 v_y=−1，CR 不成立，故处处不可导。",
      "a_en": "u=x, v=−y; uₓ=1 but v_y=−1, CR fails, so nowhere differentiable."
    },
    {
      "q_zh": "已知 u=x³−3xy² 是某全纯函数的实部，求 v。",
      "q_en": "Given u=x³−3xy² is the real part of a holomorphic function, find v.",
      "a_zh": "uₓ=3x²−3y²=v_y ⇒ v=3x²y−y³+C；验证 u_y=−6xy=−vₓ 成立。",
      "a_en": "uₓ=3x²−3y²=v_y ⇒ v=3x²y−y³+C; check u_y=−6xy=−vₓ holds."
    }
  ],
  "boundary_zh": "反例（关键）：f(z) 在原点满足 CR 但不可导。例如 f(z)=（当 z≠0 时）x³(1+i)−y³(1−i) 除以 (x²+y²)、f(0)=0，在原点 uₓ=v_y、u_y=−vₓ 都成立，但沿不同路径方向导数不一致。这说明“偏导连续”不可省略。另：CR 只对全纯必要，不能只验一点。",
  "boundary_en": "Counterexample (key): a function can satisfy CR at the origin yet be non-differentiable there — e.g. f(z)=[x³(1+i)−y³(1−i)]/(x²+y²) for z≠0, f(0)=0 has uₓ=v_y and u_y=−vₓ at 0 but direction-dependent quotients. So 'continuous partials' cannot be dropped. Also CR is necessary for holomorphy; checking a single point is insufficient.",
  "feynman_zh": "自检：从“极限与路径无关”怎样一步步逼出 uₓ=v_y、u_y=−vₓ？为什么说 u、v 自动调和？",
  "feynman_en": "Self-check: how does 'limit independent of path' force uₓ=v_y, u_y=−vₓ? Why are u and v automatically harmonic?",
  "realWorld": [
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "静电场中电势 V 与流函数 ψ 由 CR 关联（复势 V+iψ），等势线与电场线正交。",
      "scene_en": "In electrostatics, potential V and stream function ψ are CR-linked (complex potential V+iψ); equipotentials and field lines are orthogonal.",
      "why_zh": "拉普拉斯方程 ΔV=0 保证无电荷区电势调和，可用解析函数求解边值问题。",
      "why_en": "Laplace's equation ΔV=0 makes the potential harmonic in charge-free regions, allowing analytic boundary-value solutions.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "机翼绕流的茹科夫斯基变换 w=z+1/z 靠全纯映射构造，CR 自动保证流动无旋不可压。",
      "scene_en": "The Joukowski transform w=z+1/z builds airfoil flow via holomorphic maps; CR automatically ensures irrot incompressible flow.",
      "why_zh": "实部虚部调和且正交，直接给出速度势与流线。",
      "why_en": "Harmonic, orthogonal real/imaginary parts directly give velocity potential and streamlines.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后从定义推导 CR 方程；3 天后验证并求调和共轭；7 天后讲“CR+偏导连续”才充分，并复述那个原点反例。",
  "review_en": "Derive CR from the definition tomorrow; verify and find harmonic conjugates in 3 days; explain why 'CR + continuous partials' is sufficient and recall the origin counterexample in 7 days.",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "complex_integral",
  "title_zh": "复积分与柯西积分定理",
  "title_en": "Complex Integrals & Cauchy's Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "复积分沿一条路径 γ 定义：把 γ 参数化 z(t)，则 ∫_γ f dz=∫ f(z(t))z′(t)dt。最惊人的结论是柯西积分定理：只要 f 在单连通区域内全纯，沿任何闭曲线的积分都是 0——等价地，积分只与端点有关、存在原函数。",
  "core_en": "A complex integral along a path γ is defined by parametrizing z(t): ∫_γ f dz=∫ f(z(t))z′(t)dt. The stunning Cauchy integral theorem says: if f is holomorphic in a simply connected region, its integral around any closed curve is 0 — equivalently the integral depends only on endpoints and a primitive exists.",
  "pro_zh": "设 γ:[a,b]→C 分段光滑，∫_γ f dz=∫ₐᵇ f(γ(t))γ′(t)dt，满足线性性与反向变号。估值引理：|∫_γ f dz|≤长度(γ)·max_γ|f|（ML 不等式）。柯西积分定理：D 单连通、f 在 D 全纯，则对 D 内任一闭曲线 ∮_γ f dz=0；推论：∫_γ f dz=F(end)−F(start)，其中 F′=f 为原函数，且路径可连续变形（同伦不变性）。",
  "pro_en": "For piecewise smooth γ:[a,b]→C, ∫_γ f dz=∫ₐᵇ f(γ(t))γ′(t)dt, linear and sign-flipping under reversal. Estimation lemma: |∫_γ f dz|≤length(γ)·max_γ|f| (ML inequality). Cauchy's theorem: if D is simply connected and f holomorphic in D, then ∮_γ f dz=0 for every closed curve γ in D; corollary ∫_γ f dz=F(end)−F(start) with F′=f, and integrals are homotopy-invariant.",
  "analogy_zh": "像在平地搬运货物：从 A 到 B 用的力气只取决于海拔差（端点），而与绕路路线无关，因为你总能原路无损搬回——闭路一圈净功为零。全纯函数就提供这样一个“保守力场”。",
  "analogy_en": "Like hauling goods on level ground: the effort from A to B depends only on the height difference (endpoints), not the route, because you can retrace with no loss — a closed loop does zero net work. A holomorphic function gives such a conservative field.",
  "analogyLimit_zh": "平地类比失效：一旦区域里有“洞”（奇点），绕洞一圈就不为零——1/z 绕原点一圈得 2πi。保守性依赖单连通（无洞），有洞时闭路积分可非零，类比无法体现拓扑的作用。",
  "analogyLimit_en": "The flat-ground analogy breaks: if the region has a hole (singularity), a loop around it is nonzero — ∮1/z dz=2πi. Conservativeness needs simple connectivity (no holes); topology matters and the analogy can't show it.",
  "derivation_zh": "用格林公式给出标准证明。设 f=u+iv、dz=dx+i dy，则 ∮f dz=∮(u dx−v dy)+i∮(v dx+u dy)。对实部用格林公式：∮(u dx−v dy)=∬(−vₓ−u_y)dxdy；对虚部：∮(v dx+u dy)=∬(uₓ−v_y)dxdy。由柯西-黎曼方程 uₓ=v_y、u_y=−vₓ，两个被积函数都恒为 0，故闭路积分为 0。关键前提：区域单连通，使 f 在闭曲线内部处处全纯，格林公式才适用——这也解释了为何 1/z 在含原点的区域不适用（原点不可去），于是 ∮1/z dz=2πi 并不矛盾。",
  "derivation_en": "A standard proof uses Green's theorem. With f=u+iv, dz=dx+i dy, ∮f dz=∮(u dx−v dy)+i∮(v dx+u dy). Green gives ∮(u dx−v dy)=∬(−vₓ−u_y)dxdy and ∮(v dx+u dy)=∬(uₓ−v_y)dxdy. By CR (uₓ=v_y, u_y=−vₓ) both integrands vanish, so the closed integral is 0. The crucial hypothesis is simple connectivity: f must be holomorphic inside the curve for Green to apply — explaining why ∮1/z dz=2πi is no contradiction (0 is a hole).",
  "examples": [
    {
      "q_zh": "计算 ∮_{|z|=1} z dz。",
      "q_en": "Compute ∮_{|z|=1} z dz.",
      "a_zh": "0。z 处处全纯且单位圆内部单连通，由柯西定理得 0（原函数 z²/2 单值）。",
      "a_en": "0. z is entire and the disk is simply connected, so Cauchy gives 0 (primitive z²/2 is single-valued)."
    },
    {
      "q_zh": "计算 ∮_{|z|=1} (1/z) dz。",
      "q_en": "Compute ∮_{|z|=1} (1/z) dz.",
      "a_zh": "2πi。参数化 z=e^{it}, dz=ie^{it}dt，∫₀^{2π} i dt=2πi。因区域含原点奇点，柯西定理不适用。",
      "a_en": "2πi. Parametrize z=e^{it}: ∫₀^{2π} i dt=2πi. The region encloses the singularity at 0, so Cauchy's theorem doesn't apply."
    },
    {
      "q_zh": "不用参数化，求 ∫_γ z² dz（γ 从 0 到 1+i 的任意路径）。",
      "q_en": "Without parametrizing, find ∫_γ z² dz for any path from 0 to 1+i.",
      "a_zh": "原函数 F=z³/3，故 ∫=F(1+i)−F(0)=(1+i)³/3=(−2+2i)/3，与路径无关。",
      "a_en": "Primitive F=z³/3, so ∫=F(1+i)−F(0)=(1+i)³/3=(−2+2i)/3, path-independent."
    }
  ],
  "boundary_zh": "反例与易错点：柯西定理要求“内部无奇点”且“单连通”。∮1/z dz 绕原点 =2πi≠0，因为 1/z 在 0 不全纯；若绕原点两圈得 4πi（绕数）。多重连通区域中，闭路积分等于各洞贡献之和；仅“f 在某条闭曲线上全纯”不够，必须在其内部全纯。",
  "boundary_en": "Counterexamples and traps: Cauchy's theorem needs 'no singularities inside' and simple connectivity. ∮1/z dz=2πi around 0 because 1/z isn't holomorphic at 0; two loops give 4πi (winding number). In multiply connected regions the integral sums hole contributions; holomorphic only on the curve is not enough — it must be holomorphic inside.",
  "feynman_zh": "自检：用格林公式说明为何全纯 ⇒ 闭路积分为 0？为什么 ∮1/z dz 不违反柯西定理？",
  "feynman_en": "Self-check: use Green's theorem to show holomorphic ⇒ zero closed integral; why doesn't ∮1/z dz violate Cauchy?",
  "realWorld": [
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "流体绕障碍物的环量 ∮v·dr 对应复积分；无旋区环量为零，绕障碍的环量与涡量相关。",
      "scene_en": "Circulation ∮v·dr around an obstacle corresponds to a complex integral; irrot regions have zero circulation, while loops around obstacles capture vorticity.",
      "why_zh": "柯西定理解释“无源无旋场沿闭路净环量为零”的数学本质。",
      "why_en": "Cauchy's theorem captures why source-free, curl-free fields have zero net circulation.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "交流电路与信号中，沿复平面上闭合路径的电压/电流积分用来判断系统的保守性与储能。",
      "scene_en": "In AC circuits and signals, closed-path integrals in the complex plane test conservativeness and stored energy.",
      "why_zh": "解析区域内积分与路径无关，简化网络分析与能量计算。",
      "why_en": "Path independence in analytic regions simplifies network analysis and energy computation.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值算法绕开奇点做路径积分（如围道积分求特殊函数值）。",
      "scene_en": "Numerical algorithms integrate along contours avoiding singularities (e.g. evaluating special functions).",
      "why_zh": "路径变形同伦不变性让算法可选最易算的围道。",
      "why_en": "Homotopy invariance lets algorithms pick the easiest contour.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出复积分定义与 ML 不等式；3 天后用格林公式证柯西定理；7 天后讲清 1/z 的 2πi 与单连通的关系。",
  "review_en": "Write the integral definition and ML inequality tomorrow; prove Cauchy via Green in 3 days; explain 1/z's 2πi and simple connectivity in 7 days.",
  "lenses": [
    "physics",
    "engineering",
    "programming"
  ]
},
{
  "id": "cauchy_formula_drill",
  "title_zh": "柯西积分公式与高阶导数公式",
  "title_en": "Cauchy Integral & Higher-Derivative Formulas",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "柯西积分公式说：全纯函数在圆内一点的值，竟由它在边界上的值完全决定，f(z₀)=(1/2πi)∮f(z)/(z−z₀)dz。这堪称复分析最神奇的结论——“内部由边界决定”，并且可逐次求导得任意阶导数公式，进而证明全纯函数无限光滑。",
  "core_en": "Cauchy's integral formula says a holomorphic function's value at an interior point is completely determined by its boundary values: f(z₀)=(1/2πi)∮f(z)/(z−z₀)dz — the miracle that 'the interior is determined by the boundary'. Differentiating repeatedly gives formulas for all higher derivatives, proving holomorphic functions are infinitely smooth.",
  "pro_zh": "设 f 在闭圆盘 |z−z₀|≤R 及其边界全纯，C 为正向边界，则 f(z₀)=(1/2πi)∮_C f(z)/(z−z₀)dz。高阶导数：f⁽ⁿ⁾(z₀)=n!/(2πi)∮_C f(z)/(z−z₀)^{n+1}dz。由此得柯西估计 |f⁽ⁿ⁾(z₀)|≤n!M_R/Rⁿ。莫雷拉定理（逆定理）：若 f 在区域内连续且对任一闭路 ∮f dz=0，则 f 全纯。推论：平均值性质、最大模原理、刘维尔定理、代数基本定理。",
  "pro_en": "If f is holomorphic on the closed disk |z−z₀|≤R and C is its positively oriented boundary, then f(z₀)=(1/2πi)∮_C f(z)/(z−z₀)dz. Higher derivatives: f⁽ⁿ⁾(z₀)=n!/(2πi)∮_C f(z)/(z−z₀)^{n+1}dz, giving Cauchy estimates |f⁽ⁿ⁾(z₀)|≤n!M_R/Rⁿ. Morera's theorem (converse): continuous f with ∮f dz=0 for all closed curves is holomorphic. Corollaries: mean-value property, maximum modulus, Liouville, fundamental theorem of algebra.",
  "analogy_zh": "像全息照片：任意一小块碎片都编码了整幅图像；全纯函数任一点的值也“全息式”地编码在边界一圈的值里——只要知道边界，内部每个点都被锁定。",
  "analogy_en": "Like a hologram: any small fragment encodes the whole image; likewise a holomorphic function's value at any point is holographically encoded in its boundary values — know the boundary and every interior point is locked in.",
  "analogyLimit_zh": "全息类比失效：它只是比喻，不给出 (1/2πi) 这个精确系数与“除以 z−z₀”的核。公式依赖全纯与正向围道；若 z₀ 在围道外积分为 0，若边界上有奇点则公式失效，类比无法表达这些条件。",
  "analogyLimit_en": "The hologram analogy breaks: it's only a metaphor, giving neither the exact factor 1/2πi nor the 1/(z−z₀) kernel. The formula needs holomorphy and positive orientation; if z₀ is outside, the integral is 0; if a singularity lies on the contour it fails — the analogy can't express these.",
  "derivation_zh": "从柯西定理出发：g(z)=f(z)/(z−z₀) 在挖去 z₀ 的环域全纯，把外边界连续变形为绕 z₀ 的小圆 C_ε（同伦不变性）。在 C_ε 上，写 f(z)=f(z₀)+[f(z)−f(z₀)]，由连续性后者→0，而 ∮dz/(z−z₀)=2πi、∮[f(z)−f(z₀)]/(z−z₀)dz→0，故 ∮=2πi f(z₀)。高阶公式：对参数 z₀ 在积分号下求导 n 次（被积函数对 z₀ 光滑），得 f⁽ⁿ⁾(z₀)=n!/(2πi)∮f(z)/(z−z₀)^{n+1}dz。取 |f|≤M、周长 2πR 即得柯西估计；令 n=1、R→∞ 便得刘维尔定理的雏形。",
  "derivation_en": "Start from Cauchy's theorem: g(z)=f(z)/(z−z₀) is holomorphic on the punctured disk; deform the outer boundary to a small circle C_ε around z₀ (homotopy invariance). On C_ε write f(z)=f(z₀)+[f(z)−f(z₀)]; by continuity the second term vanishes, while ∮dz/(z−z₀)=2πi, giving ∮=2πi f(z₀). Higher derivatives: differentiate the integral n times in the parameter z₀ (legitimate since the integrand is smooth), yielding f⁽ⁿ⁾(z₀)=n!/(2πi)∮f(z)/(z−z₀)^{n+1}dz. With |f|≤M and perimeter 2πR we get Cauchy estimates; n=1, R→∞ seeds Liouville.",
  "examples": [
    {
      "q_zh": "计算 ∮_{|z|=2} e^z/z dz。",
      "q_en": "Compute ∮_{|z|=2} e^z/z dz.",
      "a_zh": "2πi。用公式 f(z)=e^z、z₀=0，f(0)=1，∮=2πi·1=2πi。",
      "a_en": "2πi. With f(z)=e^z, z₀=0, f(0)=1, ∮=2πi·1=2πi."
    },
    {
      "q_zh": "计算 ∮_{|z|=1} cos z / z³ dz。",
      "q_en": "Compute ∮_{|z|=1} cos z / z³ dz.",
      "a_zh": "用 n=2 高阶公式：∮=2πi/2!·(cos z)″|_{0}=πi·(−cos0)=−πi。",
      "a_en": "Use n=2: ∮=2πi/2!·(cos z)″|₀=πi·(−cos0)=−πi."
    },
    {
      "q_zh": "z₀ 在围道外时 ∮f(z)/(z−z₀)dz 是多少？",
      "q_en": "What is ∮f(z)/(z−z₀)dz when z₀ is outside the contour?",
      "a_zh": "0。此时 f(z)/(z−z₀) 在围道内部及其上全纯，由柯西定理得 0。",
      "a_en": "0. Then f(z)/(z−z₀) is holomorphic inside and on the contour, so Cauchy's theorem gives 0."
    }
  ],
  "boundary_zh": "反例与易错点：z₀ 必须严格在围道内部，且在内部及边界上 f 全纯；若 z₀ 落在围道上公式不成立（积分可能发散，需主值处理）。高阶公式的 n! 与 (z−z₀)^{n+1} 指数极易记错。莫雷拉定理要求 f 连续且“所有”闭路积分为零，仅某些闭路为零不够。",
  "boundary_en": "Traps: z₀ must lie strictly inside the contour, with f holomorphic inside and on it; if z₀ is on the contour the formula fails (integral may diverge, needing principal value). The n! and the exponent (z−z₀)^{n+1} are easy to misremember. Morera requires continuity and vanishing over ALL closed curves, not just some.",
  "feynman_zh": "自检：为什么能把围道“缩”成绕 z₀ 的小圆？怎样从一阶公式推出 n 阶公式？莫雷拉定理与柯西定理是什么关系？",
  "feynman_en": "Self-check: why can we shrink the contour to a small circle around z₀? How does the n-th formula follow from the first? How is Morera related to Cauchy?",
  "realWorld": [
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "用围道积分计算实的反常积分（如 ∫cos x/(x²+1)dx），是量子场论与波动问题的基本技巧。",
      "scene_en": "Contour integration evaluates real improper integrals (e.g. ∫cos x/(x²+1)dx), a basic tool in QFT and wave problems.",
      "why_zh": "把难算的实积分搬到复平面，借留数/柯西公式一步求出。",
      "why_en": "Moving hard real integrals to the complex plane makes them fall out via residues/Cauchy.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "控制理论中用柯西积分表示系统响应、由边界频率响应推断内部特性。",
      "scene_en": "Control theory uses Cauchy integrals to represent system response and infer interior behavior from boundary frequency response.",
      "why_zh": "“边界决定内部”正是从伯德图/奈奎斯特图推断系统稳定性的依据。",
      "why_en": "'Boundary determines interior' underlies inferring stability from Bode/Nyquist plots.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "复积分算法（如梯形法在解析函数上的指数收敛）用于高精度数值计算。",
      "scene_en": "Complex quadrature (e.g. exponentially convergent trapezoidal rule for analytic functions) powers high-precision computing.",
      "why_zh": "解析性带来的指数收敛让数值积分又快又准。",
      "why_en": "Analyticity yields exponential convergence, making quadrature fast and accurate.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出柯西积分公式与高阶公式；3 天后算 3 道围道积分；7 天后讲“围道变形”与莫雷拉定理（柯西的逆）。",
  "review_en": "Write Cauchy's formula and higher-derivative formula tomorrow; do three contour integrals in 3 days; explain contour deformation and Morera (the converse) in 7 days.",
  "lenses": [
    "physics",
    "engineering",
    "programming"
  ]
},
{
  "id": "laurent",
  "title_zh": "洛朗级数",
  "title_en": "Laurent Series",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "泰勒级数只能处理全纯点，而奇点附近怎么办？洛朗级数允许出现负幂项，把函数展开成双向无穷级数 Σaₙ(z−z₀)ⁿ，适用于环形区域 r<|z−z₀|<R。负幂部分叫主部，它精确刻画了奇点的“严重程度”。",
  "core_en": "Taylor series only works at holomorphic points — what about near a singularity? Laurent series allows negative powers, expanding a function as a two-sided series Σaₙ(z−z₀)ⁿ on an annulus r<|z−z₀|<R. The negative-power part, the principal part, precisely measures how bad the singularity is.",
  "pro_zh": "若 f 在环域 A={r<|z−z₀|<R} 全纯，则 f(z)=Σ_{n=−∞}^{∞}aₙ(z−z₀)ⁿ，系数 aₙ=(1/2πi)∮_C f(ζ)/(ζ−z₀)^{n+1}dζ（C 为环内绕 z₀ 的圆）。负幂项 Σ_{n<0} 称主部，非负幂称解析部分。按主部分类孤立奇点：主部为 0 ⇒ 可去奇点；主部有限项（最低到 −m）⇒ m 阶极点；主部无穷多项 ⇒ 本性奇点。泰勒级数是 r=0 且无负幂的特例。",
  "pro_en": "If f is holomorphic on the annulus A={r<|z−z₀|<R}, then f(z)=Σ_{n=−∞}^{∞}aₙ(z−z₀)ⁿ with aₙ=(1/2πi)∮_C f(ζ)/(ζ−z₀)^{n+1}dζ (C a circle in A around z₀). The negative powers form the principal part; nonnegative powers the analytic part. Classify isolated singularities by the principal part: zero ⇒ removable; finitely many terms (down to −m) ⇒ pole of order m; infinitely many ⇒ essential singularity. Taylor series is the special case r=0 with no negative powers.",
  "analogy_zh": "像给函数做“双层透视”：泰勒只拍到中心附近光滑的内部，洛朗则连中心被“挖掉”的洞也拍进去——负幂项就是洞里漏出的信息，洞越深、漏得越多（主部越长）。",
  "analogy_en": "Like a two-layer X-ray: Taylor only sees the smooth interior near the center, while Laurent also captures the 'hole' dug out at the center — negative powers are the信息 leaking from the hole; the deeper the hole, the more leaks (longer principal part).",
  "analogyLimit_zh": "透视类比失效：洛朗级数的收敛域是环而非圆盘，且同一个函数在不同环域可有不同的洛朗展开（如 1/(1−z) 在 |z|<1 与 |z|>1 展开完全不同）——类比无法表达“展开依赖所选环域”这一点。",
  "analogyLimit_en": "The X-ray analogy breaks: Laurent converges on an annulus, not a disk, and the same function can have different Laurent expansions on different annuli (e.g. 1/(1−z) differs for |z|<1 vs |z|>1) — the analogy can't express that the expansion depends on the chosen annulus.",
  "derivation_zh": "从柯西积分公式的环域版本出发：对环内 ζ，有 1/(ζ−z) 的两种几何级数展开。当 |z−z₀|<|ζ−z₀| 时，1/(ζ−z)=Σ_{n≥0}(z−z₀)ⁿ/(ζ−z₀)^{n+1}（正幂，解析部分）；当 |z−z₀|>|ζ−z₀| 时，改写为 −Σ_{n≥0}(ζ−z₀)ⁿ/(z−z₀)^{n+1}（负幂，主部）。沿环内两条半径不同的圆 C₁、C₂ 拆开柯西积分，分别代入两种展开并逐项积分，合并即得 f(z)=Σ_{n∈Z}aₙ(z−z₀)ⁿ，其中 aₙ 统一为 (1/2πi)∮f(ζ)/(ζ−z₀)^{n+1}dζ。",
  "derivation_en": "From the annulus version of Cauchy's formula: for ζ in the annulus there are two geometric expansions of 1/(ζ−z). If |z−z₀|<|ζ−z₀|, expand as Σ_{n≥0}(z−z₀)ⁿ/(ζ−z₀)^{n+1} (positive powers, analytic part); if |z−z₀|>|ζ−z₀|, rewrite as −Σ_{n≥0}(ζ−z₀)ⁿ/(z−z₀)^{n+1} (negative powers, principal part). Split the Cauchy integral along two circles of different radii, substitute the two expansions, integrate termwise and combine to get f(z)=Σ_{n∈Z}aₙ(z−z₀)ⁿ with aₙ=(1/2πi)∮f(ζ)/(ζ−z₀)^{n+1}dζ.",
  "examples": [
    {
      "q_zh": "写出 e^{1/z} 在 0 附近的洛朗级数并判断奇点类型。",
      "q_en": "Find the Laurent series of e^{1/z} near 0 and classify the singularity.",
      "a_zh": "e^{1/z}=Σ_{n=0}^∞ (1/n!)z^{−n}=1+1/z+1/(2!z²)+⋯，主部无穷多项 ⇒ 0 是本性奇点。",
      "a_en": "e^{1/z}=Σ_{n≥0}(1/n!)z^{−n}=1+1/z+1/(2!z²)+⋯; infinitely many principal terms ⇒ 0 is essential."
    },
    {
      "q_zh": "将 1/(1−z) 在 |z|>1 展开为洛朗级数。",
      "q_en": "Expand 1/(1−z) for |z|>1 as a Laurent series.",
      "a_zh": "1/(1−z)=−1/z·1/(1−1/z)=−Σ_{n=0}^∞ z^{−n−1}=−1/z−1/z²−⋯。",
      "a_en": "1/(1−z)=−(1/z)·1/(1−1/z)=−Σ_{n≥0}z^{−n−1}=−1/z−1/z²−⋯"
    },
    {
      "q_zh": "f(z)=(sin z)/z³ 在 0 的主部是什么？奇点类型？",
      "q_en": "What is the principal part of (sin z)/z³ at 0? Singularity type?",
      "a_zh": "sin z=z−z³/6+⋯，除以 z³ 得 1/z²−1/6+⋯；主部仅 1/z²（有限）⇒ 0 是二阶极点。",
      "a_en": "sin z=z−z³/6+⋯; divide by z³ gives 1/z²−1/6+⋯; principal part only 1/z² (finite) ⇒ a double pole."
    }
  ],
  "boundary_zh": "反例与易错点：洛朗展开依赖环域，不写清 r<|z−z₀|<R 的展开是不完整的。本性奇点附近函数行为极狂野：由皮卡定理，e^{1/z} 在任意小邻域取遍所有非零复值无穷多次。不要把主部有限误判为本性；也别把 |z|>1 的展开当泰勒级数（含负幂）。",
  "boundary_en": "Traps: Laurent expansions depend on the annulus — an expansion without stating r<|z−z₀|<R is incomplete. Near an essential singularity behavior is wild: by Picard, e^{1/z} attains every nonzero complex value infinitely often in any neighborhood. Don't misread a finite principal part as essential, and don't call the |z|>1 expansion a Taylor series (it has negative powers).",
  "feynman_zh": "自检：洛朗与泰勒的根本区别是什么？为什么主部有限项就是极点、无穷项就是本性奇点？",
  "feynman_en": "Self-check: what fundamentally separates Laurent from Taylor? Why do finitely many principal terms mean a pole and infinitely many an essential singularity?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数字信号处理的 Z 变换本质是洛朗级数：收敛环决定因果性/稳定性。",
      "scene_en": "The Z-transform in DSP is essentially a Laurent series; its annulus of convergence determines causality/stability.",
      "why_zh": "单位圆是否在收敛环内，直接决定滤波器是否稳定。",
      "why_en": "Whether the unit circle lies in the convergence annulus decides filter stability.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "量子场论与统计物理中用洛朗展开提取算符乘积展开的主部（奇异部分）。",
      "scene_en": "QFT and statistical physics use Laurent expansions to extract principal (singular) parts in operator product expansions.",
      "why_zh": "负幂项的系数往往就是物理可观测量（如留数对应守恒量）。",
      "why_en": "Coefficients of negative powers often are physical observables (residues ↔ conserved quantities).",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "控制系统的传递函数在极点附近的洛朗主部决定系统的主导动态。",
      "scene_en": "The Laurent principal part of a control transfer function near a pole determines dominant dynamics.",
      "why_zh": "极点阶数对应模态的重数， Residue 对应模态强度。",
      "why_en": "Pole order matches mode multiplicity; residues match mode strength.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后写出洛朗系数公式与主部/解析部分；3 天后做 3 道展开并分类奇点；7 天后讲“同一函数不同环域不同展开”。",
  "review_en": "Write the Laurent coefficient formula and principal/analytic parts tomorrow; do three expansions and classify singularities in 3 days; explain 'same function, different annuli, different expansions' in 7 days.",
  "lenses": [
    "programming",
    "physics",
    "engineering"
  ]
},
{
  "id": "residue",
  "title_zh": "留数与留数定理",
  "title_en": "Residues & the Residue Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "洛朗展开里 (z−z₀)^{−1} 的系数 a_{−1} 叫留数（residue）。留数定理说：闭路积分等于 2πi 乘以内部所有孤立奇点留数之和。这把复杂的围道积分化成几个“局部系数”的加法，是计算实积分的最强工具。",
  "core_en": "The coefficient a_{−1} of (z−z₀)^{−1} in the Laurent expansion is the residue. The residue theorem says a closed integral is 2πi times the sum of residues at all isolated singularities inside — turning hard contour integrals into a sum of a few local coefficients, the most powerful tool for real integrals.",
  "pro_zh": "Res(f,z₀)=a_{−1}。计算法：一阶极点 Res=lim_{z→z₀}(z−z₀)f(z)；m 阶极点 Res=(1/(m−1)!)lim_{z→z₀} d^{m−1}/dz^{m−1}[(z−z₀)^m f(z)]；若 f=P/Q 且 Q 有一阶零点 z₀、P(z₀)≠0，则 Res=P(z₀)/Q′(z₀)。留数定理：∮_γ f dz=2πi Σ_{a inside}Res(f,a)（按重数、计绕数）。推论：所有留数（含无穷远）之和为 0。求实积分常补上半圆或矩形围道，用若当引理使大圆弧贡献→0。",
  "pro_en": "Res(f,z₀)=a_{−1}. Computation: simple pole Res=lim_{z→z₀}(z−z₀)f(z); pole of order m: Res=(1/(m−1)!)lim_{z→z₀} d^{m−1}/dz^{m−1}[(z−z₀)^m f(z)]; if f=P/Q with Q a simple zero at z₀ and P(z₀)≠0, Res=P(z₀)/Q′(z₀). Residue theorem: ∮_γ f dz=2πi Σ_{a inside}Res(f,a) (with multiplicity/winding). Corollary: sum of all residues including infinity is 0. For real integrals close with an upper semicircle or rectangle; Jordan's lemma kills the big arc.",
  "analogy_zh": "像收“过路费”：函数沿围道绕一圈，每经过一个奇点（洞）就按它的“留数”收一笔费，总路程费就是 2πi 乘以各洞收费之和——你不用管路径细节，只看路过了哪些洞。",
  "analogy_en": "Like collecting tolls: as the contour loops around, each singularity (hole) charges its 'residue'; the total toll is 2πi times the sum of charges — you ignore path details and only note which holes you enclosed.",
  "analogyLimit_zh": "收费类比失效：留数可正可负可为复数，不是“费用”；必须只算围道内部的奇点，且要计绕数（绕两圈翻倍）；围道上若有奇点（如实轴上的极点）需凹口绕行并取半留数，类比说不清这些细节。",
  "analogyLimit_en": "The toll analogy breaks: residues can be negative or complex, not 'fees'; only enclosed singularities count, with winding number (two loops double it); poles on the contour (e.g. on the real axis) need indentation and half-residues — the analogy can't convey this.",
  "derivation_zh": "由洛朗级数逐项积分：在绕 z₀ 的小圆上，∮Σaₙ(z−z₀)ⁿdz 中除 n=−1 外每一项积分为 0（因为 ∮(z−z₀)ⁿdz=0，n≠−1），唯独 n=−1 给出 ∮a_{−1}/(z−z₀)dz=a_{−1}·2πi。故单个奇点的贡献是 2πi·Res。对多个奇点，用围道变形把大闭路拆成若干绕各奇点的小圆（同伦/留数定理），得 ∮=2πi Σ Res。计算留数时，一阶极点用 lim(z−z₀)f=a_{−1}；m 阶极点把 (z−z₀)^m f 在 z₀ 泰勒展开，其 (z−z₀)^{m−1} 系数即 a_{−1}，故有 1/(m−1)! 的求导公式。",
  "derivation_en": "Integrate the Laurent series termwise: on a small circle around z₀, every ∮(z−z₀)ⁿdz vanishes except n=−1, which gives 2πi a_{−1}. So one singularity contributes 2πi·Res. For several singularities, deform the big contour into small circles around each (residue theorem), giving ∮=2πi Σ Res. To compute: a simple pole gives a_{−1}=lim(z−z₀)f; an order-m pole — expand (z−z₀)^m f in Taylor, whose (z−z₀)^{m−1} coefficient is a_{−1}, yielding the 1/(m−1)! derivative formula.",
  "examples": [
    {
      "q_zh": "求 f=1/[(z−1)(z−2)] 在 z=1 与 z=2 的留数。",
      "q_en": "Find residues of f=1/[(z−1)(z−2)] at z=1 and z=2.",
      "a_zh": "一阶极点：Res(f,1)=lim_{z→1}(z−1)f=1/(1−2)=−1；Res(f,2)=1/(2−1)=1。",
      "a_en": "Simple poles: Res(f,1)=lim(z−1)f=1/(1−2)=−1; Res(f,2)=1/(2−1)=1."
    },
    {
      "q_zh": "用留数计算 ∫_{−∞}^{∞} cos x/(x²+1) dx。",
      "q_en": "Use residues to compute ∫_{−∞}^{∞} cos x/(x²+1) dx.",
      "a_zh": "考虑 e^{iz}/(z²+1) 上半圆围道，唯一极点 z=i，Res=e^{i·i}/(2i)=e^{−1}/(2i)；积分=2πi·e^{−1}/(2i)=π/e，取实部得 π/e。",
      "a_en": "Close e^{iz}/(z²+1) upstairs; pole at z=i with Res=e^{−1}/(2i); integral=2πi·Res=π/e; real part gives π/e."
    },
    {
      "q_zh": "∮_{|z|=3} 1/[(z−1)(z−2)] dz = ?",
      "q_en": "∮_{|z|=3} 1/[(z−1)(z−2)] dz = ?",
      "a_zh": "内部含 z=1,2 两极点，留数和 −1+1=0，故积分=2πi·0=0。",
      "a_en": "Encloses z=1,2; residues sum −1+1=0, so integral=2πi·0=0."
    }
  ],
  "boundary_zh": "反例与易错点：本性奇点也可能有留数（如 e^{1/z} 在 0 的 Res=1，取 a_{−1} 即可），别以为只有极点才有留数。围道上的极点（如实轴上）需凹口绕行，贡献半留数 iπ·Res；补大圆弧要靠若当引理验证其→0，否则直接丢弃会错（如多项式增长的函数）。",
  "boundary_en": "Traps: essential singularities can have residues too (e^{1/z} at 0 has Res=1, just read a_{−1}) — don't assume only poles have residues. A pole on the contour (e.g. on the real axis) needs indentation and contributes half residue iπ·Res; closing with a big arc requires Jordan's lemma to verify it vanishes — dropping it blindly fails for growing functions.",
  "feynman_zh": "自检：为什么闭路积分只由 a_{−1} 决定？求 m 阶极点留数的 1/(m−1)! 公式从哪来？补实积分时如何选围道？",
  "feynman_en": "Self-check: why does the closed integral depend only on a_{−1}? Where does the 1/(m−1)! formula come from? How do you choose the contour for a real integral?",
  "realWorld": [
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "用留数计算傅里叶积分与格林函数，是电磁学、量子散射的标准手段。",
      "scene_en": "Residues evaluate Fourier integrals and Green's functions — standard in electromagnetism and quantum scattering.",
      "why_zh": " many 物理积分有闭式解，靠围道+留数一步到位。",
      "why_en": "Many physical integrals have closed forms via contour + residues in one shot.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "控制理论的奈奎斯特稳定判据本质是辐角原理，留数用于数闭环极点。",
      "scene_en": "The Nyquist stability criterion is essentially the argument principle; residues count closed-loop poles.",
      "why_zh": "绕临界点的留数/绕数告诉你系统有几个不稳定极点。",
      "why_en": "Winding/residues around the critical point tell how many unstable poles the system has.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "计算机代数系统（如 SymPy/Mathematica）用留数算法自动算定积分。",
      "scene_en": "CAS tools (SymPy/Mathematica) use residue algorithms to evaluate definite integrals automatically.",
      "why_zh": "把积分化为代数系数计算，便于符号自动化。",
      "why_en": "Reducing integration to algebraic coefficients enables symbolic automation.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后写出留数三种求法；3 天后做 3 道留数定理积分；7 天后讲“本性奇点也有留数”与补围道的若当引理。",
  "review_en": "Write the three residue-computation methods tomorrow; do three residue-theorem integrals in 3 days; explain 'essential singularities have residues' and Jordan's lemma in 7 days.",
  "lenses": [
    "physics",
    "engineering",
    "programming"
  ]
},
{
  "id": "conformal",
  "title_zh": "共形映射",
  "title_en": "Conformal Mapping",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "共形映射是“保角”的变换：它保持两条曲线之间的夹角大小和方向（局部看是旋转+均匀缩放）。关键事实：全纯且导数不为零的映射自动共形。分式线性变换是最漂亮的一类共形映射，能把圆和直线互变；黎曼映射定理则断言任何单连通真域都共形等价于单位圆盘。",
  "core_en": "A conformal map preserves angles between curves (magnitude and orientation) — locally a rotation plus uniform scaling. Key fact: any holomorphic map with nonzero derivative is automatically conformal. Möbius (fractional linear) maps are the most beautiful class, swapping circles and lines; the Riemann mapping theorem says any simply connected proper domain is conformally equivalent to the unit disk.",
  "pro_zh": "f 在 z₀ 共形，若对过 z₀ 的任意两条光滑曲线，映射后夹角不变。若 f 全纯且 f′(z₀)≠0，则 f 在 z₀ 共形，因为局部 f(z)≈f(z₀)+f′(z₀)(z−z₀)，乘以 f′(z₀)=re^{iθ} 即旋转 θ、缩放 r。分式线性变换 T(z)=(az+b)/(cz+d)，ad−bc≠0，把广义圆（圆或直线）映为广义圆，且保交比、保角、单叶。黎曼映射定理：单连通真域 Ω⊊C 必存在双全纯映射 Ω→单位圆盘；唯一性由三点归一化确定。",
  "pro_en": "f is conformal at z₀ if it preserves the angle between any two smooth curves through z₀. If f is holomorphic with f′(z₀)≠0 it is conformal, since locally f(z)≈f(z₀)+f′(z₀)(z−z₀) and multiplying by f′(z₀)=re^{iθ} rotates by θ and scales by r. Möbius maps T(z)=(az+b)/(cz+d), ad−bc≠0, send generalized circles (lines/circles) to generalized circles, preserve cross-ratios and angles, and are univalent. Riemann mapping theorem: any simply connected proper domain Ω⊊C admits a biholomorphic map Ω→unit disk; uniqueness after normalizing three points.",
  "analogy_zh": "像把一张橡皮膜局部拉伸旋转：小方格被均匀放大并转个角度，但网格线之间的直角仍是直角——形状被“相似变换”，角度不变。导数 f′ 就是那个“放大倍数+旋转角”。",
  "analogy_en": "Like locally stretching and rotating a rubber sheet: small squares grow uniformly and turn, but right angles between grid lines stay right — a 'similarity transform' preserving angles. The derivative f′ is the 'scale factor + rotation angle'.",
  "analogyLimit_zh": "橡皮膜类比失效：共形只在局部、且在 f′≠0 的点成立；z² 在原点 f′=0 把角度翻倍，不再共形。黎曼映射定理只保证存在、不给显式公式，且要求真域（整个 C 不行），类比无法表达这些限制。",
  "analogyLimit_en": "The rubber-sheet analogy breaks: conformality is local and holds only where f′≠0; z² at 0 has f′=0 and doubles angles, so it's not conformal there. The Riemann mapping theorem only guarantees existence, gives no explicit formula, and needs a proper domain (not all of C) — the analogy can't express these.",
  "derivation_zh": "设 γ 是过 z₀ 的光滑曲线，参数 t，切向量 γ′(0)。复合映射 f∘γ 在 t=0 的切向量由链式法则为 (f∘γ)′(0)=f′(z₀)γ′(0)。因此 f 把每条切向量都乘同一个复数 f′(z₀)=re^{iθ}：所有方向都被旋转同一角 θ、缩放同一倍 r，于是任意两向量之间的夹角（它们幅角之差）不变——这就是保角性。若 f′(z₀)=0，则一阶项消失，角度由更高阶项决定（如 z² 在 0 使幅角加倍），共形性失效。分式线性变换保圆：把 |(z−z₁)/(z−z₂)|=k 的广义圆方程代入 T 可验证仍是广义圆，且 T′=(ad−bc)/(cz+d)²≠0 处处共形。",
  "derivation_en": "Let γ be a smooth curve through z₀ with tangent γ′(0). By the chain rule the tangent of f∘γ at 0 is f′(z₀)γ′(0). So f multiplies every tangent vector by the same complex number f′(z₀)=re^{iθ}: all directions rotate by the same θ and scale by the same r, so the angle between any two vectors (difference of arguments) is preserved — conformality. If f′(z₀)=0 the first-order term vanishes and higher-order terms decide angles (z² doubles arguments at 0), so conformality fails. Möbius maps preserve circles: substituting into |(z−z₁)/(z−z₂)|=k shows the image is still a generalized circle, and T′=(ad−bc)/(cz+d)²≠0 makes it conformal everywhere.",
  "examples": [
    {
      "q_zh": "求把右半平面 Re z>0 映到单位圆盘的分式线性变换。",
      "q_en": "Find a Möbius map sending the right half-plane Re z>0 to the unit disk.",
      "a_zh": "T(z)=(z−1)/(z+1)。当 Re z>0 时 |z−1|<|z+1|，故 |T|<1；边界虚轴映到单位圆。",
      "a_en": "T(z)=(z−1)/(z+1). For Re z>0, |z−1|<|z+1| so |T|<1; the imaginary axis maps to the unit circle."
    },
    {
      "q_zh": "w=z² 在 z=1+i 处是否共形？在 z=0 呢？",
      "q_en": "Is w=z² conformal at z=1+i? At z=0?",
      "a_zh": "f′=2z，在 1+i 处 =2+2i≠0，共形；在 0 处 f′=0，角度翻倍，不共形。",
      "a_en": "f′=2z; at 1+i it's 2+2i≠0, conformal; at 0, f′=0 doubles angles, not conformal."
    },
    {
      "q_zh": "w=e^z 把水平带 0<Im z<π 映成什么区域？",
      "q_en": "What region does w=e^z map the strip 0<Im z<π onto?",
      "a_zh": "上半平面。因为 e^z=e^x e^{iy}，x∈R 给出模长 (0,∞)，y∈(0,π) 给出辐角 (0,π)，即上半平面。",
      "a_en": "The upper half-plane: e^z=e^x e^{iy}; x∈R gives modulus (0,∞), y∈(0,π) gives argument (0,π) — the upper half-plane."
    }
  ],
  "boundary_zh": "反例与易错点：f′=0 的点不共形（z² 在 0、z³ 在 0 分别把角放大 2、3 倍），别逢全纯就说保角。黎曼映射定理要求单连通且是真子集：整个 C 无法共形映到圆盘（刘维尔定理阻止）。分式线性变换要 ad−bc≠0，否则退化为常数。全局单叶（一一）与局部共形不同：e^z 局部共形却非全局单射（周期 2πi）。",
  "boundary_en": "Traps: points where f′=0 are not conformal (z², z³ at 0 multiply angles by 2, 3) — don't call every holomorphic map angle-preserving. The Riemann theorem needs simply connected and proper: all of C can't map conformally to a disk (Liouville blocks it). Möbius needs ad−bc≠0 or it degenerates. Global univalence (injectivity) differs from local conformality: e^z is locally conformal but not globally injective (period 2πi).",
  "feynman_zh": "自检：为什么 f′(z₀)≠0 就能保角？z² 在原点为何不保角？黎曼映射定理的条件有哪些、它给不给具体公式？",
  "feynman_en": "Self-check: why does f′(z₀)≠0 give conformality? Why isn't z² conformal at 0? What are the hypotheses of Riemann's theorem and does it give an explicit map?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "茹科夫斯基变换 w=z+1/z 把圆映成机翼剖面，是空气动力学设计翼型的基础工具。",
      "scene_en": "The Joukowski transform w=z+1/z maps circles to airfoil shapes, a foundation of aerodynamic airfoil design.",
      "why_zh": "把绕圆的简单流场共形映到绕机翼的流场，升力与流线可直接算出。",
      "why_en": "Conformally mapping simple flow around a circle to flow around an airfoil makes lift and streamlines computable.",
      "lens": "engineering"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "计算机图形学中纹理映射、 conformal 参数化把三维曲面展平到二维且尽量不变形。",
      "scene_en": "In computer graphics, conformal parameterization flattens 3D surfaces to 2D with minimal angle distortion for texturing.",
      "why_zh": "保角性保证纹理小块不被拉伸变形，视觉更自然。",
      "why_en": "Angle preservation keeps texture patches from shearing, looking natural.",
      "lens": "design"
    },
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "二维静电、热传导边值问题通过共形映射化为圆盘上的简单问题求解。",
      "scene_en": "2D electrostatics and heat boundary-value problems are mapped conformally to a disk for easy solution.",
      "why_zh": "拉普拉斯方程在共形映射下不变，解法大大简化。",
      "why_en": "Laplace's equation is invariant under conformal maps, greatly simplifying solutions.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后说明“全纯+f′≠0 ⇒ 共形”的链式法则证明；3 天后做分式线性变换映域；7 天后讲黎曼映射定理及 z² 在原点的失效。",
  "review_en": "Explain via chain rule why 'holomorphic + f′≠0 ⇒ conformal' tomorrow; do Möbius domain mappings in 3 days; discuss Riemann's theorem and z²'s failure at 0 in 7 days.",
  "lenses": [
    "engineering",
    "design",
    "physics"
  ],
  "interactive": {
    "type": "complexPlane",
    "prompt_zh": "在复平面上拖动点 z，观察一个共形映射（如分式线性变换）如何把网格变成新形状：注意每个小格的直角在映射后仍是直角，只是被旋转和均匀缩放；把点拖到导数为零的位置（如 w=z² 的原点），看看角度如何被破坏。",
    "prompt_en": "Drag the point z on the complex plane and watch a conformal map (e.g. a Möbius transform) reshape the grid: each small right angle stays right, merely rotated and uniformly scaled. Drag to a point where the derivative vanishes (like the origin for w=z²) to see angles break.",
    "params": {}
  }
},
{
  "id": "maximum_modulus",
  "title_zh": "最大模原理与刘维尔定理",
  "title_en": "Maximum Modulus Principle & Liouville's Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "最大模原理说：非常数全纯函数的 |f| 不可能在区域内部取到最大值——最大值只能出现在边界上。它的一个漂亮推论是刘维尔定理：有界整函数必为常数。别小看这句“有界即常数”，它一句话就证明了代数基本定理。",
  "core_en": "The maximum modulus principle says |f| of a nonconstant holomorphic function cannot attain a maximum in the interior — maxima live on the boundary. A lovely corollary is Liouville's theorem: a bounded entire function is constant. Don't underestimate 'bounded ⇒ constant' — it proves the fundamental theorem of algebra in one line.",
  "pro_zh": "最大模原理：设 f 在域 D 全纯且非常数，则 |f| 在 D 内无局部最大值；若 D 有界且 f 连续到闭包的边界 ∂D，则 max_{closure}|f|=max_{∂D}|f|。最小模原理：若 f 无零点且非常数，|f| 的最小值也在边界。刘维尔定理：整函数 f 若有界（|f|≤M 对所有 z），则 f 为常数。由柯西估计 |f′(z)|≤M/R，令 R→∞ 得 f′≡0。推论：非常数整函数必无界；代数基本定理（若多项式 p 无根则 1/p 是有界整函数 ⇒ p 常数，矛盾）。",
  "pro_en": "Maximum modulus principle: if f is holomorphic and nonconstant on a domain D, |f| has no local maximum in D; if D is bounded and f continuous to ∂D, then max_{closure}|f|=max_{∂D}|f|. Minimum modulus: if f has no zeros and is nonconstant, the minimum of |f| is also on the boundary. Liouville: a bounded entire function (|f|≤M for all z) is constant — from Cauchy estimate |f′(z)|≤M/R, R→∞ gives f′≡0. Corollaries: every nonconstant entire function is unbounded; fundamental theorem of algebra (if polynomial p had no root, 1/p would be bounded entire ⇒ p constant, contradiction).",
  "analogy_zh": "像一块中间鼓起的橡皮膜：只要它“活”（非常数），总能在内部找到更高的点，所以最高点一定在边框上；除非整块膜被压成水平面（常数）。刘维尔则说：一张铺满整个平面却始终不高的膜，只能是平的。",
  "analogy_en": "Like a rubber sheet bulging in the middle: as long as it's 'alive' (nonconstant) you can always move toward a higher point inside, so the peak sits on the frame — unless the sheet is perfectly flat (constant). Liouville says a sheet spread over the whole plane that never rises must be flat.",
  "analogyLimit_zh": "膜类比失效：|f| 是模长（非负实数），可有局部极小（在零点处）却仍非常数；且“边界最大”要求域有界、连续到边界。刘维尔要求整函数（全平面全纯）且全局有界，仅在某圆盘有界远不够（如 z 在单位圆盘有界却非常数）。",
  "analogyLimit_en": "The sheet analogy breaks: |f| is a nonnegative modulus and can have local minima (at zeros) while nonconstant; boundary max needs bounded domain and continuity to boundary. Liouville needs entire AND globally bounded — bounded on one disk is far too weak (e.g. z is bounded on the unit disk yet nonconstant).",
  "derivation_zh": "用开映射定理：若 f 在 z₀∈D 非常数且 f′(z₀)≠0，则 f 把 z₀ 的任意小邻域映为 f(z₀) 的一个开邻域，其中含有模比 |f(z₀)| 更大的点（沿远离原点的方向），故 z₀ 不可能是 |f| 的局部最大；若 f′(z₀)=0 但 f 非常数，取最小 n≥1 使 f⁽ⁿ⁾(z₀)≠0，局部行为类似 (z−z₀)ⁿ 仍开，结论不变。故内部无最大值，最大值在边界。刘维尔：由柯西估计对任意 z、任意 R，|f′(z)|≤M_R/R，其中 M_R≤M（全局有界），令 R→∞ 得 f′(z)=0 对一切 z 成立，故 f 常数。代数基本定理：若非常数多项式 p 无零点，则 1/p 整且当 |z|→∞ 时→0，故有界，由刘维尔 1/p 常数 ⇒ p 常数，矛盾，故 p 必有根。",
  "derivation_en": "By the open mapping theorem: if f is nonconstant at z₀∈D and f′(z₀)≠0, f maps any small neighborhood of z₀ onto an open neighborhood of f(z₀) containing points of larger modulus (move away from 0), so z₀ can't be a local max of |f|; if f′(z₀)=0 but f nonconstant, take the least n with f⁽ⁿ⁾(z₀)≠0 and the local behavior like (z−z₀)ⁿ is still open. So no interior maximum; maxima on the boundary. Liouville: by Cauchy estimate |f′(z)|≤M_R/R for any R with M_R≤M (global bound); let R→∞ to get f′(z)=0 for all z, so f is constant. Fundamental theorem of algebra: if a nonconstant polynomial p had no zero, 1/p would be entire and →0 as |z|→∞, hence bounded; Liouville makes 1/p constant ⇒ p constant, contradiction, so p has a root.",
  "examples": [
    {
      "q_zh": "f(z)=z² 在闭单位圆盘上的最大模在哪、等于多少？",
      "q_en": "Where and what is the max modulus of f(z)=z² on the closed unit disk?",
      "a_zh": "在边界 |z|=1 上，最大模=1（内部 |z|<1 时 |z|²<1），符合最大模原理。",
      "a_en": "On the boundary |z|=1, max modulus =1 (inside |z|²<1) — consistent with the principle."
    },
    {
      "q_zh": "e^z 是整函数且非常数，它有界吗？这是否违反刘维尔？",
      "q_en": "Is e^z bounded? Does it violate Liouville?",
      "a_zh": "e^z 无界（沿正实轴 e^x→∞），不违反——刘维尔说非常数整函数必无界，正相符。",
      "a_en": "e^z is unbounded (e^x→∞ along positive real axis), so no violation — Liouville says nonconstant entire functions must be unbounded."
    },
    {
      "q_zh": "用刘维尔证明：整函数 f 满足 |f(z)|≤|z| 则 f(z)=cz。",
      "q_en": "Use Liouville: entire f with |f(z)|≤|z| implies f(z)=cz.",
      "a_zh": "令 g=f/z（z≠0），在 0 可去奇点补全；|g|≤1 有界整 ⇒ g=c 常数，故 f=cz。",
      "a_en": "Let g=f/z (z≠0), removable at 0; |g|≤1 bounded entire ⇒ g=c, so f=cz."
    }
  ],
  "boundary_zh": "反例与易错点：最大模原理对常数函数不成立（处处同为最大）；必须全纯且区域连通。|f| 可在内部有局部最小（零点），别与最大混淆；最小模原理还需 f 无零点。刘维尔要求全平面有界整：只在某圆盘有界（如 z）不能推出常数。若 f 在无穷远有可去奇点（即 exterior 有界）才能用“有界整”。",
  "boundary_en": "Traps: the principle fails for constants (everywhere maximal); needs holomorphic and connected domain. |f| can have interior local minima (zeros) — don't confuse with maxima; minimum modulus additionally needs f zero-free. Liouville needs globally bounded entire: bounded on a disk (e.g. z) doesn't force constant. Only if infinity is a removable singularity (bounded outside) can you apply 'bounded entire'.",
  "feynman_zh": "自检：为什么非常数全纯函数不能在内部取到 |f| 最大？怎样用刘维尔一句话证明代数基本定理？",
  "feynman_en": "Self-check: why can't a nonconstant holomorphic function have an interior max of |f|? How does Liouville prove the fundamental theorem of algebra in one line?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "鲁棒控制的 H∞ 范数由频域最大模决定，设计目标是在最坏频率下仍稳定。",
      "scene_en": "The H∞ norm in robust control is a frequency-domain maximum modulus; design aims for stability at the worst frequency.",
      "why_zh": "最大模在边界（虚轴）取到，故只需检查频率响应的峰值。",
      "why_en": "The max occurs on the boundary (imaginary axis), so only the peak of the frequency response matters.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "位势论中无电荷区域的电势最大值在边界，导体内部场由边界电位决定。",
      "scene_en": "In potential theory, potential maxima in charge-free regions lie on the boundary; conductor interior fields are set by boundary potentials.",
      "why_zh": "调和函数的最大值原理是静电屏蔽与热平衡的理论依据。",
      "why_en": "The maximum principle for harmonic functions underlies electrostatic shielding and thermal equilibrium.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值验证全纯函数有界性、检测极点靠近单位圆（与最大模/施瓦茨引理相关）。",
      "scene_en": "Numerically verifying boundedness of analytic functions and detecting poles near the unit circle (related to max modulus/Schwarz).",
      "why_zh": "原理给出误差界与稳定性判据。",
      "why_en": "The principle provides error bounds and stability criteria.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后陈述最大模原理与刘维尔定理；3 天后用柯西估计证刘维尔并推代数基本定理；7 天后辨析“内部可极小不可极大”。",
  "review_en": "State the maximum modulus principle and Liouville tomorrow; prove Liouville via Cauchy estimates and derive FTA in 3 days; distinguish 'interior minima allowed, maxima not' in 7 days.",
  "lenses": [
    "engineering",
    "physics",
    "programming"
  ]
},
{
  "id": "argument_principle",
  "title_zh": "辐角原理与儒歇定理",
  "title_en": "Argument Principle & Rouché's Theorem",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "辐角原理把“数零点/极点”变成一次围道积分：(1/2πi)∮f′/f dz = 零点数 − 极点数（计重数），几何上就是 f 沿围道的像绕原点的圈数。儒歇定理据此给出实用判据：若边界上 |g|<|f|，则 f 与 f+g 在内部零点数相同。",
  "core_en": "The argument principle turns counting zeros/poles into a single contour integral: (1/2πi)∮f′/f dz = (#zeros − #poles, with multiplicity) — geometrically the winding number of f's image around 0. Rouché's theorem gives a practical criterion: if |g|<|f| on the boundary, then f and f+g have the same number of zeros inside.",
  "pro_zh": "辐角原理：设 f 在闭路 γ 内部及其上亚纯、无零点和极点在 γ 上，则 N−P=(1/2πi)∮_γ f′(z)/f(z)dz=Δ_γ arg f /(2π)，其中 N、P 为内部零点、极点数（按重数）。儒歇定理：若 f、g 在 γ 内部及上全纯，且在 γ 上 |g(z)|<|f(z)|，则 f 与 f+g 在 γ 内部零点数相同。推论：胡尔维茨定理、代数基本定理的另一证法、奈奎斯特判据。应用要点：选一个零点易数的主要项 f，把余项当 g，验证控制不等式。",
  "pro_en": "Argument principle: if f is meromorphic inside and on γ with no zeros/poles on γ, then N−P=(1/2πi)∮_γ f′/f dz=Δ_γ arg f/(2π), with N,P the numbers of zeros/poles (with multiplicity). Rouché's theorem: if f,g are holomorphic inside and on γ and |g|<|f| on γ, then f and f+g have equally many zeros inside. Corollaries: Hurwitz's theorem, another proof of FTA, Nyquist criterion. Practical tip: pick as f the dominant term whose zeros you can count, treat the rest as g, and verify the inequality.",
  "analogy_zh": "像数一间屋里的人数而不逐个看：站门口监督每个人进出时在罗盘上转过的总角度——每有一个人（零点）经过就转一圈，每有一个“影子”（极点）反向经过就反转一圈，净圈数就是人数减影子数。",
  "analogy_en": "Like counting people in a room without seeing them individually: stand at the door and track the total compass rotation as they pass — each person (zero) adds a turn, each 'shadow' (pole) reverses one; the net winding is people minus shadows.",
  "analogyLimit_zh": "罗盘类比失效：辐角原理要求 f 在围道上无零极点（否则 f′/f 不定义、辐角跳变），且必须计重数（m 重零点贡献 m 圈）。儒歇要求严格不等式 |g|<|f|，等号时不保证；类比也无法表达“同伦 f+tg 零点数连续故不变”的证明核心。",
  "analogyLimit_en": "The compass analogy breaks: the argument principle needs f free of zeros/poles on the contour (else f′/f is undefined and argument jumps), and multiplicities matter (an order-m zero contributes m turns). Rouché needs strict |g|<|f|; equality gives no guarantee; the analogy also misses the proof core — the zero count is continuous under the homotopy f+tg, hence constant.",
  "derivation_zh": "辐角原理：在零点 a（m 重）附近 f=(z−a)^m h、h(a)≠0，则 f′/f=m/(z−a)+h′/h，其中 h′/h 全纯，积分只留 m·2πi；在极点 b（p 阶）附近 f=(z−b)^{−p}h，f′/f=−p/(z−b)+h′/h，贡献 −p·2πi。把围道变形为绕各零极点的小圆求和，得 (1/2πi)∮f′/f=N−P。又因 (log f)′=f′/f，沿闭路积分 f′/f 等于 log f 的虚部变化 Δarg f，故 N−P=Δarg f /2π（绕数）。儒歇：设 h_t=f+t g，t∈[0,1]；由 |g|<|f| 得 |h_t|≥|f|−|g|>0 在 γ 上，故每个 h_t 在 γ 上无零点，零点数 N(t) 不跳变；N(t) 是整数且随 t 连续，故恒定，N(0)=N(1)，即 f 与 f+g 零点数相同。",
  "derivation_en": "Argument principle: near a zero a of order m, f=(z−a)^m h with h(a)≠0, so f′/f=m/(z−a)+h′/h; h′/h is holomorphic so only m·2πi survives; near a pole b of order p, f=(z−b)^{−p}h gives f′/f=−p/(z−b)+h′/h, contributing −p·2πi. Deform the contour into small circles to get (1/2πi)∮f′/f=N−P. Since (log f)′=f′/f, the integral equals the change in the imaginary part Δarg f, so N−P=Δarg f/2π (winding). Rouché: let h_t=f+t g; from |g|<|f|, |h_t|≥|f|−|g|>0 on γ, so no h_t has zeros on γ and the zero count N(t) can't jump; being integer-valued and continuous in t, it's constant, so N(0)=N(1) — f and f+g share the zero count.",
  "examples": [
    {
      "q_zh": "用儒歇定理数 z⁵+3z+1 在 |z|<1 内的零点数。",
      "q_en": "Use Rouché to count zeros of z⁵+3z+1 in |z|<1.",
      "a_zh": "在 |z|=1 上取 f=3z（有 1 个零点 0），g=z⁵+1，|g|≤2<3=|f|；故 f+g 与 f 零点数相同=1。",
      "a_en": "On |z|=1 take f=3z (one zero) and g=z⁵+1 with |g|≤2<3=|f|; so f+g has the same count: 1 zero."
    },
    {
      "q_zh": "证明 z⁴−5z+1 在 |z|<1 恰有 1 个零点。",
      "q_en": "Show z⁴−5z+1 has exactly one zero in |z|<1.",
      "a_zh": "在 |z|=1 取 f=−5z（1 个零点），g=z⁴+1，|g|≤2<5=|f|；由儒歇得 1 个。",
      "a_en": "On |z|=1 take f=−5z (one zero), g=z⁴+1 with |g|≤2<5=|f|; Rouché gives 1."
    },
    {
      "q_zh": "f(z)=1/z 在 |z|=1 上，(1/2πi)∮f′/f dz=?",
      "q_en": "For f(z)=1/z on |z|=1, what is (1/2πi)∮f′/f dz?",
      "a_zh": "f′/f=(−1/z²)/(1/z)=−1/z，积分=−2πi，除以 2πi 得 −1=N−P=0−1（一个一阶极点，无零点）。",
      "a_en": "f′/f=−1/z, integral=−2πi, divided by 2πi gives −1=N−P=0−1 (one simple pole, no zeros)."
    }
  ],
  "boundary_zh": "反例与易错点：f 在围道上不能有零点或极点，否则 f′/f 的积分无定义（如零点落在围道上）。儒歇必须严格 |g|<|f|：等号情形可能失效（如 f=z、g=−z 在 |z|=1 上 |g|=|f|，f+g=0 有无穷零点）。计数按重数、区分零点与极点（N−P 而非 N）；亚纯而非仅全纯时极点贡献负号。",
  "boundary_en": "Traps: f must have no zeros/poles on the contour or the f′/f integral is undefined (e.g. a zero on the curve). Rouché needs strict |g|<|f|: equality can fail (f=z, g=−z on |z|=1 gives f+g=0 with infinitely many zeros). Count with multiplicity and distinguish zeros from poles (N−P, not N); for meromorphic functions poles contribute negatively.",
  "feynman_zh": "自检：为什么 (1/2πi)∮f′/f 等于零点数减极点数？儒歇定理中“零点数不随 t 跳变”的关键理由是什么？",
  "feynman_en": "Self-check: why is (1/2πi)∮f′/f zeros minus poles? What's the key reason the zero count doesn't jump with t in Rouché?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "奈奎斯特稳定判据用辐角原理数闭环特征方程在右半平面的零点（不稳定极点）个数。",
      "scene_en": "Nyquist's stability criterion uses the argument principle to count zeros of the characteristic equation in the right half-plane (unstable poles).",
      "why_zh": "通过开环频率响应绕 (−1,0) 的圈数，就能断定闭环是否稳定。",
      "why_en": "The winding of the open-loop response around (−1,0) tells whether the closed loop is stable.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数值求根算法用辐角原理/围道积分统计某区域内根的个数，验证是否找全。",
      "scene_en": "Numerical root finders use the argument principle / contour integrals to count roots in a region, checking completeness.",
      "why_zh": "先数根再分区细化，避免漏根或重复。",
      "why_en": "Count first, then subdivide — avoiding missed or duplicated roots.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理学",
      "industry_en": "Physics",
      "scene_zh": "量子散射与共振态计数中，S 矩阵的极点/零点数由辐角原理确定。",
      "scene_en": "In quantum scattering, the count of S-matrix poles/zeros (resonances) is set by the argument principle.",
      "why_zh": "绕数给出束缚态与共振态的数目，是谱分析工具。",
      "why_en": "Winding numbers give the count of bound/resonant states — a spectral analysis tool.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后陈述辐角原理与儒歇定理；3 天后用儒歇做 3 道数零点题；7 天后讲“零点数随同伦不跳变”的证明与奈奎斯特联系。",
  "review_en": "State the argument principle and Rouché tomorrow; do three zero-counting problems in 3 days; explain the 'zero count can't jump under homotopy' proof and the Nyquist link in 7 days.",
  "lenses": [
    "engineering",
    "programming",
    "physics"
  ]
},
{
  "id": "cauchy_formula",
  "title_zh": "柯西积分公式",
  "title_en": "Cauchy Integral Formula",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "courseId": "complexana",
  "level": [
    "grad"
  ],
  "diagram": "complex",
  "core_zh": "复变函数里，若一个函数在一条闭合曲线内部“处处可导”（全纯），那么它在内部任一点的值，竟能由边界上的积分完全决定：f(z₀)=(1/2πi)∮ f(z)/(z−z₀) dz。边界“知道”内部一切——这是复分析最反直觉也最强大的结论。",
  "core_en": "In complex analysis, if a function is differentiable everywhere inside a closed curve (holomorphic), its value at any interior point is completely determined by an integral over the boundary: f(z₀)=(1/2πi)∮ f(z)/(z−z₀) dz. The boundary 'knows' the interior — the most counterintuitive yet powerful result of complex analysis.",
  "pro_zh": "柯西积分公式：若 f 在闭曲线 γ 内全纯，则 f(z₀)=(1/2πi)∮_γ f(z)/(z−z₀)dz。推论：全纯函数任意阶可导、值由边界决定、幂级数展开唯一。",
  "pro_en": "Cauchy integral formula: if f holomorphic inside closed γ, f(z₀)=(1/2πi)∮_γ f(z)/(z−z₀)dz. Corollaries: holomorphic ⇒ infinitely differentiable, value determined by boundary, unique power series.",
  "analogy_zh": "像一个封闭鼓面：只要知道鼓边一圈的振动（边界值），就能反推出鼓面内部每一点的状态——全纯函数“内部完全由边界写死”。",
  "analogy_en": "Like a closed drumhead: knowing the rim's vibration (boundary) reconstructs every interior point — a holomorphic function's interior is fully dictated by its boundary.",
  "analogyLimit_zh": "鼓面类比失效：公式要求函数在内部“全纯”（无任何奇点），一旦内部有奇点（如被积函数分母为零）结论就变（要用留数）；且是复平面上的解析事实，类比难承载。",
  "analogyLimit_en": "The drum analogy breaks: the formula needs the function holomorphic (no singularities) inside; a singularity changes everything (residues); it's an analytic fact in the complex plane.",
  "derivation_zh": "由柯西定理（全纯函数沿闭曲线积分为0）出发，对 f(z)/(z−z₀) 在挖去 z₀ 小圆后的区域应用，令小圆半径→0 即得该点值公式。",
  "derivation_en": "From Cauchy's theorem (integral of holomorphic around closed curve =0), apply to f(z)/(z−z₀) on the region minus a tiny disk around z₀; shrink the disk to get the value formula.",
  "examples": [
    {
      "q_zh": "用公式算 ∮ dz/(z−z₀)（沿含 z₀ 的闭曲线）。",
      "q_en": "Compute ∮ dz/(z−z₀) (curve enclosing z₀).",
      "a_zh": "=2πi（由公式，被积函数对应 f≡1）。",
      "a_en": "=2πi (formula with f≡1)."
    },
    {
      "q_zh": "柯西公式推出全纯函数几阶可导？",
      "q_en": "How many times differentiable does Cauchy imply?",
      "a_zh": "任意阶（实函数远没有这么好）。",
      "a_en": "Infinitely many (real functions don't enjoy this)."
    }
  ],
  "boundary_zh": "反例：内部有奇点时公式不直接成立（改用留数定理）；曲线必须正向简单闭合且函数在其闭包全纯；只在开集全纯未必到边界。",
  "boundary_en": "Counterexample: interior singularities break the formula (use residues); the curve must be simple closed positively oriented with f holomorphic on the closure; holomorphy on an open set needn't extend to the boundary.",
  "feynman_zh": "用自己的话说：为什么“边界能决定内部”？这公式反直觉在哪？",
  "feynman_en": "Why can 'the boundary determine the interior'? Where is this formula counterintuitive?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "流体、电磁、量子场中满足拉普拉斯/柯西-黎曼方程的量都用复分析。",
      "scene_en": "Potential flows, EM, and quantum fields satisfying Laplace/CR equations use complex analysis.",
      "why_zh": "柯西公式让“边界条件定解”有严格理论。",
      "why_en": "Cauchy gives rigorous 'boundary conditions determine solution' theory.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "信号处理、控制中的解析延拓与稳定性（极点位置）依赖复分析。",
      "scene_en": "Signal processing and control use analytic continuation and stability (pole locations) via complex analysis.",
      "why_zh": "系统是否稳定看传递函数在复平面的极点。",
      "why_en": "Stability is read from pole locations in the complex plane.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述柯西积分公式；3 天后算 ∮ dz/(z−z₀)；7 天后讲“全纯⇒无穷可导”。",
  "review_en": "Re-state Cauchy's integral formula tomorrow; compute ∮ dz/(z−z₀) in 3 days; explain 'holomorphic ⇒ infinitely differentiable' in 7 days.",
  "lenses": [
    "physics",
    "engineering"
  ]
}
  );
})();
