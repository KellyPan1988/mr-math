/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "heat_equation",
  "title_zh": "热方程",
  "title_en": "Heat Equation",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "courseId": "pde",
  "core_zh": "热方程 uₜ=αΔu 描述温度随时间扩散：变化率由空间的弯曲程度（拉普拉斯算子）决定。",
  "core_en": "The heat equation uₜ=αΔu says temperature diffuses: its time rate is set by spatial curvature (the Laplacian).",
  "pro_zh": "它是抛物型方程；初值问题适定，解具有无限传播速度与光滑化效应。",
  "pro_en": "It is parabolic; the initial value problem is well-posed, with infinite propagation speed and smoothing.",
  "analogy_zh": "像墨水滴进水里：一开始边界陡峭，很快被抹平成平滑分布。",
  "analogy_en": "Like ink in water: sharp initial gradients are quickly smoothed into a gentle distribution.",
  "analogyLimit_zh": "\"无限传播速度\"是模型理想化；真实材料有有限热速，需双曲型修正。",
  "analogyLimit_en": "Infinite propagation speed is an idealization; real materials need hyperbolic corrections.",
  "derivation_zh": "由傅里叶热传导定律 q=−α∇u 与能量守恒 uₜ+∇·q=0 联立得到。",
  "derivation_en": "Combine Fourier law q=−α∇u with conservation uₜ+∇·q=0.",
  "examples": [
    {
      "q_zh": "一维杆 uₜ=uₓₓ，初值 u(x,0)=sin(πx) 且两端为 0，解是什么？",
      "q_en": "For uₜ=uₓₓ on [0,1] with u(x,0)=sin(πx) and zero boundary, what is the solution?",
      "a_zh": "u=e^{−π²t}sin(πx)：正弦模态按指数衰减。",
      "a_en": "u=e^{−π²t}sin(πx): the sine mode decays exponentially."
    }
  ],
  "boundary_zh": "需要初始温度与边界条件；没有边界条件解不唯一。",
  "boundary_en": "Needs initial temperature and boundary conditions; without them the solution is not unique.",
  "feynman_zh": "为什么重要？它是所有扩散过程的原型，从热传导到期权定价都长得像它。",
  "feynman_en": "Why important? It is the prototype of all diffusion processes, from heat flow to option pricing.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "布莱克—斯科尔斯方程经变量代换可化为热方程，这是期权定价的技术核心。",
      "scene_en": "Black–Scholes transforms into the heat equation — the technical core of option pricing.",
      "why_zh": "理解光滑化效应，才能解释为什么期权价格比标的更平滑。",
      "why_en": "Smoothing explains why option prices are smoother than the underlying.",
      "lens": "finance"
    }
  ],
  "review_zh": "复习：热方程与波动方程在解的性质上差在哪？",
  "review_en": "Review: how do heat and wave equation solutions differ?",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "wave_equation",
  "title_zh": "波动方程",
  "title_en": "Wave Equation",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "trigonometry",
  "courseId": "pde",
  "core_zh": "波动方程 uₜₜ=c²Δu 描述振动传播：二阶时间导数意味着初始位置和初始速度都要给定。",
  "core_en": "uₜₜ=c²Δu describes propagating oscillations; the second time derivative requires both initial position and velocity.",
  "pro_zh": "它是双曲型方程；一维解为 d’Alembert 公式 u=F(x−ct)+G(x+ct)，即左右行波叠加。",
  "pro_en": "It is hyperbolic; in 1D d’Alembert gives u=F(x−ct)+G(x+ct), a sum of left and right traveling waves.",
  "analogy_zh": "像抖动绳子：一个波峰向右跑，另一个向左跑，绳子形状是两者之和。",
  "analogy_en": "Like shaking a rope: one crest runs right, another left; the rope shape is their sum.",
  "analogyLimit_zh": "线性方程允许波互相穿过不改变形状；真实介质中的非线性会产生孤立子与激波。",
  "analogyLimit_en": "Linear waves pass through unchanged; nonlinear media produce solitons and shocks.",
  "derivation_zh": "对弦的微元应用牛顿第二定律，小振幅近似下张力竖直分量正比于 uₓₓ，即得方程。",
  "derivation_en": "Apply Newton’s law to a string element; small-amplitude tension gives a vertical force proportional to uₓₓ.",
  "examples": [
    {
      "q_zh": "一维波动方程 c=1，初位移 sin x、初速 0，解是什么？",
      "q_en": "For c=1 with initial displacement sin x and zero velocity, what is the solution?",
      "a_zh": "u=sin x cos t：驻波，由两个反向行波叠加。",
      "a_en": "u=sin x cos t: a standing wave from two opposite traveling waves."
    }
  ],
  "boundary_zh": "需要有界域上的边界条件（固定/自由）；无限域问题需辐射条件。",
  "boundary_en": "Bounded domains need boundary conditions (fixed/free); unbounded ones need radiation conditions.",
  "feynman_zh": "为什么重要？因为声、光、地震波、量子波函数都共享这套数学骨架。",
  "feynman_en": "Why important? Sound, light, seismic waves and quantum wavefunctions share this skeleton.",
  "realWorld": [
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "建筑声学与乐器设计用波动方程预测驻波与共振频率。",
      "scene_en": "Architectural acoustics and instrument design use the wave equation to predict standing waves and resonance.",
      "why_zh": "知道模态形状，才能摆放吸音材料而不破坏音色。",
      "why_en": "Knowing mode shapes lets you place absorbers without killing timbre.",
      "lens": "design"
    }
  ],
  "review_zh": "自问：为什么维数越高，\"波\"越难画？",
  "review_en": "Ask: why do waves get harder to picture in higher dimensions?",
  "lenses": [
    "physics",
    "design"
  ]
},
{
  "id": "laplace_equation",
  "title_zh": "拉普拉斯方程",
  "title_en": "Laplace Equation",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "grad"
  ],
  "diagram": "vector",
  "courseId": "pde",
  "core_zh": "Δu=0 描述\"没有源\"的平衡态：每一点的值等于周围值的平均，解称为调和函数。",
  "core_en": "Δu=0 describes a source-free equilibrium: each value equals the average of its neighbors; solutions are harmonic.",
  "analogy_zh": "像一张被均匀拉平的橡皮膜：没有外力按压时，任何点的高度都是周围的平均。",
  "analogy_en": "Like a rubber sheet pulled flat: with no external push, every point sits at the average of its neighbors.",
  "analogyLimit_zh": "平均值性质要求解足够光滑；有奇点时需在奇点处加源项变成泊松方程。",
  "analogyLimit_en": "The mean-value property needs smoothness; singularities require a source term (Poisson equation).",
  "derivation_zh": "由平均值性质反推：对任意小球，u(中心)=球面平均；令半径趋于零即得 Δu=0。",
  "derivation_en": "From the mean-value property over small balls, shrink the radius to obtain Δu=0.",
  "examples": [
    {
      "q_zh": "验证 u=x²−y² 是否调和。",
      "q_en": "Check whether u=x²−y² is harmonic.",
      "a_zh": "uₓₓ=2, uᵧᵧ=−2，和为 0，故调和；它是复解析函数 z² 的实部。",
      "a_en": "uₓₓ=2, uᵧᵧ=−2 sum to 0, so yes; it is the real part of the analytic function z²."
    }
  ],
  "boundary_zh": "调和函数在闭域上的极值必在边界取得（最大值原理）。",
  "boundary_en": "A harmonic function attains its extrema on the boundary (maximum principle).",
  "feynman_zh": "为什么优美？因为\"局部平均=整体平衡\"这一条性质就决定了几乎所有行为。",
  "feynman_en": "Why elegant? One property — local average equals global balance — determines nearly everything.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "静电势在无电荷区域满足拉普拉斯方程，有限元法据此计算绝缘设计。",
      "scene_en": "Electrostatic potential satisfies Laplace’s equation in charge-free regions; FEM uses it for insulation design.",
      "why_zh": "最大值原理保证场强峰值出现在电极表面而非空间内部。",
      "why_en": "The maximum principle guarantees peak field strength at electrodes, not in the interior.",
      "lens": "engineering"
    }
  ],
  "review_zh": "复习：狄利克雷问题与诺伊曼问题的区别？",
  "review_en": "Review: difference between Dirichlet and Neumann problems?",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "separation_of_variables_pde",
  "title_zh": "分离变量法（PDE）",
  "title_en": "Separation of Variables for PDEs",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "courseId": "pde",
  "core_zh": "假设解能写成\"只含 x 的函数 × 只含 t 的函数\"，偏微分方程就降成几个常微分方程。",
  "core_en": "Assume u=X(x)T(t); the PDE splits into several ODEs — the main workhorse for linear PDEs.",
  "pro_zh": "代入后令各部分等于同一分离常数，得到空间本征值问题与时间方程；解是本征函数的叠加（级数）。",
  "pro_en": "Equate separated parts to a common constant, solve the spatial eigenvalue problem and time equation, then superpose modes.",
  "analogy_zh": "像把和弦拆成单音：先分别研究每个音，再按权重叠回整首曲子。",
  "analogy_en": "Like splitting a chord into notes: study each note, then recombine with weights.",
  "analogyLimit_zh": "要求方程线性、区域规则、边界条件齐次；复杂几何需要数值方法。",
  "analogyLimit_en": "Requires linearity, regular domains and homogeneous boundaries; complex geometry needs numerics.",
  "derivation_zh": "以热方程为例代入 XT，除以 XT 得 T′/(αT)=X″/X=−λ，分别解两个 ODE 并用边界条件定 λ。",
  "derivation_en": "Substitute XT into the heat equation, divide to get T′/(αT)=X″/X=−λ, solve both ODEs and fix λ by boundaries.",
  "examples": [
    {
      "q_zh": "写出热方程在 0<x<L、两端为零时的分离形式。",
      "q_en": "Write the separated form of the heat equation on 0<x<L with zero ends.",
      "a_zh": "Xₙ=sin(nπx/L)，Tₙ=e^{−α(nπ/L)²t}，通解为 Σ bₙXₙTₙ。",
      "a_en": "Xₙ=sin(nπx/L), Tₙ=e^{−α(nπ/L)²t}, general solution Σ bₙXₙTₙ."
    }
  ],
  "boundary_zh": "系数 bₙ 由初值做傅里叶展开得到；展开收敛性需单独检查。",
  "boundary_en": "Coefficients bₙ come from the Fourier expansion of initial data; convergence must be checked.",
  "feynman_zh": "为什么核心？因为它把\"解偏微分方程\"变成\"做一次傅里叶展开\"。",
  "feynman_en": "Why central? It turns solving a PDE into doing one Fourier expansion.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子力学中定态薛定谔方程正是分离变量后得到的空间本征问题。",
      "scene_en": "The time-independent Schrödinger equation is the spatial eigenvalue problem from separation of variables.",
      "why_zh": "能级离散化就是本征值离散化，这是理解光谱的钥匙。",
      "why_en": "Quantized energy levels are discrete eigenvalues — the key to spectra.",
      "lens": "physics"
    }
  ],
  "review_zh": "自问：为什么分离常数必须取负值？",
  "review_en": "Ask: why must the separation constant be negative?",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "boundary_conditions",
  "title_zh": "边界条件",
  "title_en": "Boundary Conditions",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "measureBar",
  "courseId": "pde",
  "core_zh": "偏微分方程必须配边界条件才有唯一解：狄利克雷给值，诺伊曼给法向导数，罗宾给两者组合。",
  "core_en": "A PDE needs boundary conditions for uniqueness: Dirichlet prescribes values, Neumann normal derivatives, Robin a combination.",
  "pro_zh": "三类条件分别对应固定温度、绝热边界、对流换热；适定性要求条件数量与方程阶数匹配。",
  "pro_en": "The three types model fixed temperature, insulation and convection; well-posedness needs the right count for the equation order.",
  "analogy_zh": "像给一幅画装框：不装框，画面可以无限延伸，问题没有确定答案。",
  "analogy_en": "Like framing a painting: without a frame the picture extends indefinitely and has no definite answer.",
  "analogyLimit_zh": "条件给多了会无解，给少了会解不唯一；双曲型方程还需要初始条件。",
  "analogyLimit_en": "Too many conditions give no solution, too few give many; hyperbolic equations also need initial data.",
  "derivation_zh": "通过积分形式的守恒律确定边界上应指定什么量；再用能量估计证明适定性。",
  "derivation_en": "Integral conservation laws determine what to prescribe on the boundary; energy estimates prove well-posedness.",
  "examples": [
    {
      "q_zh": "一维杆左端恒温 0、右端绝热，写出边界条件。",
      "q_en": "A rod has temperature 0 at the left end and insulation at the right; write the boundary conditions.",
      "a_zh": "u(0,t)=0，uₓ(L,t)=0：一个狄利克雷、一个诺伊曼条件。",
      "a_en": "u(0,t)=0, uₓ(L,t)=0: one Dirichlet and one Neumann condition."
    }
  ],
  "boundary_zh": "混合边界条件在不同边界段可不同类型，但交界处需相容性。",
  "boundary_en": "Mixed conditions allow different types on different segments but require compatibility at junctions.",
  "feynman_zh": "为什么值得单独学？因为工程仿真里 90% 的建模错误都出在边界条件。",
  "feynman_en": "Why study it separately? About 90% of modeling errors in simulation come from boundary conditions.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "有限元仿真中，把对流边界误设为绝热会导致温度预测严重偏差。",
      "scene_en": "In FEM, mistaking convection for insulation causes large temperature prediction errors.",
      "why_zh": "边界条件就是把物理环境翻译成数学的入口。",
      "why_en": "Boundary conditions are the translation layer from physical environment to mathematics.",
      "lens": "engineering"
    }
  ],
  "review_zh": "自问：我的问题该给几类条件？是否适定？",
  "review_en": "Ask: which type of condition does my problem need, and is it well-posed?",
  "lenses": [
    "engineering",
    "physics"
  ]
},
{
  "id": "fourier_series_pde",
  "title_zh": "傅里叶级数与 PDE",
  "title_en": "Fourier Series in PDEs",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "trigonometry",
  "courseId": "pde",
  "core_zh": "傅里叶级数把任意周期函数写成正弦余弦之和，于是每个频率模态可独立演化，再叠加回去。",
  "core_en": "Fourier series writes a periodic function as sines and cosines, so each frequency mode evolves independently and can be summed back.",
  "pro_zh": "系数由正交性给出 aₙ=(1/π)∫f cos(nx)dx；平方可积意义下级数收敛，吉布斯现象出现在跳变处。",
  "pro_en": "Coefficients come from orthogonality, aₙ=(1/π)∫f cos(nx)dx; convergence is in L², with Gibbs oscillation at jumps.",
  "analogy_zh": "像把一段声音拆成频谱，逐个调节每个音量的大小，再合成原声。",
  "analogy_en": "Like decomposing sound into a spectrum, adjusting each frequency’s volume, then resynthesizing.",
  "analogyLimit_zh": "非周期函数要用傅里叶变换；不连续点的级数不一致收敛，不能逐点随意求导。",
  "analogyLimit_en": "Non-periodic functions need the transform; at jumps convergence is not uniform, so termwise differentiation can fail.",
  "derivation_zh": "利用三角函数系在 [−π,π] 上的正交性，两边乘 cos(nx) 积分即可求出系数。",
  "derivation_en": "Use orthogonality of trigonometric systems on [−π,π]; multiply by cos(nx) and integrate to extract coefficients.",
  "examples": [
    {
      "q_zh": "把方波 f(x)=sign(sin x) 展开为傅里叶级数。",
      "q_en": "Expand the square wave f(x)=sign(sin x) in Fourier series.",
      "a_zh": "f=4/π( sin x + sin3x/3 + sin5x/5 + ⋯ )，只含奇次谐波。",
      "a_en": "f=4/π(sin x + sin3x/3 + sin5x/5 + ⋯), only odd harmonics."
    }
  ],
  "boundary_zh": "级数的收敛意义（逐点/L²/一致）必须说明，否则容易得出错误结论。",
  "boundary_en": "Always state the mode of convergence (pointwise/L²/uniform) or conclusions may be wrong.",
  "feynman_zh": "为什么划时代？因为它让\"解 PDE\"和\"做频谱分析\"成为同一件事。",
  "feynman_en": "Why revolutionary? It makes solving PDEs and spectral analysis the same activity.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "信号去噪就是把高频傅里叶系数压小后再重构。",
      "scene_en": "Signal denoising shrinks high-frequency Fourier coefficients before reconstruction.",
      "why_zh": "理解模态独立性，才知道为什么可以逐个频率处理而互相不干扰。",
      "why_en": "Mode independence explains why frequencies can be processed separately.",
      "lens": "datascience"
    }
  ],
  "review_zh": "复习：为什么正交性如此关键？",
  "review_en": "Review: why is orthogonality so crucial?",
  "lenses": [
    "engineering",
    "datascience"
  ]
},
{
  "id": "navier_stokes",
  "title_zh": "纳维—斯托克斯方程",
  "title_en": "Navier–Stokes Equations",
  "subjectId": "analysis",
  "subject_zh": "分析",
  "subject_en": "Analysis",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "vector",
  "courseId": "pde",
  "core_zh": "它把牛顿第二定律写成连续介质形式：惯性=压力梯度+黏性扩散+外力，是流体运动的统一方程。",
  "core_en": "Newton’s law for continua: inertia = pressure gradient + viscous diffusion + body force — the unified equation of fluid motion.",
  "pro_zh": "ρ(uₜ+u·∇u)=−∇p+μΔu+f，另需不可压条件 ∇·u=0；非线性对流项 u·∇u 带来湍流与求解困难。",
  "pro_en": "ρ(uₜ+u·∇u)=−∇p+μΔu+f with ∇·u=0; the nonlinear convection term causes turbulence and computational difficulty.",
  "analogy_zh": "像给每一小团流体记账：谁推了它、它被黏住多少、它自己带着多少动量。",
  "analogy_en": "Like bookkeeping for each fluid parcel: who pushed it, how much viscosity dragged it, how much momentum it carries.",
  "analogyLimit_zh": "连续介质假设在稀薄气体与微纳尺度失效；湍流建模仍依赖统计近似。",
  "analogyLimit_en": "Continuum assumption fails for rarefied gases and nanoscale; turbulence still needs statistical closures.",
  "derivation_zh": "对控制体分别写质量、动量守恒，用应力张量本构关系把黏性项写成 μΔu。",
  "derivation_en": "Write mass and momentum balances for a control volume, then use the stress constitutive law to get μΔu.",
  "examples": [
    {
      "q_zh": "不可压无黏、无外力的欧拉方程形式是什么？",
      "q_en": "What is the form of incompressible inviscid Euler equations with no body force?",
      "a_zh": "uₜ+u·∇u=−∇p/ρ，且 ∇·u=0；黏性项消失但非线性保留。",
      "a_en": "uₜ+u·∇u=−∇p/ρ with ∇·u=0; viscosity drops out but nonlinearity stays."
    }
  ],
  "boundary_zh": "三维光滑解的存在性是千禧年难题；工程中通常使用雷诺平均或大涡模拟。",
  "boundary_en": "Global smooth solvability in 3D is a Millennium Prize problem; engineering uses RANS or LES.",
  "feynman_zh": "为什么伟大？因为它用四个方程描述了从血管流动到气候系统的所有流体现象。",
  "feynman_en": "Why great? A handful of equations describe everything from blood flow to climate.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "飞机外形与船舶阻力优化依赖求解纳维—斯托克斯方程。",
      "scene_en": "Aircraft shaping and ship drag optimization rely on solving Navier–Stokes equations.",
      "why_zh": "知道黏性项的作用，才能理解为什么减阻设计要控制边界层。",
      "why_en": "Understanding the viscous term explains why drag reduction targets the boundary layer.",
      "lens": "engineering"
    }
  ],
  "review_zh": "自问：线性化后为什么得到的是斯托克斯方程？",
  "review_en": "Ask: why does linearization yield the Stokes equations?",
  "lenses": [
    "engineering",
    "physics"
  ]
}
  );
})();
