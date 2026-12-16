/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "dg_curve",
  "title_zh": "曲线的参数化与弧长",
  "title_en": "Parametrized Curves & Arc Length",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "曲线是「一维的轨迹」。我们用参数 t 把一段实数区间映到空间里：r(t)=(x(t),y(t),z(t))。参数化就像给曲线上每一点贴一个「时间标签」，让质点沿时间流动，就画出整条曲线。弧长则是曲线真正的「几何长度」——把曲线切成无数小段，每段近似成直线，再把长度累加起来。关键洞见：长度只取决于轨迹的形状，与我们用快还是慢、用什么参数去走它无关。",
  "core_en": "A curve is a one-dimensional trace. We map an interval of real numbers into space via a parameter t: r(t)=(x(t),y(t),z(t)). Parametrization tags each point with a 'time'; letting a particle flow in time draws the whole curve. Arc length is the curve's true geometric length — chop the curve into tiny pieces, approximate each by a straight line, and sum. Key insight: length depends only on the shape of the trace, not on how fast or with which parameter we traverse it.",
  "pro_zh": "正则曲线是光滑映射 r:I→ℝⁿ，满足 r'(t)≠0（处处有非零速度，保证切线存在）。速度向量 r'(t) 的大小 |r'(t)| 称为速率。从 t₀ 到 t 的弧长定义为 s(t)=∫₍ₜ₀₎ᵗ |r'(u)|du。若改用弧长本身作参数（即 |r'(s)|≡1），称为弧长参数化或单位速度参数化，这是最自然的参数。切向量（单位）为 T(t)=r'(t)/|r'(t)|，它是曲线在该点的瞬时前进方向。",
  "pro_en": "A regular curve is a smooth map r:I→ℝⁿ with r'(t)≠0 everywhere (nonzero speed, guaranteeing a tangent). The magnitude |r'(t)| is the speed. Arc length from t₀ to t is s(t)=∫|r'(u)|du. Reparametrizing by arc length itself (|r'(s)|≡1) gives the natural, unit-speed parametrization. The unit tangent vector is T(t)=r'(t)/|r'(t)|, the instantaneous direction of travel.",
  "analogy_zh": "像用一支笔在纸上画线：参数 t 是你的「作画时间」，笔尖的位置是 r(t)；画得快慢（参数化速度）可以变，但整条线的长度不变。弧长参数化就是「匀速用笔」，每走一秒笔尖走过的纸面距离都一样，这样「走多远」和「用多久」合二为一。",
  "analogy_en": "Like drawing a line with a pen: parameter t is your 'painting time', the nib position is r(t); you may draw faster or slower (parametrization speed), but the line's length is fixed. Arc-length parametrization is 'drawing at constant speed' — each second covers the same paper distance, so 'how far' and 'how long' merge into one.",
  "analogyLimit_zh": "「作画时间」类比会失效：如果笔尖在某处停住（r'(t)=0），正则性被破坏，切线不再定义，虽然轨迹看上去仍是条光滑曲线；此外参数 t 未必是物理时间，它可能只是纯粹的数学标签，例如角度、经度。",
  "analogyLimit_en": "The 'painting time' analogy breaks: if the nib pauses (r'(t)=0), regularity fails and the tangent is undefined, even though the trace still looks smooth; also t need not be physical time — it may be a pure mathematical label such as an angle or longitude.",
  "derivation_zh": "弧长公式来自「折线逼近」。取分割 t₀<t₁<…<tₙ，把相邻点用直线连起，第 i 段长 Δsᵢ≈|r(tᵢ₋₁+Δt)−r(tᵢ₋₁)|。由泰勒展开 r(t+Δt)−r(t)=r'(t)Δt+o(Δt)，故 Δsᵢ≈|r'(tᵢ₋₁)|Δtᵢ。求和并令网格变细（max Δt→0），得到 s=∫|r'(t)|dt。由于正则曲线 |r'|>0，s(t) 严格单调递增，存在反函数 t(s)，代入 r(t(s)) 即得 |d r/ds|=1 的弧长参数化。",
  "derivation_en": "The arc-length formula comes from polygonal approximation. Take a partition and connect consecutive points by straight segments; segment i has length ≈|r(t_i)−r(t_{i−1})|. Taylor gives r(t+Δt)−r(t)=r'(t)Δt+o(Δt), so Δs_i≈|r'(t_{i−1})|Δt_i. Summing and refining the mesh (max Δt→0) yields s=∫|r'(t)|dt. Since |r'|>0 for a regular curve, s(t) is strictly increasing, so t(s) exists and r(t(s)) has |dr/ds|=1 — the arc-length parametrization.",
  "examples": [
    {
      "q_zh": "求圆 r(t)=(a·cos t, a·sin t), t∈[0,2π] 的弧长与速率。",
      "q_en": "Find the arc length and speed of the circle r(t)=(a cos t, a sin t), t∈[0,2π].",
      "a_zh": "r'(t)=(−a·sin t, a·cos t)，速率 |r'|=√(a²sin²t+a²cos²t)=a；弧长 L=∫₀^{2π} a dt=2πa。若用弧长参数 s=at，则 r(s)=(a·cos(s/a), a·sin(s/a)) 为单位速度。",
      "a_en": "r'(t)=(−a sin t, a cos t), speed |r'|=a; arc length L=∫₀^{2π} a dt=2πa. With s=at, r(s)=(a cos(s/a), a sin(s/a)) is unit speed."
    },
    {
      "q_zh": "求圆柱螺旋线 r(t)=(a·cos t, a·sin t, b·t) 从 t=0 到 t=2π 的弧长。",
      "q_en": "Find the arc length of the helix r(t)=(a cos t, a sin t, b t) from t=0 to 2π.",
      "a_zh": "r'(t)=(−a·sin t, a·cos t, b)，|r'|=√(a²+b²) 为常数；L=∫₀^{2π}√(a²+b²) dt=2π√(a²+b²)。这正是「把圆柱侧面展开成一圈直角三角形」后斜边的长度。",
      "a_en": "r'(t)=(−a sin t, a cos t, b), |r'|=√(a²+b²) constant; L=2π√(a²+b²). Geometrically this is the hypotenuse when the cylinder is unrolled into a right triangle."
    }
  ],
  "boundary_zh": "反例：尖点与停顿处 r'(t)=0（如 r(t)=(t²,t³) 在 t=0 的尖点）不是正则曲线，弧长积分仍可做，但切线、曲率无定义。另：参数化不唯一，同一轨迹可有无限多种参数；正则性要求是「参数化」的性质，而非轨迹本身的性质——换一个好参数可救回一条坏参数化的曲线。",
  "boundary_en": "Counterexample: cusps where r'(t)=0 (e.g. r(t)=(t²,t³) at t=0) are not regular; the arc-length integral still works, but tangent and curvature are undefined. Also parametrization is non-unique: one trace has infinitely many parametrizations; regularity is a property of the parametrization, not the trace — a better parameter can rescue a badly parametrized curve.",
  "feynman_zh": "用自己的话说：为什么弧长 integral |r'(t)|dt 与参数化无关，只与轨迹形状有关？正则条件 r'(t)≠0 为什么必须？把螺旋线展开成平面直线这个想法，能帮你记住弧长公式吗？",
  "feynman_en": "Explain in your own words why ∫|r'(t)|dt is independent of parametrization and depends only on the trace; why r'(t)≠0 is required; and how unrolling a helix into a straight line helps you remember the arc-length formula.",
  "realWorld": [
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "字体轮廓、贝塞尔曲线与样条、相机运动轨迹都用参数曲线表示，动画按弧长参数化才能保证匀速运动。",
      "scene_en": "Font outlines, Bézier curves/splines and camera paths are parametric curves; arc-length parametrization ensures constant-speed animation.",
      "why_zh": "若直接用参数 t 做动画，曲线弯密处会显得变慢；按弧长走才能得到视觉上均匀的运动。",
      "why_en": "Using raw t makes motion appear slower where the curve is dense; arc length yields visually uniform motion.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "道路与铁路的缓和曲线（回旋线）、CNC 刀具路径、过山车轨道都需先算弧长与切线方向。",
      "scene_en": "Road/rail transition curves (clothoids), CNC tool paths and roller-coaster tracks require arc length and tangent direction.",
      "why_zh": "弧长决定材料用量与行程，切线/曲率决定离心加速度，直接关系安全与加工精度。",
      "why_en": "Arc length determines material and travel; tangent/curvature set centrifugal acceleration — vital for safety and precision.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "质点运动轨迹 r(t) 的速度大小就是速率 |r'(t)|，路程就是弧长。",
      "scene_en": "For a particle trajectory r(t), speed is |r'(t)| and distance traveled is arc length.",
      "why_zh": "这是从运动学进入曲线几何的桥梁：把「时间参数」换成「空间弧长」，就得到纯几何描述。",
      "why_en": "This bridges kinematics and geometry: swapping 'time' for 'arc length' gives a purely geometric description.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述正则曲线与弧长公式；3 天后独立算出圆与螺旋线的弧长；7 天后讲清「弧长为何与参数无关」和「正则条件的意义」，并解释尖点处发生了什么。",
  "review_en": "Re-state regular curves and the arc-length formula tomorrow; compute the circle and helix arc lengths in 3 days; in 7 days explain why arc length is parametrization-independent, the role of regularity, and what happens at a cusp.",
  "lenses": [
    "programming",
    "engineering",
    "physics"
  ]
},
{
  "id": "dg_frenet",
  "title_zh": "Frenet 标架与曲率挠率",
  "title_en": "Frenet Frame, Curvature & Torsion",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "vector",
  "core_zh": "沿曲线行走时，随身带一套「随动坐标系」：切向 T 指向你前进的方向，主法向 N 指向你弯倒的方向（曲线「内侧」），副法向 B=T×N 垂直于弯曲所在的平面。这三个互相垂直的单位向量构成 Frenet 标架。再用两个数刻画这条曲线：曲率 κ 量「拐弯有多急」，挠率 τ 量「扭曲出平面有多厉害」。κ 与 τ 一起，能唯一确定一条曲线（相差刚体运动）。",
  "core_en": "As you travel along a curve, carry a moving coordinate frame: the tangent T points forward, the principal normal N points toward the side you bend (the curve's 'inside'), and the binormal B=T×N is perpendicular to the plane of bending. These three orthonormal vectors form the Frenet frame. Two numbers finish the description: curvature κ measures 'how sharply you turn', torsion τ measures 'how much you twist out of the plane'. Together κ and τ determine a curve up to rigid motion.",
  "pro_zh": "对弧长参数曲线，单位切向 T=r'(s)，曲率 κ=|T'(s)|，主法向 N=T'/κ（κ≠0 时），副法向 B=T×N。一般参数下 κ=|r'×r''|/|r'|³，τ=(r'×r'')·r''' / |r'×r''|²。Frenet 公式（弧长参数）为：T'=κN，N'=−κT+τB，B'=−τN。写成矩阵，标架的导数由反对称矩阵 [[0,κ,0],[−κ,0,τ],[0,−τ,0]] 作用，反映标架只作「旋转」不伸缩。",
  "pro_en": "For a unit-speed curve, T=r'(s), curvature κ=|T'(s)|, principal normal N=T'/κ (when κ≠0), binormal B=T×N. In arbitrary parameter: κ=|r'×r''|/|r'|³, τ=(r'×r'')·r''' / |r'×r''|². The Frenet formulas (arc length) are: T'=κN, N'=−κT+τB, B'=−τN. In matrix form the frame's derivative is an antisymmetric matrix [[0,κ,0],[−κ,0,τ],[0,−τ,0]] acting on the frame — the frame only rotates, never stretches.",
  "analogy_zh": "像开车：方向盘打死程度就是曲率 κ（转得急），路面有没有倾斜扭动就像挠率 τ。你坐车时的「随车坐标系」——车头朝前是 T，侧向被甩的方向是 N，竖直向上是 B——就是一个 Frenet 标架；弯道越急、路面越扭，这三个方向变化越快。",
  "analogy_en": "Like driving: how hard you turn the wheel is curvature κ, and whether the road twists/banks is torsion τ. Your 'car frame' — forward = T, the side you're flung toward = N, upward = B — is a Frenet frame; sharper bends and twistier roads make these directions change faster.",
  "analogyLimit_zh": "车架类比失效：Frenet 标架是纯几何的，与车速无关；而且当道路笔直（κ=0）时「侧向」N 突然没有定义——这是标架奇异，不是道路奇异。另外 Frenet 标架对 κ=0 的点很脆弱，工程中常用更稳健的「平行移动标架」（Bishop 标架）替代。",
  "analogyLimit_en": "The car-frame analogy breaks: the Frenet frame is purely geometric, independent of speed; and on a straight road (κ=0) the 'side' N suddenly has no definition — a singularity of the frame, not the road. Frenet frames are fragile where κ=0, so engineering often uses the more robust parallel-transport (Bishop) frame.",
  "derivation_zh": "从 T 是单位向量出发：T·T=1 求导得 2T·T'=0，故 T'⊥T，于是 T'沿 N 方向，定义 κ=|T'|≥0，N=T'/κ。再看 B=T×N，因 B 也是单位向量，B'⊥B；又 B'=T'×N+T×N'，其中 T'∥N 使 T'×N=0，故 B'=T×N'⊥T。B'同时垂直于 B 与 T，只能沿 N：记 B'=−τN，τ 即挠率。最后 N=B×T，求导 N'=B'×T+B×T'=(−τN)×T+B×(κN)=−τ(N×T)+κ(B×N)=−τ(−B)+κ(−T)=−κT+τB。三条 Frenet 公式得证。",
  "derivation_en": "Since T is a unit vector, T·T=1 differentiates to T·T'=0, so T'⊥T and T' lies along N; define κ=|T'|≥0 and N=T'/κ. For B=T×N, B is unit so B'⊥B; also B'=T'×N+T×N', with T'∥N killing the first term, so B'=T×N'⊥T. Being perpendicular to both B and T, B' must be along N: write B'=−τN, defining torsion. Finally N=B×T gives N'=B'×T+B×T'=(−τN)×T+B×(κN)=−κT+τB. The three Frenet formulas follow.",
  "examples": [
    {
      "q_zh": "求圆 r(t)=(a·cos t, a·sin t, 0) 的曲率与挠率。",
      "q_en": "Find the curvature and torsion of the circle r(t)=(a cos t, a sin t, 0).",
      "a_zh": "平面曲线 ⇒ τ=0。曲率 κ=|r'×r''|/|r'|³：r'=(−a·sin t,a·cos t,0)，r''=(−a·cos t,−a·sin t,0)，r'×r''=(0,0,a²)，|r'×r''|=a²，|r'|=a，故 κ=a²/a³=1/a。半径越大越平缓，符合直觉。",
      "a_en": "Planar ⇒ τ=0. κ=|r'×r''|/|r'|³: r'=(−a sin t,a cos t,0), r''=(−a cos t,−a sin t,0), r'×r''=(0,0,a²), |r'×r''|=a², |r'|=a, so κ=1/a — larger radius, gentler bend."
    },
    {
      "q_zh": "求螺旋线 r(t)=(a·cos t, a·sin t, b·t) 的曲率与挠率。",
      "q_en": "Find curvature and torsion of the helix r(t)=(a cos t, a sin t, b t).",
      "a_zh": "计算得 r'=(−a·sin t,a·cos t,b)，r''=(−a·cos t,−a·sin t,0)，r'''=(a·sin t,−a·cos t,0)。r'×r''=(ab·sin t,−ab·cos t,a²)，|r'×r''|=a√(a²+b²)，|r'|³=(a²+b²)^{3/2}，故 κ=a/(a²+b²)；又 (r'×r'')·r'''=a²b，故 τ=a²b/[a²(a²+b²)]=b/(a²+b²)。κ、τ 均为常数——螺旋线是「最均匀弯曲又均匀扭转」的曲线。",
      "a_en": "With r'=(−a sin t,a cos t,b), r''=(−a cos t,−a sin t,0), r'''=(a sin t,−a cos t,0): r'×r''=(ab sin t,−ab cos t,a²), |r'×r''|=a√(a²+b²), |r'|³=(a²+b²)^{3/2}, so κ=a/(a²+b²); and τ=(a²b)/(a²(a²+b²))=b/(a²+b²). Both constant — the helix bends and twists most uniformly."
    }
  ],
  "boundary_zh": "反例与易错点：①直线 κ=0，N 与 B 无法定义，Frenet 标架整体失效；②拐点处 κ=0（如 y=x³ 在原点的曲率变号）N 会突然翻转 180°，标架不连续；③挠率 τ 的符号依赖曲线定向与 B 的选取，「正/负挠率」不是内蕴量；④不要把曲率 κ=|T'|（弧长参数）与一般参数的 |r''| 混为一谈，后者不是曲率。",
  "boundary_en": "Pitfalls: (1) a straight line has κ=0, so N and B are undefined and the whole Frenet frame fails; (2) at an inflection point (κ=0, e.g. y=x³ at origin) N flips 180° and the frame jumps; (3) the sign of torsion depends on orientation and the choice of B — 'positive torsion' is not intrinsic; (4) don't confuse κ=|T'| (arc length) with |r''| in arbitrary parameter, which is not the curvature.",
  "feynman_zh": "自检：为什么平面曲线的挠率一定是 0？为什么半径 a 的圆曲率是 1/a 而不是 a？如果一条曲线 κ>0 恒成立且 τ≡0，你能断定它一定是平面圆吗（提示：κ 可以随弧长变化）？Frenet 三条公式里的反对称矩阵说明标架只做什么运动？",
  "feynman_en": "Self-check: why is torsion of a planar curve always 0? Why is the curvature of a radius-a circle 1/a and not a? If κ>0 always and τ≡0, must the curve be a circle (hint: κ may vary with arc length)? What does the antisymmetric matrix in the Frenet formulas tell you the frame only does?",
  "realWorld": [
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "过山车与高速铁路设计中，曲率直接决定向心加速度 a=v²κ，挠率决定轨道的扭曲程度，二者受限于人体耐受与-safe性。",
      "scene_en": "In roller-coaster and high-speed rail design, curvature sets centripetal acceleration a=v²κ and torsion sets track twisting — both limited by human tolerance and safety.",
      "why_zh": "Frenet 标架把「弯」和「扭」拆成正交的两个量，让工程师能分别限定横向加速度与侧滚角速度。",
      "why_en": "The Frenet frame splits 'bend' and 'twist' into orthogonal quantities, letting engineers bound lateral acceleration and roll rate separately.",
      "lens": "engineering"
    },
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "沿曲线生成管道、毛发、血管扫掠体时，需要沿中心线建立截面标架，Frenet 标架是最自然的选择（κ=0 处改用平行移动标架）。",
      "scene_en": "When sweeping tubes, hair or blood vessels along a centerline, a frame is needed for the cross-section; the Frenet frame is natural (switching to parallel-transport frames where κ=0).",
      "why_zh": "标架决定截面如何随曲线旋转，直接影响网格是否扭转、打结。",
      "why_en": "The frame decides how the cross-section rotates along the curve, directly affecting mesh twisting and kinking.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "均匀磁场中带电粒子的轨迹是螺旋线，其回旋半径与螺距由洛伦兹力决定，正好对应 κ 与 τ。",
      "scene_en": "A charged particle in a uniform magnetic field traces a helix whose gyroradius and pitch are set by the Lorentz force — exactly κ and τ.",
      "why_zh": "曲率给出回旋频率，挠率给出沿场方向的漂移，Frenet 描述与动力学完全吻合。",
      "why_en": "Curvature gives the gyrofrequency and torsion the drift along the field — the Frenet description matches the dynamics exactly.",
      "lens": "physics"
    }
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动切向量观察 Frenet 标架：沿曲线移动一个点，拖动箭头改变其切向 T，观察主法向 N（指向弯曲内侧）、副法向 B=T×N 如何随之更新；弯曲越急处 T 与 N 变化越快，直观感受曲率 κ=|T'|。",
    "prompt_en": "Drag the tangent vector to explore the Frenet frame: move a point along the curve and drag the arrow to set its tangent T; watch the principal normal N (pointing to the inside of the bend) and binormal B=T×N update. Where the curve bends sharply, T and N change faster — feel curvature κ=|T'|.",
    "params": {}
  },
  "review_zh": "1 天后复述 Frenet 标架与三条公式；3 天后算出圆与螺旋线的 κ、τ；7 天后推导 Frenet 公式、解释 κ=0 的奇异性，并讲清「κ 与 τ 唯一确定曲线」这句话。",
  "review_en": "Re-state the Frenet frame and three formulas tomorrow; compute κ,τ for the circle and helix in 3 days; in 7 days derive the Frenet formulas, explain the κ=0 singularity, and discuss 'κ and τ determine the curve'.",
  "lenses": [
    "engineering",
    "programming",
    "physics"
  ]
},
{
  "id": "dg_surface",
  "title_zh": "曲面与参数化",
  "title_en": "Surfaces & Parametrization",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "曲面是「二维的弯曲薄膜」。我们用两个参数 (u,v) 把它铺开：r(u,v)=(x(u,v),y(u,v),z(u,v))。固定 v 让 u 变化得到一族曲线，固定 u 让 v 变化得到另一族，两族线交织成一张坐标网格，盖住整张曲面——就像地球仪上的经纬网。曲面上一点的切平面，是「最贴合曲面的平面」；法向量则垂直穿过这张平面。",
  "core_en": "A surface is a two-dimensional curved film. Unfold it with two parameters (u,v): r(u,v)=(x(u,v),y(u,v),z(u,v)). Holding v fixed and varying u gives one family of curves; holding u fixed gives another; the two families weave a coordinate grid covering the surface — like latitude/longitude lines on a globe. The tangent plane at a point is the plane 'best fitting' the surface; the normal vector pierces it perpendicularly.",
  "pro_zh": "正则参数曲面是光滑映射 r:U⊂ℝ²→ℝ³，满足 r_u×r_v≠0（两个偏导不共线）。两个切向量 r_u=∂r/∂u、r_v=∂r/∂v 张成切平面 T_pS（过该点且与曲面相切的平面），其所有向量形如 a·r_u+b·r_v。单位法向量 n=(r_u×r_v)/|r_u×r_v|。曲面的定向由 n 的连续选取决定。",
  "pro_en": "A regular parametric surface is a smooth map r:U⊂ℝ²→ℝ³ with r_u×r_v≠0 (the two partials are not collinear). The tangent vectors r_u=∂r/∂u and r_v=∂r/∂v span the tangent plane T_pS — all vectors a·r_u+b·r_v. The unit normal is n=(r_u×r_v)/|r_u×r_v|. An orientation of the surface is a continuous choice of n.",
  "analogy_zh": "像给一个橘子贴经纬网：每一小格近似一块平面，格子越细越贴合。切平面就是某个格子「放大到无穷」后变成的那张平面；法向量就是从橘子表面那点垂直插向外面的牙签。",
  "analogy_en": "Like drawing a lat/long grid on an orange: each little cell is roughly flat, and finer cells fit better. The tangent plane is one cell 'zoomed to infinity'; the normal is a toothpick stuck perpendicularly out of the surface at that point.",
  "analogyLimit_zh": "经纬网类比失效：在橘子的两极，所有经线挤在一起，网格退化（r_u×r_v=0），参数「卡住」了——但橘子表面本身在极点完全光滑。所以参数奇点是坐标的毛病，不是曲面的毛病；换一张坐标卡（见流形章节）即可解决。",
  "analogyLimit_en": "The orange-grid analogy breaks: at the poles all meridians crowd together, the grid degenerates (r_u×r_v=0), and the parameter 'jams' — yet the orange's surface is perfectly smooth there. A parametric singularity is a fault of the coordinates, not the surface; a different chart (see manifolds) fixes it.",
  "derivation_zh": "曲面上一点附近，泰勒展开 r(u+du,v+dv)≈r(u,v)+r_u·du+r_v·dv。因此从该点出发、留在曲面上的微小位移，全都是 r_u 与 r_v 的线性组合——它们张成切平面。要找一个垂直于此平面的向量，自然取两切向量的叉积 r_u×r_v（叉积定义为同时垂直于两者），再除以模长得单位法向 n。正则条件 r_u×r_v≠0 保证切平面是真正的二维平面而非退化。",
  "derivation_en": "Near a point, Taylor gives r(u+du,v+dv)≈r(u,v)+r_u du+r_v dv. So tiny displacements staying on the surface are all linear combinations of r_u and r_v — they span the tangent plane. A vector perpendicular to this plane is the cross product r_u×r_v (perpendicular to both by definition); dividing by its norm gives the unit normal n. Regularity r_u×r_v≠0 ensures the tangent plane is genuinely two-dimensional.",
  "examples": [
    {
      "q_zh": "求球面 r(θ,φ)=(a·sinθ·cosφ, a·sinθ·sinφ, a·cosθ) 的单位法向量。",
      "q_en": "Find the unit normal of the sphere r(θ,φ)=(a sinθ cosφ, a sinθ sinφ, a cosθ).",
      "a_zh": "直接观察：球面上每点的位置向量 r 长度为 a，径向单位向量 r/a 垂直于球面，故 n=±(sinθ·cosφ, sinθ·sinφ, cosθ)。外法向取正号。这也说明球面的所有法线都过球心。",
      "a_en": "Observation: the position vector r has length a, so the radial unit vector r/a is perpendicular to the sphere: n=±(sinθ cosφ, sinθ sinφ, cosθ), with + for the outward normal. All normals of a sphere pass through its center."
    },
    {
      "q_zh": "求平面 z=ax+by+c 的参数化、切向量与法向量。",
      "q_en": "Parametrize the plane z=ax+by+c and find its tangent and normal vectors.",
      "a_zh": "取 r(u,v)=(u,v,au+bv+c)。则 r_u=(1,0,a)，r_v=(0,1,b)，法向 r_u×r_v=(−a,−b,1)，单位法向 n=(−a,−b,1)/√(a²+b²+1)。这与隐函数 F=z−ax−by−c=0 的梯度 ∇F=(−a,−b,1) 一致——法向量就是水平面的梯度。",
      "a_en": "Take r(u,v)=(u,v,au+bv+c). Then r_u=(1,0,a), r_v=(0,1,b), normal r_u×r_v=(−a,−b,1), unit normal n=(−a,−b,1)/√(a²+b²+1). This matches the gradient ∇F=(−a,−b,1) of F=z−ax−by−c — the normal is the gradient."
    }
  ],
  "boundary_zh": "反例与易错点：①球面的经纬参数在两极 r_u×r_v=0，是参数奇点而非曲面奇点，需换坐标卡；②同一曲面不同参数片可能给出方向相反的法向（定向不相容），全局定向未必存在（如莫比乌斯带不可定向）；③参数化必须是一一对应（除边界），否则会出现自交重叠；④「切平面存在」不等于「曲面可微」，需 r 为光滑映射。",
  "boundary_en": "Pitfalls: (1) the sphere's lat/long parameters have r_u×r_v=0 at the poles — a parametric, not intrinsic, singularity; switch charts; (2) different patches may give opposite normals (incompatible orientation) and a global orientation may not exist (a Möbius strip is non-orientable); (3) parametrization should be one-to-one (up to boundary) to avoid self-overlap; (4) 'a tangent plane exists' is weaker than 'the surface is smooth' — r must be smooth.",
  "feynman_zh": "自检：为什么 r_u×r_v≠0 是正则条件？球面极点上到底发生了什么——是曲面坏了还是坐标坏了？切平面为什么由 r_u 与 r_v 张成？光滑曲面是否一定能用单张参数化覆盖（想想球面）？",
  "feynman_en": "Self-check: why is r_u×r_v≠0 the regularity condition? What really happens at a sphere's pole — is the surface broken or the coordinates? Why is the tangent plane spanned by r_u and r_v? Can a smooth surface always be covered by one parametrization (think of the sphere)?",
  "realWorld": [
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "3D 模型的三角网格、光滑曲面的 NURBS 表示、法线贴图与光照计算都建立在参数曲面与法向量之上。",
      "scene_en": "Triangle meshes, NURBS representations of smooth surfaces, normal mapping and lighting all rest on parametric surfaces and normals.",
      "why_zh": "光照的明暗取决于表面法向与光线夹角，没有正确的法向量就无法渲染出立体感。",
      "why_en": "Shading depends on the angle between surface normal and light; without correct normals there is no sense of 3D.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "汽车车身、飞机机翼、船体都是用参数曲面（Bézier/B-样条/NURBS）在 CAD 中建模的。",
      "scene_en": "Car bodies, aircraft wings and ship hulls are modeled in CAD with parametric surfaces (Bézier/B-splines/NURBS).",
      "why_zh": "切平面与法向决定加工刀具的姿态、曲面拼接的光顺性与气动外形。",
      "why_en": "Tangent planes and normals determine tool orientation, smoothness of surface joins and aerodynamic shape.",
      "lens": "engineering"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "计算电场/磁场穿过某曲面的通量，需要先给出曲面法向 n，再做面积分 ∫F·n dA。",
      "scene_en": "Computing flux of E/B through a surface requires its normal n, then the surface integral ∫F·n dA.",
      "why_zh": "通量的正负取决于法向的选取（定向），这是电磁学与流体力学的基本操作。",
      "why_en": "The sign of flux depends on the chosen normal (orientation) — a basic operation in electromagnetism and fluid mechanics.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述正则曲面、切平面、法向量定义；3 天后写出球面与平面的 r_u、r_v、n；7 天后讲清「球面极点是参数奇点」与「定向/不可定向」的含义。",
  "review_en": "Re-state regular surfaces, tangent planes and normals tomorrow; compute r_u, r_v, n for the sphere and plane in 3 days; in 7 days explain 'the pole is a parametric singularity' and orientation/non-orientability.",
  "lenses": [
    "programming",
    "engineering",
    "physics"
  ]
},
{
  "id": "dg_first_form",
  "title_zh": "第一基本形式",
  "title_en": "The First Fundamental Form",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "第一基本形式是曲面自带的「尺子与量角器」。它告诉你：曲面上一段曲线有多长、两条切向量夹角是多少、一小块面积有多大——而且全部只用参数 (u,v) 和三个系数 E,F,G 就能算，不必把曲面「放到三维空间里看」。正因如此，它被称为曲面的内蕴度量：住在曲面上的小蚂蚁，不离开曲面也能测量这一切。",
  "core_en": "The first fundamental form is the surface's own ruler and protractor. It tells you the length of a curve on the surface, the angle between two tangent vectors, and the area of a small patch — all computed from the parameters (u,v) and three coefficients E,F,G, with no need to 'view the surface from outside ℝ³'. Hence it is the intrinsic metric: an ant living on the surface can measure all this without ever leaving it.",
  "pro_zh": "第一基本形式记作 I=ds²=E·du²+2F·du·dv+G·dv²，其中 E=r_u·r_u，F=r_u·r_v，G=r_v·r_v。度量矩阵 g=[[E,F],[F,G]] 对称正定（EG−F²=|r_u×r_v|²>0）。曲面曲线 u(t),v(t) 的弧长 L=∫√(E·u'²+2F·u'v'+G·v'²)dt；两切向夹角 cosθ=[E·u₁u₂+F(u₁v₂+v₁u₂)+G·v₁v₂]/(√I₁·√I₂)；面积元 dA=√(EG−F²)·du·dv。两张曲面若存在保持 I 的参数对应，则称等距，所有内蕴量相同。",
  "pro_en": "The first fundamental form is I=ds²=E du²+2F du dv+G dv², with E=r_u·r_u, F=r_u·r_v, G=r_v·r_v. The metric matrix g=[[E,F],[F,G]] is symmetric positive definite (EG−F²=|r_u×r_v|²>0). A curve u(t),v(t) has length L=∫√(E u'²+2F u'v'+G v'²)dt; the angle between two tangent vectors has cosθ=[E u₁u₂+F(u₁v₂+v₁u₂)+G v₁v₂]/(√I₁√I₂); the area element is dA=√(EG−F²) du dv. Two surfaces are isometric if a parameter correspondence preserves I — then all intrinsic quantities agree.",
  "analogy_zh": "像一张「比例尺会随位置变化的地图」：在赤道附近一格经度代表很长距离，靠近极点则很短——地图上的 (Δu,Δv) 要乘上当地的 E,F,G 才是真实地面距离。第一基本形式就是这本当地的「换算说明书」。",
  "analogy_en": "Like a map whose scale varies with location: near the equator one degree of longitude is a long distance, near the poles it is short — the map's (Δu,Δv) must be multiplied by the local E,F,G to get real ground distance. The first fundamental form is the local 'conversion manual'.",
  "analogyLimit_zh": "地图类比失效：地图通常只是二维参数域，而第一基本形式描述的是弯曲曲面本身的度量；更关键的是，度量能「骗人」——圆柱面与平面有相同的 I（局部等距），蚂蚁无法分辨自己住在哪个上，说明 I 探测不到曲面「向外弯了多少」（那是第二基本形式的事）。",
  "analogyLimit_en": "The map analogy breaks: a map is just a 2D parameter domain, while the first fundamental form is the metric of the curved surface itself; more importantly, metrics can 'deceive' — a cylinder and a plane share the same I (locally isometric), and an ant can't tell which it lives on. I cannot detect 'how much the surface bends outward' (that's the second fundamental form's job).",
  "derivation_zh": "从曲面上一点的微小位移出发：dr=r_u·du+r_v·dv。于是 dr 的长度平方 ds²=dr·dr=(r_u·du+r_v·dv)·(r_u·du+r_v·dv)=E·du²+2F·du·dv+G·dv²，这正是第一基本形式。把一般曲线的 du=u'dt, dv=v'dt 代入即得弧长积分；两向量点积展开得夹角公式；面积则由平行四边形面积 |r_u·du×r_v·dv|=|r_u×r_v|·du·dv，并用拉格朗日恒等式 |r_u×r_v|²=E·G−F² 得到面积元。",
  "derivation_en": "Start from a tiny displacement on the surface: dr=r_u du+r_v dv. Then ds²=dr·dr=(r_u du+r_v dv)·(r_u du+r_v dv)=E du²+2F du dv+G dv² — the first fundamental form. Substituting du=u'dt, dv=v'dt gives the arc-length integral; expanding a dot product gives the angle formula; area comes from the parallelogram |r_u du×r_v dv|=|r_u×r_v| du dv, and the Lagrange identity |r_u×r_v|²=EG−F² gives the area element.",
  "examples": [
    {
      "q_zh": "求平面 z=ax+by+c 在参数 r(u,v)=(u,v,au+bv+c) 下的第一基本形式。",
      "q_en": "Find the first fundamental form of the plane z=ax+by+c with r(u,v)=(u,v,au+bv+c).",
      "a_zh": "r_u=(1,0,a)，r_v=(0,1,b)，故 E=1+a²，F=ab，G=1+b²，I=(1+a²)du²+2ab·du·dv+(1+b²)dv²。面积元 √(EG−F²)=√((1+a²)(1+b²)−a²b²)=√(1+a²+b²)，正是斜平面相对于参数域的面积放大因子。",
      "a_en": "r_u=(1,0,a), r_v=(0,1,b), so E=1+a², F=ab, G=1+b², I=(1+a²)du²+2ab du dv+(1+b²)dv². Area element √(EG−F²)=√(1+a²+b²), the area magnification factor of the slanted plane."
    },
    {
      "q_zh": "求半径 a 的球面 r(θ,φ)=(a·sinθ·cosφ, a·sinθ·sinφ, a·cosθ) 的第一基本形式。",
      "q_en": "Find the first fundamental form of the sphere of radius a.",
      "a_zh": "r_θ=(a·cosθ·cosφ, a·cosθ·sinφ, −a·sinθ)，r_φ=(−a·sinθ·sinφ, a·sinθ·cosφ, 0)。故 E=r_θ·r_θ=a²，F=0（经纬线正交），G=r_φ·r_φ=a²·sin²θ。于是 I=a²(dθ²+sin²θ·dφ²)。这正是球面度量的经典形式：越靠近极点（θ→0），同样的 dφ 对应的实际距离越小。",
      "a_en": "r_θ=(a cosθ cosφ, a cosθ sinφ, −a sinθ), r_φ=(−a sinθ sinφ, a sinθ cosφ, 0). Thus E=a², F=0 (meridians ⟂ parallels), G=a² sin²θ, giving I=a²(dθ²+sin²θ dφ²). Near the poles (θ→0) the same dφ covers less actual distance."
    }
  ],
  "boundary_zh": "反例与易错点：①EG−F²=|r_u×r_v|² 必须严格大于 0（正则性），等于 0 处参数退化（如球面极点）；②第一基本形式只含 E,F,G，探测不到曲面在三维中的「外弯」——球面与同半径的某块曲面可局部等距但外观不同；③等距变换保持 I，因而保持弧长、角度、面积、高斯曲率，但不保持法向量与第二基本形式；④F≠0 时坐标网不正交，夹角公式中 2F du dv 的交叉项不能漏。",
  "boundary_en": "Pitfalls: (1) EG−F²=|r_u×r_v|² must be strictly positive (regularity); where it vanishes the parametrization degenerates (sphere poles); (2) I only contains E,F,G and cannot detect 'outward bending' — surfaces with different shapes can be locally isometric; (3) isometries preserve I and hence length, angle, area and Gaussian curvature, but not the normal or second form; (4) when F≠0 the coordinates aren't orthogonal — don't drop the 2F du dv cross term in the angle formula.",
  "feynman_zh": "自检：住在曲面上的蚂蚁只用第一基本形式能测出「自己是不是住在球面上」吗（提示：想想圆柱面能不能摊平）？为什么 EG−F²>0 必须成立？E,F,G 分别在什么情况下取值最大、最小？",
  "feynman_en": "Self-check: can an ant on a surface, using only the first fundamental form, tell 'whether it lives on a sphere' (hint: can a cylinder be flattened)? Why must EG−F²>0? When are E,F,G largest or smallest?",
  "realWorld": [
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "地图投影（墨卡托、等积投影）本质是 choosing 不同的参数化，第一基本形式揭示哪里被拉伸、哪里面积被放大。",
      "scene_en": "Map projections (Mercator, equal-area) choose different parametrizations; the first fundamental form reveals where lengths stretch and areas inflate.",
      "why_zh": "格陵兰在墨卡托地图上显得和非洲一样大，就是度量畸变——第一基本形式能量化这种失真。",
      "why_en": "Greenland looking as big as Africa on Mercator is metric distortion — the first fundamental form quantifies it.",
      "lens": "design"
    },
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "纹理映射（UV 展开）希望把 3D 表面摊到 2D 而不拉伸，目标就是让参数域的度量与表面度量一致（等距）。",
      "scene_en": "Texture mapping (UV unwrapping) flattens a 3D surface to 2D without stretching — aiming for the parameter domain's metric to match the surface's (isometry).",
      "why_zh": "第一基本形式衡量 UV 展开的畸变，是网格参数化算法的核心目标函数。",
      "why_en": "The first fundamental form measures distortion in UV unwrapping and is the core objective of mesh-parameterization algorithms.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "广义相对论中，时空的线元 ds²=g_{μν}dx^μdx^ν 就是第一基本形式在高维的推广——度量张量。",
      "scene_en": "In general relativity, the line element ds²=g_μν dx^μ dx^ν is the higher-dimensional generalization of the first fundamental form — the metric tensor.",
      "why_zh": "引力被编码进度规 g 里，自由粒子沿由 g 决定的测地线运动。",
      "why_en": "Gravity is encoded in the metric g; free particles follow geodesics determined by g.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述 I=E·du²+2F·du·dv+G·dv² 与 E,F,G 定义；3 天后算出平面与球面的第一基本形式；7 天后推导弧长/角度/面积公式，并用「圆柱面可摊平」讲清内蕴的含义。",
  "review_en": "Re-state I=E du²+2F du dv+G dv² and the definitions of E,F,G tomorrow; compute the first fundamental form of the plane and sphere in 3 days; in 7 days derive the length/angle/area formulas and use 'a cylinder can be flattened' to explain intrinsic meaning.",
  "lenses": [
    "design",
    "programming",
    "physics"
  ]
},
{
  "id": "dg_second_form",
  "title_zh": "第二基本形式",
  "title_en": "The Second Fundamental Form",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "eigenvector",
  "core_zh": "第一基本形式量曲面「自己内部的尺子」，第二基本形式量曲面「在外部空间里怎么弯」——它描述曲面离开切平面、向外鼓出的程度。把曲面沿某个方向切一刀，得到一条平面曲线，它的曲率在法向 n 上的投影叫做法曲率；把每个方向的法曲率都收集起来，就得到第二基本形式。而形状算子更进一步：它把所有方向的弯曲信息打包成一个线性变换，其特征向量就是「主方向」，特征值就是「主曲率」。",
  "core_en": "The first fundamental form is the surface's 'internal ruler'; the second fundamental form measures 'how it bends in ambient space' — how much it bulges away from its tangent plane. Slice the surface along some direction to get a plane curve; its curvature projected onto the normal n is the normal curvature. Collect normal curvature over all directions and you have the second fundamental form. The shape operator goes further: it packages all directional bending into one linear map whose eigenvectors are the principal directions and eigenvalues the principal curvatures.",
  "pro_zh": "第二基本形式 II=L·du²+2M·du·dv+N·dv²，其中 L=r_uu·n，M=r_uv·n，N=r_vv·n（n 为单位法向）。沿方向 (du,dv) 的法曲率 k_n=II/I=(L·du²+2M·du·dv+N·dv²)/(E·du²+2F·du·dv+G·dv²)。形状算子（Weingarten 映射）S=−dn：T_pS→T_pS；在基 {r_u,r_v} 下矩阵为 g⁻¹h，其中 g=[[E,F],[F,G]]，h=[[L,M],[M,N]]。主曲率 κ₁,κ₂ 是 S 的特征值，由 det(h−κ·g)=0 解出；主方向是对应特征向量。平均曲率 H=(κ₁+κ₂)/2。",
  "pro_en": "The second fundamental form is II=L du²+2M du dv+N du dv with L=r_uu·n, M=r_uv·n, N=r_vv·n (n the unit normal). Normal curvature along direction (du,dv) is k_n=II/I=(L du²+2M du dv+N dv²)/(E du²+2F du dv+G dv²). The shape operator (Weingarten map) S=−dn:T_pS→T_pS has matrix g⁻¹h in the basis {r_u,r_v}, with g=[[E,F],[F,G]], h=[[L,M],[M,N]]. Principal curvatures κ₁,κ₂ are eigenvalues of S, roots of det(h−κ g)=0; principal directions are eigenvectors. Mean curvature H=(κ₁+κ₂)/2.",
  "analogy_zh": "像检查一张蹦床膜的弯曲：第一基本形式告诉你膜上「两点间有多远」，第二基本形式告诉你膜「向下凹陷多深」。在膜上任一点，朝某个方向按一下凹陷深浅就是那个方向的法曲率；找到凹陷最深和最浅的两个互相垂直的方向，就是主方向，深浅就是主曲率——形状算子就是「按方向→得深浅」的那台机器。",
  "analogy_en": "Like inspecting a trampoline membrane: the first form tells you 'how far apart two points are', the second form tells you 'how deeply it dips'. At a point, press along a direction — the depth is that direction's normal curvature; the deepest and shallowest perpendicular directions are the principal directions, with depths the principal curvatures. The shape operator is the machine 'direction → depth'.",
  "analogyLimit_zh": "蹦床类比失效：曲面可以同时向法向的两侧弯（马鞍面一个方向上凸、另一个方向下凹），法曲率可正可负，不只是「凹陷深度」；而且 L,M,N 的符号取决于你选 n 朝哪边（换 n 则 L,M,N 全变号），但主曲率的乘积与平均曲率这种几何量不受影响——这是符号约定的陷阱。",
  "analogyLimit_en": "The trampoline analogy breaks: a surface can bend to both sides of its normal (a saddle curves up in one direction, down in another), so normal curvature can be positive or negative — not just 'depth'; and the signs of L,M,N depend on which way you choose n (flip n and all of L,M,N flip), while geometric quantities like the product of principal curvatures and mean curvature are unaffected — a sign-convention trap.",
  "derivation_zh": "把曲面上曲线 γ(t)=r(u(t),v(t)) 的加速度分解。γ''=(r_uu·u'²+2r_uv·u'v'+r_vv·v'²)+r_u·u''+r_v·v''。其中括号项是「法向部分」在 n 上的投影：与 n 点积得 L·u'²+2M·u'v'+N·v'²=II；而曲线曲率向量在 n 上的投影（法曲率）就是 II/I。再看 n 的微分：因 r_u·n=0 求导得 r_uu·n=−r_u·n_u，即 S(r_u)=−n_u=r_u 经 g⁻¹h 作用；同理 S(r_v)=−n_v。这就是 Weingarten 方程，写成矩阵 S=g⁻¹h。求 S 的特征值即解 det(S−κI)=0，等价 det(h−κg)=0。",
  "derivation_en": "Decompose the acceleration of a curve γ(t)=r(u(t),v(t)): γ''=(r_uu u'²+2r_uv u'v'+r_vv v'²)+r_u u''+r_v v''. Dotting the bracketed part with n gives L u'²+2M u'v'+N v'²=II; the normal component of the curvature vector (normal curvature) is II/I. For the differential of n: r_u·n=0 differentiates to r_uu·n=−r_u·n_u, i.e. S(r_u)=−n_u; similarly S(r_v)=−n_v. This is the Weingarten equation, matrix form S=g⁻¹h. Eigenvalues of S solve det(S−κI)=0, equivalently det(h−κg)=0.",
  "examples": [
    {
      "q_zh": "求半径 a 球面的主曲率、平均曲率（取外法向 n=r/a）。",
      "q_en": "Find the principal and mean curvatures of the sphere of radius a (outward n=r/a).",
      "a_zh": "由 n=r/a 得 dn=dr/a，故形状算子 S=−dn=−(1/a)I（按 S=−dn 约定），两个主曲率 κ₁=κ₂=−1/a（或取另一约定为 1/a）。每点都是脐点（各方向法曲率相同）。平均曲率 H=−1/a，高斯曲率 K=κ₁κ₂=1/a²。",
      "a_en": "From n=r/a we get dn=dr/a, so S=−dn=−(1/a)I (under the S=−dn convention), giving κ₁=κ₂=−1/a (or +1/a under the other convention). Every point is umbilic (equal normal curvature in all directions). H=−1/a, K=1/a²."
    },
    {
      "q_zh": "求圆柱面 r(u,v)=(a·cos u, a·sin u, v) 的第二基本形式系数与主曲率。",
      "q_en": "Find the second fundamental form coefficients and principal curvatures of the cylinder r(u,v)=(a cos u, a sin u, v).",
      "a_zh": "取外法向 n=(cos u, sin u, 0)。r_uu=(−a·cos u,−a·sin u,0)，r_uv=0，r_vv=0。故 L=r_uu·n=−a，M=0，N=0，II=−a·du²。g=diag(a²,1)，S=g⁻¹h=diag(−1/a,0)，主曲率 κ₁=−1/a，κ₂=0——沿圆周方向弯，沿轴线方向完全不弯。",
      "a_en": "With outward n=(cos u, sin u, 0): r_uu=(−a cos u,−a sin u,0), r_uv=0, r_vv=0. So L=−a, M=0, N=0, II=−a du². With g=diag(a²,1), S=g⁻¹h=diag(−1/a,0): principal curvatures κ₁=−1/a, κ₂=0 — bent around the circumference, perfectly flat along the axis."
    }
  ],
  "boundary_zh": "反例与易错点：①平面 II≡0，所有方向法曲率为 0；②脐点（如球面每点）处两个主曲率相等，主方向不唯一，不能谈「唯一主方向」；③抛物点（如圆柱面上 κ₂=0）处一个主曲率为 0；④符号约定陷阱：法曲率 k_n=II/I 随 n 变号而整体变号，但高斯曲率（乘积）不变，平均曲率会变号——做题前先声明 n 的取向。",
  "boundary_en": "Pitfalls: (1) a plane has II≡0 and zero normal curvature everywhere; (2) at umbilic points (every point of a sphere) the two principal curvatures coincide, principal directions aren't unique; (3) at parabolic points (e.g. κ₂=0 on a cylinder) one principal curvature vanishes; (4) sign-convention trap: k_n=II/I flips sign with n, but Gaussian curvature (a product) does not, while mean curvature does — declare the orientation of n before computing.",
  "feynman_zh": "自检：为什么球面上所有方向的法曲率都一样？圆柱面为什么有一个主曲率为 0？形状算子 S=−dn 为什么是「切空间到切空间」的线性映射？det(h−κ·g)=0 这个方程在几何上求的是什么？",
  "feynman_en": "Self-check: why is normal curvature the same in all directions on a sphere? Why does the cylinder have one principal curvature equal to 0? Why is S=−dn a linear map from tangent space to tangent space? What does det(h−κ g)=0 geometrically compute?",
  "realWorld": [
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "薄壳结构、压力容器和储罐的应力分析依赖主曲率：拉普拉斯定律 Δp=T(κ₁+κ₂) 把内压、膜张力与曲率联系起来。",
      "scene_en": "Stress analysis of thin shells, pressure vessels and tanks relies on principal curvatures: Laplace's law Δp=T(κ₁+κ₂) links pressure, membrane tension and curvature.",
      "why_zh": "球壳两个主曲率相等且同号，受力均匀；圆柱壳一个为 0，环向与轴向应力差别巨大，设计时必须分别对待。",
      "why_en": "A spherical shell has equal principal curvatures and uniform stress; a cylinder has one zero, giving very different hoop and axial stresses that must be treated separately.",
      "lens": "engineering"
    },
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "网格平滑、特征边检测、曲率驱动的网格简化与法线估计，都用主曲率/平均曲率识别「尖锐」与「平坦」区域。",
      "scene_en": "Mesh smoothing, feature-edge detection, curvature-driven simplification and normal estimation use principal/mean curvature to identify sharp vs flat regions.",
      "why_zh": "平均曲率大的地方通常是棱角或细节，算法据此决定保留还是简化，避免把特征磨平。",
      "why_en": "High mean curvature marks edges and detail; algorithms decide what to keep or simplify, avoiding over-smoothing features.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "肥皂泡与生物膜在表面张力下趋于平均曲率 H=常数 的形状（极小曲面 H=0）。",
      "scene_en": "Soap films and biological membranes under surface tension tend to shapes of constant mean curvature H (minimal surfaces have H=0).",
      "why_zh": "表面张力能量正比于面积，面积极小条件在变分下给出 H=0——第二基本形式直接决定物理平衡形状。",
      "why_en": "Surface energy is proportional to area; area minimization yields H=0 under variation — the second form directly determines equilibrium shapes.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述 II=L·du²+2M·du·dv+N·dv² 与形状算子；3 天后算出球面与圆柱面的 L,M,N 和主曲率；7 天后推导 Weingarten 方程、解释脐点，并讲清符号约定陷阱。",
  "review_en": "Re-state II=L du²+2M du dv+N du dv and the shape operator tomorrow; compute L,M,N and principal curvatures for the sphere and cylinder in 3 days; in 7 days derive the Weingarten equation, explain umbilic points and the sign-convention trap.",
  "lenses": [
    "engineering",
    "programming",
    "physics"
  ]
},
{
  "id": "dg_gauss",
  "title_zh": "高斯曲率与绝妙定理",
  "title_en": "Gaussian Curvature & Theorema Egregium",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "eigenvector",
  "core_zh": "高斯曲率 K 是曲面弯曲的「总签名」：两个主曲率的乘积 K=κ₁·κ₂。它把曲面上一点附近的形状分成三大类：K>0 像球面（向同侧弯，椭圆点），K=0 像平面/圆柱（至少一边是直的，抛物点），K<0 像马鞍（向两侧弯，双曲点）。最惊人的是——K 虽然是用「外部弯曲」（第二基本形式）定义的，却可以完全由「内部尺子」（第一基本形式 E,F,G）算出来。这就是高斯的「绝妙定理」：K 是内蕴量，曲面怎么弯折都不变，只要不拉伸。",
  "core_en": "Gaussian curvature K is the 'total signature' of a surface's bending: the product of the two principal curvatures K=κ₁κ₂. It classifies the local shape into three types: K>0 sphere-like (bends to one side, elliptic), K=0 plane/cylinder-like (straight in one direction, parabolic), K<0 saddle-like (bends to both sides, hyperbolic). Most astonishing: though defined via 'outward bending' (second form), K can be computed entirely from the 'internal ruler' (first form E,F,G). This is Gauss's Theorema Egregium: K is intrinsic — unchanged by bending as long as there's no stretching.",
  "pro_zh": "K=κ₁·κ₂=(L·N−M²)/(E·G−F²)，可由 det(h)/det(g) 得到；平均曲率 H=(κ₁+κ₂)/2。Brioschi 公式表明 K 只依赖 E,F,G 及其一、二阶偏导数（与 L,M,N 无关）。Gauss 方程 R_{1212}=L·N−M²=K·(E·G−F²) 把内蕴的黎曼曲率张量分量与外在的第二基本形式联系起来。Theorema Egregium：等距映射保持 K。局部 Gauss-Bonnet：∫_D K·dA + ∮_{∂D} k_g·ds = 2πχ(D)（χ 为欧拉示性数）。",
  "pro_en": "K=κ₁κ₂=(LN−M²)/(EG−F²)=det(h)/det(g); mean curvature H=(κ₁+κ₂)/2. The Brioschi formula shows K depends only on E,F,G and their first/second derivatives (not on L,M,N). The Gauss equation R_{1212}=LN−M²=K(EG−F²) links the intrinsic Riemann curvature component to the extrinsic second form. Theorema Egregium: isometries preserve K. Local Gauss-Bonnet: ∫_D K dA + ∮_{∂D} k_g ds = 2πχ(D) (χ the Euler characteristic).",
  "analogy_zh": "像一张薄纸：把它卷成圆柱，它在空间中的样子变了（外在弯曲变了），但你不用撕裂或拉伸就能做到——纸上的三角形内角和、两点间最短距离全都不变。高斯曲率就是这种「撕不烂、拉不动」也改不了的量：蚂蚁在纸上做几何实验就能测出 K，根本不需要知道纸被卷成了什么形状。",
  "analogy_en": "Like a sheet of paper: roll it into a cylinder and its appearance in space changes (extrinsic bending changes), yet you did it without tearing or stretching — triangles' angle sums and shortest distances on the paper are unchanged. Gaussian curvature is exactly the quantity 'tearing-free, stretch-free' bending can't change: an ant doing geometry on the paper can measure K without ever knowing the shape it was rolled into.",
  "analogyLimit_zh": "纸卷类比失效：纸只能卷出 K=0 的形状（可展曲面）；要把纸变成球面（K>0）就必须起皱或拉伸。反过来，K 内蕴不等于「外观由 K 唯一决定」——相同 K 的曲面局部等距但可嵌成不同样子（如不同形状的 K=0 曲面）。此外 K=0 不代表「不弯」：圆柱 K=0 却明显是弯的，只是 H≠0。",
  "analogyLimit_en": "The paper analogy breaks: paper can only roll into K=0 shapes (developable surfaces); to make a sphere (K>0) you must wrinkle or stretch it. Conversely, K being intrinsic doesn't mean 'K determines appearance' — same-K surfaces are locally isometric but can embed differently. Also K=0 doesn't mean 'not bent': a cylinder has K=0 yet is visibly curved, with H≠0.",
  "derivation_zh": "在正交参数网（F=0）下形状算子矩阵为 [[L/E,0],[0,N/G]]，故 κ₁=L/E，κ₂=N/G，K=κ₁κ₂=LN/(EG)=(LN−M²)/(EG−F²)。一般情形用 det(S)=det(g⁻¹h)=det(h)/det(g)=(LN−M²)/(EG−F²)。高斯的突破在于：他对曲面坐标做巧妙选取（如测地平行坐标使 E=1,F=0），把 L,M,N 用 g 的二阶导数表示（Gauss 公式），代入 K 的表达式后 L,M,N 全部消去，只剩 E,F,G 及其导数——这就是绝妙定理的核心推导：K=(−1/(2√g))[∂_v((∂_v E)/√g)+∂_u((∂_u G)/√g)] 一类只含 g 的表达式（Brioschi 公式）。",
  "derivation_en": "In orthogonal coordinates (F=0) the shape operator matrix is [[L/E,0],[0,N/G]], so κ₁=L/E, κ₂=N/G and K=LN/(EG)=(LN−M²)/(EG−F²). In general det(S)=det(g⁻¹h)=det(h)/det(g)=(LN−M²)/(EG−F²). Gauss's breakthrough: by clever coordinate choices (e.g. geodesic parallel coordinates with E=1,F=0) he expressed L,M,N through second derivatives of g (Gauss formulas); substituting into K cancels all L,M,N, leaving only E,F,G and their derivatives — the Brioschi formula for K purely in terms of g. That's the heart of Theorema Egregium.",
  "examples": [
    {
      "q_zh": "求半径 a 球面与半径 a 圆柱面的高斯曲率，并解释为何圆柱可摊平成平面。",
      "q_en": "Find the Gaussian curvature of a sphere and a cylinder of radius a, and explain why a cylinder can be flattened.",
      "a_zh": "球面：κ₁=κ₂=±1/a ⇒ K=1/a²>0（正常数）。圆柱面：κ₁=±1/a，κ₂=0 ⇒ K=0。平面 K=0。圆柱与平面 K 相同且度量相同（I=du²+a²dv²，令 U=u,V=av 即成平面度量），故局部等距——这正解释了为何圆柱侧面能无拉伸摊成平面，而球面不能（K 不同）。",
      "a_en": "Sphere: κ₁=κ₂=±1/a ⇒ K=1/a²>0. Cylinder: κ₁=±1/a, κ₂=0 ⇒ K=0. Plane: K=0. Cylinder and plane share K and metric (I=du²+a²dv²; set U=u, V=av to get the plane metric), hence are locally isometric — explaining why a cylinder flattens without stretching but a sphere cannot (different K)."
    },
    {
      "q_zh": "曲面 z=xy 在原点的形状属于哪一类（K 的符号）？",
      "q_en": "What type (sign of K) is the surface z=xy at the origin?",
      "a_zh": "在原点 r_u=(1,0,0)，r_v=(0,1,0)，n=(0,0,1)；r_uu=(0,0,0)，r_uv=(0,0,1)，r_vv=(0,0,0)。故 L=0，M=1，N=0，E=G=1，F=0，K=(LN−M²)/(EG−F²)=(0−1)/1=−1<0。原点是双曲点，曲面呈马鞍形——沿 x 轴与 y 轴向相反方向弯。",
      "a_en": "At the origin r_u=(1,0,0), r_v=(0,1,0), n=(0,0,1); r_uu=(0,0,0), r_uv=(0,0,1), r_vv=(0,0,0). So L=0,M=1,N=0, E=G=1,F=0, K=(LN−M²)/(EG−F²)=−1<0: a hyperbolic (saddle) point, bending oppositely along the x and y axes."
    }
  ],
  "boundary_zh": "反例与易错点：①K=0 不等于「平」——圆柱与圆锥（顶点除外）K=0 却明显弯；②K>0 不一定处处凸（可有局部凸起但整体非凸）；③「K 决定局部等距类」是局部的：整体还受拓扑约束（Gauss-Bonnet：闭曲面 ∫K dA=2πχ，球面 χ=2 故 ∫K=4π 固定）；④绝妙定理说的是 K 由 I 决定，不是说法向量或 II 也由 I 决定——它们仍属外在几何。",
  "boundary_en": "Pitfalls: (1) K=0 doesn't mean 'flat' — cylinders and cones (away from the apex) have K=0 yet are visibly curved; (2) K>0 doesn't guarantee global convexity; (3) 'K determines the local isometry class' is local — globally topology constrains it (Gauss-Bonnet: for closed surfaces ∫K dA=2πχ; sphere χ=2 so ∫K=4π is fixed); (4) Theorema Egregium says K is determined by I, not that the normal or II are — those remain extrinsic.",
  "feynman_zh": "自检：高斯「绝妙」到底绝在哪里？为什么圆柱面 K=0 而球面 K>0？如果一张纸能无拉伸地变成某个形状，那个形状的 K 必须是多少？「K 是内蕴量」和「K 决定曲面外观」是一回事吗？",
  "feynman_en": "Self-check: what exactly is 'egregious' about Gauss's theorem? Why does a cylinder have K=0 but a sphere K>0? If a sheet of paper can become a shape without stretching, what must that shape's K be? Is 'K is intrinsic' the same as 'K determines appearance'?",
  "realWorld": [
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "钣金成型与服装打版：只有 K=0 的可展曲面（平面、圆柱、圆锥）才能把一张平板无拉伸地卷成目标形状。",
      "scene_en": "Sheet-metal forming and pattern-making: only developable surfaces (K=0 — planes, cylinders, cones) can be rolled from a flat sheet without stretching.",
      "why_zh": "若要做出球面形状（K>0），必须通过冲压拉伸或裁剪拼接，因为绝妙定理保证 K 无法靠弯折改变。",
      "why_en": "To make a spherical shape (K>0) you must stretch/form or cut-and-sew, because Theorema Egregium forbids changing K by bending alone.",
      "lens": "engineering"
    },
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "网格的离散高斯曲率（角亏）用于曲面分类、等距变形、纹理映射失真检测与几何压缩。",
      "scene_en": "Discrete Gaussian curvature (angle deficit) on meshes is used for surface classification, isometric deformation, texture-distortion detection and geometry compression.",
      "why_zh": "由于 K 内蕴，网格变形时保持 K 就能做到「不变形地弯曲」，这是虚拟布料与折叠动画的理论基础。",
      "why_en": "Since K is intrinsic, preserving it during mesh deformation gives 'bend without stretch' — the basis of virtual cloth and folding animation.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "在广义相对论与宇宙学中，空间/时空的高斯（截面）曲率决定几何：正曲率闭合宇宙、零曲率平坦宇宙、负曲率开放宇宙。",
      "scene_en": "In general relativity and cosmology, the Gaussian (sectional) curvature of space/time determines geometry: positively curved closed, flat, or negatively curved open universes.",
      "why_zh": "曲率由度量决定且可内蕴测量，意味着宇宙学家仅凭内部的距离/角度观测就能推断宇宙整体几何。",
      "why_en": "Curvature is determined by and measurable from the metric intrinsically, so cosmologists can infer global geometry from internal distance/angle observations alone.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述 K=κ₁κ₂ 与三种局部形状；3 天后算球面、圆柱、z=xy 的 K；7 天后讲清绝妙定理「K 由第一基本形式决定」的推导思路，并用 Gauss-Bonnet 说明整体约束。",
  "review_en": "Re-state K=κ₁κ₂ and the three local types tomorrow; compute K for the sphere, cylinder and z=xy in 3 days; in 7 days explain the derivation that 'K is determined by the first form' and use Gauss-Bonnet to discuss global constraints.",
  "lenses": [
    "engineering",
    "programming",
    "physics"
  ]
},
{
  "id": "dg_geodesic",
  "title_zh": "测地线",
  "title_en": "Geodesics",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "grad"
  ],
  "diagram": "vector",
  "core_zh": "测地线是曲面上「最直」的曲线——把平面上的直线概念搬到弯曲空间。它是这样一条轨迹：沿它走时，曲线的加速度完全垂直于曲面（只有「向外离开曲面」的分量），在曲面内部看来「毫不拐弯」。等价地，测地线是曲面上局部最短的路径。球面上的测地线，正是那些过球心的大圆；经线是大圆，所以是测地线，而一般的纬线（除赤道）不是。",
  "core_en": "A geodesic is the 'straightest' curve on a surface — the generalization of a straight line to curved space. It's a trajectory whose acceleration is entirely perpendicular to the surface (only an 'outward' component), so from within the surface it 'never turns'. Equivalently, geodesics are locally shortest paths. On a sphere they are the great circles through the center; meridians are great circles (hence geodesics), but most parallels (except the equator) are not.",
  "pro_zh": "测地线定义：曲线 γ(s)（弧长参数）满足切向加速度为零，即 ∇_{γ'}γ'=0，等价于 γ''(s) 平行于曲面法向 n（曲率向量无切向分量）。用坐标写，测地线方程为 d²uᵏ/ds²+Γᵏ_ij·(duⁱ/ds)(duʲ/ds)=0（i,j,k=1,2，爱因斯坦求和）。它也是长度泛函 L=∫√(g_ij·u'ⁱ·u'ʲ)ds 的临界点（变分极小）；用能量 E=½∫g_ij·u'ⁱ·u'ʲ ds 做变分得到同样的方程。测地线局部极小长度，但未必全局最短；测地曲率 k_g=0 是等价刻画。",
  "pro_en": "Definition: a curve γ(s) (arc length) satisfies ∇_{γ'}γ'=0, equivalently γ''(s) is parallel to the surface normal n (curvature vector has no tangent component). In coordinates the geodesic equation is d²uᵏ/ds²+Γᵏ_ij (duⁱ/ds)(duʲ/ds)=0 (Einstein summation). It is also a critical point of the length functional L=∫√(g_ij u'ⁱ u'ʲ) ds; varying the energy E=½∫g_ij u'ⁱ u'ʲ ds gives the same equation. Geodesics locally minimize length but may not be globally shortest; zero geodesic curvature k_g=0 is an equivalent characterization.",
  "analogy_zh": "像在球面上拉紧一根橡皮筋：把它固定在上两点，橡皮筋会自动收缩到「最省长度」的那条路——它是过这两点的大圆短弧。你在球面上蒙着眼睛「一直往前走、绝不左右拐」，走出来的轨迹也是大圆。测地线就是这种「最直/最短」的双重统一。",
  "analogy_en": "Like tightening a rubber band on a sphere between two points: it contracts to the shortest path — the shorter great-circle arc. Walking blindfolded on a sphere 'always straight ahead, never turning' also traces a great circle. A geodesic unifies 'straightest' and 'shortest'.",
  "analogyLimit_zh": "橡皮筋类比失效：测地线只是「局部」最短。球面两点间有两条大圆弧（短弧与长弧），长弧也是测地线却不最短——就像橡皮筋若被硬绕远路，仍满足「不左右拐」但变长了。另外在缺失一点的平面上，两点间可能根本不存在最短测地线（最短路被「洞」挡住）。",
  "analogyLimit_en": "The rubber-band analogy breaks: geodesics are only locally shortest. Two points on a sphere have two great-circle arcs (short and long); the long one is still a geodesic but not shortest — like a band forced the long way still 'never turns' yet is longer. Also on a plane with a point removed, no shortest geodesic may exist between certain points (the hole blocks it).",
  "derivation_zh": "用变分法：设曲线 γ_ε(t) 是 γ(t) 的微小扰动，变分场 V=∂γ_ε/∂ε。长度泛函的一阶变分 δL=−∫⟨V,∇_{γ'}γ'⟩dt（边界项为零）。令对任意 V 都有 δL=0，得 ∇_{γ'}γ'=0，即测地线方程。展开 ∇_{γ'}γ'=0：γ'=u'ⁱ∂_i，∇_{γ'}γ'=u'ʲ∂_j(u'ⁱ∂_i)=(u''ᵏ+Γᵏ_ij u'ⁱu'ʲ)∂_k=0，得坐标形式。其中 Γᵏ_ij 是 Christoffel 符号（见黎曼度量章节）。二阶变分可进一步判断「极小」：共轭点之后测地线不再极小（如球面赤道从北极出发到南极后失效）。",
  "derivation_en": "By variational calculus: let γ_ε be a small perturbation of γ with variation field V=∂γ_ε/∂ε. The first variation of length is δL=−∫⟨V,∇_{γ'}γ'⟩dt (boundary term zero). Requiring δL=0 for all V gives ∇_{γ'}γ'=0, the geodesic equation. Expanding with γ'=u'ⁱ∂_i: ∇_{γ'}γ'=(u''ᵏ+Γᵏ_ij u'ⁱu'ʲ)∂_k=0 yields the coordinate form, where Γᵏ_ij are Christoffel symbols (see Riemannian metric). The second variation judges minimality: beyond conjugate points a geodesic stops minimizing (e.g. the equator from north to south pole).",
  "examples": [
    {
      "q_zh": "求平面（直角坐标，g_ij=δ_ij）上的测地线。",
      "q_en": "Find the geodesics of the plane in Cartesian coordinates (g_ij=δ_ij).",
      "a_zh": "度量为常数 ⇒ 所有 Christoffel 符号 Γᵏ_ij=0，测地线方程化为 u''=0，v''=0，解得 u(t)=at+b，v(t)=ct+d——正是直线。与欧氏几何一致。",
      "a_en": "Constant metric ⇒ all Γᵏ_ij=0, so the geodesic equation becomes u''=v''=0, giving u=at+b, v=ct+d — straight lines, matching Euclidean geometry."
    },
    {
      "q_zh": "说明球面上的测地线为什么是大圆，并判断纬线是否为测地线。",
      "q_en": "Why are great circles the geodesics of a sphere? Are parallels geodesics?",
      "a_zh": "过球心作一平面与球面相交得大圆，其曲率向量指向球心（即沿法向），无切向分量，故满足测地线条件。等价地，大圆是球面上最短路径。纬线（除赤道）：其曲率向量有沿经线方向的切向分量（指向该纬圈中心，不沿球面法向），故 k_g≠0，不是测地线；赤道是过球心的大圆，特殊地是测地线。",
      "a_en": "A plane through the center cuts a great circle whose curvature vector points to the center (along the normal), with no tangent component — satisfying the geodesic condition; equivalently it's the shortest path. A parallel (except the equator): its curvature vector points toward the parallel's center, not along the sphere's normal, so it has a tangent component (k_g≠0) and is not a geodesic; the equator is a great circle and is a geodesic."
    }
  ],
  "boundary_zh": "反例与易错点：①测地线是局部最短而非全局——球面两点的长弧、或绕过共轭点后的测地线不再最短；②测地线的「弧长参数」很关键：只有 ∇_{γ'}γ'=0（仿射参数）才成立，随意换参数会多出一项切向加速度；③非完备曲面上测地线可能在有限弧长内「跑出」曲面（如去掉一点的平面）；④Γ 不是张量，测地线方程在一般坐标下形式复杂，但在定点取法坐标可令 Γ=0。",
  "boundary_en": "Pitfalls: (1) geodesics are locally, not globally, shortest — the long arc on a sphere or a geodesic past a conjugate point stops minimizing; (2) arc-length (affine) parameter matters: ∇_{γ'}γ'=0 holds only then; an arbitrary parameter adds a tangential term; (3) on incomplete surfaces a geodesic may run off in finite length (e.g. punctured plane); (4) Γ is not a tensor, so the equation looks messy in general coordinates, but normal coordinates make Γ=0 at a point.",
  "feynman_zh": "自检：为什么球面上「一直向前不拐弯」走出来的是大圆？测地线一定是最短路径吗（举反例）？为什么测地线方程里需要 Christoffel 符号——它在修正什么？「曲面内无法感知的加速度分量」这句话是什么意思？",
  "feynman_en": "Self-check: why does 'always forward, never turning' on a sphere trace a great circle? Is a geodesic always shortest (give a counterexample)? Why does the geodesic equation need Christoffel symbols — what do they correct? What does 'an acceleration component undetectable from within the surface' mean?",
  "realWorld": [
    {
      "industry_zh": "计算机图形学",
      "industry_en": "Computer Graphics",
      "scene_zh": "角色在地形/曲面上的最短路径规划、测地距离场、曲面上的「直线」画笔都基于测地线计算。",
      "scene_en": "Shortest-path planning for characters over terrain, geodesic distance fields and 'straight-line' brushes on surfaces all rely on geodesic computation.",
      "why_zh": "按测地线移动让角色在起伏地形上走出视觉上「自然的最短路」，而不是绕远或穿模。",
      "why_en": "Moving along geodesics lets characters take visually natural shortest paths over uneven terrain without detours or clipping.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "广义相对论中，自由落体与光线在弯曲时空中沿测地线运动——引力不是力，而是时空曲率下「最直」的路径。",
      "scene_en": "In general relativity, free-falling bodies and light follow geodesics in curved spacetime — gravity is not a force but the 'straightest' path in curved spacetime.",
      "why_zh": "测地线方程就是爱因斯坦引力理论中的运动方程，水星近日点进动、光线偏折都由此解释。",
      "why_en": "The geodesic equation is the equation of motion in Einstein's gravity, explaining Mercury's perihelion precession and light bending.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "纤维增强复合材料的测地线缠绕、船舶/飞机表面的最短铺设路径，需在曲面上找测地线布置纤维。",
      "scene_en": "Geodesic fiber winding for composites and shortest layup paths on ship/aircraft surfaces require finding geodesics to place fibers.",
      "why_zh": "沿测地线铺设使纤维连续、不松弛、受力均匀，最大化结构强度并减少材料浪费。",
      "why_en": "Laying fibers along geodesics keeps them continuous, taut and evenly loaded, maximizing strength and reducing waste.",
      "lens": "engineering"
    }
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动向量观察测地线：在曲面上选一个起点，拖动切向向量决定「初始前进方向」，系统沿该方向「不左右拐」地前进生成测地线。比较不同初始方向时轨迹如何分叉，并观察沿大圆走时切向量如何随曲面平行移动——直观感受「最直」与「局部最短」。",
    "prompt_en": "Drag the vector to explore geodesics: pick a starting point on the surface and drag the tangent vector to set the initial heading; the system advances 'without turning left or right' to trace a geodesic. Compare how trajectories diverge for different initial directions, and watch the tangent vector parallel-transport along a great circle — feel 'straightest' and 'locally shortest'.",
    "params": {}
  },
  "review_zh": "1 天后复述测地线的两种定义（最直/最短）与测地线方程；3 天后解出平面的测地线并说明球面大圆为何是测地线；7 天后用变分法推导测地线方程、举出「测地线不全局最短」的反例，并解释 Christoffel 符号的作用。",
  "review_en": "Re-state the two definitions (straightest/shortest) and the geodesic equation tomorrow; solve the plane's geodesics and explain why great circles are geodesics in 3 days; in 7 days derive the equation via variation, give a counterexample to global minimality and explain Christoffel symbols.",
  "lenses": [
    "programming",
    "physics",
    "engineering"
  ]
},
{
  "id": "dg_manifold",
  "title_zh": "光滑流形",
  "title_en": "Smooth Manifolds",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "set",
  "core_zh": "流形是「局部看起来像欧氏空间」的空间。地球表面整体是弯的球面，但站在任何一小块地方看，都像平坦的平面——这就是 2 维流形的核心思想。我们用一族「坐标卡」把流形一片片摊平到 ℝⁿ 上，重叠区域的坐标之间用光滑的「转移函数」粘贴起来，整套坐标卡叫「图册」。有了图册，就能在流形上做微积分。切空间则是流形上一点处所有「可能速度向量」组成的向量空间。",
  "core_en": "A manifold is a space that 'looks like Euclidean space locally'. The Earth's surface is globally a curved sphere, but any small patch looks flat — the core idea of a 2-dimensional manifold. We use 'coordinate charts' to flatten pieces of the manifold onto ℝⁿ, glued on overlaps by smooth 'transition functions'; the whole family is an 'atlas'. With an atlas we can do calculus on the manifold. The tangent space at a point is the vector space of all 'possible velocity vectors' there.",
  "pro_zh": "n 维拓扑流形 M 是 Hausdorff 且第二可数的拓扑空间，每点 p 有邻域 U 同胚于 ℝⁿ 的开集，同胚 φ:U→ℝⁿ 称坐标卡 (U,φ)。图册是覆盖 M 的坐标卡族，重叠区 U∩V 上的转移函数 φ_V∘φ_ψ⁻¹:ℝⁿ→ℝⁿ 光滑，则为光滑流形。切空间 T_pM 可用曲线等价类（同点同速的曲线算一类）或导子（derivation，满足 Leibniz 的方向导数）定义，维数为 n；坐标基 ∂/∂xⁱ 张成 T_pM。光滑映射 f:M→N 在坐标下用 ℝⁿ 间的光滑函数刻画。惠特尼嵌入定理：任一 n 维光滑流形可嵌入 ℝ^{2n}。",
  "pro_en": "An n-dimensional topological manifold M is a Hausdorff, second-countable space where each point p has a neighborhood U homeomorphic to an open set of ℝⁿ; the homeomorphism φ:U→ℝⁿ is a chart (U,φ). An atlas is a family of charts covering M; if transition functions φ_V∘φ_U⁻¹ on overlaps are smooth, M is a smooth manifold. The tangent space T_pM can be defined via equivalence classes of curves (same point, same velocity) or derivations (directional derivatives satisfying Leibniz); it has dimension n, spanned by the coordinate basis ∂/∂xⁱ. A smooth map f:M→N is described in coordinates by smooth ℝⁿ maps. Whitney embedding theorem: any n-manifold embeds in ℝ^{2n}.",
  "analogy_zh": "像用一本「世界地图册」描述地球：任何一张地图（坐标卡）都只能覆盖一部分且有变形，必须靠多张地图（图册）拼接才能覆盖全球；相邻地图边缘的同一地点要对得上（转移函数）。流形也是这样——没有一张图能完美画出整个球面（地图必然有接缝和极点问题），只能用图册。",
  "analogy_en": "Like describing Earth with an atlas of maps: any single map (chart) covers only part and distorts; many maps (an atlas) are needed to cover the globe, and the same place must line up where maps overlap (transition functions). A manifold is the same — no single chart can perfectly draw the whole sphere (seams and pole issues are inevitable) — so we use an atlas.",
  "analogyLimit_zh": "地图类比失效：地图是二维平面上的画，而流形可以是任意维、不必嵌入三维空间；流形point本身不「住」在 ℝⁿ 里，坐标卡只是人为贴的标签。而且拓扑流形与光滑流形不同：转移函数仅连续得到拓扑流形，光滑才允许微积分；存在拓扑流形上没有光滑结构（维度≥4）的情形。",
  "analogyLimit_en": "The map analogy breaks: maps are drawings on a plane, while a manifold can be any dimension and need not sit inside 3D space — points don't 'live' in ℝⁿ; charts are human-made labels. Also topological ≠ smooth manifolds: continuous transitions give only a topological manifold; smoothness is needed for calculus, and some topological manifolds admit no smooth structure (dimension ≥4).",
  "derivation_zh": "从「局部欧氏」出发：取坐标卡 φ:U→ℝⁿ 给点贴坐标 (x¹,…,xⁿ)。流形上的曲线 γ 在坐标下变成 ℝⁿ 中的曲线 (x¹(t),…,xⁿ(t))，其速度向量由各坐标的导数 (dxⁱ/dt) 描述，对应算子 Σ(dxⁱ/dt)·∂/∂xⁱ，这些算子张成 T_pM。换一张坐标卡时，新坐标是旧坐标的光滑函数 x'ⁱ=x'ⁱ(x¹,…,xⁿ)，由链式法则速度向量按雅可比矩阵变换——转移函数光滑保证「光滑性」与「速度向量」的定义与坐标选取无关，这正是流形上微积分能自洽的原因。",
  "derivation_en": "From 'locally Euclidean': a chart φ:U→ℝⁿ gives point coordinates (x¹,…,xⁿ). A curve γ becomes a curve (x¹(t),…,xⁿ(t)) in ℝⁿ; its velocity is described by derivatives (dxⁱ/dt), corresponding to the operator Σ(dxⁱ/dt)∂/∂xⁱ spanning T_pM. Changing charts, new coordinates are smooth functions x'ⁱ(x¹,…,xⁿ); by the chain rule velocity vectors transform by the Jacobian matrix — smooth transitions guarantee smoothness and velocity are coordinate-independent, which is why calculus on manifolds is consistent.",
  "examples": [
    {
      "q_zh": "说明圆周 S¹ 是 1 维光滑流形，为何至少需要两张坐标卡。",
      "q_en": "Show the circle S¹ is a 1D smooth manifold and why at least two charts are needed.",
      "a_zh": "用角度参数 θ∈(0,2π) 可覆盖除去一点（接缝点）的圆周，更稳妥的做法是用两张开弧坐标卡：U₁=S¹{(1,0)}，U₂=S¹{(−1,0)}，各用立体投影/角度映射到 ℝ，二者重叠区为两段开弧，转移函数 θ↦θ+常数（或分式线性）是光滑的。一张卡不够：圆周紧而 ℝ 的开集非紧，二者不同胚，故无法用单张卡覆盖整个圆周。",
      "a_en": "An angle θ∈(0,2π) covers the circle minus a seam point; more robustly use two arc charts U₁=S¹\\{(1,0)}, U₂=S¹\\{(−1,0)} mapping to ℝ via angle/stereographic projection; on overlaps the transition θ↦θ+const (or a Möbius map) is smooth. One chart can't suffice: the circle is compact but open subsets of ℝ aren't, so they aren't homeomorphic."
    },
    {
      "q_zh": "球面 S² 是几维流形？为何经纬度一张图不够？",
      "q_en": "What dimension is the sphere S²? Why is one lat/long chart insufficient?",
      "a_zh": "S² 是 2 维光滑流形：每点邻域同胚于 ℝ² 的开圆盘。经纬度参数 (θ,φ) 在两极退化（经度不唯一），不能单靠一张图覆盖；需至少两张卡（例如分别删去南北极的投影卡），转移函数在重叠区的赤道上光滑。",
      "a_en": "S² is a 2D smooth manifold: every neighborhood is homeomorphic to an open disk in ℝ². Lat/long coordinates degenerate at the poles (longitude non-unique), so one chart can't cover it; at least two charts (e.g. stereographic projections deleting north and south poles) are needed, with smooth transitions on the equatorial overlap."
    }
  ],
  "boundary_zh": "反例与易错点：①圆锥的顶点不是流形点（其邻域不同胚于圆盘，去掉顶点后是两个锥面），故圆锥不是流形；②流形定义要求 Hausdorff 与第二可数，否则会出现病态空间；③转移函数必须光滑才是光滑流形，仅连续只是拓扑流形；④流形可以「嵌入」更高维空间（惠特尼定理），但嵌入空间不是定义的一部分——抽象流形（如四维时空、构型空间）本就不在更大的空间里；⑤「切空间」不是流形内部的子集，而是附着在点上、由该点速度抽象出的向量空间。",
  "boundary_en": "Pitfalls: (1) the apex of a cone is not a manifold point (its neighborhood isn't homeomorphic to a disk), so a cone isn't a manifold; (2) Hausdorff and second-countable are required to exclude pathological spaces; (3) transitions must be smooth for a smooth manifold — continuous only gives a topological one; (4) manifolds can be embedded in higher dimensions (Whitney) but the ambient space is not part of the definition — abstract manifolds (4D spacetime, configuration spaces) live in no larger space; (5) the tangent space is not a subset of the manifold but an abstract vector space of velocities attached to a point.",
  "feynman_zh": "自检：为什么球面不能只用一张坐标卡？「局部像 ℝⁿ」这句话到底要求什么（同胚还是别的）？切空间 S=−dn 和这里的 T_pM 有什么关系？为什么说流形上的微积分与坐标选取无关——靠的是什么保证？",
  "feynman_en": "Self-check: why can't one chart cover the sphere? What does 'locally like ℝⁿ' actually require (homeomorphism or more)? How does the tangent space here relate to velocity/curves? Why is calculus on manifolds coordinate-independent — what guarantees it?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "流形学习（如 t-SNE、UMAP、LLE）假设高维数据实际分布在一个低维流形上，降维就是找这个流形的坐标卡。",
      "scene_en": "Manifold learning (t-SNE, UMAP, LLE) assumes high-dimensional data lie on a low-dimensional manifold; dimensionality reduction finds its charts.",
      "why_zh": "「局部像低维欧氏空间」让复杂数据可用少数坐标描述，同时保留本质结构。",
      "why_en": "'Locally like low-dimensional Euclidean space' lets complex data be described by few coordinates while preserving essential structure.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "机器人/相机的位形空间是李群（如 SO(3) 是 3 维流形），运动规划与姿态插值在这类流形上进行。",
      "scene_en": "Robot/camera configuration spaces are Lie groups (e.g. SO(3), a 3D manifold); motion planning and pose interpolation happen on such manifolds.",
      "why_zh": "把姿态当流形上的点，才能正确地插值、求导与优化（避免欧拉角万向锁）。",
      "why_en": "Treating poses as points on a manifold enables correct interpolation, differentiation and optimization (avoiding Euler-angle gimbal lock).",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "广义相对论把时空建模为 4 维光滑流形，引力是流形上的几何；经典力学的相空间也是辛流形。",
      "scene_en": "General relativity models spacetime as a 4D smooth manifold with gravity as its geometry; classical mechanics' phase space is a symplectic manifold.",
      "why_zh": "流形语言让物理定律与坐标系无关，能以几何方式统一表达。",
      "why_en": "The manifold language makes physical laws coordinate-independent and unifies them geometrically.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述流形、坐标卡、图册、切空间定义；3 天后说明 S¹、S² 为何是流形、为何需多张卡；7 天后讲清转移函数与「微积分与坐标无关」，并辨析拓扑流形/光滑流形/嵌入的区别。",
  "review_en": "Re-state manifold, chart, atlas and tangent space tomorrow; explain why S¹, S² are manifolds needing multiple charts in 3 days; in 7 days explain transition functions and coordinate-independent calculus, and distinguish topological/smooth/embedded manifolds.",
  "lenses": [
    "datascience",
    "programming",
    "physics"
  ]
},
{
  "id": "dg_riemann",
  "title_zh": "黎曼度量与联络",
  "title_en": "Riemannian Metrics & Connections",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "matrix",
  "core_zh": "黎曼度量给流形每一点的切空间装上一把「尺子」——一个内积，于是能谈长度、角度、面积和体积，把欧氏几何搬到弯曲空间。但弯曲空间里「方向」到处在变，普通导数不够用了：不同点的切空间是不同房间，没法直接比较向量。联络（协变导数）告诉你怎样沿曲线把向量「平行移动」到邻居那里再做微分，它的坐标表达式里含有 Christoffel 符号 Γ——这些符号专门修正「坐标基底本身在弯曲/变化」带来的假象。",
  "core_en": "A Riemannian metric equips each tangent space with a 'ruler' — an inner product — so length, angle, area and volume make sense, bringing Euclidean geometry to curved spaces. But in curved space 'direction' changes from point to point, so ordinary derivatives fail: tangent spaces at different points are different rooms, and vectors can't be compared directly. A connection (covariant derivative) tells you how to 'parallel-transport' a vector to a neighbor before differentiating; its coordinate formula contains Christoffel symbols Γ, which correct for the fact that the coordinate basis itself is curving/changing.",
  "pro_zh": "黎曼度量 g 在每点 p 给出一个对称正定双线性形式 g_p:T_pM×T_pM→ℝ，分量 g_ij=g(∂_i,∂_j)，线元 ds²=g_ij·dxⁱ·dxʲ。仿射联络 ∇ 满足 ∇_Y(fX)=Y(f)·X+f·∇_Y X（Leibniz）；协变导数 ∇_Y X=(∂_Y Xᵏ+Γᵏ_ij·Yⁱ·Xʲ)∂_k。Levi-Civita 联络是唯一满足无挠（Γᵏ_ij=Γᵏ_ji）且度量相容（∇g=0，即平行移动保持内积）的联络，其 Christoffel 符号为 Γᵏ_ij=½·g^{kl}(∂_i g_jl+∂_j g_il−∂_l g_ij)。由联络的导数可构造黎曼曲率张量 R^l_ijk，它完全由度量决定，是「曲率」的严格表达。",
  "pro_en": "A Riemannian metric g gives each point p a symmetric positive-definite bilinear form g_p:T_pM×T_pM→ℝ with components g_ij=g(∂_i,∂_j); line element ds²=g_ij dxⁱ dxʲ. An affine connection ∇ satisfies ∇_Y(fX)=Y(f)X+f∇_Y X (Leibniz); the covariant derivative is ∇_Y X=(∂_Y Xᵏ+Γᵏ_ij Yⁱ Xʲ)∂_k. The Levi-Civita connection is the unique torsion-free (Γᵏ_ij=Γᵏ_ji) and metric-compatible (∇g=0, parallel transport preserves inner products) connection, with Christoffel symbols Γᵏ_ij=½ g^{kl}(∂_i g_jl+∂_j g_il−∂_l g_ij). From the connection's derivatives comes the Riemann curvature tensor R^l_ijk, determined entirely by g — the rigorous expression of 'curvature'.",
  "analogy_zh": "像在起伏的球面上做「局部测量」：你带着一根单位长的杆子沿曲面走，必须不断调整杆子的朝向才能「尽量保持指向不变」——这个调整规则就是联络。如果你傻乎乎地把杆子在平面上的朝向直接照搬到曲面（用普通偏导），杆子其实已经偷偷转了；Christoffel 符号就是每走一步该补的「修正量」。绕一个大圈回来杆子竟然没对准原来的方向，这个转角就是曲率。",
  "analogy_en": "Like doing local surveying on a rolling surface: you carry a unit rod and must constantly adjust its direction to 'keep pointing the same way' — that adjustment rule is the connection. If you naively copy a flat-surface direction onto the curved one (ordinary derivative), the rod has secretly rotated; Christoffel symbols are the per-step 'correction'. Walk around a big loop and the rod returns misaligned — that angle is curvature.",
  "analogyLimit_zh": "类比失效：联络不是「真的在搬动向量」，而是定义「哪些变化算不变」的数学结构；满足 Leibniz 的联络有很多，Levi-Civita 只是被「无挠+度量相容」唯一挑出的那一个（其它联络可带挠率或不保内积）。另外 Christoffel 符号不是张量——在坐标变换下会多出非齐次项，因此总能选「法坐标」让某点的所有 Γ 消失，但曲率张量不会因此消失（它是真实的）。",
  "analogyLimit_en": "The analogy breaks: a connection doesn't 'really move vectors' — it defines which changes count as 'unchanged'; many connections satisfy Leibniz, and Levi-Civita is just the one uniquely picked by 'torsion-free + metric-compatible' (others may have torsion or not preserve inner products). Also Christoffel symbols are not a tensor — they gain inhomogeneous terms under coordinate changes, so one can always choose normal coordinates making all Γ vanish at a point, yet the curvature tensor (being real) does not vanish.",
  "derivation_zh": "推导 Christoffel 公式：要求 Levi-Civita 联络度量相容 ∇_k g_ij=0 且无挠 Γᵏ_ij=Γᵏ_ji。写出 ∇_k g_ij=∂_k g_ij−Γ^l_ki·g_lj−Γ^l_kj·g_il=0。循环置换指标写出另外两式（∇_i g_jk=0，∇_j g_ki=0）；把后两式相加再减第一式，利用 Γ 对称使含 Γ 的项相消，只剩 2·g_il·Γ^l_jk=∂_j g_ik+∂_k g_ij−∂_i g_jk；两边乘 g^{mi} 得 Γ^m_jk=½·g^{mi}(∂_j g_ik+∂_k g_ij−∂_i g_jk)（指标重命名即 Christoffel 公式）。这同时证明 Levi-Civita 联络存在且唯一。",
  "derivation_en": "Deriving the Christoffel formula: require metric compatibility ∇_k g_ij=0 and torsion-freeness Γᵏ_ij=Γᵏ_ji. Write ∇_k g_ij=∂_k g_ij−Γ^l_ki g_lj−Γ^l_kj g_il=0. Cycle indices for two more equations (∇_i g_jk=0, ∇_j g_ki=0); add the latter two and subtract the first — symmetry of Γ cancels the Γ-terms, leaving 2 g_il Γ^l_jk=∂_j g_ik+∂_k g_ij−∂_i g_jk; multiply by g^{mi} to get Γ^m_jk=½ g^{mi}(∂_j g_ik+∂_k g_ij−∂_i g_jk), the Christoffel formula. This also proves existence and uniqueness of the Levi-Civita connection.",
  "examples": [
    {
      "q_zh": "求欧氏平面在直角坐标下的 Christoffel 符号与协变导数。",
      "q_en": "Find the Christoffel symbols and covariant derivative of the Euclidean plane in Cartesian coordinates.",
      "a_zh": "直角坐标下 g_ij=δ_ij 为常数，所有偏导 ∂_k g_ij=0，故 Γᵏ_ij=0。于是协变导数 ∇_Y X 退化为普通偏导 (∂_Y Xᵏ)∂_k。这正是「平坦空间里普通导数就够用」的几何原因。",
      "a_en": "In Cartesian coordinates g_ij=δ_ij is constant, all ∂_k g_ij=0, so Γᵏ_ij=0 and ∇_Y X reduces to the ordinary derivative (∂_Y Xᵏ)∂_k — the geometric reason ordinary derivatives suffice in flat space."
    },
    {
      "q_zh": "求极坐标下平面度量 ds²=dr²+r²·dθ² 的非零 Christoffel 符号。",
      "q_en": "Find the nonzero Christoffel symbols of the plane in polar coordinates ds²=dr²+r² dθ².",
      "a_zh": "取坐标 (x¹,x²)=(r,θ)，度量 g=diag(1,r²)，逆 g^{rr}=1，g^{θθ}=1/r²。唯一非零的度量导数是 ∂_r g_θθ=2r。代入公式：Γ^r_θθ=½·g^{rr}(−∂_r g_θθ)=−r；Γ^θ_rθ=Γ^θ_θr=½·g^{θθ}·∂_r g_θθ=½·(1/r²)·2r=1/r。其余为 0。注意：空间本身是平的（曲率 0），但 Γ≠0——这说明 Γ 反映的是坐标基底在转，不是空间在弯。",
      "a_en": "With coordinates (r,θ), g=diag(1,r²), g^{rr}=1, g^{θθ}=1/r², the only nonzero derivative is ∂_r g_θθ=2r. Then Γ^r_θθ=½ g^{rr}(−∂_r g_θθ)=−r and Γ^θ_rθ=Γ^θ_θr=½ g^{θθ}∂_r g_θθ=1/r; the rest vanish. Note: the space is flat (zero curvature) yet Γ≠0 — Γ reflects the rotating coordinate basis, not spatial curvature."
    }
  ],
  "boundary_zh": "反例与易错点：①Christoffel 符号 Γ 不是张量（坐标变换多出非齐次项），可借法坐标在一点令 Γ=0，但曲率张量 R 仍是张量、不会消失；②普通偏导的差 ∂_Y X 不是向量（依赖坐标），只有协变导数 ∇_Y X 才是真正的张量；③并非所有联络都来自度量——存在带挠率或非度量相容的联络；④Γ 含度量的一阶导数，曲率含二阶导数——所以「Γ 为零」是坐标选择，「曲率为零」才是几何事实（极坐标 Γ≠0 但曲率为 0）。",
  "boundary_en": "Pitfalls: (1) Christoffel symbols Γ are not a tensor (inhomogeneous coordinate terms); normal coordinates make Γ=0 at a point, yet the curvature tensor R, being a tensor, does not vanish; (2) the ordinary difference ∂_Y X is not a vector (coordinate-dependent) — only the covariant derivative ∇_Y X is a genuine tensor; (3) not all connections come from a metric — torsionful/non-metric-compatible connections exist; (4) Γ involves first derivatives of g, curvature involves second — so 'Γ=0' is a coordinate choice, 'curvature=0' is a geometric fact (polar coordinates have Γ≠0 but zero curvature).",
  "feynman_zh": "自检：为什么不同点的切空间不能直接比较向量，需要联络？Levi-Civita 联络为什么唯一（靠哪两个条件）？为什么 Christoffel 符号不是张量，而曲率张量是？极坐标 Γ≠0 但空间是平的，这说明 Γ 到底在衡量什么？",
  "feynman_en": "Self-check: why can't vectors in different tangent spaces be compared directly, requiring a connection? Why is the Levi-Civita connection unique (which two conditions)? Why are Christoffel symbols not a tensor while curvature is? Polar coordinates have Γ≠0 yet the space is flat — what does Γ actually measure?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "广义相对论的爱因斯坦场方程把物质能量与时空曲率（由度量及其联络、曲率张量表达）联系起来：G_μν=8πG·T_μν/c⁴；自由粒子沿联络决定的测地线运动。",
      "scene_en": "Einstein's field equations link matter/energy to spacetime curvature (expressed via the metric, connection and curvature tensor): G_μν=8πG T_μν/c⁴; free particles follow geodesics determined by the connection.",
      "why_zh": "度量 g 就是引力势，联络描述自由落体的「惯性运动」，曲率就是潮汐力——整套引力理论建立在黎曼几何之上。",
      "why_en": "The metric g is the gravitational potential, the connection describes inertial (free-fall) motion and curvature is the tidal force — all of gravity rests on Riemannian geometry.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "流形上的优化（如李群、矩阵流形上的梯度下降）需用协变导数把欧氏梯度「投影」到流形的切空间，称黎曼优化。",
      "scene_en": "Optimization on manifolds (gradient descent on Lie groups/matrix manifolds) uses the covariant derivative to project Euclidean gradients onto the tangent space — Riemannian optimization.",
      "why_zh": "直接在嵌入空间用普通梯度会跑出流形（违反约束）；协变导数保证更新步始终沿流形切向，保持约束。",
      "why_en": "Using ordinary gradients in the ambient space leaves the manifold (violating constraints); the covariant derivative keeps updates tangent, preserving constraints.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程设计",
      "industry_en": "Engineering",
      "scene_zh": "弹性力学与连续介质力学在曲线坐标下描述应变/应力时，普通导数必须换成协变导数，Christoffel 符号自动补偿曲线坐标的基底变化。",
      "scene_en": "In elasticity and continuum mechanics, strain/stress in curvilinear coordinates require covariant derivatives instead of ordinary ones; Christoffel symbols automatically compensate for the changing coordinate basis.",
      "why_zh": "若用普通偏导，在曲线坐标（如柱/球坐标）会得到虚假的「应变」，协变导数给出物理上正确的客观应力率。",
      "why_en": "Ordinary derivatives in curvilinear (cylindrical/spherical) coordinates produce spurious 'strains'; covariant derivatives give the physically correct objective stress rate.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述黎曼度量、协变导数、Christoffel 公式；3 天后算出直角坐标与极坐标下的 Γ；7 天后推导 Christoffel 公式、解释「Γ 不是张量但曲率是」，并用极坐标例子讲清「Γ 衡量坐标基底变化」。",
  "review_en": "Re-state the Riemannian metric, covariant derivative and Christoffel formula tomorrow; compute Γ in Cartesian and polar coordinates in 3 days; in 7 days derive the Christoffel formula, explain 'Γ is not a tensor but curvature is', and use the polar example to show Γ measures coordinate-basis change.",
  "lenses": [
    "physics",
    "programming",
    "engineering"
  ]
},
{
  "id": "curvature",
  "title_zh": "曲率",
  "title_en": "Curvature",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "diffgeom",
  "level": [
    "grad"
  ],
  "diagram": "derivative",
  "core_zh": "曲率度量曲线/曲面“弯得有多厉害”：平面曲线在某点的曲率 = 切线方向随弧长变化的快慢；直线曲率为 0，圆处处曲率 = 1/半径。它把“弯曲”量化。",
  "core_en": "Curvature measures how sharply a curve/surface bends: for a plane curve, curvature = how fast the tangent direction changes per unit arc length; a line has curvature 0, a circle has curvature 1/radius everywhere.",
  "pro_zh": "弧长参数下 κ=|dT/ds|；一般参数 κ=|r'×r''|/|r'|³。曲率半径 R=1/κ。曲面用高斯曲率 K（乘积曲率）描述局部像马鞍/球面/平面。",
  "pro_en": "With arc-length s, κ=|dT/ds|; general κ=|r'×r''|/|r'|³. Radius of curvature R=1/κ. Surfaces use Gaussian curvature K.",
  "analogy_zh": "像开车转弯：弯越急（半径越小）曲率越大；直道曲率 0，方向盘不动。",
  "analogy_en": "Like turning a car: sharper turn (smaller radius) = larger curvature; straight road curvature 0.",
  "analogyLimit_zh": "开车类比失效：曲率是对“曲线本身”的几何量，与车速无关；且高维曲面有主曲率/高斯曲率，类比覆盖不了。",
  "analogyLimit_en": "The car analogy breaks: curvature is geometric, independent of speed; higher-dim surfaces have principal/Gaussian curvature beyond the analogy.",
  "derivation_zh": "把曲线用弧长参数化使 |r'|=1，则 r'' 垂直于切线，其长度即曲率；圆每走弧长 s 转角 s/R，故 κ=1/R。",
  "derivation_en": "Arc-length parametrize so |r'|=1; then r'' is perpendicular to the tangent and its length is κ; a circle turns angle s/R per arc s, so κ=1/R.",
  "examples": [
    {
      "q_zh": "半径 5 的圆曲率？",
      "q_en": "Curvature of a radius-5 circle?",
      "a_zh": "1/5。",
      "a_en": "1/5."
    },
    {
      "q_zh": "直线曲率？",
      "q_en": "Curvature of a line?",
      "a_zh": "0。",
      "a_en": "0."
    }
  ],
  "boundary_zh": "反例：曲率可正可负（有方向）；参数化快慢不影响曲率（它只依赖几何）；尖点处曲率可能无穷。",
  "boundary_en": "Counterexample: curvature has sign (oriented); parametrization speed doesn't affect it; at a cusp curvature can blow up.",
  "feynman_zh": "用自己的话说：曲率在量什么？为什么圆的曲率恒定？",
  "feynman_en": "What does curvature measure? Why is a circle's curvature constant?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "道路/铁轨设计限制最小曲率半径保障安全。",
      "scene_en": "Road/rail design limits minimum curvature radius for safety.",
      "why_zh": "曲率太大=转弯太急=离心力过强。",
      "why_en": "Too much curvature = too sharp = excess centrifugal force.",
      "lens": "engineering"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "字体/产品曲线用曲率连续（G2）保证视觉顺滑。",
      "scene_en": "Fonts/product curves use curvature continuity (G2) for visual smoothness.",
      "why_zh": "曲率突变会被眼睛察觉为“折角”。",
      "why_en": "A curvature jump is seen as a 'kink'.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后复述曲率=切线转角率；3 天后算圆的曲率；7 天后讲曲率与参数化无关。",
  "review_en": "Re-state 'curvature = rate of tangent turn' tomorrow; compute a circle's curvature in 3 days; explain curvature is parametrization-independent in 7 days.",
  "lenses": [
    "engineering",
    "design"
  ]
}
  );
})();
