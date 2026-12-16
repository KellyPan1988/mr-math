/* =====================================================================
 * Mr. Math — 课程扩展内容（其余科目域 + 进阶主题）
 * 涵盖：解析几何 / 微分几何 / 拓扑 / 抽象代数 / 离散 / 数论 / 实变·复变·泛函·数值·优化·信息论·逻辑
 * 自动并入 window.MRMATH_CONCEPTS。
 * ===================================================================== */
(function(){
  const add=[
  /* ===== 解析几何 analytic_geom ===== */
  {
    id:"vector_geom", title_zh:"向量与坐标几何", title_en:"Vectors & Coordinate Geometry",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"analytic_geom",
    level:["high","undergrad"], diagram:"vector",
    core_zh:"解析几何用“坐标”把几何变成代数：平面/空间的点写成 (x,y) 或 (x,y,z)，图形变成方程。向量则描述“有方向有大小”的量，是连接几何与代数的桥梁。",
    core_en:"Analytic geometry turns geometry into algebra via coordinates: points become (x,y)/(x,y,z) and shapes become equations. Vectors describe directed magnitudes — the bridge between geometry and algebra.",
    pro_zh:"两点 A,B 的距离为 |B−A|；向量加减按分量；直线方程可写参数式 r=a+tv、点法式 n·(r−a)=0。",
    pro_en:"Distance between A,B is |B−A|; vectors add componentwise; a line is r=a+tv (parametric) or n·(r−a)=0 (normal form).",
    analogy_zh:"像给地图贴方格纸：原本靠“看形状”的几何，变成“算坐标”的代数题。",
    analogy_en:"Like laying grid paper on a map: geometry-by-sight becomes algebra-by-coordinates.",
    analogyLimit_zh:"方格纸类比失效：坐标系可以任意选（平移/旋转），且高维没有“纸”可画，但代数照样成立。",
    analogyLimit_en:"The grid analogy breaks: coordinate systems are arbitrary, and high dimensions have no 'paper' yet algebra still works.",
    derivation_zh:"由勾股定理得到距离公式；向量差给出“从 A 指向 B 的箭头”；直线方程来自“方向向量 v 与位置向量 a 的线性组合”。",
    derivation_en:"The Pythagorean theorem gives distance; the vector difference is the arrow A→B; a line is linear combinations of direction v and point a.",
    examples:[
      { q_zh:"A(0,0), B(3,4) 的距离？", q_en:"Distance A(0,0), B(3,4)?", a_zh:"5。", a_en:"5." },
      { q_zh:"过点 (1,2) 方向 (1,1) 的直线参数式？", q_en:"Line through (1,2) direction (1,1)?", a_zh:"r=(1,2)+t(1,1)。", a_en:"r=(1,2)+t(1,1)." }
    ],
    boundary_zh:"反例：向量与位置坐标写法相同但意义不同；坐标系选择影响方程形式不影响几何实质。",
    boundary_en:"Counterexample: vectors and position coordinates look alike but differ in meaning; coordinate choice changes the equation, not the geometry.",
    feynman_zh:"用自己的话说：解析几何把几何变成了什么？为什么向量是关键桥梁？",
    feynman_en:"Explain what analytic geometry turns geometry into; why vectors are the key bridge.",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"3D 引擎里所有位置/方向都用向量与坐标表示。", scene_en:"3D engines represent every position/direction via vectors and coordinates.", why_zh:"解析几何是计算机图形学的数学地基。", why_en:"Analytic geometry is the math foundation of computer graphics.", lens:"programming" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"CAD 建模、机器人运动学全靠坐标几何。", scene_en:"CAD modeling and robot kinematics rely on coordinate geometry.", why_zh:"把空间位置写成方程才能精确计算。", why_en:"Writing spatial positions as equations enables precise computation.", lens:"engineering" }
    ],
    review_zh:"1 天后复述距离公式；3 天后写直线参数式；7 天后讲坐标系可任意选。",
    review_en:"Re-state the distance formula tomorrow; write a line's parametric form in 3 days; explain arbitrary coordinate choice in 7 days.",
    lenses:["programming","engineering"]
  },
  {
    id:"dot_cross", title_zh:"点积与叉积", title_en:"Dot & Cross Product",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"analytic_geom",
    level:["high","undergrad"], diagram:"vector",
    core_zh:"点积 u·v=|u||v|cosθ 给出“投影/夹角/正交”信息（标量）；叉积 u×v 给出一个垂直于两向量的新向量（大小=两向量张成的平行四边形面积，方向由右手定则）。",
    core_en:"The dot product u·v=|u||v|cosθ gives projection/angle/orthogonality (a scalar); the cross product u×v gives a new vector perpendicular to both (magnitude = parallelogram area, direction by right-hand rule).",
    pro_zh:"点积：u·v=Σuᵢvᵢ，u⊥v⇔u·v=0。叉积（仅 ℝ³）：u×v=(u₂v₃−u₃v₂, u₃v₁−u₁v₃, u₁v₂−u₂v₁)，‖u×v‖=‖u‖‖v‖sinθ。",
    pro_en:"Dot: u·v=Σuᵢvᵢ, u⊥v⇔u·v=0. Cross (ℝ³ only): standard determinant formula; ‖u×v‖=‖u‖‖v‖sinθ.",
    analogy_zh:"点积像“两人推车方向一致的程度”（标量）；叉积像“由两向量撑开的一张有朝向的网（法向量）”。",
    analogy_en:"Dot = 'how aligned two pushes are' (scalar); cross = 'an oriented net (normal) spanned by two vectors'.",
    analogyLimit_zh:"推车类比失效：叉积只在三维有定义（七维也有类似但不同），且叉积结果是向量而非面积本身。",
    analogyLimit_en:"The push analogy breaks: cross product exists cleanly only in 3D (and 7D oddly), and its result is a vector, not the area itself.",
    derivation_zh:"点积由余弦定理/投影推出；叉积由“同时垂直于 u,v”的要求与面积大小确定，右手定则统一方向。",
    derivation_en:"Dot from the law of cosines/projection; cross from the requirement of being perpendicular to both u,v with area magnitude, right-hand rule fixing direction.",
    examples:[
      { q_zh:"u=(1,0,0), v=(0,1,0)，u×v=？", q_en:"u=(1,0,0), v=(0,1,0): u×v?", a_zh:"(0,0,1)。", a_en:"(0,0,1)." },
      { q_zh:"点积 u·v=0 说明？", q_en:"u·v=0 means?", a_zh:"两向量正交（垂直）。", a_en:"The vectors are orthogonal." }
    ],
    boundary_zh:"反例：叉积在 ℝ² 无定义（需升到 ℝ³ 或改用标量叉积）；点积与叉积零的含义不同（正交 vs 平行）。",
    boundary_en:"Counterexample: cross product is undefined in ℝ² (scalar cross instead); dot=0 means orthogonal, cross=0 means parallel.",
    feynman_zh:"用自己的话说：点积和叉积分别在度量什么？为什么叉积只在三维自然？",
    feynman_en:"What do dot and cross products each measure? Why is cross natural only in 3D?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"点积算光照（表面法线与光线夹角），叉积算法线。", scene_en:"Dot computes lighting (normal·light); cross computes normals.", why_zh:"实时渲染每帧都在算点积/叉积。", why_en:"Real-time rendering computes dot/cross every frame.", lens:"programming" },
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"力矩、角动量、磁场洛伦兹力都用叉积。", scene_en:"Torque, angular momentum, Lorentz force use cross product.", why_zh:"叉积天然描述“转动/垂直”这类量。", why_en:"Cross product naturally describes rotational/perpendicular quantities.", lens:"physics" }
    ],
    review_zh:"1 天后复述点积与夹角关系；3 天后算一个叉积；7 天后讲叉积为何只在三维。",
    review_en:"Re-state dot-product/angle relation tomorrow; compute a cross product in 3 days; explain why cross is 3D-only in 7 days.",
    lenses:["programming","physics"]
  },
  {
    id:"conic", title_zh:"圆锥曲线", title_en:"Conic Sections",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"analytic_geom",
    level:["high","undergrad"], diagram:"trigonometry",
    core_zh:"圆、椭圆、抛物线、双曲线统称圆锥曲线——用平面去截一个圆锥，按截的角度不同得到不同曲线。它们是天体轨道、反射镜、最速降线等的数学原型。",
    core_en:"Circles, ellipses, parabolas, hyperbolas are conic sections — slice a cone with a plane; the cutting angle decides the curve. They are the prototypes of orbits, reflectors, and optimal paths.",
    pro_zh:"标准方程：椭圆 x²/a²+y²/b²=1，双曲线 x²/a²−y²/b²=1，抛物线 y²=4px。统一用二次曲线 Ax²+Bxy+Cy²+…=0 描述，判别式 B²−4AC 区分类型。",
    pro_en:"Standard: ellipse x²/a²+y²/b²=1, hyperbola x²/a²−y²/b²=1, parabola y²=4px. United as a quadratic curve Ax²+Bxy+Cy²+…=0; discriminant B²−4AC classifies type.",
    analogy_zh:"像同一根胡萝卜（圆锥）用不同的刀斜着切：竖切得双曲线、横切得圆、斜切得椭圆、平行母线切得抛物线。",
    analogy_en:"Like slicing the same cone (carrot) at different angles: vertical→hyperbola, horizontal→circle, tilted→ellipse, parallel to side→parabola.",
    analogyLimit_zh:"胡萝卜类比失效：圆锥曲线是精确的二次代数对象，判别式统一分类；且它们在射影几何里其实是“同一种曲线”的不同投影。",
    analogyLimit_en:"The carrot analogy breaks: they're exact quadratic-algebraic objects unified by a discriminant, and in projective geometry they're 'one curve' under different projections.",
    derivation_zh:"从圆锥方程与截平面方程联立消去 z，得到平面上的二次方程；按二次项系数判定类型。焦点定义则揭示其几何本质（椭圆:到两焦点距离和恒定）。",
    derivation_en:"Combine the cone and cutting-plane equations, eliminate z, to get a planar quadratic; coefficients classify the type. The focus definition reveals the geometric essence (ellipse: constant sum of focal distances).",
    examples:[
      { q_zh:"地球绕日的轨道近似是什么曲线？", q_en:"What curve approximates Earth's orbit?", a_zh:"椭圆（太阳在一焦点）。", a_en:"An ellipse (Sun at a focus)." },
      { q_zh:"抛物线有什么特殊光学性质？", q_en:"Special optical property of a parabola?", a_zh:"平行轴光线经抛物面反射会聚到焦点。", a_en:"Parallel rays reflect to the focus." }
    ],
    boundary_zh:"反例：退化情形（平面过锥顶）得到点/直线/相交线而非曲线；判别式等于 0 是抛物线类。",
    boundary_en:"Counterexample: degenerate cases (plane through apex) give points/lines, not curves; discriminant =0 is the parabola family.",
    feynman_zh:"用自己的话说：为什么四种曲线其实是“同一种”？焦点定义揭示了什么？",
    feynman_en:"Explain why the four curves are 'one kind'; what the focus definition reveals.",
    realWorld:[
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"行星轨道是椭圆，卫星抛物面天线利用抛物反射。", scene_en:"Planetary orbits are ellipses; satellite dishes use parabolic reflection.", why_zh:"圆锥曲线是引力与光学的基本曲线。", why_en:"Conics are the basic curves of gravity and optics.", lens:"physics" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"桥梁悬索、冷却塔双曲面都来自圆锥曲线。", scene_en:"Suspension bridges and hyperbolic cooling towers come from conics.", why_zh:"这些曲线兼具强度与材料经济性。", why_en:"These curves balance strength and material economy.", lens:"engineering" }
    ],
    review_zh:"1 天后复述四种圆锥曲线；3 天后写椭圆标准方程；7 天后讲焦点性质。",
    review_en:"Re-state the four conics tomorrow; write the ellipse's standard equation in 3 days; explain focus properties in 7 days.",
    lenses:["physics","engineering"]
  },
  {
    id:"polar", title_zh:"极坐标与参数方程", title_en:"Polar & Parametric Equations",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"analytic_geom",
    level:["undergrad"], diagram:"trigonometry",
    core_zh:"除了直角坐标 (x,y)，还能用“到原点的距离 r 与角度 θ”描述点（极坐标），或用“一个参数 t”同时给出 x(t),y(t)（参数方程）。有些曲线（如圆、螺线、摆线）用这俩表示比直角坐标自然得多。",
    core_en:"Besides Cartesian (x,y), points can be described by distance r and angle θ from origin (polar), or by one parameter t giving x(t),y(t) (parametric). Some curves (circles, spirals, cycloids) are far more natural this way.",
    pro_zh:"极坐标：x=r cosθ, y=r sinθ。参数方程：r(t)=(x(t),y(t))，求切线用 dy/dx=(dy/dt)/(dx/dt)。",
    pro_en:"Polar: x=r cosθ, y=r sinθ. Parametric: r(t)=(x(t),y(t)); tangent slope dy/dx=(dy/dt)/(dx/dt).",
    analogy_zh:"像用“离家多远、朝哪边”指路（极坐标），或用“随时间走到的位置”描述轨迹（参数方程）。",
    analogy_en:"Like giving directions by 'how far from home, which way' (polar), or describing a trail by 'where you are at each time t' (parametric).",
    analogyLimit_zh:"指路类比失效：极坐标有“角度周期、原点歧义”等特性，参数方程可表示多值/自交曲线，直角坐标难以表达。",
    analogyLimit_en:"The direction analogy breaks: polar has angular periodicity and origin ambiguity; parametric handles multi-valued/self-intersecting curves Cartesian can't easily express.",
    derivation_zh:"由直角三角形得 x=r cosθ, y=r sinθ；参数方程把曲线看作“质点运动轨迹”，t 是时间，速度向量即切线方向。",
    derivation_en:"A right triangle gives x=r cosθ, y=r sinθ; a parametric curve is a moving point's trajectory, t is time, and the velocity vector is the tangent direction.",
    examples:[
      { q_zh:"阿基米德螺线 r=aθ 用直角坐标好写吗？", q_en:"Archimedean spiral r=aθ: easy in Cartesian?", a_zh:"不好，用极坐标 r=aθ 最自然。", a_en:"Awkward; polar r=aθ is natural." },
      { q_zh:"圆 x²+y²=1 的参数式？", q_en:"Parametric form of x²+y²=1?", a_zh:"(cos t, sin t), t∈[0,2π)。", a_en:"(cos t, sin t), t∈[0,2π)." }
    ],
    boundary_zh:"反例：极坐标中同一点可有多个 (r,θ) 表示；参数方程有“方向/速度”额外信息，不止是图形。",
    boundary_en:"Counterexample: a polar point has multiple (r,θ); a parametric curve carries 'direction/speed' beyond just shape.",
    feynman_zh:"用自己的话说：为什么有些曲线用极坐标/参数方程更自然？直角坐标的局限在哪？",
    feynman_en:"Why are some curves more natural in polar/parametric? Where does Cartesian fall short?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"动画/游戏里运动轨迹用参数方程（贝塞尔曲线）描述。", scene_en:"Animation/games describe motion via parametric curves (Bézier).", why_zh:"参数 t 天然对应时间，便于插值。", why_en:"Parameter t maps to time, easing interpolation.", lens:"programming" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"雷达用极坐标测距测角；机械臂轨迹用参数方程规划。", scene_en:"Radar uses polar (range/angle); robot arms plan trajectories parametrically.", why_zh:"测量与控制常沿“角度+半径”或“时间”思考。", why_en:"Measurement/control often think in 'angle+radius' or 'time'.", lens:"engineering" }
    ],
    review_zh:"1 天后复述极坐标与直角坐标互化；3 天后写圆的参数式；7 天后讲参数方程的“方向”信息。",
    review_en:"Re-state polar/Cartesian conversion tomorrow; write a circle's parametric form in 3 days; explain the 'direction' info of parametric curves in 7 days.",
    lenses:["programming","engineering"]
  },

  /* ===== 微分几何 diffgeom ===== */
  {
    id:"curvature", title_zh:"曲率", title_en:"Curvature",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"diffgeom",
    level:["grad"], diagram:"derivative",
    core_zh:"曲率度量曲线/曲面“弯得有多厉害”：平面曲线在某点的曲率 = 切线方向随弧长变化的快慢；直线曲率为 0，圆处处曲率 = 1/半径。它把“弯曲”量化。",
    core_en:"Curvature measures how sharply a curve/surface bends: for a plane curve, curvature = how fast the tangent direction changes per unit arc length; a line has curvature 0, a circle has curvature 1/radius everywhere.",
    pro_zh:"弧长参数下 κ=|dT/ds|；一般参数 κ=|r'×r''|/|r'|³。曲率半径 R=1/κ。曲面用高斯曲率 K（乘积曲率）描述局部像马鞍/球面/平面。",
    pro_en:"With arc-length s, κ=|dT/ds|; general κ=|r'×r''|/|r'|³. Radius of curvature R=1/κ. Surfaces use Gaussian curvature K.",
    analogy_zh:"像开车转弯：弯越急（半径越小）曲率越大；直道曲率 0，方向盘不动。",
    analogy_en:"Like turning a car: sharper turn (smaller radius) = larger curvature; straight road curvature 0.",
    analogyLimit_zh:"开车类比失效：曲率是对“曲线本身”的几何量，与车速无关；且高维曲面有主曲率/高斯曲率，类比覆盖不了。",
    analogyLimit_en:"The car analogy breaks: curvature is geometric, independent of speed; higher-dim surfaces have principal/Gaussian curvature beyond the analogy.",
    derivation_zh:"把曲线用弧长参数化使 |r'|=1，则 r'' 垂直于切线，其长度即曲率；圆每走弧长 s 转角 s/R，故 κ=1/R。",
    derivation_en:"Arc-length parametrize so |r'|=1; then r'' is perpendicular to the tangent and its length is κ; a circle turns angle s/R per arc s, so κ=1/R.",
    examples:[
      { q_zh:"半径 5 的圆曲率？", q_en:"Curvature of a radius-5 circle?", a_zh:"1/5。", a_en:"1/5." },
      { q_zh:"直线曲率？", q_en:"Curvature of a line?", a_zh:"0。", a_en:"0." }
    ],
    boundary_zh:"反例：曲率可正可负（有方向）；参数化快慢不影响曲率（它只依赖几何）；尖点处曲率可能无穷。",
    boundary_en:"Counterexample: curvature has sign (oriented); parametrization speed doesn't affect it; at a cusp curvature can blow up.",
    feynman_zh:"用自己的话说：曲率在量什么？为什么圆的曲率恒定？",
    feynman_en:"What does curvature measure? Why is a circle's curvature constant?",
    realWorld:[
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"道路/铁轨设计限制最小曲率半径保障安全。", scene_en:"Road/rail design limits minimum curvature radius for safety.", why_zh:"曲率太大=转弯太急=离心力过强。", why_en:"Too much curvature = too sharp = excess centrifugal force.", lens:"engineering" },
      { industry_zh:"设计", industry_en:"Design", scene_zh:"字体/产品曲线用曲率连续（G2）保证视觉顺滑。", scene_en:"Fonts/product curves use curvature continuity (G2) for visual smoothness.", why_zh:"曲率突变会被眼睛察觉为“折角”。", why_en:"A curvature jump is seen as a 'kink'.", lens:"design" }
    ],
    review_zh:"1 天后复述曲率=切线转角率；3 天后算圆的曲率；7 天后讲曲率与参数化无关。",
    review_en:"Re-state 'curvature = rate of tangent turn' tomorrow; compute a circle's curvature in 3 days; explain curvature is parametrization-independent in 7 days.",
    lenses:["engineering","design"]
  },

  /* ===== 拓扑 topology ===== */
  {
    id:"topo_space", title_zh:"拓扑空间", title_en:"Topological Space",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"topology",
    level:["grad"], diagram:"venn",
    core_zh:"拓扑学研究“连续、连通、洞”这类不依赖距离/角度的性质。拓扑空间用一组“开集”来定义：开集满足三条公理（空集与全集是开集、任意并开、有限交开）。这把“邻近”“连续”抽象到极致。",
    core_en:"Topology studies properties like continuity, connectedness, holes — independent of distance/angle. A topological space is defined by a family of 'open sets' satisfying three axioms (∅ and whole set open; arbitrary unions open; finite intersections open). It abstracts 'nearness' and 'continuity' to the extreme.",
    pro_zh:"拓扑 𝒯 是 X 的子集族，满足：∅,X∈𝒯；任意并∈𝒯；有限交∈𝒯。两点能否用开集分开（Hausdorff）、是否有“邻域”等由此定义。",
    pro_en:"A topology 𝒯 on X: ∅,X∈𝒯; arbitrary unions in 𝒯; finite intersections in 𝒯. Separation (Hausdorff) and neighborhoods are defined from it.",
    analogy_zh:"像不量尺寸只认“哪些区域算邻居”：把橡皮泥任意拉伸（不撕裂、不粘连）后，洞的数量不变——拓扑关心洞，不关心形状大小。",
    analogy_en:"Like caring only 'which regions are neighbors' without measuring: stretch clay freely (no tear, no glue), holes stay — topology cares about holes, not size/shape.",
    analogyLimit_zh:"橡皮泥类比失效：拓扑不依赖任何度量，甚至可以有“怪异”拓扑（离散/平凡拓扑）；“洞”要用同调严格定义，类比只是直觉。",
    analogyLimit_en:"The clay analogy breaks: topology needs no metric at all, even 'weird' topologies exist; 'holes' are rigorously homology, not intuition.",
    derivation_zh:"从度量空间（用距离定义开球→开集）抽象掉距离，只保留开集满足的三公理，得到一般拓扑空间——于是连续、收敛等可仅用开集定义。",
    derivation_en:"From metric spaces (open balls→open sets), drop the distance and keep only the three axioms on open sets — yielding general topological spaces where continuity/convergence are defined via open sets alone.",
    examples:[
      { q_zh:"实数轴上开区间为什么是开集？", q_en:"Why is an open interval on ℝ an open set?", a_zh:"每点都有一小段完全包含在内的邻域。", a_en:"Every point has a small fully-contained neighborhood." },
      { q_zh:"离散拓扑是什么？", q_en:"What is the discrete topology?", a_zh:"每个单点集都开——所有子集都是开集。", a_en:"Every singleton is open — all subsets are open." }
    ],
    boundary_zh:"反例：不是所有子集族都成拓扑（要满足三公理）；同一个集合可带不同拓扑；开集不能等同于“不含边界点的区间”在一般空间。",
    boundary_en:"Counterexample: not every family of subsets is a topology (needs the three axioms); the same set can carry different topologies; 'open' ≠ 'interval without endpoints' generally.",
    feynman_zh:"用自己的话说：拓扑空间用“开集”在抽象什么？为什么它不关心距离？",
    feynman_en:"What does a topological space abstract via 'open sets'? Why does it ignore distance?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"拓扑数据分析（TDA）用“持久同调”数数据的洞，抗噪。", scene_en:"Topological Data Analysis (TDA) counts data's holes via persistent homology, noise-robust.", why_zh:"拓扑特征比距离更稳，适合高维脏数据。", why_en:"Topological features are stabler than distances, good for dirty high-dim data.", lens:"datascience" },
      { industry_zh:"programming", industry_en:"Programming", scene_zh:"网络拓扑描述节点连通结构（与具体距离无关）。", scene_en:"Network topology describes connectivity (independent of physical distance).", why_zh:"拓扑视角帮理解路由、容错。", why_en:"Topological view aids routing and fault tolerance.", lens:"programming" }
    ],
    review_zh:"1 天后复述拓扑三公理；3 天后举离散/平凡拓扑；7 天后讲“拓扑不关心距离”。",
    review_en:"Re-state the three topology axioms tomorrow; give discrete/trivial topologies in 3 days; explain 'topology ignores distance' in 7 days.",
    lenses:["datascience","programming"]
  },
  {
    id:"continuity_topo", title_zh:"连续与同胚", title_en:"Continuity & Homeomorphism",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"topology",
    level:["grad"], diagram:"venn",
    core_zh:"拓扑意义下的连续：f 连续 ⇔ 开集的原像仍是开集（比 ε–δ 更本质）。若两个空间之间存在“双向连续”的双射，就叫同胚——它们拓扑上完全相同（一个能不撕不粘地变形成另一个）。",
    core_en:"Topological continuity: f continuous ⇔ the preimage of every open set is open (more fundamental than ε–δ). A bijection with continuous inverse both ways is a homeomorphism — the spaces are topologically identical (one deforms into the other without tearing/gluing).",
    pro_zh:"f:(X,𝒯ₓ)→(Y,𝒯_y) 连续 ⇔ ∀V∈𝒯_y, f⁻¹(V)∈𝒯ₓ。同胚是拓扑等价；拓扑性质（连通、紧致、洞数）在同胚下不变。",
    pro_en:"f continuous ⇔ ∀V open, f⁻¹(V) open. Homeomorphism = topological equivalence; topological properties (connected, compact, hole count) are preserved under homeomorphism.",
    analogy_zh:"像咖啡杯和甜甜圈：都能不撕不粘地捏成彼此（都有 1 个洞），故拓扑上等价；但与球（0 洞）不等价。",
    analogy_en:"Like a coffee mug and a donut: each morphs into the other without tearing/gluing (both 1 hole), so topologically equivalent; not equivalent to a sphere (0 holes).",
    analogyLimit_zh:"杯圈类比失效：同胚要求双向连续双射，是严格代数条件；且“洞数”只是最简单的不变量，复杂空间要用同调群精细区分。",
    analogyLimit_en:"The mug-donut analogy breaks: homeomorphism needs a bijective continuous inverse (strict algebra); 'hole count' is the simplest invariant, finer ones use homology groups.",
    derivation_zh:"由“邻近用开集表达”得连续的开集定义；同胚 = 连续双射且逆连续，于是它把开集映成开集、保持所有拓扑性质。",
    derivation_en:"Express 'nearness' via open sets to get the open-set definition of continuity; a homeomorphism is a continuous bijection with continuous inverse, mapping open sets to open sets and preserving all topological properties.",
    examples:[
      { q_zh:"(0,1) 与 ℝ 是否同胚？", q_en:"Are (0,1) and ℝ homeomorphic?", a_zh:"是（如 x↦tan(π(x−1/2)) 给出同胚）。", a_en:"Yes (e.g. x↦tan(π(x−1/2)) is a homeomorphism)." },
      { q_zh:"为什么甜甜圈与球不同胚？", q_en:"Why aren't a donut and a sphere homeomorphic?", a_zh:"洞数不同（1 vs 0），剪不断连不上。", a_en:"Different hole counts (1 vs 0); you'd have to tear or glue." }
    ],
    boundary_zh:"反例：连续不一定有连续逆（如 x↦x² 在 ℝ 连续但逆不连续于负半轴）；同胚要求双射+双边连续，缺一不可。",
    boundary_en:"Counterexample: continuous need not have continuous inverse (x↦x² isn't invertible continuously on ℝ); homeomorphism needs bijection AND two-sided continuity.",
    feynman_zh:"用自己的话说：拓扑里“连续”换成了什么定义？同胚为什么比“连续”更强？",
    feynman_en:"What definition replaces 'continuous' in topology? Why is homeomorphism stronger than 'continuous'?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"判断两类数据是否“同一形状”靠拓扑不变量。", scene_en:"Deciding if two datasets are 'the same shape' uses topological invariants.", why_zh:"同胚不变性让分类对形变鲁棒。", why_en:"Homeomorphism invariance makes classification robust to deformation.", lens:"datascience" },
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"相变、拓扑绝缘体的性质由拓扑不变量刻画。", scene_en:"Phase transitions and topological insulators are characterized by topological invariants.", why_zh:"拓扑性质在扰动下不变，解释了材料的稳健性。", why_en:"Topological properties survive perturbations, explaining material robustness.", lens:"physics" }
    ],
    review_zh:"1 天后复述连续的开集定义；3 天后说明同胚比连续强在哪；7 天后讲“洞数”为何是同胚不变量。",
    review_en:"Re-state continuity's open-set definition tomorrow; show how homeomorphism exceeds continuity in 3 days; explain why 'hole count' is a homeomorphism invariant in 7 days.",
    lenses:["datascience","physics"]
  },
  {
    id:"compactness", title_zh:"紧致性", title_en:"Compactness",
    subjectId:"geometry", subject_zh:"几何与拓扑", subject_en:"Geometry & Topology", courseId:"topology",
    level:["grad"], diagram:"venn",
    core_zh:"紧致性把“有界且闭”推广到一般拓扑：一个空间紧致 = 它的任意开覆盖都有有限子覆盖。直观说：紧致集“又小又完整”，在上面连续的函数必取到最大最小值。",
    core_en:"Compactness generalizes 'bounded and closed' to general topology: a space is compact if every open cover has a finite subcover. Intuitively: compact sets are 'small yet complete'; a continuous function on a compact set always attains max/min.",
    pro_zh:"紧致 ⇔ 任意开覆盖有有限子覆盖。ℝ 中紧致 ⇔ 闭且有界（Heine–Borel）。连续映射把紧致映到紧致；紧致上的连续函数有最大值/最小值。",
    pro_en:"Compact ⇔ every open cover has a finite subcover. In ℝ, compact ⇔ closed and bounded (Heine–Borel). Continuous maps send compact to compact; continuous functions on compact sets attain max/min.",
    analogy_zh:"像一盒刚好装下所有东西的有限套抽屉：无论你用多少张网（开覆盖）去罩它，总能挑出有限张就罩全——它“有限可控”。",
    analogy_en:"Like a box covered by nets (open cover): no matter how many, finitely many always suffice — it's 'finitely controllable'.",
    analogyLimit_zh:"抽屉类比失效：紧致是纯拓扑的“有限子覆盖”性质，不限维度、不依赖距离；且无限维空间里“有界闭”未必紧致，类比会误导。",
    analogyLimit_en:"The drawer analogy breaks: compactness is purely topological (finite subcover), dimension/metric-free; in infinite dimensions 'bounded+closed' need not be compact.",
    derivation_zh:"从 ℝ 的“闭且有界⇒任意开覆盖有有限子覆盖”抽象为一般拓扑定义；紧致性的威力在于把“无限”问题化为“有限”处理（如一致连续性）。",
    derivation_en:"Abstract ℝ's 'closed+bounded ⇒ finite subcover' to a general topological definition; compactness' power is turning infinite problems finite (e.g. uniform continuity).",
    examples:[
      { q_zh:"闭区间 [0,1] 紧致吗？开区间 (0,1) 呢？", q_en:"Is [0,1] compact? (0,1)?", a_zh:"[0,1] 是（闭且有界）；(0,1) 否（开覆盖 { (1/n,1) } 无有限子覆盖）。", a_en:"[0,1] yes (closed+bounded); (0,1) no." },
      { q_zh:"紧致集上连续函数有什么保证？", q_en:"What does compactness guarantee for continuous functions?", a_zh:"必取得最大值与最小值。", a_en:"It attains maximum and minimum values." }
    ],
    boundary_zh:"反例：开区间、无界集都不紧致；紧致≠有界闭在一般空间；连续映射保紧致但未必保连通。",
    boundary_en:"Counterexample: open intervals and unbounded sets aren't compact; compact ≠ closed+bounded generally; continuous maps preserve compactness but not always connectedness.",
    feynman_zh:"用自己的话说：紧致在“保证”什么？为什么它能把无限问题变有限？",
    feynman_en:"What does compactness guarantee? Why does it turn infinite problems finite?",
    realWorld:[
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"最优控制要求状态集紧致以保证最优解存在。", scene_en:"Optimal control needs a compact state set so an optimum exists.", why_zh:"紧致性保证“最优值真能取到”，算法才收敛。", why_en:"Compactness guarantees the optimum is actually attained, so algorithms converge.", lens:"engineering" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"聚类/覆盖算法用有限覆盖思想，与紧致性相关。", scene_en:"Clustering/covering algorithms use finite-cover ideas related to compactness.", why_zh:"紧致性解释了“有限样本能近似覆盖”的合理性。", why_en:"Compactness justifies 'finite samples can approx cover'.", lens:"datascience" }
    ],
    review_zh:"1 天后复述紧致定义；3 天后用 Heine–Borel 判 [0,1]；7 天后讲“紧致上连续函数取极值”。",
    review_en:"Re-state compactness's definition tomorrow; use Heine–Borel on [0,1] in 3 days; explain 'continuous on compact attains extrema' in 7 days.",
    lenses:["engineering","datascience"]
  },

  /* ===== 抽象代数 absalg ===== */
  {
    id:"group", title_zh:"群", title_en:"Group",
    subjectId:"algebra", subject_zh:"代数", subject_en:"Algebra", courseId:"absalg",
    level:["undergrad"], diagram:"set",
    core_zh:"群是“带一种可逆运算的集合”：满足封闭、结合律、有单位元、每个元素有逆元。它抽象了“对称”与“可撤销操作”——是代数结构的大门。",
    core_en:"A group is a set with one reversible operation: closure, associativity, an identity, and an inverse for every element. It abstracts 'symmetry' and 'undoable operations' — the gateway to algebraic structures.",
    pro_zh:"(G,·) 是群 ⇔ 封闭、结合、(∃e) a·e=e·a=a、(∀a)(∃a⁻¹) a·a⁻¹=e。可交换（ab=ba）则称阿贝尔群。例子：整数加法群、旋转对称群、模 n 乘法群。",
    pro_en:"(G,·) is a group ⇔ closure, associativity, identity e, inverse a⁻¹ for all a. Commutative (ab=ba) ⇒ Abelian. Examples: integers under +, rotation-symmetry group, multiplicative group mod n.",
    analogy_zh:"像一支有“撤销键”的舞步集合：任意两步能合成一步（封闭），先合哪两步结果一样（结合），有“不动”那步（单位元），每步都能反着跳回（逆元）。",
    analogy_en:"Like a dance set with an undo key: any two steps compose (closure), grouping doesn't matter (associative), a 'do nothing' step (identity), every step reversible (inverse).",
    analogyLimit_zh:"舞步类比失效：群运算不要求“顺序无关”（非阿贝尔群 ab≠ba），且群是极抽象的公理结构，类比难以表达非交换的微妙。",
    analogyLimit_en:"The dance analogy breaks: group operation needn't commute (non-Abelian ab≠ba), and a group is an abstract axiom system the analogy can't fully convey.",
    derivation_zh:"从对称性操作（旋转、置换）归纳出四条公理；群的公理保证“方程 ax=b 在群内恒有唯一解 x=a⁻¹b”——这正是可逆性的代数表述。",
    derivation_en:"From symmetry operations (rotations, permutations) distill four axioms; they guarantee 'ax=b has a unique solution x=a⁻¹b in the group' — the algebraic form of invertibility.",
    examples:[
      { q_zh:"非零实数乘法构成群吗？", q_en:"Do nonzero reals under × form a group?", a_zh:"是（单位元1，逆元1/x）。", a_en:"Yes (identity 1, inverse 1/x)." },
      { q_zh:"自然数加法是群吗？", q_en:"Are natural numbers under + a group?", a_zh:"否（缺逆元，如 3 没有自然数加数得0）。", a_en:"No (no inverses, e.g. 3 has no natural x with 3+x=0)." }
    ],
    boundary_zh:"反例：群不一定交换（如 3×3 可逆矩阵乘法、对称群 S₃ 非阿贝尔）；半群/幺半群只满足部分公理，不是群。",
    boundary_en:"Counterexample: groups needn't commute (e.g. invertible 3×3 matrices, S₃ non-Abelian); semigroups/monoids satisfy fewer axioms, not groups.",
    feynman_zh:"用自己的话说：群的四条公理在防止什么？为什么“对称性”常用群描述？",
    feynman_en:"What do the four group axioms prevent? Why are symmetries described by groups?",
    realWorld:[
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"晶体对称、粒子分类（标准模型）都用语群（李群/表示论）。", scene_en:"Crystal symmetry and particle classification (Standard Model) use groups (Lie/representation theory).", why_zh:"对称性=守恒律（诺特定理），群是对称的数学语言。", why_en:"Symmetry=conservation (Noether); groups are symmetry's language.", lens:"physics" },
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"密码学（椭圆曲线）、纠错码都建在有限群/域上。", scene_en:"Cryptography (elliptic curves) and codes rest on finite groups/fields.", why_zh:"群的可逆与离散对数难题是安全基础。", why_en:"Group invertibility and discrete-log hardness underpin security.", lens:"programming" }
    ],
    review_zh:"1 天后复述群四公理；3 天后验证整数加法群；7 天后举一个非阿贝尔群。",
    review_en:"Re-state the four group axioms tomorrow; verify integers under + in 3 days; give a non-Abelian group in 7 days.",
    lenses:["physics","programming"]
  },
  {
    id:"subgroup_hom", title_zh:"子群与同态", title_en:"Subgroup & Homomorphism",
    subjectId:"algebra", subject_zh:"代数", subject_en:"Algebra", courseId:"absalg",
    level:["undergrad"], diagram:"set",
    core_zh:"子群是“群里的群”——原群的子集若自身也成群（对运算和逆封闭）就是子群。同态则是“保结构的映射” f(ab)=f(a)f(b)：它把两个群联系起来，让我们用简单群研究复杂群。",
    core_en:"A subgroup is a 'group within a group' — a subset that is itself a group. A homomorphism is a structure-preserving map f(ab)=f(a)f(b): it links two groups, letting us study complex groups via simpler ones.",
    pro_zh:"H≤G ⇔ H 非空、对运算与逆封闭（或 a,b∈H⇒ab⁻¹∈H）。同态 f:G→H 满足 f(ab)=f(a)f(b)；核 ker f 是子群，像 im f 也是群。同构=双射同态（两群“本质相同”）。",
    pro_en:"H≤G ⇔ non-empty, closed under operation and inverse (or a,b∈H⇒ab⁻¹∈H). Homomorphism f(ab)=f(a)f(b); kernel and image are subgroups. Isomorphism = bijective homomorphism (groups 'essentially equal').",
    analogy_zh:"像大团体里的小圈子（子群），以及两团体间“按规则对应”的翻译官（同态）——翻译官保住了组合规则。",
    analogy_en:"Like a clique within a big group (subgroup), and a translator between two groups (homomorphism) who preserves the combination rules.",
    analogyLimit_zh:"圈子/翻译类比失效：子群必须是整块的子结构（不能随便挑人），同态不要求一一对应（多对一也行），类比掩盖了核/像的精确性。",
    analogyLimit_en:"The clique/translator analogy breaks: a subgroup must be a self-contained substructure; a homomorphism needn't be one-to-one (many-to-one ok); analogy hides exact kernel/image.",
    derivation_zh:"子群判别用“a,b∈H⇒ab⁻¹∈H”一次性验证；同态由 f(ab)=f(a)f(b) 推出 f(e)=e'、f(a⁻¹)=f(a)⁻¹，故核与像自然成子群。",
    derivation_en:"Subgroup test: a,b∈H⇒ab⁻¹∈H (one-shot check). Homomorphism f(ab)=f(a)f(b) implies f(e)=e', f(a⁻¹)=f(a)⁻¹, so kernel/image are subgroups.",
    examples:[
      { q_zh:"偶数集合是整数加法群的子群吗？", q_en:"Are even integers a subgroup of ℤ under +?", a_zh:"是（对+和取负封闭）。", a_en:"Yes (closed under + and negation)." },
      { q_zh:"同态与同构差在哪？", q_en:"How do homomorphism and isomorphism differ?", a_zh:"同构多了“双射”，两群等价；同态可多对一。", a_en:"Isomorphism adds 'bijective' (groups equivalent); homomorphism may be many-to-one." }
    ],
    boundary_zh:"反例：子集未必是子群（要对运算逆封闭）；同态的核是正规子群才有自然的商群；同态不保大小只保结构。",
    boundary_en:"Counterexample: a subset needn't be a subgroup (must close under op/inverse); the kernel is normal for a quotient group; homomorphisms preserve structure, not size.",
    feynman_zh:"用自己的话说：子群判别为什么只用“ab⁻¹”？同态在“保”什么？",
    feynman_en:"Why does the subgroup test use only 'ab⁻¹'? What does a homomorphism preserve?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"对称群同态用于哈希、纠错、群签名。", scene_en:"Symmetric-group homomorphisms power hashing, codes, group signatures.", why_zh:"结构保持的映射能在不安全信道上做校验。", why_en:"Structure-preserving maps enable verification over insecure channels.", lens:"programming" },
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"规范对称的自同构群描述基本相互作用。", scene_en:"Gauge-symmetry automorphism groups describe fundamental interactions.", why_zh:"同态/表示把抽象对称落到具体物理态上。", why_en:"Homomorphisms/representations land abstract symmetry onto physical states.", lens:"physics" }
    ],
    review_zh:"1 天后复述子群判别与同态定义；3 天后验偶数子群；7 天后讲核与像。",
    review_en:"Re-state the subgroup test and homomorphism def tomorrow; verify even integers in 3 days; explain kernel and image in 7 days.",
    lenses:["programming","physics"]
  },
  {
    id:"ring", title_zh:"环", title_en:"Ring",
    subjectId:"algebra", subject_zh:"代数", subject_en:"Algebra", courseId:"absalg",
    level:["undergrad"], diagram:"set",
    core_zh:"环是“带两种运算（加法群+乘法）的集合”：加法成阿贝尔群，乘法只要求结合与对加法的分配。它统一了整数、多项式、矩阵——是数系与代数的通用框架。",
    core_en:"A ring is a set with two operations (an additive Abelian group + multiplication): addition is an Abelian group; multiplication need only be associative and distribute over addition. It unifies integers, polynomials, matrices — the general frame for number systems and algebra.",
    pro_zh:"环 (R,+,·)：加法阿贝尔群、乘法结合、a(b+c)=ab+ac 与 (a+b)c=ac+bc。可交换环要求乘法交换；有乘法单位元称含幺环；乘法可逆元素构成单位群。",
    pro_en:"Ring (R,+,·): additive Abelian group, multiplicative associativity, distributivity. Commutative if · commutes; with multiplicative identity ⇒ unital; invertible elements form the unit group.",
    analogy_zh:"像一座“既能量又能量率”的集市：加法像凑份子（成群），乘法像批量计价（结合+分配），两者通过分配率联动。",
    analogy_en:"Like a market doing both 'pooling' (addition, a group) and 'bulk pricing' (multiplication, associative+distributive), linked by distributivity.",
    analogyLimit_zh:"集市类比失效：环的乘法可能不交换、可能没有单位元、可能没有逆；整数只是最常见的一种环，类比覆盖不了矩阵环等非交换情形。",
    analogyLimit_en:"The market analogy breaks: ring multiplication may be non-commutative, lack identity, or lack inverses; integers are just the commonest ring, unlike matrix rings.",
    derivation_zh:"把整数环的公理抽象化：保留加法群与分配律，弱化乘法（只结合），得到一般环；由此整数、多项式、矩阵同属“环家族”，可统一研究。",
    derivation_en:"Abstract the integer-ring axioms: keep the additive group and distributivity, weaken multiplication (associative only), yielding general rings; integers, polynomials, matrices share the 'ring family'.",
    examples:[
      { q_zh:"2×2 实数矩阵构成环吗？", q_en:"Do 2×2 real matrices form a ring?", a_zh:"是（加成群、乘结合、分配），但乘法不交换、不可逆矩阵无逆。", a_en:"Yes (additive group, mult associative, distributive) but non-commutative, non-invertibles exist." },
      { q_zh:"环与域差在哪？", q_en:"How does a ring differ from a field?", a_zh:"域要求非零元乘法都可逆且交换；环不要求（如整数不可逆）。", a_en:"A field needs all nonzero elements invertible and commutative; a ring doesn't (e.g. integers aren't invertible)." }
    ],
    boundary_zh:"反例：环不一定有乘法单位元（如偶数环）；不一定交换（矩阵环）；不一定每个非零元可逆（整数环）。",
    boundary_en:"Counterexample: a ring needn't have a multiplicative identity (even integers); needn't commute (matrix ring); needn't have invertible nonzeros (integers).",
    feynman_zh:"用自己的话说：环比群多了什么？为什么整数、多项式、矩阵都是环？",
    feynman_en:"What does a ring add beyond a group? Why are integers, polynomials, matrices all rings?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"多项式环用于编码（Reed–Solomon）、椭圆曲线算术。", scene_en:"Polynomial rings power coding (Reed–Solomon) and elliptic-curve arithmetic.", why_zh:"环结构让有限域上的运算高效且可证明。", why_en:"Ring structure makes finite-field arithmetic efficient and provable.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"模运算环（模 n 整数）是密码与校验的基础。", scene_en:"The ring of integers mod n underpins cryptography and checksums.", why_zh:"环上的算术既是高效的又是难逆的。", why_en:"Ring arithmetic is both efficient and hard to invert.", lens:"finance" }
    ],
    review_zh:"1 天后复述环的公理；3 天后说明矩阵环非交换；7 天后对比环与域。",
    review_en:"Re-state ring axioms tomorrow; show matrix rings are non-commutative in 3 days; contrast ring vs field in 7 days.",
    lenses:["programming","finance"]
  },
  {
    id:"field", title_zh:"域", title_en:"Field",
    subjectId:"algebra", subject_zh:"代数", subject_en:"Algebra", courseId:"absalg",
    level:["undergrad"], diagram:"set",
    core_zh:"域是“能自由做加减乘除（除零外）”的集合：加法和乘法都是阿贝尔群（乘法去掉 0），且分配成立。有理数、实数、复数、有限域都是域——是线性代数与编码的舞台。",
    core_en:"A field is a set where you can freely add, subtract, multiply, divide (except by 0): both addition and multiplication are Abelian groups (excluding 0 for multiplication), with distributivity. Rationals, reals, complexes, finite fields are fields — the stage of linear algebra and coding.",
    pro_zh:"域满足：加法阿贝尔群、乘法（去0）阿贝尔群、分配率。有限域 GF(pⁿ) 存在且唯一（同构意义）；特征 p 满足 p·1=0。",
    pro_en:"A field: additive Abelian group, multiplicative (minus 0) Abelian group, distributivity. Finite fields GF(pⁿ) exist and are unique up to isomorphism; characteristic p satisfies p·1=0.",
    analogy_zh:"像一套“四则运算都顺滑”的数系：无论加减乘除（除0），结果都还在体系内，不卡壳。",
    analogy_en:"Like a number system where all four operations flow smoothly: add/subtract/multiply/divide (≠0), results stay in the system.",
    analogyLimit_zh:"数系类比失效：有限域（如模 5）里“大小”“连续”都不存在，却仍是域；域强调的是代数封闭性，不是数值直觉。",
    analogyLimit_en:"The number-system analogy breaks: finite fields (mod 5) have no 'order' or 'continuity' yet are fields; a field emphasizes algebraic closure, not numeric intuition.",
    derivation_zh:"从有理数域抽象：加法群+乘法群+分配，去掉“大小”得一般域；有限域由素数幂阶构造，是编码与密码的核心。",
    derivation_en:"Abstract from ℚ: additive group + multiplicative group + distributivity, dropping 'order' yields general fields; finite fields of prime-power order are central to coding and crypto.",
    examples:[
      { q_zh:"模 5 的剩余类 {0,1,2,3,4} 是域吗？", q_en:"Residues mod 5 {0..4}: a field?", a_zh:"是（5 为素数，每非零元有逆）。", a_en:"Yes (5 prime; every nonzero has an inverse)." },
      { q_zh:"整数集是域吗？", q_en:"Are integers a field?", a_zh:"不是（如 2 没有整数逆）。", a_en:"No (e.g. 2 has no integer inverse)." }
    ],
    boundary_zh:"反例：环升级为域需“非零元乘法可逆且交换”；特征 p 的域里 p 个 1 相加为 0，与实数域直觉相反。",
    boundary_en:"Counterexample: upgrading ring→field needs invertible+commutative nonzero multiplication; in characteristic p, p copies of 1 sum to 0, opposite to real intuition.",
    feynman_zh:"用自己的话说：域比环强在哪？为什么模 5 能成域而整数不能？",
    feynman_en:"What makes a field stronger than a ring? Why mod 5 is a field but integers aren't?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"有限域 GF(2⁸) 是 AES 加密、CRC 校验的运算舞台。", scene_en:"Finite field GF(2⁸) is the arithmetic stage of AES and CRC.", why_zh:"域的“每元可逆”让加密变换可精确反算。", why_en:"Field invertibility lets encryption be exactly reversible.", lens:"programming" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"纠错码（里德-所罗门）在有限域上重建丢失数据。", scene_en:"Reed–Solomon codes reconstruct lost data over finite fields.", why_zh:"域运算让冗余校验既强又高效。", why_en:"Field arithmetic makes redundancy both strong and efficient.", lens:"datascience" }
    ],
    review_zh:"1 天后复述域的公理；3 天后说明模5成域；7 天后讲特征 p。",
    review_en:"Re-state field axioms tomorrow; show mod 5 is a field in 3 days; explain characteristic p in 7 days.",
    lenses:["programming","datascience"]
  },
  {
    id:"cyclic_group", title_zh:"循环群", title_en:"Cyclic Group",
    subjectId:"algebra", subject_zh:"代数", subject_en:"Algebra", courseId:"absalg",
    level:["undergrad"], diagram:"set",
    core_zh:"循环群是由“一个元素反复运算生成”的群：所有元素都是某个生成元 g 的幂（g⁰,e,g,g²,…）。它是最简单的群，却撑起了模运算与离散对数。",
    core_en:"A cyclic group is generated by repeatedly applying the operation to one element: every element is a power of a generator g (g⁰=e,g,g²,…). The simplest group, yet it underpins modular arithmetic and discrete logarithms.",
    pro_zh:"群 G 循环 ⇔ ∃g, G={gⁿ:n∈ℤ}。n 阶循环群同构于 ℤ_n（加法模 n）；无限循环群同构于 ℤ。生成元个数 = φ(n)。",
    pro_en:"G cyclic ⇔ ∃g with G={gⁿ}. Order-n cyclic ≅ ℤ_n; infinite cyclic ≅ ℤ. Number of generators = φ(n).",
    analogy_zh:"像一队人按“前进一格”的同一动作循环：只要一个起步指令，全队位置都由其重复生成。",
    analogy_en:"Like a squad moving by 'step forward one' repeatedly: one start command generates every position by repetition.",
    analogyLimit_zh:"小队类比失效：循环群可能是无限（整数）或有限（模 n），且生成元不一定唯一（如 ℤ₇ 有 φ(7)=6 个生成元），类比难表达。",
    analogyLimit_en:"The squad analogy breaks: cyclic groups can be infinite (ℤ) or finite (mod n), and generators aren't unique (ℤ₇ has φ(7)=6), hard to convey.",
    derivation_zh:"由一个生成元 g 的全体幂构成子群；若该群有限阶 n，则 gⁿ=e 且互异幂恰 n 个。模 n 加法群中 1 是生成元，故循环。",
    derivation_en:"All powers of a generator g form a subgroup; if finite order n, gⁿ=e and the n powers are distinct. In ℤ_n, 1 is a generator, so it's cyclic.",
    examples:[
      { q_zh:"ℤ_7（模7加法）是循环群吗？生成元？", q_en:"ℤ_7 additive: cyclic? generators?", a_zh:"是；1 是生成元，φ(7)=6 个生成元（1,2,3,4,5,6 中除7倍数外都行，实际是 1,2,3,4,5,6）。", a_en:"Yes; 1 is a generator; φ(7)=6 generators." },
      { q_zh:"为什么循环群“最简单”？", q_en:"Why is a cyclic group 'simplest'?", a_zh:"只由一个元素决定，结构完全已知（同构于 ℤ 或 ℤ_n）。", a_en:"Determined by one element; structure fully known (≅ ℤ or ℤ_n)." }
    ],
    boundary_zh:"反例：并非所有群都循环（如克莱因四元群、S₃）；循环群必阿贝尔，但阿贝尔群未必循环。",
    boundary_en:"Counterexample: not all groups are cyclic (Klein four-group, S₃); cyclic ⇒ Abelian, but Abelian ⇏ cyclic.",
    feynman_zh:"用自己的话说：循环群为什么“由一个人决定”？φ(n) 在数什么？",
    feynman_en:"Why is a cyclic group 'decided by one element'? What does φ(n) count?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"椭圆曲线/模幂密码依赖循环群与离散对数难题。", scene_en:"ECC/modular-exponentiation crypto relies on cyclic groups and the discrete-log problem.", why_zh:"循环群的生成元让“正向易、反向难”成立。", why_en:"The generator makes 'forward easy, reverse hard' work.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"一次性口令（OTP）、密钥交换用模循环群的离散对数。", scene_en:"OTP and key exchange use discrete logs in modular cyclic groups.", why_zh:"循环群结构是安全协议的数学底座。", why_en:"Cyclic-group structure is the base of secure protocols.", lens:"finance" }
    ],
    review_zh:"1 天后复述循环群定义；3 天后验证 ℤ_7 循环；7 天后讲 φ(n) 与生成元个数。",
    review_en:"Re-state cyclic group definition tomorrow; verify ℤ_7 cyclic in 3 days; explain φ(n) and generator count in 7 days.",
    lenses:["programming","finance"]
  },

  /* ===== 离散 discrete ===== */
  {
    id:"setops", title_zh:"集合运算", title_en:"Set Operations",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["middle","high"], diagram:"venn",
    core_zh:"集合是“一群明确对象的整体”。基本运算：并（∪，两者皆取）、交（∩，公共部分）、补（ᶜ，不在子集里的）、差（\，属于 A 不属于 B）、笛卡儿积（×，所有有序对）。它们是逻辑与数据库的基础语言。",
    core_en:"A set is a well-defined collection of objects. Basic operations: union (∪, either), intersection (∩, common), complement (ᶜ, not in subset), difference (\\, in A not B), Cartesian product (×, all ordered pairs). They're the base language of logic and databases.",
    pro_zh:"De Morgan 律： (A∪B)ᶜ=Aᶜ∩Bᶜ，(A∩B)ᶜ=Aᶜ∪Bᶜ。分配律 A∩(B∪C)=(A∩B)∪(A∩C)。|A×B|=|A|·|B|。",
    pro_en:"De Morgan: (A∪B)ᶜ=Aᶜ∩Bᶜ, (A∩B)ᶜ=Aᶜ∪Bᶜ. Distributivity A∩(B∪C)=(A∩B)∪(A∩C). |A×B|=|A|·|B|.",
    analogy_zh:"像两堆东西：并=倒一起，交=挑两堆都有的，补=这堆之外世界里的，笛卡儿积=两两配对所有可能的组合。",
    analogy_en:"Like two piles: union = pour together, intersection = keep what's in both, complement = everything outside this pile, Cartesian = pair up every combination.",
    analogyLimit_zh:"堆东西类比失效：集合元素“互异、无序、确定”（不能有重复、不能模糊），且补运算依赖“全集”的明确界定，类比易误导。",
    analogyLimit_en:"The piles analogy breaks: set elements are distinct/unordered/well-defined (no duplicates, no vagueness), and complement needs a clear 'universe'; analogy misleads.",
    derivation_zh:"由元素归属定义并/交/补；De Morgan 律用“双重否定”与“非（A且B）=非A或非B”直接推出，是布尔代数的基石。",
    derivation_en:"Define union/intersection/complement by membership; De Morgan follows from 'not (A and B) = not A or not B', the bedrock of Boolean algebra.",
    examples:[
      { q_zh:"A={1,2}, B={2,3}，A∩B、A∪B、A\\B？", q_en:"A={1,2}, B={2,3}: A∩B, A∪B, A\\B?", a_zh:"{2}、{1,2,3}、{1}。", a_en:"{2}, {1,2,3}, {1}." },
      { q_zh:"De Morgan 律说什么？", q_en:"What does De Morgan's law say?", a_zh:"非（并）=交的补；非（交）=并的补。", a_en:"Complement of union = intersection of complements; vice versa." }
    ],
    boundary_zh:"反例：集合元素不重复（{1,1,2}={1,2}）；空集∅是一切集合的子集；注意区分∈（属于）与⊆（包含于）。",
    boundary_en:"Counterexample: set elements don't repeat ({1,1,2}={1,2}); ∅ ⊆ every set; distinguish ∈ (member) from ⊆ (subset).",
    feynman_zh:"用自己的话说：并/交/补/笛卡儿积分别在做什么？De Morgan 律为什么好用？",
    feynman_en:"What do union/intersection/complement/Cartesian do? Why is De Morgan handy?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"SQL 的 JOIN/WHERE、集合类型（Set）都基于集合运算。", scene_en:"SQL JOIN/WHERE and Set types are built on set operations.", why_zh:"去重、交集、差集是数据处理日常。", why_en:"Deduplication, intersection, difference are daily data tasks.", lens:"programming" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"特征分箱、用户分群、A/B 受众差集都用到集合。", scene_en:"Feature binning, audience segmentation, A/B diffs use sets.", why_zh:"集合语言让“谁在/不在某群”精确化。", why_en:"Set language makes 'who is/ isn't in a group' precise.", lens:"datascience" }
    ],
    review_zh:"1 天后复述四种运算；3 天后用 De Morgan 化简；7 天后讲空集与 ∈/⊆ 区分。",
    review_en:"Re-state the four operations tomorrow; simplify with De Morgan in 3 days; explain ∅ and ∈/⊆ in 7 days.",
    lenses:["programming","datascience"]
  },
  {
    id:"relation", title_zh:"关系与等价关系", title_en:"Relations & Equivalence",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["high","undergrad"], diagram:"venn",
    core_zh:"关系是“元素之间的某种联系”（常写成有序对的集合）。最重要的特殊关系是等价关系：它同时满足自反、对称、传递——能把集合分成互不相交的“等价类”，是分类的数学工具。",
    core_en:"A relation is a 'connection between elements' (often a set of ordered pairs). The key special case is an equivalence relation: reflexive, symmetric, transitive — it partitions a set into disjoint 'equivalence classes', the math tool for classification.",
    pro_zh:"等价关系 R：自反（aRa）、对称（aRb⇒bRa）、传递（aRb,bRc⇒aRc）。等价类 [a]={x:aRx}；所有等价类构成商集，互不相交且并成全集。",
    pro_en:"Equivalence R: reflexive, symmetric, transitive. Class [a]={x:aRx}; all classes form a partition (disjoint, union = whole set).",
    analogy_zh:"像“同班”关系：每个人和自己同班（自反）、同班相互（对称）、A 与 B 同班且 B 与 C 同班则 A 与 C 同班（传递）——于是全班被分成各班，互不重叠。",
    analogy_en:"Like 'same class': each with self (reflexive), mutual (symmetric), transitive (A with B and B with C ⇒ A with C) — the school splits into non-overlapping classes.",
    analogyLimit_zh:"同班类比失效：等价关系是任意满足三公理的联系（如“模 n 同余”），不必是日常关系；“等价类”在数学上严格互斥且穷尽，类比难穷尽。",
    analogyLimit_en:"The class analogy breaks: an equivalence relation is any link satisfying the three axioms (e.g. congruence mod n), not necessarily everyday; classes are rigorously disjoint and exhaustive.",
    derivation_zh:"由三公理得：任何元素必在某等价类中，且两等价类要么重合要么不交——故等价类自动构成对全集的划分（商集）。",
    derivation_en:"The three axioms imply every element lies in exactly one class, and two classes either coincide or are disjoint — so classes automatically partition the set (quotient set).",
    examples:[
      { q_zh:"“模 3 同余”是等价关系吗？等价类？", q_en:"'Congruence mod 3' an equivalence relation? classes?", a_zh:"是（三公理满足）；分成 [0],[1],[2] 三类（按余数）。", a_en:"Yes; splits into [0],[1],[2] by remainder." },
      { q_zh:"“≤”是等价关系吗？", q_en:"Is '≤' an equivalence relation?", a_zh:"否（不对称：1≤2 但 2≰1）。", a_en:"No (not symmetric: 1≤2 but 2≰1)." }
    ],
    boundary_zh:"反例：关系不一定等价（偏序“≤”只自反传递反对称）；等价类必须互斥且穷尽；商集的元素是“类”而非“元素”。",
    boundary_en:"Counterexample: relations needn't be equivalence (partial order '≤' is reflexive/transitive/antisymmetric); classes are disjoint and exhaustive; the quotient's elements are classes, not individuals.",
    feynman_zh:"用自己的话说：等价关系的三条公理在防止什么？为什么它能“分类”？",
    feynman_en:"What do the three equivalence axioms prevent? Why does it 'classify'?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"哈希分桶、等价类去重、编译器中的值等价都基于等价关系。", scene_en:"Hash bucketing, dedup by equivalence, compiler value equivalence use equivalence relations.", why_zh:"把“视为相同”的对象归一类，是高效计算的关键。", why_en:"Grouping 'treated-equal' objects is key to efficient computation.", lens:"programming" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"聚類、离散化就是把样本划入等价/相似类。", scene_en:"Clustering and discretization assign samples to equivalence/similarity classes.", why_zh:"分类是几乎所有监督/无监督任务的终点。", why_en:"Classification is the endpoint of nearly all ML tasks.", lens:"datascience" }
    ],
    review_zh:"1 天后复述等价三公理；3 天后验证模3同余；7 天后讲“等价类构成划分”。",
    review_en:"Re-state the three equivalence axioms tomorrow; verify congruence mod 3 in 3 days; explain 'classes form a partition' in 7 days.",
    lenses:["programming","datascience"]
  },
  {
    id:"graph", title_zh:"图", title_en:"Graph",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["high","undergrad"], diagram:"set",
    core_zh:"图由“点（顶点）和连接点的线（边）”组成，描述事物之间的两两关系。它是社交网络、路网、依赖关系、电路的共同数学模型。",
    core_en:"A graph consists of points (vertices) joined by lines (edges), modeling pairwise relations among things. It's the shared model of social networks, road maps, dependencies, and circuits.",
    pro_zh:"G=(V,E)；边可无向或有向、可带权（长度/容量）。度数=关联边数；连通图=任意两点有路径；树是无环连通图。",
    pro_en:"G=(V,E); edges may be undirected/directed/weighted. Degree = incident edges; connected = path between any two; a tree is a connected acyclic graph.",
    analogy_zh:"像一张关系网：人是点，朋友/航线/依赖是边；看这张网就能回答“谁和谁连通”“最短怎么走”“哪里是枢纽”。",
    analogy_en:"Like a relation web: people are vertices, friendships/routes/dependencies are edges; the web answers 'who connects to whom', 'shortest path', 'where's the hub'.",
    analogyLimit_zh:"关系网类比失效：图是离散数学对象，可带权/有向/多重边，且“连通”“环”有严格定义；类比难表达图的算法复杂度（如 NP 难问题）。",
    analogyLimit_en:"The web analogy breaks: a graph is discrete with weighted/directed/multi-edges and strict 'connected/cycle' definitions; analogy can't convey algorithmic complexity (e.g. NP-hard problems).",
    derivation_zh:"由顶点集与边集定义图；握手定理 Σ度数=2|E| 由每条边贡献两个端点得出；连通性/环等性质决定图的类型与可遍历性。",
    derivation_en:"Define a graph by vertex and edge sets; the handshaking lemma Σdegree=2|E| since each edge contributes two endpoints; connectivity/cycles decide graph type and traversability.",
    examples:[
      { q_zh:"3 个点两两相连的无向图有几条边？", q_en:"A complete undirected graph on 3 vertices: how many edges?", a_zh:"C(3,2)=3 条。", a_en:"C(3,2)=3 edges." },
      { q_zh:"为什么“七桥问题”无解？", q_en:"Why is the Seven Bridges problem unsolvable?", a_zh:"因存在奇数度顶点，不满足一笔画（欧拉路径）条件。", a_en:"Odd-degree vertices violate the Euler-path condition." }
    ],
    boundary_zh:"反例：有向图与无向图不同；自环/重边要明确定义；图的同构（结构相同）难判定，是经典难题。",
    boundary_en:"Counterexample: directed ≠ undirected; self-loops/multi-edges must be defined; graph isomorphism is a classic hard problem.",
    feynman_zh:"用自己的话说：图在描述什么？握手定理为什么成立？",
    feynman_en:"What does a graph describe? Why does the handshaking lemma hold?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"网页链接、依赖解析、推荐系统都用图算法（DFS/BFS/最短路）。", scene_en:"Web links, dependency resolution, recommendations use graph algorithms (DFS/BFS/shortest path).", why_zh:"图是表示“关联”最自然的数据结构。", why_en:"Graphs are the most natural structure for 'connections'.", lens:"programming" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"电网、路网、管网的规划与故障分析都建模成图。", scene_en:"Power grids, road and pipe networks are modeled as graphs for planning/fault analysis.", why_zh:"最短路径、最小生成树直接省成本。", why_en:"Shortest path / MST directly cut costs.", lens:"engineering" }
    ],
    review_zh:"1 天后复述图的定义；3 天后写握手定理；7 天后讲七桥问题与欧拉路径。",
    review_en:"Re-state the graph definition tomorrow; write the handshaking lemma in 3 days; explain the Seven Bridges and Euler path in 7 days.",
    lenses:["programming","engineering"]
  },
  {
    id:"tree", title_zh:"树", title_en:"Tree",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["high","undergrad"], diagram:"set",
    core_zh:"树是一种“无环且连通”的图——任意两点间恰有一条路径。它像族谱/目录结构/决策分支：没有回路、最省边却能连通所有点（n 个点的树恰好 n−1 条边）。",
    core_en:"A tree is a connected graph with no cycles — exactly one path between any two vertices. Like a family tree / directory / decision branch: no loops, and it connects all points with the fewest edges (n vertices ⇒ exactly n−1 edges).",
    pro_zh:"树的性质（等价）：连通无环；任意两点唯一路径；n 点 n−1 边；加任一边必成环；删任一边必不连通。有根树区分祖先/子孙；二叉树每节点至多两子。",
    pro_en:"Tree equivalences: connected + acyclic; unique path between any two; n vertices, n−1 edges; adding any edge creates a cycle; removing any edge disconnects. Rooted trees have ancestor/descendant; binary trees have ≤2 children.",
    analogy_zh:"像一棵真实的树：从根（主干）分叉到叶，没有绕回的圈；每条新枝只增加一条连接，绝不形成环。",
    analogy_en:"Like a real tree: branches from the trunk to leaves, no looping back; each new branch adds one connection, never a cycle.",
    analogyLimit_zh:"真实的树类比失效：图的“树”是任意无环连通结构，可任意重新定向，且“有根/二叉”是附加结构；类比难表达森林（多棵树）与生成树概念。",
    analogyLimit_en:"The real-tree analogy breaks: a graph tree is any acyclic connected structure, reorientable; 'rooted/binary' is extra structure; analogy can't easily show forests or spanning trees.",
    derivation_zh:"由“连通+无环”出发：若有环则可删一边仍连通，故最少边为 n−1；反之 n−1 边且连通必无环。生成树 = 在原连通图中选 n−1 边保持其连通——是最小连接方案。",
    derivation_en:"From connected+acyclic: a cycle allows deleting an edge while staying connected, so the minimum is n−1 edges; conversely n−1 edges + connected ⇒ acyclic. A spanning tree = pick n−1 edges keeping connectivity — the minimal connection.",
    examples:[
      { q_zh:"5 个点的树有几条边？", q_en:"A tree on 5 vertices: how many edges?", a_zh:"5−1=4 条。", a_en:"5−1=4 edges." },
      { q_zh:"为什么“生成树”有用？", q_en:"Why is a spanning tree useful?", a_zh:"用最少的边连起所有点，避免环导致的冗余/广播风暴。", a_en:"Connects all points with fewest edges, avoiding cycle redundancy/broadcast storms." }
    ],
    boundary_zh:"反例：森林是若干树的并（可能不连通）；树要求“连通”且“无环”，缺一都不是树；有向树（如家族谱）与无向树不同。",
    boundary_en:"Counterexample: a forest is several trees (possibly disconnected); a tree needs both 'connected' and 'acyclic'; directed trees (family trees) differ from undirected.",
    feynman_zh:"用自己的话说：树为什么“恰好 n−1 条边”？生成树在解决什么问题？",
    feynman_en:"Why does a tree have 'exactly n−1 edges'? What problem does a spanning tree solve?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"目录结构、语法树、决策树、最小生成树（网络布线）都用树/森林。", scene_en:"Directory structures, parse trees, decision trees, MST (network wiring) use trees/forests.", why_zh:"树让层级/搜索/最简连接变得自然。", why_en:"Trees make hierarchy/search/minimal-connectivity natural.", lens:"programming" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"电网/通信网的“最小生成树”用最少线路连通所有节点。", scene_en:"Power/comms networks use MST to connect all nodes with minimal wire.", why_zh:"避免环网损耗与广播风暴，省成本。", why_en:"Avoids loop loss and broadcast storms, cuts cost.", lens:"engineering" }
    ],
    review_zh:"1 天后复述树的定义与性质；3 天后说明 n−1 边；7 天后讲生成树与最小生成树。",
    review_en:"Re-state tree definition/properties tomorrow; show n−1 edges in 3 days; explain spanning/MST in 7 days.",
    lenses:["programming","engineering"]
  },
  {
    id:"comb_count", title_zh:"排列组合", title_en:"Permutations & Combinations",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["high","undergrad"], diagram:"venn",
    core_zh:"排列组合是“计数”的两大工具：排列关心顺序（从 n 个取 k 个排，A(n,k)=n!/(n−k)!），组合不关心顺序（C(n,k)=A(n,k)/k!）。它们是概率与算法复杂度的计数基础。",
    core_en:"Permutations and combinations are the two counting tools: permutations care about order (pick-and-arrange k of n: A(n,k)=n!/(n−k)!), combinations don't (C(n,k)=A(n,k)/k!). They undergird probability and algorithmic complexity.",
    pro_zh:"排列 A(n,k)=n!/(n−k)!；组合 C(n,k)=n!/[k!(n−k)!]；容斥原理处理“至少/至多”重叠计数。",
    pro_en:"Permutation A(n,k)=n!/(n−k)!; combination C(n,k)=n!/[k!(n−k)!]; inclusion-exclusion handles overlapping 'at least/at most' counts.",
    analogy_zh:"像发奖牌：排列是“金/银/铜分给不同人”（顺序重要），组合是“选 3 人进决赛”（谁先谁后无所谓）。",
    analogy_en:"Like awards: permutation = assign gold/silver/bronze to distinct people (order matters); combination = pick 3 finalists (order irrelevant).",
    analogyLimit_zh:"奖牌类比失效：排列组合还处理“可重复”“环形”“分组分配”等复杂情形，且容斥要精确扣除重叠，类比覆盖不了。",
    analogyLimit_en:"The award analogy breaks: permutations/combinations also handle 'with repetition', 'circular', 'group allocation'; inclusion-exclusion must precisely subtract overlaps.",
    derivation_zh:"排列：第一个位置 n 选、第二个 n−1… 得 n(n−1)…(n−k+1)。组合：排列结果里每组 k 人内部有 k! 种顺序等价，故除以 k!。",
    derivation_en:"Permutation: n choices for first, n−1 for second … = n(n−1)…(n−k+1). Combination: each k-group was counted k! times in permutations, so divide by k!.",
    examples:[
      { q_zh:"从 10 人里选 3 人组队（不分序）几种？", q_en:"Choose 3 of 10 (order irrelevant)?", a_zh:"C(10,3)=120。", a_en:"C(10,3)=120." },
      { q_zh:"10 人里选 3 人排冠亚季军几种？", q_en:"10 people, pick top 3 in order?", a_zh:"A(10,3)=720。", a_en:"A(10,3)=720." }
    ],
    boundary_zh:"反例：组合不区分顺序但排列区分；可重复选取用“星棒法”而非简单阶乘；容斥避免重复计。",
    boundary_en:"Counterexample: combinations ignore order, permutations don't; selections with repetition use stars-and-bars, not plain factorials; inclusion-exclusion avoids double-counting.",
    feynman_zh:"用自己的话说：为什么组合要比排列“除以 k!”？什么时候用容斥？",
    feynman_en:"Why does combination divide permutation by k!? When do you use inclusion-exclusion?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"特征组合、子集抽样、A/B 分组的方案数都靠组合。", scene_en:"Feature combinations, subset sampling, A/B grouping counts rely on combinations.", why_zh:"计数决定“可能情况有多少”，是概率与搜索空间的基础。", why_en:"Counts tell 'how many possibilities', the base of probability and search space.", lens:"datascience" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"投资组合选择、风险情景枚举用组合/排列估算规模。", scene_en:"Portfolio selection and scenario enumeration use combinations/permutations to size the space.", why_zh:"估算“有多少种配置”才能定定价与对冲复杂度。", why_en:"Estimating 'how many configurations' sets pricing/hedging complexity.", lens:"finance" }
    ],
    review_zh:"1 天后复述 A(n,k) 与 C(n,k)；3 天后算 C(10,3)；7 天后讲可重复选取的星棒法。",
    review_en:"Re-state A(n,k) and C(n,k) tomorrow; compute C(10,3) in 3 days; explain stars-and-bars for repetition in 7 days.",
    lenses:["datascience","finance"]
  },
  {
    id:"binom", title_zh:"二项式定理", title_en:"Binomial Theorem",
    subjectId:"discrete", subject_zh:"离散数学", subject_en:"Discrete", courseId:"set_graph",
    level:["high","undergrad"], diagram:"venn",
    core_zh:"二项式定理给出 (a+b)ⁿ 的展开：Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k。系数正是杨辉三角（帕斯卡三角）——第 n 行就是 C(n,0)…C(n,n)。它把“多项式展开”与“组合数”连起来。",
    core_en:"The binomial theorem expands (a+b)ⁿ = Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k. The coefficients are Pascal's triangle — row n is C(n,0)…C(n,n). It links polynomial expansion with combinations.",
    pro_zh:"(a+b)ⁿ=Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k；帕斯卡递推 C(n,k)=C(n−1,k−1)+C(n−1,k)；取 a=b=1 得 ΣC(n,k)=2ⁿ。",
    pro_en:"(a+b)ⁿ=Σ C(n,k)a^{n−k}b^k; Pascal recurrence C(n,k)=C(n−1,k−1)+C(n−1,k); set a=b=1 ⇒ ΣC(n,k)=2ⁿ.",
    analogy_zh:"像从 n 个括号里每个选 a 或 b，最后得到“选 k 个 b”的所有方式数 = C(n,k)——展开系数就是“选法数”。",
    analogy_en:"Like from n parentheses each choose a or b; the coefficient of a^{n−k}b^k counts 'choose b in k spots' = C(n,k).",
    analogyLimit_zh:"括号类比失效：二项式定理对实数指数（牛顿广义二项式）也成立，且有余项；组合解释仅覆盖整数 n，类比有局限。",
    analogyLimit_en:"The parenthesis analogy breaks: the theorem extends to real exponents (Newton's generalized binomial) with remainder; the combination view only covers integer n.",
    derivation_zh:"整数 n 时，(a+b)ⁿ 是 n 个 (a+b) 相乘，每项从每个因子选 a 或 b；选 k 个 b 的方式有 C(n,k) 种，故系数为 C(n,k)。帕斯卡递推来自“是否含第 n 个因子”。",
    derivation_en:"For integer n, (a+b)ⁿ is n copies of (a+b); each term picks a or b from every factor; choosing b in k spots happens C(n,k) ways, hence the coefficient. Pascal's recurrence comes from 'include the n-th factor or not'.",
    examples:[
      { q_zh:"(a+b)³ 展开？", q_en:"Expand (a+b)³?", a_zh:"a³+3a²b+3ab²+b³（系数1,3,3,1）。", a_en:"a³+3a²b+3ab²+b³ (1,3,3,1)." },
      { q_zh:"为什么 Σ_{k=0}ⁿ C(n,k)=2ⁿ？", q_en:"Why Σ C(n,k)=2ⁿ?", a_zh:"a=b=1 代入二项式定理；或“n 个二元选择共 2ⁿ 种”。", a_en:"Set a=b=1; or 'n binary choices = 2ⁿ ways'." }
    ],
    boundary_zh:"反例：n 非整数时不能用组合解释（用广义二项式+余项）；C(n,k)=C(n,n−k) 对称；系数为零当 k>n。",
    boundary_en:"Counterexample: non-integer n needs the generalized binomial with remainder; C(n,k)=C(n,n−k); coefficient 0 when k>n.",
    feynman_zh:"用自己的话说：二项式系数为什么是组合数？杨辉三角怎么来的？",
    feynman_en:"Why is the binomial coefficient a combination count? Where does Pascal's triangle come from?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"伯努利分布、二项分布的概率质量函数由二项式系数给出。", scene_en:"Bernoulli/binomial distributions' PMF uses binomial coefficients.", why_zh:"“n 次中 k 次成功”的计数正是 C(n,k)。", why_en:"'k successes in n trials' counts exactly C(n,k).", lens:"datascience" },
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"组合算法、动态规划（背包）的状态数常出现二项式系数。", scene_en:"Combinatorial algorithms and DP (knapsack) states often involve binomial coefficients.", why_zh:"它是“选 k 个”的自然计数，处处出现。", why_en:"It's the natural count of 'choose k', appearing everywhere.", lens:"programming" }
    ],
    review_zh:"1 天后复述二项式定理；3 天后用 a=b=1 推 2ⁿ；7 天后讲广义二项式与余项。",
    review_en:"Re-state the binomial theorem tomorrow; derive 2ⁿ with a=b=1 in 3 days; explain the generalized binomial with remainder in 7 days.",
    lenses:["datascience","programming"]
  },

  /* ===== 数论 elem_nt ===== */
  {
    id:"divisibility", title_zh:"整除与最大公约数", title_en:"Divisibility & GCD",
    subjectId:"number", subject_zh:"数论", subject_en:"Number Theory", courseId:"elem_nt",
    level:["high","undergrad"], diagram:"modCircle",
    core_zh:"整除研究整数间的“谁被谁整除”：a|b 表示 b=ak（k 整数）。最大公约数 gcd(a,b) 是能同时整除 a,b 的最大正整数；欧几里得算法用“辗转相除”高效求它。",
    core_en:"Divisibility studies 'who divides whom' among integers: a|b means b=ak (k integer). The greatest common divisor gcd(a,b) is the largest integer dividing both; Euclid's algorithm finds it efficiently by repeated division.",
    pro_zh:"gcd(a,b) 存在且可表为 gcd=ax+by（贝祖等式）。欧几里得算法：gcd(a,b)=gcd(b, a mod b)，直到余数为 0。lcm·gcd = |ab|。",
    pro_en:"gcd(a,b) exists and equals ax+by for some x,y (Bézout). Euclid: gcd(a,b)=gcd(b, a mod b) until remainder 0. lcm·gcd=|ab|.",
    analogy_zh:"像把两根绳子剪成“能同时量尽两者”的最长刻度：gcd 就是那把最长公尺；欧几里得算法像不断“用短尺量长尺剩多少、再用剩的量大短尺”。",
    analogy_en:"Like cutting two ropes to the longest tick that measures both evenly: gcd is that longest ruler; Euclid's algorithm repeatedly 'measure the longer by the shorter, then the shorter by the remainder'.",
    analogyLimit_zh:"尺子类比失效：gcd 是精确的整数概念，且贝祖等式说 gcd 还能写成两整数的线性组合（有算法/密码含义），类比难表达。",
    analogyLimit_en:"The ruler analogy breaks: gcd is exact integer, and Bézout says it's a linear combination of the two — with algorithmic/crypto meaning beyond the analogy.",
    derivation_zh:"欧几里得算法基于：gcd(a,b)=gcd(b,a−qb)=gcd(b,a mod b)（因能同时整除 a,b 的也整除 a−qb）。贝祖等式由算法回溯得到。",
    derivation_en:"Euclid relies on gcd(a,b)=gcd(b,a mod b) (any divisor of a,b also divides a−qb). Bézout follows by back-tracking the algorithm.",
    examples:[
      { q_zh:"gcd(48,18)=？", q_en:"gcd(48,18)=?", a_zh:"gcd(48,18)=gcd(18,12)=gcd(12,6)=gcd(6,0)=6。", a_en:"gcd(48,18)=gcd(18,12)=gcd(12,6)=gcd(6,0)=6." },
      { q_zh:"贝祖等式对 48,18 给出什么？", q_en:"Bézout for 48,18?", a_zh:"6=48·(−1)+18·(3) 等（存在整数解）。", a_en:"6=48·(−1)+18·3, etc. (integer solutions exist)." }
    ],
    boundary_zh:"反例：gcd 至少 1（正整数）；0 与 a 的 gcd=|a|；互质 ⇔ gcd=1（虽都大但无公因子）。",
    boundary_en:"Counterexample: gcd ≥1 for positives; gcd(0,a)=|a|; coprime ⇔ gcd=1 (both large yet no common factor).",
    feynman_zh:"用自己的话说：欧几里得算法为什么能反复“模”下去？贝祖等式在说什么？",
    feynman_en:"Why can Euclid's algorithm keep taking 'mod'? What does Bézout say?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"RSA 加密用扩展欧几里得求模逆元（基于贝祖）。", scene_en:"RSA uses extended Euclid to find modular inverses (via Bézout).", why_zh:"gcd 与模逆是公钥密码的算术核心。", why_en:"gcd and modular inverse are the arithmetic core of public-key crypto.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"利率/期限的最简公因数、份额拆分用到 gcd。", scene_en:"Simplest common factors and share splits use gcd.", why_zh:"gcd 把“可公平分成整数份”的问题量化。", why_en:"gcd quantifies 'fair integer division'.", lens:"finance" }
    ],
    review_zh:"1 天后复述 gcd 与欧几里得；3 天后手算 gcd(48,18)；7 天后讲贝祖等式与模逆。",
    review_en:"Re-state gcd and Euclid tomorrow; hand-compute gcd(48,18) in 3 days; explain Bézout and modular inverse in 7 days.",
    lenses:["programming","finance"]
  },
  {
    id:"fund_arith", title_zh:"素数与唯一分解", title_en:"Primes & Unique Factorization",
    subjectId:"number", subject_zh:"数论", subject_en:"Number Theory", courseId:"elem_nt",
    level:["high","undergrad"], diagram:"modCircle",
    core_zh:"素数（质数）是“大于 1、只有 1 和自身两个正因子”的整数——整数的“原子”。算术基本定理说：每个大于 1 的整数都能唯一分解成素数乘积（不计顺序），就像每个数都有唯一的“素因子配方”。",
    core_en:"A prime is an integer >1 with exactly two positive divisors (1 and itself) — the 'atoms' of integers. The Fundamental Theorem of Arithmetic: every integer >1 factors uniquely into primes (up to order), like a unique 'prime recipe'.",
    pro_zh:"算术基本定理：n>1 可写成 n=p₁^{a₁}…p_k^{a_k}（pᵢ 素数），且表示唯一。素数有无穷多个（欧几里得证明）。",
    pro_en:"Fundamental Theorem: n>1 = p₁^{a₁}…p_k^{a_k} (primes), unique. There are infinitely many primes (Euclid).",
    analogy_zh:"像化学元素：素数就是化学元素，合数则是化合物；每个化合物都能唯一拆成元素组合——素因子分解就是“数字的原子配方”。",
    analogy_en:"Like chemical elements: primes are elements, composites are compounds; each compound uniquely decomposes into elements — prime factorization is the 'atomic recipe' of numbers.",
    analogyLimit_zh:"元素类比失效：素数没有“更小素数合成”的递推式（分布不规则），且算术基本定理只在一整数环成立，类比难表达素数无穷与分布。",
    analogyLimit_en:"The element analogy breaks: primes have no tidy 'built from smaller primes' recursion (irregular distribution), and unique factorization holds only in ℤ-like rings; analogy can't convey infinitude/distribution.",
    derivation_zh:"存在性：若 n 非素数则必可拆，递归直到素数。唯一性：若有两套分解，取最小反例的素因子 p 整除左边必整除右边某素，由素数定义推得矛盾。",
    derivation_en:"Existence: if n composite, split recursively to primes. Uniqueness: assume two factorizations; take a prime p from one, it divides the other's product hence some prime factor — contradiction by primality.",
    examples:[
      { q_zh:"60 的素因子分解？", q_en:"Prime factorization of 60?", a_zh:"2²·3·5。", a_en:"2²·3·5." },
      { q_zh:"为什么素数有无穷多个？", q_en:"Why infinitely many primes?", a_zh:"若有限，乘起来 +1 不被任一整除，得到新素数或新素因子，矛盾。", a_en:"If finite, their product +1 is divisible by none of them, yielding a new prime/factor — contradiction." }
    ],
    boundary_zh:"反例：1 不是素数（破坏唯一分解）；负整数要先取绝对值再分解；环中未必有唯一分解（如某些代数整数环）。",
    boundary_en:"Counterexample: 1 is not prime (it breaks unique factorization); negate then factor; some rings lack unique factorization.",
    feynman_zh:"用自己的话说：为什么 1 不算素数？算术基本定理凭什么说‘唯一’？",
    feynman_en:"Why isn't 1 prime? What makes the Fundamental Theorem's 'unique' hold?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"大数分解成素因子是 RSA 安全性的根基（难分解）。", scene_en:"Factoring big numbers into primes is RSA's security base (hard to factor).", why_zh:"“乘法易、分解难”正是公钥密码的非对称来源。", why_en:"'multiply easy, factor hard' is the asymmetry of public-key crypto.", lens:"programming" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"哈希、随机数、素数模数用于采样与分桶。", scene_en:"Hashing, RNG, prime moduli aid sampling and bucketing.", why_zh:"素数模数让分布更均匀、冲突更少。", why_en:"Prime moduli make distributions more uniform, fewer collisions.", lens:"datascience" }
    ],
    review_zh:"1 天后复述算术基本定理；3 天后分解 60；7 天后讲“1 非素数”与 RSA 关联。",
    review_en:"Re-state the Fundamental Theorem tomorrow; factor 60 in 3 days; explain '1 not prime' and RSA link in 7 days.",
    lenses:["programming","datascience"]
  },
  {
    id:"congruence", title_zh:"同余", title_en:"Congruence mod n",
    subjectId:"number", subject_zh:"数论", subject_en:"Number Theory", courseId:"elem_nt",
    level:["high","undergrad"], diagram:"modCircle",
    core_zh:"同余描述“除以 n 后余数相同”：a≡b (mod n) ⇔ n | (a−b)。它把整数按余数分成 n 个等价类（见集合论等价关系），是时钟算术与模运算的语言。",
    core_en:"Congruence says 'same remainder after dividing by n': a≡b (mod n) ⇔ n divides (a−b). It splits integers into n equivalence classes (see equivalence relations) — the language of clock arithmetic and modular arithmetic.",
    pro_zh:"a≡b (mod n) ⇔ n|(a−b)。同余保持加减乘：若 a≡b,c≡d，则 a±c≡b±d、ac≡bd。但除法不一般保持（需逆元）。",
    pro_en:"a≡b (mod n) ⇔ n|(a−b). Congruence preserves +,−,× but not generally ÷ (needs inverses).",
    analogy_zh:"像用 12 小时制的钟：13 点 ≡ 1 点（都指同一格）；同余就是“绕回后落同一格”。",
    analogy_en:"Like a 12-hour clock: 13:00 ≡ 1:00 (same tick); congruence = 'land on the same tick after wrapping'.",
    analogyLimit_zh:"时钟类比失效：模 n 可是任意正整数（不只 12），且同余是严格的等价关系（带代数结构），除法需逆元而非简单约分，类比易误导。",
    analogyLimit_en:"The clock analogy breaks: modulus can be any n (not just 12); congruence is a strict algebraic equivalence; division needs an inverse, not simple canceling.",
    derivation_zh:"由“余数相同”等价于“差为 n 的倍数”得到定义；加减乘保持来自 (a−b),(c−d) 被 n 整除 ⇒ 其线性组合也被整除。",
    derivation_en:"'Same remainder' ⇔ 'difference is a multiple of n'. Add/subtract/multiply preserved because n dividing (a−b),(c−d) implies n divides their linear combinations.",
    examples:[
      { q_zh:"17 ≡ ? (mod 5)", q_en:"17 ≡ ? (mod 5)", a_zh:"≡ 2（17=3×5+2）。", a_en:"≡ 2 (17=3·5+2)." },
      { q_zh:"为什么 2x≡1 (mod 5) 有解而 2x≡1 (mod 4) 无解？", q_en:"Why does 2x≡1 (mod 5) solve but 2x≡1 (mod 4) not?", a_zh:"mod 5 时 2 有逆元 3（2·3≡1）；mod 4 时 gcd(2,4)=2 不互质，无解。", a_en:"mod 5: 2 has inverse 3; mod 4: gcd(2,4)=2 not coprime, no solution." }
    ],
    boundary_zh:"反例：同余下约分要除 gcd（如 2x≡4 (mod 6) 不能两边除2得 x≡2，会漏解）；负余数要化为正。",
    boundary_en:"Counterexample: canceling in congruence divides the gcd too (2x≡4 mod 6 ≠ x≡2); negative remainders must be made positive.",
    feynman_zh:"用自己的话说：同余在描述什么？为什么“模下除法”要小心？",
    feynman_en:"What does congruence describe? Why be careful with 'division mod n'?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"哈希索引、循环缓冲区、校验和都用模运算。", scene_en:"Hash indexing, circular buffers, checksums use mod arithmetic.", why_zh:"模运算把“溢出”自动绕回，天然适合循环结构。", why_en:"Mod wraps overflow, ideal for cyclic structures.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"数位校验（如 ISBN、IBAN）、定期扣款的模运算。", scene_en:"Digit checks (ISBN, IBAN) and periodic billing use mod arithmetic.", why_zh:"同余能在出错时快速检测数位错误。", why_en:"Congruence quickly detects digit errors.", lens:"finance" }
    ],
    review_zh:"1 天后复述同余定义；3 天后算 17 mod 5；7 天后讲“模下除法需逆元”。",
    review_en:"Re-state congruence's definition tomorrow; compute 17 mod 5 in 3 days; explain 'division mod n needs inverse' in 7 days.",
    lenses:["programming","finance"]
  },
  {
    id:"fermat_little", title_zh:"费马小定理", title_en:"Fermat's Little Theorem",
    subjectId:"number", subject_zh:"数论", subject_en:"Number Theory", courseId:"elem_nt",
    level:["undergrad"], diagram:"modCircle",
    core_zh:"费马小定理：若 p 是素数、a 不是 p 的倍数，则 a^{p−1}≡1 (mod p)。它是“素数检验”与“模幂运算”的理论支柱，也是 RSA 等公钥密码的底层定理。",
    core_en:"Fermat's Little Theorem: if p is prime and a not divisible by p, then a^{p−1}≡1 (mod p). It underpins primality tests and modular exponentiation — a bedrock of RSA and public-key crypto.",
    pro_zh:"FLT：p 素数、p∤a ⇒ a^{p−1}≡1 (mod p)；推论 a^p≡a (mod p) 对所有 a 成立。可用归纳或群论（乘法群阶）证明。",
    pro_en:"FLT: prime p, p∤a ⇒ a^{p−1}≡1 (mod p); corollary a^p≡a (mod p) for all a. Proved by induction or group theory (order of multiplicative group).",
    analogy_zh:"像在素数模的“循环时钟”上：绕 p−1 步必回到起点 1——无论你从哪格（a）以乘法走 p−1 步。",
    analogy_en:"Like a 'cyclic clock' mod prime: after p−1 multiplicative steps you always return to 1 — from any tick a.",
    analogyLimit_zh:"循环时钟类比失效：这是乘法阶的精确结论，且是“p 为素数”的必要条件（非充分，卡迈克尔数会骗过简单检验），类比难表达群论本质。",
    analogyLimit_en:"The cyclic-clock analogy breaks: it's a precise statement about multiplicative order and is necessary (not sufficient) for primality (Carmichael numbers fool simple tests); analogy misses the group-theory essence.",
    derivation_zh:"群论证法：模 p 非零剩余类乘法群阶为 p−1，由拉格朗日定理 a 的阶整除 p−1 ⇒ a^{p−1}=1。归纳法：由 (a+1)^p−(a+1)≡a^p−a (mod p) 递推。",
    derivation_en:"Group proof: the nonzero residue group mod p has order p−1; by Lagrange, a's order divides p−1 ⇒ a^{p−1}=1. Induction: (a+1)^p−(a+1)≡a^p−a (mod p).",
    examples:[
      { q_zh:"用 FLT 算 2^10 mod 11。", q_en:"Use FLT for 2^10 mod 11.", a_zh:"11 素数、11∤2 ⇒ 2^10≡1 (mod 11)。", a_en:"11 prime, 2^10≡1 (mod 11)." },
      { q_zh:"FLT 能判定素数吗？", q_en:"Can FLT decide primality?", a_zh:"p 素数必满足，但满足未必是素数（卡迈克尔数伪装）。", a_en:"Prime ⇒ holds, but holding ⇒ not necessarily prime (Carmichael impostors)." }
    ],
    boundary_zh:"反例：要求 p∤a（否则 a^{p−1} mod p 可能为 0）；FLT 是必要非充分素性条件；模合数要用欧拉定理。",
    boundary_en:"Counterexample: needs p∤a; FLT is necessary not sufficient for primality; for composite moduli use Euler's theorem.",
    feynman_zh:"用自己的话说：费马小定理在说什么？为什么它和“素数检验”有关又不可靠？",
    feynman_en:"What does Fermat's Little Theorem say? Why is it related to primality yet unreliable?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"模幂（快速幂）与素性概率测试（Miller–Rabin）基于 FLT。", scene_en:"Modular exponentiation (fast pow) and probabilistic primality (Miller–Rabin) rest on FLT.", why_zh:"公钥密码每步都要算 a^{大数} mod p。", why_en:"Public-key crypto computes a^{huge} mod p at every step.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"数字签名的数学正确性由 FLT/欧拉定理保证。", scene_en:"Digital signature correctness relies on FLT/Euler.", why_zh:"签名验证本质是模 p 下的幂运算等式。", why_en:"Signature verification is essentially a modular-power equality.", lens:"finance" }
    ],
    review_zh:"1 天后复述 FLT 结论；3 天后算 2^10 mod 11；7 天后讲卡迈克尔数与素性测试。",
    review_en:"Re-state FLT tomorrow; compute 2^10 mod 11 in 3 days; explain Carmichael numbers and primality tests in 7 days.",
    lenses:["programming","finance"]
  },
  {
    id:"euler_thm", title_zh:"欧拉定理与欧拉函数", title_en:"Euler's Theorem & φ",
    subjectId:"number", subject_zh:"数论", subject_en:"Number Theory", courseId:"elem_nt",
    level:["undergrad"], diagram:"modCircle",
    core_zh:"欧拉函数 φ(n) 统计“小于 n 且与 n 互质的正整数个数”。欧拉定理把费马小定理推广到合数：若 gcd(a,n)=1，则 a^{φ(n)}≡1 (mod n)。它是 RSA 算法的核心（解密指数由 φ(n) 决定）。",
    core_en:"Euler's φ(n) counts positive integers <n coprime to n. Euler's theorem generalizes Fermat to composite moduli: if gcd(a,n)=1, then a^{φ(n)}≡1 (mod n). It's the core of RSA (the decryption exponent is built from φ(n)).",
    pro_zh:"φ(n)=nΠ_{p|n}(1−1/p)。欧拉定理：gcd(a,n)=1 ⇒ a^{φ(n)}≡1 (mod n)。n 为素数 p 时 φ(p)=p−1，退化回费马小定理。",
    pro_en:"φ(n)=nΠ_{p|n}(1−1/p). Euler's theorem: gcd(a,n)=1 ⇒ a^{φ(n)}≡1 (mod n). For prime p, φ(p)=p−1, recovering Fermat.",
    analogy_zh:"像在一圈 n 格的时钟上，只数“与 n 互质、能当生成元/逆元”的格子数（φ(n)）；欧拉定理说从任一互质格走 φ(n) 步必回 1。",
    analogy_en:"Like counting, on an n-tick clock, the ticks coprime to n that can serve as generators/inverses (φ(n)); Euler says from any coprime tick, φ(n) steps return to 1.",
    analogyLimit_zh:"时钟类比失效：φ(n) 是精确的数论函数，且 RSA 正是靠“知道 φ(n) 就能算逆元、不知道就难”来保障安全——类比无法传达这种保密不对称性。",
    analogyLimit_en:"The clock analogy breaks: φ(n) is an exact number-theoretic function, and RSA's security rests on 'knowing φ(n) lets you compute inverses, not knowing it is hard' — an asymmetry the analogy can't convey.",
    derivation_zh:"由模 n 可逆元群（阶为 φ(n)）与拉格朗日定理：a 的阶整除 φ(n) ⇒ a^{φ(n)}=1。φ(n) 用容斥（n 减掉各素因子的倍数）得到乘积公式。",
    derivation_en:"From the unit group mod n (order φ(n)) and Lagrange: a's order divides φ(n) ⇒ a^{φ(n)}=1. φ(n) via inclusion-exclusion (n minus multiples of its prime factors) gives the product formula.",
    examples:[
      { q_zh:"φ(12)=？", q_en:"φ(12)=?", a_zh:"12×(1−1/2)×(1−1/3)=4（1,5,7,11）。", a_en:"12(1−1/2)(1−1/3)=4 (1,5,7,11)." },
      { q_zh:"用欧拉定理算 3^4 mod 10。", q_en:"Euler for 3^4 mod 10?", a_zh:"φ(10)=4，gcd(3,10)=1 ⇒ 3^4≡1 (mod 10)。", a_en:"φ(10)=4, gcd=1 ⇒ 3^4≡1 (mod 10)." }
    ],
    boundary_zh:"反例：欧拉定理要求 gcd(a,n)=1（否则 a^{φ(n)} mod n 可能为 0 或不为 1）；p 为素数时退化为 FLT；φ(1)=1 约定。",
    boundary_en:"Counterexample: needs gcd(a,n)=1 (else a^{φ(n)} mod n may be 0 or ≠1); reduces to FLT for prime p; φ(1)=1 by convention.",
    feynman_zh:"用自己的话说：φ(n) 在数什么？欧拉定理怎么推广了费马小定理？",
    feynman_en:"What does φ(n) count? How does Euler generalize Fermat?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"RSA 中解密指数 d 由 e·d≡1 mod φ(n) 决定（扩展欧几里得求解）。", scene_en:"RSA's decryption exponent d solves e·d≡1 mod φ(n) (extended Euclid).", why_zh:"φ(n) 的保密性（分解 n 才知 φ）保障 RSA。", why_en:"φ(n)'s secrecy (needs factoring n) secures RSA.", lens:"programming" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"电子签名的“可验证不可伪造”由欧拉/费马定理保证。", scene_en:"Digital signatures' 'verifiable but unforgeable' property rests on Euler/Fermat.", why_zh:"签名验证是模幂等式，正确性来自这两条定理。", why_en:"Signature verification is a modular-power equality whose correctness comes from these theorems.", lens:"finance" }
    ],
    review_zh:"1 天后复述 φ(n) 与欧拉定理；3 天后算 φ(12)；7 天后讲 φ(n) 与 RSA 的关系。",
    review_en:"Re-state φ(n) and Euler's theorem tomorrow; compute φ(12) in 3 days; explain φ(n)'s link to RSA in 7 days.",
    lenses:["programming","finance"]
  },

  /* ===== 进阶：实变 / 复变 / 泛函 / 数值 / 优化 / 信息论 / 逻辑 ===== */
  {
    id:"lebesgue", title_zh:"勒贝格测度与积分", title_en:"Lebesgue Measure & Integral",
    subjectId:"analysis", subject_zh:"分析", subject_en:"Analysis", courseId:"realana",
    level:["grad"], diagram:"measureBar",
    core_zh:"勒贝格积分换了一种“切法”：黎曼积分按 x 方向切竖条，勒贝格按函数值切“水平层”再加权。它能量度更奇怪的函数（如处处不连续的有界函数也常可积），是现代概率论与实分析的地基。",
    core_en:"Lebesgue integration changes the 'slicing': Riemann cuts vertical strips by x; Lebesgue cuts horizontal layers by function value then weights. It integrates wilder functions (e.g. bounded everywhere-discontinuous functions are often integrable) — the foundation of modern probability and real analysis.",
    pro_zh:"勒贝格测度 m 给出集合的“长度/面积/体积”的精确推广（满足可数可加性）。勒贝格积分 ∫f = ∫₀^∞ m({f>t})dt（非负函数），对收敛定理更友好。",
    pro_en:"Lebesgue measure m generalizes length/area/volume (countably additive). Lebesgue integral ∫f = ∫₀^∞ m({f>t})dt (nonnegative), friendlier to convergence theorems.",
    analogy_zh:"像点一份“按身高分层”的工资统计：不是按部门列竖条，而是先问“工资>t 的人有多少”，把所有 t 层叠起来——这样能处理很不规则的人群。",
    analogy_en:"Like tallying salaries by 'how many earn >t' across all t levels, instead of department columns — handles very irregular populations.",
    analogyLimit_zh:"工资类比失效：勒贝格测度是严格的集合函数（可数可加），且积分与极限可交换（控制收敛定理），类比难表达这种分析深度。",
    analogyLimit_en:"The salary analogy breaks: Lebesgue measure is a strict set function (countably additive) and lets integral/limit commute (dominated convergence); analogy can't reach that depth.",
    derivation_zh:"先定义外测度（用开区间覆盖取最小总长），再对可测集限定；非负函数积分=层高 t 与“超过 t 的集合测度”之积对 t 积分；单调/控制收敛定理由此顺理成章。",
    derivation_en:"Define outer measure (inf cover by intervals), restrict to measurable sets; nonnegative integral = ∫ t·m({f>t}) dt; monotone/dominated convergence follow naturally.",
    examples:[
      { q_zh:"[0,1] 上有理点集的勒贝格测度？", q_en:"Lebesgue measure of rationals in [0,1]?", a_zh:"0（可数集测度为0）。", a_en:"0 (countable set has measure 0)." },
      { q_zh:"为什么勒贝格积分比黎曼强？", q_en:"Why is Lebesgue stronger than Riemann?", a_zh:"可积函数类更大，且积分与极限可交换（收敛定理）。", a_en:"Larger integrable class; integral commutes with limits (convergence theorems)." }
    ],
    boundary_zh:"反例：并非所有函数可测/可积（需可测）；勒贝格积分在连续/好函数上仍等于黎曼积分；怪异不可测集（选择公理构造）存在但罕见。",
    boundary_en:"Counterexample: not every function is measurable/integrable; on continuous/nice functions Lebesgue = Riemann; bizarre non-measurable sets exist (via choice) but are rare.",
    feynman_zh:"用自己的话说：勒贝格和黎曼的“切法”差在哪？为什么它能量更怪的函数？",
    feynman_en:"How do Lebesgue and Riemann 'slice' differently? Why can Lebesgue integrate wilder functions?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"概率论用勒贝格积分定义期望/概率（连续与离散统一）。", scene_en:"Probability uses Lebesgue integrals for expectation/probability (unifies discrete & continuous).", why_zh:"现代概率论（测度论）全建立在勒贝格之上。", why_en:"Modern (measure-theoretic) probability rests entirely on Lebesgue.", lens:"datascience" },
      { industry_zh:"生命数学", industry_en:"Life & Health", scene_zh:"医学统计的连续/混合分布模型依赖测度论框架。", scene_en:"Clinical mixed/continuous distribution models rely on measure theory.", why_zh:"把离散与连续事件统一处理，避免分类漏洞。", why_en:"Unifies discrete & continuous events, avoiding gaps.", lens:"bio" }
    ],
    review_zh:"1 天后复述勒贝格“水平分层”思想；3 天后说明有理数集测度0；7 天后讲收敛定理。",
    review_en:"Re-state Lebesgue's 'horizontal layering' tomorrow; show rationals have measure 0 in 3 days; explain convergence theorems in 7 days.",
    lenses:["datascience","bio"]
  },
  {
    id:"cauchy_formula", title_zh:"柯西积分公式", title_en:"Cauchy Integral Formula",
    subjectId:"analysis", subject_zh:"分析", subject_en:"Analysis", courseId:"complexana",
    level:["grad"], diagram:"complex",
    core_zh:"复变函数里，若一个函数在一条闭合曲线内部“处处可导”（全纯），那么它在内部任一点的值，竟能由边界上的积分完全决定：f(z₀)=(1/2πi)∮ f(z)/(z−z₀) dz。边界“知道”内部一切——这是复分析最反直觉也最强大的结论。",
    core_en:"In complex analysis, if a function is differentiable everywhere inside a closed curve (holomorphic), its value at any interior point is completely determined by an integral over the boundary: f(z₀)=(1/2πi)∮ f(z)/(z−z₀) dz. The boundary 'knows' the interior — the most counterintuitive yet powerful result of complex analysis.",
    pro_zh:"柯西积分公式：若 f 在闭曲线 γ 内全纯，则 f(z₀)=(1/2πi)∮_γ f(z)/(z−z₀)dz。推论：全纯函数任意阶可导、值由边界决定、幂级数展开唯一。",
    pro_en:"Cauchy integral formula: if f holomorphic inside closed γ, f(z₀)=(1/2πi)∮_γ f(z)/(z−z₀)dz. Corollaries: holomorphic ⇒ infinitely differentiable, value determined by boundary, unique power series.",
    analogy_zh:"像一个封闭鼓面：只要知道鼓边一圈的振动（边界值），就能反推出鼓面内部每一点的状态——全纯函数“内部完全由边界写死”。",
    analogy_en:"Like a closed drumhead: knowing the rim's vibration (boundary) reconstructs every interior point — a holomorphic function's interior is fully dictated by its boundary.",
    analogyLimit_zh:"鼓面类比失效：公式要求函数在内部“全纯”（无任何奇点），一旦内部有奇点（如被积函数分母为零）结论就变（要用留数）；且是复平面上的解析事实，类比难承载。",
    analogyLimit_en:"The drum analogy breaks: the formula needs the function holomorphic (no singularities) inside; a singularity changes everything (residues); it's an analytic fact in the complex plane.",
    derivation_zh:"由柯西定理（全纯函数沿闭曲线积分为0）出发，对 f(z)/(z−z₀) 在挖去 z₀ 小圆后的区域应用，令小圆半径→0 即得该点值公式。",
    derivation_en:"From Cauchy's theorem (integral of holomorphic around closed curve =0), apply to f(z)/(z−z₀) on the region minus a tiny disk around z₀; shrink the disk to get the value formula.",
    examples:[
      { q_zh:"用公式算 ∮ dz/(z−z₀)（沿含 z₀ 的闭曲线）。", q_en:"Compute ∮ dz/(z−z₀) (curve enclosing z₀).", a_zh:"=2πi（由公式，被积函数对应 f≡1）。", a_en:"=2πi (formula with f≡1)." },
      { q_zh:"柯西公式推出全纯函数几阶可导？", q_en:"How many times differentiable does Cauchy imply?", a_zh:"任意阶（实函数远没有这么好）。", a_en:"Infinitely many (real functions don't enjoy this)." }
    ],
    boundary_zh:"反例：内部有奇点时公式不直接成立（改用留数定理）；曲线必须正向简单闭合且函数在其闭包全纯；只在开集全纯未必到边界。",
    boundary_en:"Counterexample: interior singularities break the formula (use residues); the curve must be simple closed positively oriented with f holomorphic on the closure; holomorphy on an open set needn't extend to the boundary.",
    feynman_zh:"用自己的话说：为什么“边界能决定内部”？这公式反直觉在哪？",
    feynman_en:"Why can 'the boundary determine the interior'? Where is this formula counterintuitive?",
    realWorld:[
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"流体、电磁、量子场中满足拉普拉斯/柯西-黎曼方程的量都用复分析。", scene_en:"Potential flows, EM, and quantum fields satisfying Laplace/CR equations use complex analysis.", why_zh:"柯西公式让“边界条件定解”有严格理论。", why_en:"Cauchy gives rigorous 'boundary conditions determine solution' theory.", lens:"physics" },
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"信号处理、控制中的解析延拓与稳定性（极点位置）依赖复分析。", scene_en:"Signal processing and control use analytic continuation and stability (pole locations) via complex analysis.", why_zh:"系统是否稳定看传递函数在复平面的极点。", why_en:"Stability is read from pole locations in the complex plane.", lens:"engineering" }
    ],
    review_zh:"1 天后复述柯西积分公式；3 天后算 ∮ dz/(z−z₀)；7 天后讲“全纯⇒无穷可导”。",
    review_en:"Re-state Cauchy's integral formula tomorrow; compute ∮ dz/(z−z₀) in 3 days; explain 'holomorphic ⇒ infinitely differentiable' in 7 days.",
    lenses:["physics","engineering"]
  },
  {
    id:"hilbert_space", title_zh:"希尔伯特空间与内积", title_en:"Hilbert Space & Inner Product",
    subjectId:"analysis", subject_zh:"分析", subject_en:"Analysis", courseId:"funcana",
    level:["grad"], diagram:"vector",
    core_zh:"希尔伯特空间是把“向量空间+内积+完备”三件事合起来的舞台：它有长度、有夹角、还能取极限不“漏”出去。它是量子力学、傅里叶分析、机器学习（核方法）的数学家底。",
    core_en:"A Hilbert space combines three things: a vector space + an inner product + completeness. It has length, angle, and 'limits don't leak out'. It's the mathematical home of quantum mechanics, Fourier analysis, and ML (kernel methods).",
    pro_zh:"希尔伯特空间 H 是带内积 ⟨·,·⟩ 的完备赋范空间（‖x‖=√⟨x,x⟩）；任意两元素有夹角，正交基可数或不可数；投影定理：闭凸集上最近点存在唯一。",
    pro_en:"A Hilbert space H is a complete normed space with inner product ⟨·,·⟩ (‖x‖=√⟨x,x⟩); elements have angles, orthonormal bases (countable or not); projection theorem: unique nearest point in a closed convex set.",
    analogy_zh:"像一栋“既能量长度、又能测夹角、还密不透风（极限不出界）”的无限维公寓——每个维度是一支正交基，函数也能住进去当“向量”。",
    analogy_en:"Like an 'infinite-dimensional apartment' that measures length and angle and is leak-proof (limits stay in): each dimension is an orthogonal basis; even functions live in as 'vectors'.",
    analogyLimit_zh:"公寓类比失效：希尔伯特空间常是无限维（如 L² 函数空间），且“完备”是分析学严格条件（柯西列必有极限），类比难表达。",
    analogyLimit_en:"The apartment analogy breaks: Hilbert spaces are often infinite-dimensional (e.g. L² function space), and 'completeness' is a strict analytic condition (every Cauchy sequence converges).",
    derivation_zh:"由内积定义范数，要求空间对“依范数收敛”完备（不漏极限）；正交基让任意元素可展开为“无限级数”，投影定理由正交分解得到。",
    derivation_en:"The inner product defines a norm; require completeness under norm-convergence (no leaking limits); an orthonormal basis expands any element as an infinite series; the projection theorem comes from orthogonal decomposition.",
    examples:[
      { q_zh:"L²（平方可积函数）是希尔伯特空间吗？", q_en:"Is L² (square-integrable functions) a Hilbert space?", a_zh:"是（内积 ⟨f,g⟩=∫f·ḡ，且完备）。", a_en:"Yes (inner product ⟨f,g⟩=∫f·ḡ, and complete)." },
      { q_zh:"希尔伯特空间比普通内积空间多了什么？", q_en:"What does Hilbert add beyond an inner-product space?", a_zh:"完备性——极限不出界，保证级数/投影收敛有意义。", a_en:"Completeness — limits stay in, so series/projections converge meaningfully." }
    ],
    boundary_zh:"反例：内积空间未必完备（如多项式空间配 L² 内积不完备）；巴拿赫空间有范数未必有内积（如 L¹）；正交基可不可数。",
    boundary_en:"Counterexample: an inner-product space needn't be complete (polynomials with L² inner product aren't); a Banach space has a norm but not necessarily an inner product (e.g. L¹); orthonormal bases may be uncountable.",
    feynman_zh:"用自己的话说：希尔伯特空间比“带内积的向量空间”强在哪？为什么函数也能当向量？",
    feynman_en:"How is a Hilbert space stronger than 'a vector space with inner product'? Why can functions be vectors?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"核方法、PCA、小波都建在希尔伯特空间（如函数/特征空间）。", scene_en:"Kernel methods, PCA, wavelets live in Hilbert spaces (function/feature spaces).", why_zh:"内积让“相似度/投影”在无限维仍定义良好。", why_en:"Inner product keeps 'similarity/projection' well-defined in infinite dimensions.", lens:"datascience" },
      { industry_zh:"物理", industry_en:"Physics", scene_zh:"量子态空间是希尔伯特空间，内积=概率幅。", scene_en:"Quantum state space is a Hilbert space; inner product = probability amplitude.", why_zh:"完备性保证物理演化不跑出状态空间。", why_en:"Completeness keeps physical evolution inside the state space.", lens:"physics" }
    ],
    review_zh:"1 天后复述希尔伯特三要素；3 天后举例 L²；7 天后讲“完备性”为什么重要。",
    review_en:"Re-state Hilbert's three ingredients tomorrow; give L² as an example in 3 days; explain why 'completeness' matters in 7 days.",
    lenses:["datascience","physics"]
  },
  {
    id:"num_error", title_zh:"数值误差与稳定性", title_en:"Numerical Error & Stability",
    subjectId:"applied", subject_zh:"应用与计算", subject_en:"Applied & Computational", courseId:"numerical",
    level:["grad"], diagram:"matrix",
    core_zh:"数值计算永远有误差：舍入（有限位小数）、截断（用有限步近似无限过程）。稳定性描述“误差会不会被算法放大”——一个稳定的算法让小扰动只引起小变化；病态问题本身对扰动敏感，与算法无关。",
    core_en:"Numerical computation always has errors: rounding (finite digits) and truncation (finite steps approximating an infinite process). Stability asks whether errors get amplified — a stable algorithm keeps small perturbations small; an ill-conditioned problem is sensitive regardless of algorithm.",
    pro_zh:"误差来源：舍入（机器精度 ε）、截断（如泰勒余项）。条件数 cond(A) 度量问题本身敏感度；算法的稳定性看“计算解与真解的偏差是否被放大”。",
    pro_en:"Error sources: rounding (machine ε), truncation (e.g. Taylor remainder). Condition number cond(A) measures intrinsic sensitivity; algorithm stability checks if the computed-vs-true deviation is amplified.",
    analogy_zh:"像用有误差的尺子量布：尺子刻度粗（舍入）、只量几段就估（截断）；稳定算法像“量错了也不至于裁歪”，病态问题像“原本就差一点就差很多”。",
    analogy_en:"Like measuring cloth with an imperfect ruler: coarse ticks (rounding), estimating after a few segments (truncation); a stable algorithm 'won't cut crooked from small errors', an ill-conditioned problem 'small input change ⇒ big output change'.",
    analogyLimit_zh:"尺子类比失效：数值误差会随迭代“指数放大”（不稳定算法），且条件数是问题固有属性（如接近奇异的矩阵），类比难表达“误差传播”的量化。",
    analogyLimit_en:"The ruler analogy breaks: numerical errors can amplify exponentially (unstable algorithms), and condition number is intrinsic (e.g. near-singular matrices); analogy can't quantify error propagation.",
    derivation_zh:"由浮点算术模型 fl(x)=x(1+δ)（|δ|≤ε）推出基本运算的相对误差有界；稳定性分析追踪误差在算法各步的传播（如递推中的误差放大因子）。",
    derivation_en:"From the floating-point model fl(x)=x(1+δ) (|δ|≤ε), basic ops have bounded relative error; stability analysis tracks error propagation step-by-step (e.g. error-amplification factors in recurrences).",
    examples:[
      { q_zh:"为什么“大数减大数”会丢精度？", q_en:"Why does 'big minus big' lose precision?", a_zh:"两近相等数相减，有效数字大量抵消，相对误差剧增（灾难性抵消）。", a_en:"Subtracting near-equal numbers cancels significant digits, spiking relative error (catastrophic cancellation)." },
      { q_zh:"病态问题与不稳定算法区别？", q_en:"Ill-conditioned problem vs unstable algorithm?", a_zh:"前者是问题本身敏感（条件数大），后者是算法放大误差。", a_en:"Former: intrinsic sensitivity (large condition number); latter: algorithm amplifying error." }
    ],
    boundary_zh:"反例：稳定算法不能拯救病态问题（只能减小算法引入的误差）；双精度 ε≈10⁻¹⁶，但迭代仍可能累积；条件数接近 1 最稳健。",
    boundary_en:"Counterexample: a stable algorithm can't save an ill-conditioned problem (only reduces algorithmic error); double precision ε≈10⁻¹⁶ yet iterations accumulate; condition number ≈1 is best.",
    feynman_zh:"用自己的话说：舍入误差和截断误差分别是什么？为什么“稳定”不等于“问题好解”？",
    feynman_en:"What are rounding vs truncation errors? Why is 'stable' ≠ 'problem is easy'?",
    realWorld:[
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"结构/流体仿真要选稳定算法，否则误差爆炸出假结果。", scene_en:"Structural/fluid simulations need stable algorithms or errors explode into false results.", why_zh:"稳定性决定仿真可信与否。", why_en:"Stability decides whether a simulation is trustworthy.", lens:"engineering" },
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"编译器/数值库要规避灾难性抵消、用稳定公式。", scene_en:"Compilers/numerical libs avoid catastrophic cancellation and use stable formulas.", why_zh:"一行不稳的运算可能毁掉整个科学计算。", why_en:"One unstable operation can ruin a whole scientific computation.", lens:"programming" }
    ],
    review_zh:"1 天后复述两类误差；3 天后解释灾难性抵消；7 天后区分病态与不稳定。",
    review_en:"Re-state the two error types tomorrow; explain catastrophic cancellation in 3 days; distinguish ill-conditioned vs unstable in 7 days.",
    lenses:["engineering","programming"]
  },
  {
    id:"lin_solve_num", title_zh:"线性方程组数值解", title_en:"Numerical Linear Solve",
    subjectId:"applied", subject_zh:"应用与计算", subject_en:"Applied & Computational", courseId:"numerical",
    level:["grad"], diagram:"matrix",
    core_zh:"实际的大规模线性方程组（百万维度）无法直接用高斯消元（O(n³) 太慢）。数值方法用迭代：从猜测解出发，逐步逼近——如雅可比/高斯-赛德尔迭代、共轭梯度法。核心权衡是“速度 vs 精度 vs 内存”。",
    core_en:"Real large linear systems (millions of dimensions) can't use Gaussian elimination (O(n³) too slow). Numerical methods iterate: start from a guess and refine — Jacobi/Gauss–Seidel, conjugate gradient. The core trade-off: speed vs accuracy vs memory.",
    pro_zh:"直接法（高斯消元/LU）精确但 O(n³)；迭代法（Jacobi、Gauss–Seidel、CG）每步 O(n) 且只需矩阵-向量乘，适合稀疏大系统；收敛性依赖系数矩阵性质（如对角占优、对称正定）。",
    pro_en:"Direct (Gaussian/LU) is exact but O(n³); iterative (Jacobi, Gauss–Seidel, CG) costs O(n) per step and only needs matrix-vector products, suiting sparse big systems; convergence depends on matrix properties (diagonal dominance, SPD).",
    analogy_zh:"像调收音机：直接法像拆开精确校准（慢但准）；迭代法像反复微调旋钮直到清晰（快、近似、可中途停）。",
    analogy_en:"Like tuning a radio: direct = take it apart and calibrate precisely (slow but exact); iterative = nudge knobs until clear (fast, approximate, stoppable midway).",
    analogyLimit_zh:"收音机类比失效：迭代法可能不收敛（取决于矩阵），且“收敛多快”由谱半径决定；稀疏矩阵的特殊结构（非对称/病态）类比覆盖不了。",
    analogyLimit_en:"The radio analogy breaks: iteration may not converge (depends on the matrix), and 'how fast' is set by the spectral radius; sparse/ill-structured matrices exceed the analogy.",
    derivation_zh:"把 Ax=b 改写成 x=Bx+c 的迭代形式（如雅可比：对角部分单独留 x，其余移项）；收敛 ⇔ 迭代矩阵谱半径 <1。CG 利用对称正定结构的共轭方向，最快下降且不走回头路。",
    derivation_en:"Rewrite Ax=b as x=Bx+c (Jacobi: isolate the diagonal part); convergence ⇔ spectral radius of the iteration matrix <1. CG uses conjugate directions for SPD matrices — steepest descent without backtracking.",
    examples:[
      { q_zh:"为什么百万维方程组要用迭代法？", q_en:"Why iterate for a million-dimensional system?", a_zh:"直接法 O(n³) 与 O(n²) 内存都受不了；迭代法每步 O(n) 且可中途停。", a_en:"Direct is O(n³) and O(n²) memory; iteration is O(n) per step and stoppable." },
      { q_zh:"迭代法一定会收敛吗？", q_en:"Does iteration always converge?", a_zh:"不一定；如雅可比对对角占优矩阵收敛，否则可能发散。", a_en:"No; Jacobi converges for diagonally dominant matrices, else may diverge." }
    ],
    boundary_zh:"反例：迭代法收敛性依赖矩阵（谱半径<1），并非万能；预处理（preconditioning）常决定实际快慢；病态系统即便收敛也慢。",
    boundary_en:"Counterexample: iteration convergence depends on the matrix (spectral radius<1), not universal; preconditioning often decides real speed; ill-conditioned systems converge slowly even when they do.",
    feynman_zh:"用自己的话说：直接法和迭代法各自在权衡什么？为什么“收敛”不是必然？",
    feynman_en:"What do direct vs iterative methods each trade off? Why is 'convergence' not guaranteed?",
    realWorld:[
      { industry_zh:"工程", industry_en:"Engineering", scene_zh:"有限元/CFD 求解的线性系统达千万维，只能用迭代+预处理。", scene_en:"FEM/CFD linear systems hit tens of millions of dims; only iterative + preconditioning works.", why_zh:"这是把物理仿真跑通的数学引擎。", why_en:"This is the math engine that makes physical simulation feasible.", lens:"engineering" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"大规模回归、图算法、PageRank 都靠稀疏迭代求解。", scene_en:"Large-scale regression, graph algorithms, PageRank rely on sparse iterative solves.", why_zh:"数据太大，直接法内存爆掉。", why_en:"Data is too big; direct methods blow memory.", lens:"datascience" }
    ],
    review_zh:"1 天后复述直接法 vs 迭代法；3 天后说明收敛条件（谱半径<1）；7 天后讲预处理。",
    review_en:"Re-state direct vs iterative tomorrow; explain convergence (spectral radius<1) in 3 days; discuss preconditioning in 7 days.",
    lenses:["engineering","datascience"]
  },
  {
    id:"convex_opt", title_zh:"凸优化", title_en:"Convex Optimization",
    subjectId:"applied", subject_zh:"应用与计算", subject_en:"Applied & Computational", courseId:"optim",
    level:["grad"], diagram:"matrix",
    core_zh:"凸优化研究“在凸集上最小化凸函数”：凸函数的局部极小就是全局极小，且存在高效可靠的算法（梯度下降、内点法）。它是机器学习、控制、金融配置的共同数学框架。",
    core_en:"Convex optimization minimizes a convex function over a convex set: a local minimum is automatically global, and efficient reliable algorithms exist (gradient descent, interior point). It's the shared framework of ML, control, and portfolio allocation.",
    pro_zh:"凸函数：f(tx+(1−t)y)≤tf(x)+(1−t)f(y)；凸集：线段仍在集内。性质：任何局部极小=全局极小；KKT 条件是约束优化的充要条件（凸情形）。",
    pro_en:"Convex f: f(tx+(1−t)y)≤tf(x)+(1−t)f(y); convex set: segment stays inside. Property: any local min = global min; KKT conditions are necessary AND sufficient (convex case).",
    analogy_zh:"像一个碗状山谷：无论你从哪下滑，都只会到唯一的碗底（全局最小），不会困在半山腰的小坑——凹坑才有多个局部极小。",
    analogy_en:"Like a bowl-shaped valley: wherever you slide down, you reach the single bowl bottom (global min), never trapped in a hillside dimple — only non-convex terrain has multiple local minima.",
    analogyLimit_zh:"碗谷类比失效：凸优化是多维且带约束的，目标可能是“凸但非光滑”（如 L1 正则），且“凸”是严格代数定义（上方图是凸集），类比难穷尽。",
    analogyLimit_en:"The bowl analogy breaks: convex optimization is multidimensional with constraints, the objective may be convex but nonsmooth (e.g. L1), and 'convex' is a strict algebraic definition (epigraph is a convex set).",
    derivation_zh:"由凸函数的定义推出：若 x* 是局部极小，则对任何 y，沿线段 f 不超过线性插值，迫使 f(y)≥f(x*)——即全局极小。约束情形由 KKT（梯度+拉格朗日乘子）刻画。",
    derivation_en:"From convexity: if x* is local min, along any segment f stays below the linear interpolation, forcing f(y)≥f(x*) — hence global min. Constrained case uses KKT (gradient + Lagrange multipliers).",
    examples:[
      { q_zh:"线性回归的最小二乘是凸优化吗？", q_en:"Is least-squares linear regression convex?", a_zh:"是（目标 ‖Ax−b‖² 是凸二次函数）。", a_en:"Yes (objective ‖Ax−b‖² is a convex quadratic)." },
      { q_zh:"为什么凸问题“好解”？", q_en:"Why are convex problems 'easy'?", a_zh:"局部极小即全局，且算法保证收敛到它。", a_en:"Local min = global, and algorithms provably converge to it." }
    ],
    boundary_zh:"反例：非凸问题（如神经网络损失）可能有多个局部极小，无全局保证；凸但非光滑需在次梯度层面操作；约束非凸则 KKT 仅为必要。",
    boundary_en:"Counterexample: non-convex problems (e.g. NN loss) may have many local minima with no global guarantee; convex but nonsmooth needs subgradients; non-convex constraints make KKT merely necessary.",
    feynman_zh:"用自己的话说：为什么“凸”让优化变简单？KKT 条件在凸情形为什么强？",
    feynman_en:"Why does 'convex' make optimization easier? Why are KKT conditions strong in the convex case?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"SVM、Lasso、逻辑回归、矩阵补全都是凸优化。", scene_en:"SVM, Lasso, logistic regression, matrix completion are convex.", why_zh:"凸性保证训练收敛到全局最优，可复现。", why_en:"Convexity guarantees training converges to the global optimum, reproducible.", lens:"datascience" },
      { industry_zh:"金融", industry_en:"Finance", scene_zh:"均值-方差投资组合、风险最小化都在凸框架内求解。", scene_en:"Mean-variance portfolios and risk minimization are solved in the convex framework.", why_zh:"凸性让“最优配置”可高效可靠算出。", why_en:"Convexity makes 'optimal allocation' efficiently and reliably computable.", lens:"finance" }
    ],
    review_zh:"1 天后复述凸函数定义；3 天后说明“局部=全局”；7 天后讲 KKT 在凸情形充要。",
    review_en:"Re-state the convex-function definition tomorrow; show 'local = global' in 3 days; explain KKT sufficient in convex case in 7 days.",
    lenses:["datascience","finance"]
  },
  {
    id:"entropy_info", title_zh:"熵与信息量", title_en:"Entropy & Information",
    subjectId:"applied", subject_zh:"应用与计算", subject_en:"Applied & Computational", courseId:"info",
    level:["grad"], diagram:"measureBar",
    core_zh:"信息熵 H(X)=−Σpᵢlog pᵢ 量化“一个随机变量有多不确定/包含多少信息”：越平均（越难猜）熵越大，越确定熵越小。它是数据压缩的下限（香农）与机器学习的散度基础。",
    core_en:"Information entropy H(X)=−Σpᵢlog pᵢ quantifies 'how uncertain/informative a random variable is': the more uniform (harder to guess), the higher the entropy; the more certain, the lower. It's the lower bound of data compression (Shannon) and the basis of ML divergences.",
    pro_zh:"熵 H(X)=−Σ pᵢ log pᵢ（常取 log2，单位 bit）。性质：均匀分布熵最大；确定性事件熵 0。KL 散度 D(P‖Q) 度量两分布的“信息差距”（非负、不对称的散度）。",
    pro_en:"Entropy H(X)=−Σpᵢlog pᵢ (log2 → bits). Uniform maximizes entropy; certain events have 0. KL divergence D(P‖Q) measures 'information gap' between distributions (nonnegative, asymmetric).",
    analogy_zh:"像“猜谜难度”：结果越平均（抛硬币）越难猜、信息越多；结果越确定（必然发生）毫无惊喜、信息为 0。熵就是“平均猜中所需信息量”。",
    analogy_en:"Like 'riddle difficulty': a uniform outcome (coin) is hard to guess, high info; a certain outcome has no surprise, zero info. Entropy is the average info needed to guess.",
    analogyLimit_zh:"猜谜类比失效：熵是精确的期望负对数概率，且取 log 让“独立事件的信息可加”；单位由 log 底决定（bit/nat），类比难表达 KL 散度的不对称。",
    analogyLimit_en:"The riddle analogy breaks: entropy is the exact expected negative log-probability, and the log makes independent-event info additive; the unit depends on log base (bit/nat); analogy can't show KL's asymmetry.",
    derivation_zh:"由三条公理（连续性、单调于等概率、可加性）香农唯一确定熵的形式；KL 散度由“用 Q 编码本应 P 的数据多花的 bits”导出 D(P‖Q)=Σp log(p/q)。",
    derivation_en:"Shannon uniquely fixes entropy's form from three axioms (continuity, monotonic in equiprobable, additivity); KL divergence = 'extra bits to encode P's data using Q' = Σp log(p/q).",
    examples:[
      { q_zh:"公平硬币（p=0.5）的熵？", q_en:"Entropy of a fair coin (p=0.5)?", a_zh:"−2·0.5log₂0.5=1 bit。", a_en:"−2·0.5log₂0.5 = 1 bit." },
      { q_zh:"必然事件的熵？", q_en:"Entropy of a certain event?", a_zh:"0（无不确定、无信息）。", a_en:"0 (no uncertainty, no info)." }
    ],
    boundary_zh:"反例：熵依赖分布而非取值本身；KL(P‖Q)≠KL(Q‖P)（不对称，不能当距离）；熵以 log 底定单位。",
    boundary_en:"Counterexample: entropy depends on the distribution, not the values; KL(P‖Q)≠KL(Q‖P) (asymmetric, not a metric); the log base sets the unit.",
    feynman_zh:"用自己的话说：熵在量什么？为什么“均匀分布熵最大”？",
    feynman_en:"What does entropy measure? Why is the uniform distribution's entropy maximal?",
    realWorld:[
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"决策树用信息增益（熵减）选特征；交叉熵是分类损失。", scene_en:"Decision trees use information gain (entropy drop) to pick features; cross-entropy is the classification loss.", why_zh:"熵与 KL 散度是现代 ML 损失/正则的理论根基。", why_en:"Entropy and KL are the theoretical base of modern ML losses.", lens:"datascience" },
      { industry_zh:"programming", industry_en:"Programming", scene_zh:"压缩算法（Huffman/算术编码）按熵分配最短码。", scene_en:"Compression (Huffman/arithmetic coding) assigns shortest codes by entropy.", why_zh:"香农极限说：平均码长不可能低于熵。", why_en:"Shannon limit: average code length can't beat entropy.", lens:"programming" }
    ],
    review_zh:"1 天后复述熵公式；3 天后算公平硬币熵；7 天后讲 KL 散度不对称。",
    review_en:"Re-state the entropy formula tomorrow; compute a fair coin's entropy in 3 days; explain KL's asymmetry in 7 days.",
    lenses:["datascience","programming"]
  },
  {
    id:"propositional_logic", title_zh:"命题逻辑系统", title_en:"Propositional Logic",
    subjectId:"logic", subject_zh:"逻辑与基础", subject_en:"Logic & Foundations", courseId:"mathlogic",
    level:["high","undergrad"], diagram:"truthTable",
    core_zh:"命题逻辑研究“命题（非真即假的陈述）及其由 ∧(且)、∨(或)、¬(非)、→(推出) 组成的复合命题的真假规律”。真值表把所有可能赋值列出来判定有效性——是计算机电路与程序验证的底层逻辑。",
    core_en:"Propositional logic studies 'propositions (statements that are true or false) and compound propositions built with ∧(and), ∨(or), ¬(not), →(implies)'. Truth tables list all assignments to judge validity — the bedrock logic of circuits and program verification.",
    pro_zh:"联结词：¬,∧,∨,→,↔。重言式（永真）如 p∨¬p；矛盾式（永假）如 p∧¬p。推理有效 ⇔ 前提合取推出结论为永真（如假言推理 p,p→q⊨q）。",
    pro_en:"Connectives: ¬,∧,∨,→,↔. Tautology (always true) e.g. p∨¬p; contradiction e.g. p∧¬p. Inference valid ⇔ premise-conjunction implies conclusion is a tautology (modus ponens p,p→q⊨q).",
    analogy_zh:"像电路开关的组合：每个命题是一个开关（开=真/关=假），∧是串联（都通才通）、∨是并联（有一通就通）、¬是反相器。",
    analogy_en:"Like combinations of switches: each proposition is a switch (on=true/off=false); ∧ is series (all on), ∨ is parallel (any on), ¬ is an inverter.",
    analogyLimit_zh:"电路类比失效：现实电路有延迟/功耗，逻辑只关心真假；异或(⊕)等需组合；且逻辑可描述无穷多个命题（不限于物理开关数量）。",
    analogyLimit_en:"The circuit analogy breaks: real circuits have delay/power, logic only cares about truth; XOR(⊕) etc. need combination; logic can describe infinitely many propositions (not bounded by physical switches).",
    derivation_zh:"由联结词的真值定义递归给出任意合式公式的真值：先给命题变元赋值，再按 ∧,∨,¬,→ 的布尔表逐层求值；真值表即枚举 2ⁿ 种赋值。可证性的演绎系统与语义（真值表）通过完备性定理等价。",
    derivation_en:"Truth is defined recursively from the connectives: assign truth values to variables, then evaluate ∧,∨,¬,→ layer by layer; a truth table enumerates all 2ⁿ assignments. A deductive proof system is equivalent to the semantics (truth tables) by the completeness theorem.",
    examples:[
      { q_zh:"构造 p→q 的真值表，何时为假？", q_en:"Build the truth table of p→q; when is it false?", a_zh:"仅当 p真 且 q假 时为假（p→q 等价于 ¬p∨q）。", a_en:"False only when p true and q false (p→q ≡ ¬p∨q)." },
      { q_zh:"p∨¬p 永远是？", q_en:"What is p∨¬p always?", a_zh:"重言式（永真），与 p 取值无关。", a_en:"A tautology (always true), independent of p." }
    ],
    boundary_zh:"反例：→ 不是日常“因果”，只是真假函数（前件假则蕴含式为真）；¬(p∧q)≠¬p∧¬q（德摩根：=¬p∨¬q）；真值表只适用于命题逻辑，量词(∀,∃)需一阶逻辑。",
    boundary_en:"Counterexample: → is not everyday 'causation', just a truth function (false antecedent makes implication true); ¬(p∧q)≠¬p∧¬q (De Morgan: =¬p∨¬q); truth tables only cover propositional logic; quantifiers (∀,∃) need first-order logic.",
    feynman_zh:"用自己的话说：为什么 p→q 在前件为假时被认为是“真”？真值表在干什么？",
    feynman_en:"In your own words: why is p→q considered 'true' when the antecedent is false? What does a truth table do?",
    realWorld:[
      { industry_zh:"编程", industry_en:"Programming", scene_zh:"布尔表达式、if 条件、短路求值、电路综合（与或门）都基于命题逻辑。", scene_en:"Boolean expressions, if-conditions, short-circuit eval, and circuit synthesis (AND/OR gates) are built on propositional logic.", why_zh:"程序的正确性与芯片设计都要靠逻辑等价化简。", why_en:"Program correctness and chip design rely on logical equivalence simplification.", lens:"programming" },
      { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"特征工程中的逻辑组合、规则引擎、知识图谱的蕴涵推理。", scene_en:"Logical combinations in feature engineering, rule engines, and entailment reasoning in knowledge graphs.", why_zh:"规则与约束的判定本质是命题可满足性(SAT)。", why_en:"Rule/constraint checking is essentially propositional satisfiability (SAT).", lens:"datascience" }
    ],
    review_zh:"1 天后复述联结词真值；3 天后画 p→q 真值表；7 天后讲德摩根与重言式。",
    review_en:"Re-state connectives' truth tomorrow; draw p→q's table in 3 days; explain De Morgan and tautology in 7 days.",
    lenses:["programming","datascience"]
  }
  ];
  window.MRMATH_CONCEPTS = window.MRMATH_CONCEPTS || [];
  for(const c of add){ window.MRMATH_CONCEPTS.push(c); }
})();