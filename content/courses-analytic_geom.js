/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "vector_geom",
  "title_zh": "向量与坐标几何",
  "title_en": "Vectors & Coordinate Geometry",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "analytic_geom",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "解析几何用“坐标”把几何变成代数：平面/空间的点写成 (x,y) 或 (x,y,z)，图形变成方程。向量则描述“有方向有大小”的量，是连接几何与代数的桥梁。",
  "core_en": "Analytic geometry turns geometry into algebra via coordinates: points become (x,y)/(x,y,z) and shapes become equations. Vectors describe directed magnitudes — the bridge between geometry and algebra.",
  "pro_zh": "两点 A,B 的距离为 |B−A|；向量加减按分量；直线方程可写参数式 r=a+tv、点法式 n·(r−a)=0。",
  "pro_en": "Distance between A,B is |B−A|; vectors add componentwise; a line is r=a+tv (parametric) or n·(r−a)=0 (normal form).",
  "analogy_zh": "像给地图贴方格纸：原本靠“看形状”的几何，变成“算坐标”的代数题。",
  "analogy_en": "Like laying grid paper on a map: geometry-by-sight becomes algebra-by-coordinates.",
  "analogyLimit_zh": "方格纸类比失效：坐标系可以任意选（平移/旋转），且高维没有“纸”可画，但代数照样成立。",
  "analogyLimit_en": "The grid analogy breaks: coordinate systems are arbitrary, and high dimensions have no 'paper' yet algebra still works.",
  "derivation_zh": "由勾股定理得到距离公式；向量差给出“从 A 指向 B 的箭头”；直线方程来自“方向向量 v 与位置向量 a 的线性组合”。",
  "derivation_en": "The Pythagorean theorem gives distance; the vector difference is the arrow A→B; a line is linear combinations of direction v and point a.",
  "examples": [
    {
      "q_zh": "A(0,0), B(3,4) 的距离？",
      "q_en": "Distance A(0,0), B(3,4)?",
      "a_zh": "5。",
      "a_en": "5."
    },
    {
      "q_zh": "过点 (1,2) 方向 (1,1) 的直线参数式？",
      "q_en": "Line through (1,2) direction (1,1)?",
      "a_zh": "r=(1,2)+t(1,1)。",
      "a_en": "r=(1,2)+t(1,1)."
    }
  ],
  "boundary_zh": "反例：向量与位置坐标写法相同但意义不同；坐标系选择影响方程形式不影响几何实质。",
  "boundary_en": "Counterexample: vectors and position coordinates look alike but differ in meaning; coordinate choice changes the equation, not the geometry.",
  "feynman_zh": "用自己的话说：解析几何把几何变成了什么？为什么向量是关键桥梁？",
  "feynman_en": "Explain what analytic geometry turns geometry into; why vectors are the key bridge.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "3D 引擎里所有位置/方向都用向量与坐标表示。",
      "scene_en": "3D engines represent every position/direction via vectors and coordinates.",
      "why_zh": "解析几何是计算机图形学的数学地基。",
      "why_en": "Analytic geometry is the math foundation of computer graphics.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "CAD 建模、机器人运动学全靠坐标几何。",
      "scene_en": "CAD modeling and robot kinematics rely on coordinate geometry.",
      "why_zh": "把空间位置写成方程才能精确计算。",
      "why_en": "Writing spatial positions as equations enables precise computation.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述距离公式；3 天后写直线参数式；7 天后讲坐标系可任意选。",
  "review_en": "Re-state the distance formula tomorrow; write a line's parametric form in 3 days; explain arbitrary coordinate choice in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "dot_cross",
  "title_zh": "点积与叉积",
  "title_en": "Dot & Cross Product",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "analytic_geom",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "点积 u·v=|u||v|cosθ 给出“投影/夹角/正交”信息（标量）；叉积 u×v 给出一个垂直于两向量的新向量（大小=两向量张成的平行四边形面积，方向由右手定则）。",
  "core_en": "The dot product u·v=|u||v|cosθ gives projection/angle/orthogonality (a scalar); the cross product u×v gives a new vector perpendicular to both (magnitude = parallelogram area, direction by right-hand rule).",
  "pro_zh": "点积：u·v=Σuᵢvᵢ，u⊥v⇔u·v=0。叉积（仅 ℝ³）：u×v=(u₂v₃−u₃v₂, u₃v₁−u₁v₃, u₁v₂−u₂v₁)，‖u×v‖=‖u‖‖v‖sinθ。",
  "pro_en": "Dot: u·v=Σuᵢvᵢ, u⊥v⇔u·v=0. Cross (ℝ³ only): standard determinant formula; ‖u×v‖=‖u‖‖v‖sinθ.",
  "analogy_zh": "点积像“两人推车方向一致的程度”（标量）；叉积像“由两向量撑开的一张有朝向的网（法向量）”。",
  "analogy_en": "Dot = 'how aligned two pushes are' (scalar); cross = 'an oriented net (normal) spanned by two vectors'.",
  "analogyLimit_zh": "推车类比失效：叉积只在三维有定义（七维也有类似但不同），且叉积结果是向量而非面积本身。",
  "analogyLimit_en": "The push analogy breaks: cross product exists cleanly only in 3D (and 7D oddly), and its result is a vector, not the area itself.",
  "derivation_zh": "点积由余弦定理/投影推出；叉积由“同时垂直于 u,v”的要求与面积大小确定，右手定则统一方向。",
  "derivation_en": "Dot from the law of cosines/projection; cross from the requirement of being perpendicular to both u,v with area magnitude, right-hand rule fixing direction.",
  "examples": [
    {
      "q_zh": "u=(1,0,0), v=(0,1,0)，u×v=？",
      "q_en": "u=(1,0,0), v=(0,1,0): u×v?",
      "a_zh": "(0,0,1)。",
      "a_en": "(0,0,1)."
    },
    {
      "q_zh": "点积 u·v=0 说明？",
      "q_en": "u·v=0 means?",
      "a_zh": "两向量正交（垂直）。",
      "a_en": "The vectors are orthogonal."
    }
  ],
  "boundary_zh": "反例：叉积在 ℝ² 无定义（需升到 ℝ³ 或改用标量叉积）；点积与叉积零的含义不同（正交 vs 平行）。",
  "boundary_en": "Counterexample: cross product is undefined in ℝ² (scalar cross instead); dot=0 means orthogonal, cross=0 means parallel.",
  "feynman_zh": "用自己的话说：点积和叉积分别在度量什么？为什么叉积只在三维自然？",
  "feynman_en": "What do dot and cross products each measure? Why is cross natural only in 3D?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "点积算光照（表面法线与光线夹角），叉积算法线。",
      "scene_en": "Dot computes lighting (normal·light); cross computes normals.",
      "why_zh": "实时渲染每帧都在算点积/叉积。",
      "why_en": "Real-time rendering computes dot/cross every frame.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "力矩、角动量、磁场洛伦兹力都用叉积。",
      "scene_en": "Torque, angular momentum, Lorentz force use cross product.",
      "why_zh": "叉积天然描述“转动/垂直”这类量。",
      "why_en": "Cross product naturally describes rotational/perpendicular quantities.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述点积与夹角关系；3 天后算一个叉积；7 天后讲叉积为何只在三维。",
  "review_en": "Re-state dot-product/angle relation tomorrow; compute a cross product in 3 days; explain why cross is 3D-only in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "conic",
  "title_zh": "圆锥曲线",
  "title_en": "Conic Sections",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "analytic_geom",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "trigonometry",
  "core_zh": "圆、椭圆、抛物线、双曲线统称圆锥曲线——用平面去截一个圆锥，按截的角度不同得到不同曲线。它们是天体轨道、反射镜、最速降线等的数学原型。",
  "core_en": "Circles, ellipses, parabolas, hyperbolas are conic sections — slice a cone with a plane; the cutting angle decides the curve. They are the prototypes of orbits, reflectors, and optimal paths.",
  "pro_zh": "标准方程：椭圆 x²/a²+y²/b²=1，双曲线 x²/a²−y²/b²=1，抛物线 y²=4px。统一用二次曲线 Ax²+Bxy+Cy²+…=0 描述，判别式 B²−4AC 区分类型。",
  "pro_en": "Standard: ellipse x²/a²+y²/b²=1, hyperbola x²/a²−y²/b²=1, parabola y²=4px. United as a quadratic curve Ax²+Bxy+Cy²+…=0; discriminant B²−4AC classifies type.",
  "analogy_zh": "像同一根胡萝卜（圆锥）用不同的刀斜着切：竖切得双曲线、横切得圆、斜切得椭圆、平行母线切得抛物线。",
  "analogy_en": "Like slicing the same cone (carrot) at different angles: vertical→hyperbola, horizontal→circle, tilted→ellipse, parallel to side→parabola.",
  "analogyLimit_zh": "胡萝卜类比失效：圆锥曲线是精确的二次代数对象，判别式统一分类；且它们在射影几何里其实是“同一种曲线”的不同投影。",
  "analogyLimit_en": "The carrot analogy breaks: they're exact quadratic-algebraic objects unified by a discriminant, and in projective geometry they're 'one curve' under different projections.",
  "derivation_zh": "从圆锥方程与截平面方程联立消去 z，得到平面上的二次方程；按二次项系数判定类型。焦点定义则揭示其几何本质（椭圆:到两焦点距离和恒定）。",
  "derivation_en": "Combine the cone and cutting-plane equations, eliminate z, to get a planar quadratic; coefficients classify the type. The focus definition reveals the geometric essence (ellipse: constant sum of focal distances).",
  "examples": [
    {
      "q_zh": "地球绕日的轨道近似是什么曲线？",
      "q_en": "What curve approximates Earth's orbit?",
      "a_zh": "椭圆（太阳在一焦点）。",
      "a_en": "An ellipse (Sun at a focus)."
    },
    {
      "q_zh": "抛物线有什么特殊光学性质？",
      "q_en": "Special optical property of a parabola?",
      "a_zh": "平行轴光线经抛物面反射会聚到焦点。",
      "a_en": "Parallel rays reflect to the focus."
    }
  ],
  "boundary_zh": "反例：退化情形（平面过锥顶）得到点/直线/相交线而非曲线；判别式等于 0 是抛物线类。",
  "boundary_en": "Counterexample: degenerate cases (plane through apex) give points/lines, not curves; discriminant =0 is the parabola family.",
  "feynman_zh": "用自己的话说：为什么四种曲线其实是“同一种”？焦点定义揭示了什么？",
  "feynman_en": "Explain why the four curves are 'one kind'; what the focus definition reveals.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "行星轨道是椭圆，卫星抛物面天线利用抛物反射。",
      "scene_en": "Planetary orbits are ellipses; satellite dishes use parabolic reflection.",
      "why_zh": "圆锥曲线是引力与光学的基本曲线。",
      "why_en": "Conics are the basic curves of gravity and optics.",
      "lens": "physics"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "桥梁悬索、冷却塔双曲面都来自圆锥曲线。",
      "scene_en": "Suspension bridges and hyperbolic cooling towers come from conics.",
      "why_zh": "这些曲线兼具强度与材料经济性。",
      "why_en": "These curves balance strength and material economy.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述四种圆锥曲线；3 天后写椭圆标准方程；7 天后讲焦点性质。",
  "review_en": "Re-state the four conics tomorrow; write the ellipse's standard equation in 3 days; explain focus properties in 7 days.",
  "lenses": [
    "physics",
    "engineering"
  ]
},
{
  "id": "polar",
  "title_zh": "极坐标与参数方程",
  "title_en": "Polar & Parametric Equations",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "analytic_geom",
  "level": [
    "undergrad"
  ],
  "diagram": "trigonometry",
  "core_zh": "除了直角坐标 (x,y)，还能用“到原点的距离 r 与角度 θ”描述点（极坐标），或用“一个参数 t”同时给出 x(t),y(t)（参数方程）。有些曲线（如圆、螺线、摆线）用这俩表示比直角坐标自然得多。",
  "core_en": "Besides Cartesian (x,y), points can be described by distance r and angle θ from origin (polar), or by one parameter t giving x(t),y(t) (parametric). Some curves (circles, spirals, cycloids) are far more natural this way.",
  "pro_zh": "极坐标：x=r cosθ, y=r sinθ。参数方程：r(t)=(x(t),y(t))，求切线用 dy/dx=(dy/dt)/(dx/dt)。",
  "pro_en": "Polar: x=r cosθ, y=r sinθ. Parametric: r(t)=(x(t),y(t)); tangent slope dy/dx=(dy/dt)/(dx/dt).",
  "analogy_zh": "像用“离家多远、朝哪边”指路（极坐标），或用“随时间走到的位置”描述轨迹（参数方程）。",
  "analogy_en": "Like giving directions by 'how far from home, which way' (polar), or describing a trail by 'where you are at each time t' (parametric).",
  "analogyLimit_zh": "指路类比失效：极坐标有“角度周期、原点歧义”等特性，参数方程可表示多值/自交曲线，直角坐标难以表达。",
  "analogyLimit_en": "The direction analogy breaks: polar has angular periodicity and origin ambiguity; parametric handles multi-valued/self-intersecting curves Cartesian can't easily express.",
  "derivation_zh": "由直角三角形得 x=r cosθ, y=r sinθ；参数方程把曲线看作“质点运动轨迹”，t 是时间，速度向量即切线方向。",
  "derivation_en": "A right triangle gives x=r cosθ, y=r sinθ; a parametric curve is a moving point's trajectory, t is time, and the velocity vector is the tangent direction.",
  "examples": [
    {
      "q_zh": "阿基米德螺线 r=aθ 用直角坐标好写吗？",
      "q_en": "Archimedean spiral r=aθ: easy in Cartesian?",
      "a_zh": "不好，用极坐标 r=aθ 最自然。",
      "a_en": "Awkward; polar r=aθ is natural."
    },
    {
      "q_zh": "圆 x²+y²=1 的参数式？",
      "q_en": "Parametric form of x²+y²=1?",
      "a_zh": "(cos t, sin t), t∈[0,2π)。",
      "a_en": "(cos t, sin t), t∈[0,2π)."
    }
  ],
  "boundary_zh": "反例：极坐标中同一点可有多个 (r,θ) 表示；参数方程有“方向/速度”额外信息，不止是图形。",
  "boundary_en": "Counterexample: a polar point has multiple (r,θ); a parametric curve carries 'direction/speed' beyond just shape.",
  "feynman_zh": "用自己的话说：为什么有些曲线用极坐标/参数方程更自然？直角坐标的局限在哪？",
  "feynman_en": "Why are some curves more natural in polar/parametric? Where does Cartesian fall short?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "动画/游戏里运动轨迹用参数方程（贝塞尔曲线）描述。",
      "scene_en": "Animation/games describe motion via parametric curves (Bézier).",
      "why_zh": "参数 t 天然对应时间，便于插值。",
      "why_en": "Parameter t maps to time, easing interpolation.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "雷达用极坐标测距测角；机械臂轨迹用参数方程规划。",
      "scene_en": "Radar uses polar (range/angle); robot arms plan trajectories parametrically.",
      "why_zh": "测量与控制常沿“角度+半径”或“时间”思考。",
      "why_en": "Measurement/control often think in 'angle+radius' or 'time'.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述极坐标与直角坐标互化；3 天后写圆的参数式；7 天后讲参数方程的“方向”信息。",
  "review_en": "Re-state polar/Cartesian conversion tomorrow; write a circle's parametric form in 3 days; explain the 'direction' info of parametric curves in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
}
  );
})();
