/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  w.MRMATH_LEVELS = [
  {
    "id": "all",
    "order": 0,
    "label_zh": "全部",
    "label_en": "All"
  },
  {
    "id": "middle",
    "order": 1,
    "label_zh": "初中",
    "label_en": "Middle School"
  },
  {
    "id": "high",
    "order": 2,
    "label_zh": "高中",
    "label_en": "High School"
  },
  {
    "id": "undergrad",
    "order": 3,
    "label_zh": "本科",
    "label_en": "Undergrad"
  },
  {
    "id": "grad",
    "order": 4,
    "label_zh": "研究生",
    "label_en": "Grad"
  },
  {
    "id": "phd",
    "order": 5,
    "label_zh": "博士",
    "label_en": "PhD"
  }
];
  w.MRMATH_SUBJECTS = [
  {
    "id": "analysis",
    "label_zh": "分析",
    "label_en": "Analysis",
    "color": "#4f46e5",
    "desc_zh": "变化与无穷：函数/极限/导数/积分/级数/微积分/实分析…",
    "desc_en": "Change & infinity"
  },
  {
    "id": "algebra",
    "label_zh": "代数",
    "label_en": "Algebra",
    "color": "#0f766e",
    "desc_zh": "结构与对称：初等代数到群环域/抽象代数/代数几何",
    "desc_en": "Structure & symmetry"
  },
  {
    "id": "geometry",
    "label_zh": "几何与拓扑",
    "label_en": "Geometry & Topology",
    "color": "#b45309",
    "desc_zh": "形状与空间：几何/解析几何/微分几何/拓扑/流形",
    "desc_en": "Shape & space"
  },
  {
    "id": "number",
    "label_zh": "数论",
    "label_en": "Number Theory",
    "color": "#be185d",
    "desc_zh": "整数与素数：整除/同余/素数定理/模形式",
    "desc_en": "Integers & primes"
  },
  {
    "id": "discrete",
    "label_zh": "离散数学",
    "label_en": "Discrete",
    "color": "#7c3aed",
    "desc_zh": "可数对象：集合/逻辑/排列组合/图论/组合",
    "desc_en": "Countable objects"
  },
  {
    "id": "applied",
    "label_zh": "应用与计算",
    "label_en": "Applied & Computational",
    "color": "#0369a1",
    "desc_zh": "数学解决真实问题：概率统计/金融数学/计算数学/优化/信息论/控制论",
    "desc_en": "Math solving real problems"
  },
  {
    "id": "logic",
    "label_zh": "逻辑与基础",
    "label_en": "Logic & Foundations",
    "color": "#475569",
    "desc_zh": "数学的地基：集合论/数理逻辑/范畴论",
    "desc_en": "Foundations"
  }
];
  w.MRMATH_COURSES = [
  {
    "id": "linalg",
    "subjectId": "algebra",
    "order": 1,
    "label_zh": "线性代数",
    "label_en": "Linear Algebra"
  },
  {
    "id": "absalg",
    "subjectId": "algebra",
    "order": 2,
    "label_zh": "抽象代数",
    "label_en": "Abstract Algebra"
  },
  {
    "id": "advalg",
    "subjectId": "algebra",
    "order": 3,
    "label_zh": "高等代数",
    "label_en": "Advanced Algebra"
  },
  {
    "id": "calculus",
    "subjectId": "analysis",
    "order": 1,
    "label_zh": "微积分",
    "label_en": "Calculus"
  },
  {
    "id": "realana",
    "subjectId": "analysis",
    "order": 2,
    "label_zh": "实变函数",
    "label_en": "Real Analysis"
  },
  {
    "id": "complexana",
    "subjectId": "analysis",
    "order": 3,
    "label_zh": "复变函数",
    "label_en": "Complex Analysis"
  },
  {
    "id": "funcana",
    "subjectId": "analysis",
    "order": 4,
    "label_zh": "泛函分析",
    "label_en": "Functional Analysis"
  },
  {
    "id": "ode",
    "subjectId": "analysis",
    "order": 5,
    "label_zh": "常微分方程",
    "label_en": "ODE"
  },
  {
    "id": "pde",
    "subjectId": "analysis",
    "order": 6,
    "label_zh": "偏微分方程",
    "label_en": "PDE"
  },
  {
    "id": "prob",
    "subjectId": "applied",
    "order": 1,
    "label_zh": "概率论与数理统计",
    "label_en": "Probability & Statistics"
  },
  {
    "id": "numerical",
    "subjectId": "applied",
    "order": 2,
    "label_zh": "数值分析",
    "label_en": "Numerical Analysis"
  },
  {
    "id": "optim",
    "subjectId": "applied",
    "order": 3,
    "label_zh": "运筹与优化",
    "label_en": "Optimization & OR"
  },
  {
    "id": "info",
    "subjectId": "applied",
    "order": 4,
    "label_zh": "信息论",
    "label_en": "Information Theory"
  },
  {
    "id": "finmath",
    "subjectId": "applied",
    "order": 5,
    "label_zh": "金融数学",
    "label_en": "Financial Math"
  },
  {
    "id": "analytic_geom",
    "subjectId": "geometry",
    "order": 1,
    "label_zh": "解析几何",
    "label_en": "Analytic Geometry"
  },
  {
    "id": "diffgeom",
    "subjectId": "geometry",
    "order": 2,
    "label_zh": "微分几何",
    "label_en": "Differential Geometry"
  },
  {
    "id": "topology",
    "subjectId": "geometry",
    "order": 3,
    "label_zh": "拓扑学",
    "label_en": "Topology"
  },
  {
    "id": "elem_nt",
    "subjectId": "number",
    "order": 1,
    "label_zh": "初等数论",
    "label_en": "Elementary Number Theory"
  },
  {
    "id": "analytic_nt",
    "subjectId": "number",
    "order": 2,
    "label_zh": "解析数论",
    "label_en": "Analytic Number Theory"
  },
  {
    "id": "set_graph",
    "subjectId": "discrete",
    "order": 1,
    "label_zh": "集合论与图论",
    "label_en": "Sets & Graph Theory"
  },
  {
    "id": "comb",
    "subjectId": "discrete",
    "order": 2,
    "label_zh": "组合数学",
    "label_en": "Combinatorics"
  },
  {
    "id": "discmth",
    "subjectId": "discrete",
    "order": 3,
    "label_zh": "离散数学",
    "label_en": "Discrete Math"
  },
  {
    "id": "mathlogic",
    "subjectId": "logic",
    "order": 1,
    "label_zh": "数理逻辑",
    "label_en": "Mathematical Logic"
  },
  {
    "id": "category",
    "subjectId": "logic",
    "order": 2,
    "label_zh": "范畴论",
    "label_en": "Category Theory"
  }
];
  w.MRMATH_LENSES = [
  {
    "id": "finance",
    "label_zh": "金融数学",
    "label_en": "Finance",
    "color": "#b45309",
    "desc_zh": "定价·风险·利率·精算"
  },
  {
    "id": "datascience",
    "label_zh": "数据科学",
    "label_en": "Data Science",
    "color": "#0369a1",
    "desc_zh": "统计推断·PCA·机器学习"
  },
  {
    "id": "physics",
    "label_zh": "物理数学",
    "label_en": "Physics",
    "color": "#0f766e",
    "desc_zh": "力学·场论·波·量子"
  },
  {
    "id": "design",
    "label_zh": "设计数学",
    "label_en": "Design",
    "color": "#be185d",
    "desc_zh": "对称·比例·周期造型"
  },
  {
    "id": "programming",
    "label_zh": "编程数学",
    "label_en": "Programming",
    "color": "#4f46e5",
    "desc_zh": "算法·图形学·加密"
  },
  {
    "id": "engineering",
    "label_zh": "工程数学",
    "label_en": "Engineering",
    "color": "#7c3aed",
    "desc_zh": "控制·信号·数值·优化"
  },
  {
    "id": "bio",
    "label_zh": "生命数学",
    "label_en": "Life & Health",
    "color": "#059669",
    "desc_zh": "流行病学·生物统计·医学"
  }
];
  w.MRMATH_DIAGRAMS = {
  "functionMachine": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"55\" y=\"85\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">f 机器</text>\n      <text x=\"35\" y=\"45\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">输入 x</text>\n      <line x1=\"100\" y1=\"80\" x2=\"140\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#ar)\"/>\n      <rect x=\"150\" y=\"55\" width=\"90\" height=\"50\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#5dcaa5\" stroke-width=\"2\"/>\n      <text x=\"195\" y=\"85\" font-size=\"14\" fill=\"#0f766e\" text-anchor=\"middle\" font-family=\"sans-serif\">输出 f(x)</text>\n      <line x1=\"240\" y1=\"80\" x2=\"280\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#ar)\"/>\n      <text x=\"300\" y=\"85\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">y</text>\n      <defs><marker id=\"ar\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1f2937\"/></marker></defs>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"10\" y=\"55\" width=\"90\" height=\"50\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"55\" y=\"85\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">f machine</text>\n      <text x=\"35\" y=\"45\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">input x</text>\n      <line x1=\"100\" y1=\"80\" x2=\"140\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#ar)\"/>\n      <rect x=\"150\" y=\"55\" width=\"90\" height=\"50\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#5dcaa5\" stroke-width=\"2\"/>\n      <text x=\"195\" y=\"85\" font-size=\"14\" fill=\"#0f766e\" text-anchor=\"middle\" font-family=\"sans-serif\">output f(x)</text>\n      <line x1=\"240\" y1=\"80\" x2=\"280\" y2=\"80\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#ar)\"/>\n      <text x=\"300\" y=\"85\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">y</text>\n      <defs><marker id=\"ar\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1f2937\"/></marker></defs>\n    </svg>"
  },
  "limit": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,120 C120,120 150,40 240,40\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <circle cx=\"240\" cy=\"40\" r=\"4\" fill=\"#ef9f27\"/>\n      <circle cx=\"200\" cy=\"58\" r=\"3\" fill=\"#4f46e5\"/><circle cx=\"218\" cy=\"48\" r=\"3\" fill=\"#4f46e5\"/><circle cx=\"230\" cy=\"43\" r=\"3\" fill=\"#4f46e5\"/>\n      <text x=\"250\" y=\"35\" font-size=\"12\" fill=\"#ef9f27\" font-family=\"sans-serif\">极限 L</text>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">x 趋于 a，曲线无限逼近 L</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,120 C120,120 150,40 240,40\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <circle cx=\"240\" cy=\"40\" r=\"4\" fill=\"#ef9f27\"/>\n      <circle cx=\"200\" cy=\"58\" r=\"3\" fill=\"#4f46e5\"/><circle cx=\"218\" cy=\"48\" r=\"3\" fill=\"#4f46e5\"/><circle cx=\"230\" cy=\"43\" r=\"3\" fill=\"#4f46e5\"/>\n      <text x=\"250\" y=\"35\" font-size=\"12\" fill=\"#ef9f27\" font-family=\"sans-serif\">limit L</text>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">x approaches a, curve infinitely nears L</text>\n    </svg>"
  },
  "derivative": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,120 Q160,110 280,40\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <circle cx=\"160\" cy=\"92\" r=\"5\" fill=\"#ef9f27\"/>\n      <line x1=\"110\" y1=\"120\" x2=\"220\" y2=\"62\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"225\" y=\"58\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">切线</text>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">切线斜率 = 瞬时变化率</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,120 Q160,110 280,40\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <circle cx=\"160\" cy=\"92\" r=\"5\" fill=\"#ef9f27\"/>\n      <line x1=\"110\" y1=\"120\" x2=\"220\" y2=\"62\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"225\" y=\"58\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">tangent</text>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">slope of tangent = instantaneous rate</text>\n    </svg>"
  },
  "probability": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"30\" y=\"20\" width=\"40\" height=\"110\" fill=\"#eef2ff\"/><rect x=\"80\" y=\"50\" width=\"40\" height=\"80\" fill=\"#c7d2fe\"/><rect x=\"130\" y=\"35\" width=\"40\" height=\"95\" fill=\"#a5b4fc\"/><rect x=\"180\" y=\"60\" width=\"40\" height=\"70\" fill=\"#c7d2fe\"/><rect x=\"230\" y=\"80\" width=\"40\" height=\"50\" fill=\"#eef2ff\"/>\n      <line x1=\"20\" y1=\"130\" x2=\"290\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">概率分布：可能结果及其可能性</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"30\" y=\"20\" width=\"40\" height=\"110\" fill=\"#eef2ff\"/><rect x=\"80\" y=\"50\" width=\"40\" height=\"80\" fill=\"#c7d2fe\"/><rect x=\"130\" y=\"35\" width=\"40\" height=\"95\" fill=\"#a5b4fc\"/><rect x=\"180\" y=\"60\" width=\"40\" height=\"70\" fill=\"#c7d2fe\"/><rect x=\"230\" y=\"80\" width=\"40\" height=\"50\" fill=\"#eef2ff\"/>\n      <line x1=\"20\" y1=\"130\" x2=\"290\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n      <text x=\"150\" y=\"150\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">distribution: outcomes and their likelihood</text>\n    </svg>"
  },
  "vector": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"140\" x2=\"300\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"120\" x2=\"200\" y2=\"50\" stroke=\"#4f46e5\" stroke-width=\"2.5\" marker-end=\"url(#ar2)\"/>\n      <text x=\"120\" y=\"75\" font-size=\"12\" fill=\"#4f46e5\" font-family=\"sans-serif\">v = (Δx, Δy)</text>\n      <defs><marker id=\"ar2\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#4f46e5\"/></marker></defs>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"140\" x2=\"300\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"120\" x2=\"200\" y2=\"50\" stroke=\"#4f46e5\" stroke-width=\"2.5\" marker-end=\"url(#ar2)\"/>\n      <text x=\"120\" y=\"75\" font-size=\"12\" fill=\"#4f46e5\" font-family=\"sans-serif\">v = (Δx, Δy)</text>\n      <defs><marker id=\"ar2\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#4f46e5\"/></marker></defs>\n    </svg>"
  },
  "matrix": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n        <line x1=\"40\" y1=\"100\" x2=\"130\" y2=\"40\"/><line x1=\"90\" y1=\"120\" x2=\"180\" y2=\"60\"/><line x1=\"140\" y1=\"140\" x2=\"230\" y2=\"80\"/>\n        <line x1=\"40\" y1=\"100\" x2=\"140\" y2=\"140\"/><line x1=\"90\" y1=\"120\" x2=\"190\" y2=\"160\"/><line x1=\"130\" y1=\"40\" x2=\"230\" y2=\"80\"/>\n      </g>\n      <g stroke=\"#4f46e5\" stroke-width=\"2.5\" fill=\"none\">\n        <path d=\"M40,100 L180,60 L230,80 L90,120 Z\" opacity=\"0.85\"/>\n      </g>\n      <text x=\"150\" y=\"160\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">矩阵 = 把方格网整体拉伸/旋转/错切</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n        <line x1=\"40\" y1=\"100\" x2=\"130\" y2=\"40\"/><line x1=\"90\" y1=\"120\" x2=\"180\" y2=\"60\"/><line x1=\"140\" y1=\"140\" x2=\"230\" y2=\"80\"/>\n        <line x1=\"40\" y1=\"100\" x2=\"140\" y2=\"140\"/><line x1=\"90\" y1=\"120\" x2=\"190\" y2=\"160\"/><line x1=\"130\" y1=\"40\" x2=\"230\" y2=\"80\"/>\n      </g>\n      <g stroke=\"#4f46e5\" stroke-width=\"2.5\" fill=\"none\">\n        <path d=\"M40,100 L180,60 L230,80 L90,120 Z\" opacity=\"0.85\"/>\n      </g>\n      <text x=\"150\" y=\"160\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">matrix = stretch / rotate / shear the whole grid</text>\n    </svg>"
  },
  "integral": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"140\" x2=\"300\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,140 Q160,30 280,60\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <path d=\"M120,110 Q160,78 200,82 L200,140 L120,140 Z\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"1\" opacity=\"0.75\"/>\n      <line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"110\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"82\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">积分 = 曲线下面积（从 a 到 b 的累积）</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"140\" x2=\"300\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,140 Q160,30 280,60\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <path d=\"M120,110 Q160,78 200,82 L200,140 L120,140 Z\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"1\" opacity=\"0.75\"/>\n      <line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"110\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"82\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">integral = area under the curve (accumulated a→b)</text>\n    </svg>"
  },
  "trigonometry": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"110\" cy=\"85\" r=\"55\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <line x1=\"45\" y1=\"85\" x2=\"185\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"110\" y1=\"22\" x2=\"110\" y2=\"148\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"110\" y1=\"85\" x2=\"155\" y2=\"54\" stroke=\"#ef9f27\" stroke-width=\"2.5\"/>\n      <line x1=\"155\" y1=\"54\" x2=\"155\" y2=\"85\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"4\"/>\n      <line x1=\"110\" y1=\"54\" x2=\"155\" y2=\"54\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"4\"/>\n      <text x=\"120\" y=\"100\" font-size=\"11\" fill=\"#ef9f27\" font-family=\"sans-serif\">r=1</text>\n      <text x=\"158\" y=\"72\" font-size=\"11\" fill=\"#0f766e\" font-family=\"sans-serif\">sin θ</text>\n      <text x=\"118\" y=\"76\" font-size=\"11\" fill=\"#0f766e\" font-family=\"sans-serif\">cos θ</text>\n      <text x=\"195\" y=\"155\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">单位圆：角度 → 横/纵投影即 cos / sin</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"110\" cy=\"85\" r=\"55\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <line x1=\"45\" y1=\"85\" x2=\"185\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"110\" y1=\"22\" x2=\"110\" y2=\"148\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"110\" y1=\"85\" x2=\"155\" y2=\"54\" stroke=\"#ef9f27\" stroke-width=\"2.5\"/>\n      <line x1=\"155\" y1=\"54\" x2=\"155\" y2=\"85\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"4\"/>\n      <line x1=\"110\" y1=\"54\" x2=\"155\" y2=\"54\" stroke=\"#0f766e\" stroke-width=\"2\" stroke-dasharray=\"4\"/>\n      <text x=\"120\" y=\"100\" font-size=\"11\" fill=\"#ef9f27\" font-family=\"sans-serif\">r=1</text>\n      <text x=\"158\" y=\"72\" font-size=\"11\" fill=\"#0f766e\" font-family=\"sans-serif\">sin θ</text>\n      <text x=\"118\" y=\"76\" font-size=\"11\" fill=\"#0f766e\" font-family=\"sans-serif\">cos θ</text>\n      <text x=\"195\" y=\"155\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">unit circle: angle → x/y projection is cos / sin</text>\n    </svg>"
  },
  "statistics": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"140\" x2=\"290\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,140 C100,140 120,40 160,40 C200,40 220,140 280,140\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <path d=\"M120,140 C138,140 148,55 160,40 C172,55 182,140 200,140 Z\" fill=\"#eef2ff\" stroke=\"#4f46e5\" opacity=\"0.6\"/>\n      <line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"140\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"20\" font-size=\"12\" fill=\"#ef9f27\" text-anchor=\"middle\" font-family=\"sans-serif\">μ</text>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">正态分布：μ 定中心，σ 定胖瘦</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"140\" x2=\"290\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <path d=\"M40,140 C100,140 120,40 160,40 C200,40 220,140 280,140\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n      <path d=\"M120,140 C138,140 148,55 160,40 C172,55 182,140 200,140 Z\" fill=\"#eef2ff\" stroke=\"#4f46e5\" opacity=\"0.6\"/>\n      <line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"140\" stroke=\"#ef9f27\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"20\" font-size=\"12\" fill=\"#ef9f27\" text-anchor=\"middle\" font-family=\"sans-serif\">μ</text>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">normal: μ centers, σ sets spread</text>\n    </svg>"
  },
  "complex": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"120\" x2=\"290\" y2=\"120\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"120\" y1=\"120\" x2=\"220\" y2=\"60\" stroke=\"#4f46e5\" stroke-width=\"2.5\" marker-end=\"url(#ar3)\"/>\n      <line x1=\"220\" y1=\"60\" x2=\"220\" y2=\"120\" stroke=\"#0f766e\" stroke-width=\"1.5\" stroke-dasharray=\"4\"/>\n      <line x1=\"120\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#0f766e\" stroke-width=\"1.5\" stroke-dasharray=\"4\"/>\n      <text x=\"165\" y=\"100\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">a</text>\n      <text x=\"228\" y=\"92\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">b</text>\n      <text x=\"223\" y=\"56\" font-size=\"12\" fill=\"#4f46e5\" font-family=\"sans-serif\">z=a+bi</text>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">复平面：横轴实部，纵轴虚部</text>\n      <defs><marker id=\"ar3\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#4f46e5\"/></marker></defs>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"120\" x2=\"290\" y2=\"120\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"150\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"120\" y1=\"120\" x2=\"220\" y2=\"60\" stroke=\"#4f46e5\" stroke-width=\"2.5\" marker-end=\"url(#ar3)\"/>\n      <line x1=\"220\" y1=\"60\" x2=\"220\" y2=\"120\" stroke=\"#0f766e\" stroke-width=\"1.5\" stroke-dasharray=\"4\"/>\n      <line x1=\"120\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"#0f766e\" stroke-width=\"1.5\" stroke-dasharray=\"4\"/>\n      <text x=\"165\" y=\"100\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">a</text>\n      <text x=\"228\" y=\"92\" font-size=\"12\" fill=\"#0f766e\" font-family=\"sans-serif\">b</text>\n      <text x=\"223\" y=\"56\" font-size=\"12\" fill=\"#4f46e5\" font-family=\"sans-serif\">z=a+bi</text>\n      <text x=\"160\" y=\"162\" font-size=\"12\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">complex plane: x real, y imaginary</text>\n      <defs><marker id=\"ar3\" markerWidth=\"9\" markerHeight=\"9\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#4f46e5\"/></marker></defs>\n    </svg>"
  },
  "linearEquation": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"80\" y=\"16\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"38\" font-size=\"16\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">2x + 1 = 5</text>\n      <line x1=\"160\" y1=\"50\" x2=\"160\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#la)\"/>\n      <rect x=\"80\" y=\"68\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"90\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">2x = 4　（两边减 1）</text>\n      <line x1=\"160\" y1=\"102\" x2=\"160\" y2=\"116\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#la)\"/>\n      <rect x=\"80\" y=\"120\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#fff8ec\" stroke=\"#ef9f27\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"142\" font-size=\"16\" font-weight=\"700\" fill=\"#7a4d05\" text-anchor=\"middle\" font-family=\"sans-serif\">x = 2　（两边除以 2）</text>\n      <defs><marker id=\"la\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1f2937\"/></marker></defs>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"80\" y=\"16\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"38\" font-size=\"16\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">2x + 1 = 5</text>\n      <line x1=\"160\" y1=\"50\" x2=\"160\" y2=\"64\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#la)\"/>\n      <rect x=\"80\" y=\"68\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n      <text x=\"160\" y=\"90\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">2x = 4　(subtract 1 both sides)</text>\n      <line x1=\"160\" y1=\"102\" x2=\"160\" y2=\"116\" stroke=\"#1f2937\" stroke-width=\"2\" marker-end=\"url(#la)\"/>\n      <rect x=\"80\" y=\"120\" width=\"160\" height=\"34\" rx=\"8\" fill=\"#fff8ec\" stroke=\"#ef9f27\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"142\" font-size=\"16\" font-weight=\"700\" fill=\"#7a4d05\" text-anchor=\"middle\" font-family=\"sans-serif\">x = 2　(divide by 2 both sides)</text>\n      <defs><marker id=\"la\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#1f2937\"/></marker></defs>\n    </svg>"
  },
  "modCircle": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"160\" cy=\"88\" r=\"58\" fill=\"#fdf2f8\" stroke=\"#be185d\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"30\" font-size=\"13\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">0 1 2 3 4（模 5 绕圈）</text>\n      <text x=\"222\" y=\"93\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">0</text>\n      <text x=\"160\" y=\"34\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">1</text>\n      <text x=\"98\" y=\"93\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">4</text>\n      <text x=\"160\" y=\"150\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">3</text>\n      <text x=\"205\" y=\"132\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">2</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"160\" cy=\"88\" r=\"58\" fill=\"#fdf2f8\" stroke=\"#be185d\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"30\" font-size=\"12\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">0 1 2 3 4 (mod 5, wraps)</text>\n      <text x=\"222\" y=\"93\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">0</text>\n      <text x=\"160\" y=\"34\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">1</text>\n      <text x=\"98\" y=\"93\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">4</text>\n      <text x=\"160\" y=\"150\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">3</text>\n      <text x=\"205\" y=\"132\" font-size=\"16\" fill=\"#be185d\" text-anchor=\"middle\" font-family=\"sans-serif\">2</text>\n    </svg>"
  },
  "venn": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"125\" cy=\"88\" r=\"55\" fill=\"#4f46e522\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <circle cx=\"195\" cy=\"88\" r=\"55\" fill=\"#0f766e22\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"105\" y=\"83\" font-size=\"14\" fill=\"#4f46e5\" font-family=\"sans-serif\">A</text>\n      <text x=\"215\" y=\"83\" font-size=\"14\" fill=\"#0f766e\" font-family=\"sans-serif\">B</text>\n      <text x=\"160\" y=\"93\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">A∩B</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"125\" cy=\"88\" r=\"55\" fill=\"#4f46e522\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <circle cx=\"195\" cy=\"88\" r=\"55\" fill=\"#0f766e22\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"105\" y=\"83\" font-size=\"14\" fill=\"#4f46e5\" font-family=\"sans-serif\">A</text>\n      <text x=\"215\" y=\"83\" font-size=\"14\" fill=\"#0f766e\" font-family=\"sans-serif\">B</text>\n      <text x=\"160\" y=\"93\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">A∩B</text>\n    </svg>"
  },
  "truthTable": {
    "zh": "<svg viewBox=\"0 0 320 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"40\" y=\"28\" width=\"58\" height=\"28\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"69\" y=\"47\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">p</text>\n      <rect x=\"118\" y=\"28\" width=\"58\" height=\"28\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"147\" y=\"47\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">q</text>\n      <rect x=\"196\" y=\"28\" width=\"84\" height=\"28\" fill=\"#fef3c7\" stroke=\"#ef9f27\"/><text x=\"238\" y=\"47\" font-size=\"14\" fill=\"#7a4d05\" text-anchor=\"middle\" font-family=\"sans-serif\">p∧q</text>\n      <text x=\"69\" y=\"80\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">T T → T</text>\n      <text x=\"69\" y=\"100\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">T F → F</text>\n      <text x=\"69\" y=\"120\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">F · → F</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"40\" y=\"28\" width=\"58\" height=\"28\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"69\" y=\"47\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">p</text>\n      <rect x=\"118\" y=\"28\" width=\"58\" height=\"28\" fill=\"#eef2ff\" stroke=\"#4f46e5\"/><text x=\"147\" y=\"47\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">q</text>\n      <rect x=\"196\" y=\"28\" width=\"84\" height=\"28\" fill=\"#fef3c7\" stroke=\"#ef9f27\"/><text x=\"238\" y=\"47\" font-size=\"14\" fill=\"#7a4d05\" text-anchor=\"middle\" font-family=\"sans-serif\">p∧q</text>\n      <text x=\"69\" y=\"80\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">T T → T</text>\n      <text x=\"69\" y=\"100\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">T F → F</text>\n      <text x=\"69\" y=\"120\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\" font-family=\"sans-serif\">F · → F</text>\n    </svg>"
  },
  "eigenvector": {
    "zh": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"88\" x2=\"300\" y2=\"88\" stroke=\"#cbd5e1\"/><line x1=\"160\" y1=\"15\" x2=\"160\" y2=\"155\" stroke=\"#cbd5e1\"/>\n      <line x1=\"40\" y1=\"88\" x2=\"260\" y2=\"88\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n      <line x1=\"160\" y1=\"88\" x2=\"232\" y2=\"56\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/><text x=\"238\" y=\"53\" font-size=\"13\" fill=\"#4f46e5\" font-family=\"sans-serif\">v</text>\n      <text x=\"40\" y=\"80\" font-size=\"12\" fill=\"#ef4444\" font-family=\"sans-serif\">特征方向：方向不变，只拉长 λ 倍</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 170\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"88\" x2=\"300\" y2=\"88\" stroke=\"#cbd5e1\"/><line x1=\"160\" y1=\"15\" x2=\"160\" y2=\"155\" stroke=\"#cbd5e1\"/>\n      <line x1=\"40\" y1=\"88\" x2=\"260\" y2=\"88\" stroke=\"#fca5a5\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n      <line x1=\"160\" y1=\"88\" x2=\"232\" y2=\"56\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/><text x=\"238\" y=\"53\" font-size=\"13\" fill=\"#4f46e5\" font-family=\"sans-serif\">v</text>\n      <text x=\"40\" y=\"80\" font-size=\"12\" fill=\"#ef4444\" font-family=\"sans-serif\">eigen-direction: fixed, stretched by λ</text>\n    </svg>"
  },
  "measureBar": {
    "zh": "<svg viewBox=\"0 0 320 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"70\" x2=\"290\" y2=\"70\" stroke=\"#cbd5e1\"/>\n      <rect x=\"70\" y=\"58\" width=\"90\" height=\"24\" fill=\"#4f46e533\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <rect x=\"180\" y=\"58\" width=\"70\" height=\"24\" fill=\"#0f766e33\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"30\" y=\"90\" font-size=\"11\" fill=\"#94a3b8\" font-family=\"sans-serif\">0</text>\n      <text x=\"285\" y=\"90\" font-size=\"11\" fill=\"#94a3b8\" font-family=\"sans-serif\">10</text>\n      <text x=\"115\" y=\"45\" font-size=\"12\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">长度 = 测度</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 150\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"70\" x2=\"290\" y2=\"70\" stroke=\"#cbd5e1\"/>\n      <rect x=\"70\" y=\"58\" width=\"90\" height=\"24\" fill=\"#4f46e533\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <rect x=\"180\" y=\"58\" width=\"70\" height=\"24\" fill=\"#0f766e33\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"30\" y=\"90\" font-size=\"11\" fill=\"#94a3b8\" font-family=\"sans-serif\">0</text>\n      <text x=\"285\" y=\"90\" font-size=\"11\" fill=\"#94a3b8\" font-family=\"sans-serif\">10</text>\n      <text x=\"115\" y=\"45\" font-size=\"12\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">length = measure</text>\n    </svg>"
  },
  "set": {
    "zh": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"160\" cy=\"85\" r=\"62\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"40\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">集合 S</text>\n      <circle cx=\"135\" cy=\"85\" r=\"9\" fill=\"#4f46e5\"/>\n      <circle cx=\"175\" cy=\"70\" r=\"9\" fill=\"#0f766e\"/>\n      <circle cx=\"180\" cy=\"105\" r=\"9\" fill=\"#5dcaa5\"/>\n      <circle cx=\"145\" cy=\"110\" r=\"9\" fill=\"#94a3b8\"/>\n      <text x=\"135\" y=\"89\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">a</text>\n      <text x=\"175\" y=\"74\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">b</text>\n      <text x=\"180\" y=\"109\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">c</text>\n      <text x=\"145\" y=\"114\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">d</text>\n      <rect x=\"245\" y=\"70\" width=\"56\" height=\"30\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"273\" y=\"90\" font-size=\"13\" fill=\"#0f766e\" text-anchor=\"middle\" font-family=\"sans-serif\">运算·</text>\n    </svg>",
    "en": "<svg viewBox=\"0 0 320 160\" xmlns=\"http://www.w3.org/2000/svg\">\n      <circle cx=\"160\" cy=\"85\" r=\"62\" fill=\"#eef2ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n      <text x=\"160\" y=\"40\" font-size=\"14\" fill=\"#4f46e5\" text-anchor=\"middle\" font-family=\"sans-serif\">Set S</text>\n      <circle cx=\"135\" cy=\"85\" r=\"9\" fill=\"#4f46e5\"/>\n      <circle cx=\"175\" cy=\"70\" r=\"9\" fill=\"#0f766e\"/>\n      <circle cx=\"180\" cy=\"105\" r=\"9\" fill=\"#5dcaa5\"/>\n      <circle cx=\"145\" cy=\"110\" r=\"9\" fill=\"#94a3b8\"/>\n      <text x=\"135\" y=\"89\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">a</text>\n      <text x=\"175\" y=\"74\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">b</text>\n      <text x=\"180\" y=\"109\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">c</text>\n      <text x=\"145\" y=\"114\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">d</text>\n      <rect x=\"245\" y=\"70\" width=\"56\" height=\"30\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#0f766e\" stroke-width=\"2\"/>\n      <text x=\"273\" y=\"90\" font-size=\"13\" fill=\"#0f766e\" text-anchor=\"middle\" font-family=\"sans-serif\">op ·</text>\n    </svg>"
  }
};
  w.MRMATH_GAMEBEATS = [
  {
    "step": "core",
    "zh": "内核",
    "en": "Kernel",
    "beat_zh": "神秘现象开场",
    "beat_en": "Mystery opening",
    "mechanic_zh": "进关先看到一个未解之谜实景（如曲线上跳动的橙点），引发信息缺口",
    "mechanic_en": "Enter a level with an unsolved mystery scene that sparks an information gap"
  },
  {
    "step": "pro",
    "zh": "专业描述",
    "en": "Formal",
    "beat_zh": "解锁数学图鉴/法典",
    "beat_en": "Unlock codex card",
    "mechanic_zh": "通关后收藏一张严谨定义卡，可回顾",
    "mechanic_en": "Collect a rigorous definition card after clearing"
  },
  {
    "step": "analogy",
    "zh": "生活类比",
    "en": "Analogy",
    "beat_zh": "走进生活 vignette",
    "beat_en": "Life vignette",
    "mechanic_zh": "操控一个生活场景（咖啡机/导航箭头），先感性后理性",
    "mechanic_en": "Manipulate a life scene, feel before formal"
  },
  {
    "step": "derivation",
    "zh": "推导",
    "en": "Derivation",
    "beat_zh": "引导式解谜",
    "beat_en": "Guided puzzle",
    "mechanic_zh": "用户动手补全推导步骤（非观看），做对才进下一步",
    "mechanic_en": "User completes derivation steps hands-on"
  },
  {
    "step": "examples",
    "zh": "例题",
    "en": "Examples",
    "beat_zh": "练习关卡",
    "beat_en": "Practice stage",
    "mechanic_zh": "梯度题，错了给线索零惩罚重试",
    "mechanic_en": "Tiered drills, zero-penalty retry with hints"
  },
  {
    "step": "boundary",
    "zh": "边界/反例",
    "en": "Boundary",
    "beat_zh": "陷阱关卡",
    "beat_en": "Trap stage",
    "mechanic_zh": "识别看起来对其实错（如绝对值在 0 不可导），练批判性",
    "mechanic_en": "Spot looks-right-but-wrong cases"
  },
  {
    "step": "feynman",
    "zh": "费曼自测",
    "en": "Feynman",
    "beat_zh": "BOSS 战",
    "beat_en": "BOSS battle",
    "mechanic_zh": "用自己的话讲清内核，AI 判读；讲清=通关，蒙对不算",
    "mechanic_en": "Explain the kernel in your own words; AI judges; clear equals win"
  },
  {
    "step": "realWorld",
    "zh": "实际应用",
    "en": "Applications",
    "beat_zh": "真实任务",
    "beat_en": "Real mission",
    "mechanic_zh": "用概念解一个行业题（接行业透镜），知学了有用",
    "mechanic_en": "Solve a real industry task, lens-aware"
  },
  {
    "step": "review",
    "zh": "间隔复习",
    "en": "Review",
    "beat_zh": "重访星座 / 漫游偶遇",
    "beat_en": "Revisit / roam",
    "mechanic_zh": "到点弹出重访；休息时飞进星系偶然撞见旧概念",
    "mechanic_en": "Spaced revisit prompts; chance encounters while roaming"
  }
];
  w.MRMATH_INDUSTRY_LENS = {
  "编程": "programming",
  "计算机图形": "programming",
  "金融": "finance",
  "保险精算": "finance",
  "工程": "engineering",
  "物理/工程": "physics",
  "物理": "physics",
  "流行病学": "bio",
  "生物": "bio",
  "生命数学": "bio",
  "数据科学": "datascience",
  "A/B 测试": "datascience",
  "Google PageRank": "datascience",
  "设计": "design"
};
  w.MRMATH_SEED_COURSE = {
  "function": "calculus",
  "limit": "calculus",
  "derivative": "calculus",
  "integral": "calculus",
  "trig": "analytic_geom",
  "probability": "prob",
  "statistics": "prob",
  "vector": "analytic_geom",
  "matrix": "linalg",
  "lineq": "linalg",
  "complex": "linalg",
  "mod": "elem_nt",
  "modarithm": "elem_nt",
  "set": "set_graph",
  "sets": "set_graph",
  "logic": "mathlogic",
  "proplogic": "mathlogic",
  "eigen": "linalg",
  "measure": "realana"
};
  w.MRMATH_CONCEPTS = [
  {
    "id": "function",
    "title_zh": "函数",
    "title_en": "Function",
    "subjectId": "analysis",
    "subject_zh": "分析",
    "subject_en": "Analysis",
    "level": [
      "middle",
      "high"
    ],
    "diagram": "functionMachine",
    "core_zh": "函数就是一个“加工机器”：你喂进去一个数（输入），它按固定规则吐出另一个数（输出）。同一个输入永远得到同一个输出——这就是“确定性映射”。",
    "core_en": "A function is a 'processing machine': you feed in a number (input), it spits out another number (output) by a fixed rule. The same input always gives the same output — a deterministic map.",
    "pro_zh": "设 A、B 为集合，若对 A 中每个元素 x，都存在唯一的 y∈B 与之对应，则称这种对应为从 A 到 B 的函数 f，记作 y = f(x)。x 的取值范围叫定义域，y 的取值集合叫值域。",
    "pro_en": "Given sets A, B, a function f: A→B assigns to every x∈A exactly one y∈B, written y = f(x). The set of allowed x is the domain; the set of resulting y is the range.",
    "analogy_zh": "就像自助咖啡机：投 5 元、按“美式”，永远出一杯美式；投 5 元按“拿铁”，出拿铁。钱和按键是输入，咖啡是输出，机器里的配方就是 f。",
    "analogy_en": "Like a coffee machine: put in 5 yuan and press 'Americano', you always get an Americano. Money + button = input, coffee = output, the recipe inside = f.",
    "analogyLimit_zh": "咖啡机类比会失效：函数的“输入—输出”可以无限的、连续的（比如实数区间），机器却是离散的几样；且同一函数可有多步复合，机器类比难以表达嵌套。",
    "analogyLimit_en": "The machine analogy breaks: function inputs/outputs can be infinite and continuous (real intervals), while a machine offers only discrete options; and nested/composed functions are hard to show with one machine.",
    "derivation_zh": "从“映射”出发：先有集合 A、B，再规定法则 f 让每个 x 有唯一归宿。用图像法：在坐标平面上，满足 y=f(x) 的点 (x,y) 的集合就是函数图像；竖直线检验（任一竖线与图至多一个交点）正是“唯一对应”的几何表达。",
    "derivation_en": "Start from a mapping: sets A, B, then a rule f giving each x a unique partner. On the coordinate plane, the set of points (x, y=f(x)) is the graph; the vertical-line test (any vertical line meets the graph at most once) is the geometric form of 'unique assignment'.",
    "examples": [
      {
        "q_zh": "若 f(x)=2x+1，求 f(3) 与 f(0)。",
        "q_en": "If f(x)=2x+1, find f(3) and f(0).",
        "a_zh": "f(3)=2×3+1=7；f(0)=2×0+1=1。",
        "a_en": "f(3)=2·3+1=7; f(0)=2·0+1=1."
      },
      {
        "q_zh": "判断 y²=x 是不是函数（x≥0）。",
        "q_en": "Is y²=x (x≥0) a function of x?",
        "a_zh": "不是。x=4 时 y 可为 2 或 −2，一个输入对应两个输出，违反“唯一”。",
        "a_en": "No. At x=4, y can be 2 or −2 — one input maps to two outputs, violating uniqueness."
      }
    ],
    "boundary_zh": "反例：y²=x（x≥0）不是函数，因为输入不唯一对应输出；分段函数、隐函数提醒我们“唯一对应”才是函数的灵魂。",
    "boundary_en": "Counterexample: y²=x (x≥0) is not a function because one input yields two outputs. Piecewise/implicit relations remind us that 'unique assignment' is the soul of a function.",
    "feynman_zh": "能否用自己的话说清：为什么“同一个输入必须得到同一个输出”？请用咖啡机或别的例子讲一遍，并指出哪里会失效。",
    "feynman_en": "Explain in your own words why 'the same input must give the same output'. Use the coffee machine or another example, and say where the analogy breaks.",
    "realWorld": [
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "函数就是代码里的 function：输入参数、返回结果，纯函数无副作用。",
        "scene_en": "A function in code: takes parameters, returns a result; a pure function has no side effects.",
        "why_zh": "理解了“确定性映射”，你才懂为什么纯函数好测试、好并行。",
        "why_en": "Grasping 'deterministic map' explains why pure functions are easy to test and parallelize.",
        "lens": "programming"
      },
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "利率 r 决定本息增长 f(r)；定价模型本质是一串嵌套函数。",
        "scene_en": "Rate r determines growth f(r); a pricing model is a chain of nested functions.",
        "why_zh": "看清输入变量怎么一路影响输出，才能做灵敏度分析。",
        "why_en": "Seeing how inputs propagate to outputs enables sensitivity analysis.",
        "lens": "finance"
      }
    ],
    "review_zh": "1 天后再用一句话解释“函数为什么必须唯一对应”；3 天后做一遍 f(x)=x² 的图像与竖直线检验；7 天后试着写出一个“不是函数”的关系。",
    "review_en": "Re-explain 'why must a function be unique' in one sentence tomorrow; draw f(x)=x² with the vertical-line test in 3 days; write a 'non-function' relation in 7 days.",
    "lenses": [
      "programming",
      "finance"
    ],
    "courseId": "calculus"
  },
  {
    "id": "limit",
    "title_zh": "极限",
    "title_en": "Limit",
    "subjectId": "analysis",
    "subject_zh": "分析",
    "subject_en": "Analysis",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "limit",
    "core_zh": "极限回答的是：“当 x 无限靠近某个值时，y 会无限靠近哪个值？”——不需要真的到达，只要“无限逼近”。这是人类第一次严格描述“趋近”与“无穷”。",
    "core_en": "A limit asks: as x gets infinitely close to some value, which value does y get infinitely close to? We never need to arrive — only to approach. It was humanity's first rigorous way to talk about 'approaching' and 'infinity'.",
    "pro_zh": "若对任意 ε>0，存在 δ>0，使得当 0<|x−a|<δ 时恒有 |f(x)−L|<ε，则称 x→a 时 f(x) 的极限为 L，记作 lim_{x→a} f(x)=L。",
    "pro_en": "If for every ε>0 there exists δ>0 such that 0<|x−a|<δ implies |f(x)−L|<ε, we say lim_{x→a} f(x)=L.",
    "analogy_zh": "像你走向一堵墙：每一步走剩下距离的一半。你永远到不了墙，但你会无限逼近它——极限就是“你最终贴得多近”的那个距离趋向于 0。",
    "analogy_en": "Like walking toward a wall, each step covering half the remaining distance. You never reach it, but you approach it arbitrarily closely — the limit is how near you ultimately get (distance → 0).",
    "analogyLimit_zh": "“走一半”类比会失效：真实极限不要求“一步一步”，可以是任意方式逼近；且极限存在不要求函数在 a 点有定义（可在 a 处有洞）。",
    "analogyLimit_en": "The 'half-step' story breaks: a limit need not be approached stepwise; and the limit can exist even if f(a) is undefined (a hole at a).",
    "derivation_zh": "从“逼近”到“ε−δ 语言”：先用图像看曲线在 x→a 时 y 落在 L 附近的一条带里；再把“附近”量化成 ε 带，把“足够靠近 a”量化成 δ 邻域，于是“无限逼近”变成可验证的命题。",
    "derivation_en": "From 'approach' to the ε−δ language: on the graph, as x→a the y-values fall inside a band around L; 'near' becomes an ε-band, 'close enough to a' becomes a δ-neighborhood, turning 'infinitely close' into a checkable statement.",
    "examples": [
      {
        "q_zh": "lim_{x→2} (3x−1) 是多少？",
        "q_en": "What is lim_{x→2} (3x−1)?",
        "a_zh": "直接代入：3×2−1=5，所以极限为 5（函数在该点连续）。",
        "a_en": "Substitute: 3·2−1=5, so the limit is 5 (continuous there)."
      },
      {
        "q_zh": "f(x)=(x²−1)/(x−1)，求 x→1 的极限。",
        "q_en": "f(x)=(x²−1)/(x−1), find the limit as x→1.",
        "a_zh": "x≠1 时约分为 x+1，故极限为 2；注意 f(1) 本身无定义（点处有洞）。",
        "a_en": "For x≠1 it reduces to x+1, so the limit is 2; note f(1) is undefined (a hole)."
      }
    ],
    "boundary_zh": "反例：当 x→0 时 sin(1/x) 在 −1 与 1 间狂跳，极限不存在；提醒“趋近”未必收敛。",
    "boundary_en": "Counterexample: sin(1/x) as x→0 oscillates between −1 and 1, so the limit does not exist — 'approaching' need not converge.",
    "feynman_zh": "用“走向墙”或别的例子讲清：极限为什么“不需要到达”、ε 和 δ 分别在管什么。",
    "feynman_en": "Using 'walking to a wall' or another example, explain why a limit 'need not be reached', and what ε and δ each control.",
    "realWorld": [
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "数值模拟里用“逐步细化网格”逼近真实解，本质就是极限思想。",
        "scene_en": "Refining a simulation mesh to approach the true solution is limit thinking.",
        "why_zh": "懂得极限，才懂“近似到什么程度算够”。",
        "why_en": "Limits tell you 'how close is close enough'.",
        "lens": "engineering"
      },
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "连续复利 lim_{n→∞}(1+r/n)^n = e^r，把“无限次拆分计息”变成公式。",
        "scene_en": "Continuous compounding lim_{n→∞}(1+r/n)^n = e^r turns 'infinitely split interest' into a formula.",
        "why_zh": "这是导数与指数增长模型的基石。",
        "why_en": "It is the bedrock of derivatives and exponential growth models.",
        "lens": "finance"
      }
    ],
    "review_zh": "1 天后口述 ε−δ 在管什么；3 天后做 (x²−4)/(x−2) 在 x→2 的极限；7 天后解释“极限存在但函数无定义”的例子。",
    "review_en": "Explain ε−δ verbally tomorrow; compute lim_{x→2}(x²−4)/(x−2) in 3 days; give an example where the limit exists but f(a) is undefined in 7 days.",
    "lenses": [
      "engineering",
      "finance"
    ],
    "courseId": "calculus"
  },
  {
    "id": "derivative",
    "title_zh": "导数",
    "title_en": "Derivative",
    "subjectId": "analysis",
    "subject_zh": "分析",
    "subject_en": "Analysis",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "derivative",
    "core_zh": "导数衡量“变化的快慢”——函数在某一点的瞬时变化率。几何上，它就是那条曲线的切线斜率。它把“动”和“斜率”绑在了一起。",
    "core_en": "The derivative measures 'how fast things change' — the instantaneous rate of change of a function at a point. Geometrically, it is the slope of the tangent line. It ties 'motion' to 'slope'.",
    "pro_zh": "函数 f 在 x 处的导数定义为 f'(x)=lim_{h→0} [f(x+h)−f(x)]/h。若极限存在，称 f 在该点可导。",
    "pro_en": "The derivative is f'(x)=lim_{h→0} [f(x+h)−f(x)]/h. If the limit exists, f is differentiable at x.",
    "analogy_zh": "开车时码表显示的速度，不是“这一段平均多快”，而是“这一瞬间多快”——那就是位置—时间曲线的切线斜率，即导数。",
    "analogy_en": "Your speedometer shows not the average speed over a stretch but the speed at this instant — the slope of the position-time curve, i.e. the derivative.",
    "analogyLimit_zh": "码表类比会失效：导数要求变化“平滑可测”，尖点、断点处导数不存在（如绝对值函数在 0 处）。",
    "analogyLimit_en": "The speedometer breaks at corners/discontinuities: the derivative need not exist at a sharp point (e.g. |x| at 0).",
    "derivation_zh": "从割线到切线：取 x 附近一点 x+h，连成割线，其斜率为 [f(x+h)−f(x)]/h；令 h→0，割线转成切线，斜率的极限就是导数。这是极限的直接应用。",
    "derivation_en": "Secant to tangent: take a nearby point x+h, the secant slope is [f(x+h)−f(x)]/h; as h→0 the secant becomes the tangent, and the limit of slopes is the derivative. A direct application of limits.",
    "examples": [
      {
        "q_zh": "f(x)=x²，求 f'(x)。",
        "q_en": "f(x)=x², find f'(x).",
        "a_zh": "f'(x)=lim_{h→0}[(x+h)²−x²]/h = lim (2xh+h²)/h = 2x。",
        "a_en": "f'(x)=lim[(x+h)²−x²]/h = lim(2xh+h²)/h = 2x."
      },
      {
        "q_zh": "位置 s(t)=t³，t=2 时瞬时速度？",
        "q_en": "Position s(t)=t³, what is the instantaneous velocity at t=2?",
        "a_zh": "s'(t)=3t²，所以 s'(2)=12。",
        "a_en": "s'(t)=3t², so s'(2)=12."
      }
    ],
    "boundary_zh": "反例：f(x)=|x| 在 x=0 处不可导（左斜率 −1、右斜率 +1，不相等）；提醒导数要“左右一致”。",
    "boundary_en": "Counterexample: f(x)=|x| is not differentiable at 0 (left slope −1, right +1) — a derivative needs left and right to agree.",
    "feynman_zh": "讲清：为什么“令 h→0”就能从平均速度变瞬时速度？切线斜率为什么等于导数？",
    "feynman_en": "Explain why letting h→0 turns average into instantaneous speed, and why tangent slope equals the derivative.",
    "realWorld": [
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "衍生品定价里，价格对利率的敏感度（久期、Delta）就是导数。",
        "scene_en": "In derivatives, sensitivity of price to rate (duration, Delta) is a derivative.",
        "why_zh": "导数让你知道“变量动一点，结果动多少”。",
        "why_en": "Derivatives tell you 'move the input a bit, how much does output move'.",
        "lens": "finance"
      },
      {
        "industry_zh": "流行病学",
        "industry_en": "Epidemiology",
        "scene_zh": "新增确诊曲线的拐点（二阶导变号）预示疫情由升转降。",
        "scene_en": "The inflection point of new-case curves (2nd derivative changing sign) signals a turn from rising to falling.",
        "why_zh": "一阶导看快慢，二阶导看“快慢本身在怎么变”。",
        "why_en": "1st derivative = speed; 2nd = how that speed itself changes.",
        "lens": "bio"
      }
    ],
    "review_zh": "1 天后解释“导数=切线斜率”；3 天后手算 f(x)=x³ 的导数；7 天后说出两个“不可导”的例子并说明原因。",
    "review_en": "Explain 'derivative = tangent slope' tomorrow; compute f'(x) for x³ in 3 days; name two 'non-differentiable' examples in 7 days.",
    "lenses": [
      "finance",
      "bio"
    ],
    "courseId": "calculus"
  },
  {
    "id": "probability",
    "title_zh": "概率",
    "title_en": "Probability",
    "subjectId": "applied",
    "subject_zh": "应用与计算",
    "subject_en": "Applied & Computational",
    "level": [
      "middle",
      "high",
      "undergrad"
    ],
    "diagram": "probability",
    "core_zh": "概率量化“某件事发生的可能性有多大”，取值在 0（绝不发生）到 1（必然发生）之间。它把“不确定”变成了可以计算、可以比较的数。",
    "core_en": "Probability quantifies how likely an event is, a number from 0 (never) to 1 (certain). It turns 'uncertainty' into something computable and comparable.",
    "pro_zh": "在样本空间 Ω 上，概率 P 是对事件分配的数，满足：P(Ω)=1；对互斥事件可加；且 P(A)≥0。条件概率 P(A|B)=P(A∩B)/P(B)。",
    "pro_en": "On a sample space Ω, a probability P assigns numbers with P(Ω)=1, countable additivity for disjoint events, and P(A)≥0. Conditional: P(A|B)=P(A∩B)/P(B).",
    "analogy_zh": "像一支 lottery 转盘：整个盘是 1，某一块扇区占多少面积，就代表中它奖的概率多大。",
    "analogy_en": "Like a lottery wheel: the whole wheel is 1, and the area of a slice is the probability of that prize.",
    "analogyLimit_zh": "转盘类比会失效：真实概率不必“面积均匀”，且独立事件（两次抽奖互不影响）不是转盘上相邻扇区那种关系。",
    "analogyLimit_en": "The wheel breaks: real probabilities need not be uniformly 'areal', and independent events (two draws not affecting each other) are not adjacent slices.",
    "derivation_zh": "从频率到公理化：先有“重复试验中事件出现的频率趋近某常数”的直觉（大数定律），再由柯尔莫哥洛夫把概率写成满足三条公理的测度，使计算有统一规则。",
    "derivation_en": "From frequency to axiomatics: intuition says the frequency of an event stabilizes (law of large numbers); Kolmogorov then formalized probability as a measure satisfying three axioms, giving unified rules.",
    "examples": [
      {
        "q_zh": "一枚公平硬币连抛两次，至少一次正面的概率？",
        "q_en": "A fair coin tossed twice; probability of at least one head?",
        "a_zh": "总 4 种等可能，仅“反反”无正面，故 1−1/4=3/4。",
        "a_en": "4 equally likely outcomes, only TT has no head, so 1−1/4=3/4."
      },
      {
        "q_zh": "已知下雨概率 30%，带伞条件下下雨概率变为 80%，说明什么？",
        "q_en": "P(rain)=30%, but P(rain|umbrella brought)=80%; what does this show?",
        "a_zh": "说明“带伞”和“下雨”不独立，带伞很可能是看到要下雨才带的（逆因果/条件依赖）。",
        "a_en": "They are not independent; bringing an umbrella likely depends on seeing rain coming (conditional dependence)."
      }
    ],
    "boundary_zh": "反例：赌徒谬误——抛了 5 次正面就以为第 6 次更可能是反面；独立事件概率不“补偿”。",
    "boundary_en": "Counterexample: the gambler's fallacy — after 5 heads, betting tails is wrong; independent events do not 'compensate'.",
    "feynman_zh": "解释“条件概率”和“独立”的区别，并用一个生活例子说明为什么赌徒谬误是错的。",
    "feynman_en": "Explain the difference between conditional probability and independence, and use a life example to show why the gambler's fallacy is wrong.",
    "realWorld": [
      {
        "industry_zh": "保险精算",
        "industry_en": "Actuarial",
        "scene_zh": "用概率模型算“某群体明年理赔的期望”，定保费。",
        "scene_en": "Probability models compute expected claims to price premiums.",
        "why_zh": "大数定律让“不确定”变成可定价的“期望”。",
        "why_en": "The law of large numbers turns uncertainty into a priceable expectation.",
        "lens": "finance"
      },
      {
        "industry_zh": "A/B 测试",
        "industry_en": "A/B Testing",
        "scene_zh": "判断新页面是否真比旧页面好，要看“差异显著”的概率（p 值）。",
        "scene_en": "Deciding if a new page truly beats the old one uses the probability the difference is real (p-value).",
        "why_zh": "不懂条件概率，极易把“随机波动”当成“有效提升”。",
        "why_en": "Without conditional probability you mistake random noise for a real lift.",
        "lens": "datascience"
      }
    ],
    "review_zh": "1 天后解释“概率在 0 到 1 之间”的意义；3 天后做“抽两张牌至少一张红桃”的概率；7 天后讲清赌徒谬误错在哪。",
    "review_en": "Explain 'probability between 0 and 1' tomorrow; compute 'at least one heart in two cards' in 3 days; explain the gambler's fallacy in 7 days.",
    "lenses": [
      "finance",
      "datascience"
    ],
    "courseId": "prob"
  },
  {
    "id": "vector",
    "title_zh": "向量",
    "title_en": "Vector",
    "subjectId": "geometry",
    "subject_zh": "几何与拓扑",
    "subject_en": "Geometry & Topology",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "vector",
    "core_zh": "向量不是一个数，而是“带方向的大小”：既告诉你走了多远，也告诉你朝哪走。它是描述位移、力、速度这类“有方向的量”的语言。",
    "core_en": "A vector is not a single number but a 'magnitude with direction': it tells you how far and which way. It is the language for displacement, force, velocity — quantities that have direction.",
    "pro_zh": "在平面/空间中，向量 v 表示为有序数组 (v₁, v₂, …)，其长度 ‖v‖=√(Σvᵢ²)。运算含加法（首尾相接）与数乘（伸缩方向）。",
    "pro_en": "In space, a vector v is an ordered tuple (v₁, v₂, …) with length ‖v‖=√(Σvᵢ²). Operations: addition (tip-to-tail) and scalar multiplication (stretch/shrink).",
    "analogy_zh": "像手机导航给你的“箭头”：不光说距离 500 米，还指明往东北走——这就是向量，而不是光说“500 米”的标量。",
    "analogy_en": "Like a navigation arrow: it says 500 m AND points northeast — that is a vector, unlike the scalar '500 m' alone.",
    "analogyLimit_zh": "箭头类比会失效：向量与起点无关（自由向量可平移），导航箭头却绑在“你当前位置”；且高维向量没有日常空间直觉。",
    "analogyLimit_en": "The arrow breaks: a vector is independent of its start point (free to translate), while a navigation arrow is pinned to your location; high-dimensional vectors have no everyday spatial intuition.",
    "derivation_zh": "从“有向线段”到“坐标”：在平面取基点，向量由“横移 Δx、纵移 Δy”唯一确定，于是几何的箭头变成代数里的有序对，加减与数乘有了统一算法。",
    "derivation_en": "From 'directed segment' to 'coordinates': fix a base point; a vector is uniquely given by (Δx, Δy), so a geometric arrow becomes an algebraic ordered pair, and add/scale get uniform rules.",
    "examples": [
      {
        "q_zh": "v=(3,4)，求长度与 2v。",
        "q_en": "v=(3,4), find its length and 2v.",
        "a_zh": "‖v‖=√(9+16)=5；2v=(6,8)。",
        "a_en": "‖v‖=√(9+16)=5; 2v=(6,8)."
      },
      {
        "q_zh": "向东走 3、向北走 4，合位移向量？",
        "q_en": "Walk 3 east, 4 north; what is the resultant vector?",
        "a_zh": "合位移 (3,4)，长度 5（勾股定理）。",
        "a_en": "Resultant (3,4), length 5 (Pythagoras)."
      }
    ],
    "boundary_zh": "反例：把向量当普通数直接“比较大小”是错的——向量有方向，除非同向否则不能简单比大小。",
    "boundary_en": "Counterexample: comparing vectors by 'size' like scalars is wrong — direction matters; you cannot simply order them unless collinear.",
    "feynman_zh": "讲清：向量和标量差在哪？为什么“位移”必须用向量而不是一个数？",
    "feynman_en": "Explain how a vector differs from a scalar, and why 'displacement' must be a vector, not a number.",
    "realWorld": [
      {
        "industry_zh": "物理/工程",
        "industry_en": "Physics/Eng",
        "scene_zh": "力、速度、加速度都是向量，合成就用向量加法（如两股拉力合成）。",
        "scene_en": "Force, velocity, acceleration are vectors; combination uses vector addition.",
        "why_zh": "忽略方向会算错合力，这是结构安全的基础。",
        "why_en": "Ignoring direction mis-computes net force — basic to structural safety.",
        "lens": "physics"
      },
      {
        "industry_zh": "计算机图形",
        "industry_en": "Graphics",
        "scene_zh": "3D 模型每个顶点都是向量，移动/旋转物体就是对这些向量做运算。",
        "scene_en": "Every 3D vertex is a vector; moving/rotating an object computes on those vectors.",
        "why_zh": "向量是游戏与特效里“空间”的原子单位。",
        "why_en": "Vectors are the atomic unit of 'space' in games and VFX.",
        "lens": "programming"
      }
    ],
    "review_zh": "1 天后解释“向量 vs 标量”；3 天后算 (1,2)+(3,−1) 与长度；7 天后说明“向量与起点无关”意味着什么。",
    "review_en": "Explain 'vector vs scalar' tomorrow; compute (1,2)+(3,−1) and its length in 3 days; say what 'vector independent of start' means in 7 days.",
    "lenses": [
      "physics",
      "programming"
    ],
    "courseId": "analytic_geom"
  },
  {
    "id": "matrix",
    "title_zh": "矩阵与线性变换",
    "title_en": "Matrix & Linear Transform",
    "subjectId": "algebra",
    "subject_zh": "代数",
    "subject_en": "Algebra",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "matrix",
    "core_zh": "矩阵就是一张“数字表格”，但本质是“对空间的变换规则”：它把整个方格网一起拉伸、旋转、错切。矩阵乘法 = 连续施加两次变换。",
    "core_en": "A matrix is a table of numbers, but essentially a 'rule that transforms space': it stretches, rotates, or shears the whole grid at once. Matrix multiplication = applying two transforms in sequence.",
    "pro_zh": "m×n 矩阵 A 与向量 x 的乘积 Ax 得到新向量；若 A 为方阵，特征向量 v 满足 Av=λv（方向不变、仅被拉长 λ 倍）。",
    "pro_en": "An m×n matrix A times vector x gives a new vector; for a square A, eigenvector v satisfies Av=λv (direction unchanged, only scaled by λ).",
    "analogy_zh": "像给一张方格纸套上“变形玻璃”：横竖线还是直的、还平行，但整张被拉歪了——这就是线性变换；某个方向没被扭、只被拉长，那就是特征向量。",
    "analogy_en": "Like placing 'distortion glass' over grid paper: lines stay straight and parallel but the whole sheet is warped — that is a linear transform; a direction that only gets stretched, not twisted, is an eigenvector.",
    "analogyLimit_zh": "“变形玻璃”类比会失效：真实矩阵可能把面积压缩到 0（奇异矩阵，空间被拍扁），且非线性变换（如透视）线会弯，不在矩阵能力内。",
    "analogyLimit_en": "The glass breaks: a matrix can collapse area to 0 (singular, space flattened), and non-linear transforms (e.g. perspective, lines bend) are beyond matrices.",
    "derivation_zh": "从“方程组”到“变换”：多个线性方程并排写成矩阵，乘法规则被定义为“行点乘列”，恰好等价于先做线性组合再变换；行列式衡量变换后面积/体积的缩放倍数。",
    "derivation_en": "From 'equations' to 'transform': stacking linear equations into a matrix, multiplication (row·column) equals applying combinations then transforming; the determinant measures how much area/volume is scaled.",
    "examples": [
      {
        "q_zh": "用矩阵 [[2,0],[0,1]] 作用方格，会发生什么？",
        "q_en": "What does matrix [[2,0],[0,1]] do to the grid?",
        "a_zh": "x 方向拉长 2 倍、y 不变——横向拉伸。",
        "a_en": "Stretches x by 2, leaves y — a horizontal stretch."
      },
      {
        "q_zh": "旋转 90° 的矩阵是什么？作用在 (1,0) 上？",
        "q_en": "What is the 90° rotation matrix? Applied to (1,0)?",
        "a_zh": "[[0,−1],[1,0]]；作用在 (1,0) 得 (0,1)（转到正 y 轴）。",
        "a_en": "[[0,−1],[1,0]]; on (1,0) gives (0,1) (rotated to +y)."
      }
    ],
    "boundary_zh": "反例：行列式为 0 的矩阵（如 [[1,2],[2,4]]）会把平面拍成一条线，不可逆——提醒“变换可能丢失信息”。",
    "boundary_en": "Counterexample: a zero-determinant matrix (e.g. [[1,2],[2,4]]) flattens the plane to a line, not invertible — transforms can lose information.",
    "feynman_zh": "讲清：为什么“矩阵乘法”不是对应元素相乘？特征向量为什么“方向不变只被拉长”？",
    "feynman_en": "Explain why matrix multiplication is not element-wise, and why an eigenvector 'keeps its direction, only scaled'.",
    "realWorld": [
      {
        "industry_zh": "计算机图形",
        "industry_en": "Graphics",
        "scene_zh": "3D 旋转、缩放、投影全靠矩阵；游戏每帧都在做矩阵乘法。",
        "scene_en": "3D rotate/scale/project all use matrices; every game frame multiplies them.",
        "why_zh": "这是图像与 VR 的底层数学。",
        "why_en": "This is the low-level math of imagery and VR.",
        "lens": "programming"
      },
      {
        "industry_zh": "数据科学",
        "industry_en": "Data Science",
        "scene_zh": "主成分分析(PCA)用特征向量找数据“变化最大的方向”。",
        "scene_en": "PCA uses eigenvectors to find the direction of greatest data variation.",
        "why_zh": "特征向量让“降维”有了几何意义。",
        "why_en": "Eigenvectors give dimensionality reduction a geometric meaning.",
        "lens": "datascience"
      },
      {
        "industry_zh": "Google PageRank",
        "industry_en": "PageRank",
        "scene_zh": "网页重要性用“链接矩阵”的最大特征向量来衡量。",
        "scene_en": "Web importance is the top eigenvector of the 'link matrix'.",
        "why_zh": "搜索引擎排名的核心算法之一。",
        "why_en": "A core algorithm behind search ranking.",
        "lens": "datascience"
      }
    ],
    "review_zh": "1 天后解释“矩阵=空间变换”；3 天后手算两个 2×2 矩阵相乘；7 天后用一个例子说明特征向量“方向不变”。",
    "review_en": "Explain 'matrix = space transform' tomorrow; multiply two 2×2 matrices in 3 days; give an example where an eigenvector 'keeps direction' in 7 days.",
    "lenses": [
      "programming",
      "datascience"
    ],
    "courseId": "linalg"
  },
  {
    "id": "integral",
    "title_zh": "积分",
    "title_en": "Integration",
    "subjectId": "analysis",
    "subject_zh": "分析",
    "subject_en": "Analysis",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "integral",
    "core_zh": "积分是“把无穷多小切片加起来求总量”——几何上是曲线下的面积，物理上是把瞬时量累积成总量（如速度积成路程）。它是导数的逆运算。",
    "core_en": "Integration sums infinitely many tiny slices into a total — geometrically the area under a curve, physically accumulating an instantaneous rate into a total (e.g. velocity into distance). It is the inverse of differentiation.",
    "pro_zh": "定积分 ∫_a^b f(x)dx 表示 f 在 [a,b] 上的累积；若 F'(x)=f(x)，则 ∫_a^b f(x)dx = F(b)−F(a)（微积分基本定理）。",
    "pro_en": "The definite integral ∫_a^b f(x)dx is the accumulated total of f over [a,b]; if F'(x)=f(x), then ∫_a^b f(x)dx = F(b)−F(a) (Fundamental Theorem of Calculus).",
    "analogy_zh": "像数出一整条不规则海岸线下的“沙子总量”：把它切成无数小段，每段近似一个小矩形，再全加起来。段切得越细，总量越准。",
    "analogy_en": "Like totaling the 'sand' under an irregular coastline: slice it into countless tiny pieces, approximate each as a thin rectangle, add them up. Finer slices → more accurate total.",
    "analogyLimit_zh": "“切片相加”会失效：它要求切片无限细且可加，遇到发散积分（如 ∫_1^∞ 1/x dx）总量会爆炸到无穷；且面积可为负（曲线在轴下方）。",
    "analogyLimit_en": "The slice story breaks: it needs infinitely fine, additive slices; divergent integrals (e.g. ∫_1^∞ 1/x dx) blow up to infinity, and area can be negative (curve below axis).",
    "derivation_zh": "从黎曼和到极限：把 [a,b] 切成 n 段，每段取高 f(x_i*)，和为 Σ f(x_i*)Δx；令 n→∞（Δx→0），这个和的极限就是定积分。再用原函数 F 把“极限和”变成 F(b)−F(a)。",
    "derivation_en": "Riemann sum to limit: split [a,b] into n pieces, height f(x_i*), sum Σ f(x_i*)Δx; as n→∞ (Δx→0) the limit is the integral. The antiderivative F turns that limit-sum into F(b)−F(a).",
    "examples": [
      {
        "q_zh": "求 ∫_0^2 2x dx。",
        "q_en": "Compute ∫_0^2 2x dx.",
        "a_zh": "原函数 x²，故 x²|_0^2 = 4−0 = 4（即底 2 高 4 的三角形面积）。",
        "a_en": "Antiderivative x², so x²|_0^2 = 4−0 = 4 (area of a triangle base 2, height 4)."
      },
      {
        "q_zh": "变速运动 v(t)=3t，从 t=0 到 3 走了多远？",
        "q_en": "Velocity v(t)=3t; how far from t=0 to 3?",
        "a_zh": "路程 = ∫_0^3 3t dt = (3/2)t²|_0^3 = 13.5。",
        "a_en": "Distance = ∫_0^3 3t dt = (3/2)t²|_0^3 = 13.5."
      }
    ],
    "boundary_zh": "反例：∫_1^∞ (1/x) dx 发散（总量无穷）；∫_{-1}^1 1/x dx 在 0 处无定义，不能简单首尾相减——提醒“可积性”要先检查。",
    "boundary_en": "Counterexample: ∫_1^∞ (1/x)dx diverges; ∫_{-1}^1 1/x dx is undefined at 0 and not merely F(1)−F(−1) — check integrability first.",
    "feynman_zh": "讲清：为什么“切薄片再相加的极限”就能算面积？为什么积分是导数的逆运算（微积分基本定理在说什么）？",
    "feynman_en": "Explain why 'limit of sliced sums' gives area, and why integration is the inverse of differentiation (what the Fundamental Theorem says).",
    "realWorld": [
      {
        "industry_zh": "物理",
        "industry_en": "Physics",
        "scene_zh": "已知加速度 a(t)，对时间积分得到速度，再积分得到位移。",
        "scene_en": "From acceleration a(t), integrate over time to get velocity, integrate again for displacement.",
        "why_zh": "瞬时量（加速度）累积成总量（位置），积分是唯一正确的累加工具。",
        "why_en": "Turning an instantaneous rate (acceleration) into a total (position) is exactly what integration does.",
        "lens": "physics"
      },
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "连续复利下财富累积、以及期权定价（Black–Scholes 里的积分项）。",
        "scene_en": "Wealth accumulation under continuous compounding, and the integral terms inside option pricing (Black–Scholes).",
        "why_zh": "把“瞬时收益率”积成“一段时期的总收益”，是衍生品估值的地基。",
        "why_en": "Accumulating an instantaneous return into a period total is the bedrock of derivative valuation.",
        "lens": "finance"
      },
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "信号处理里对信号求积分得到“累计量/面积”，如电量从电流积分得到。",
        "scene_en": "Integrating a signal gives its cumulative amount (e.g. charge from current).",
        "why_zh": "传感器给的是瞬时率，工程师用积分还原真实累计量。",
        "why_en": "Sensors give instantaneous rates; engineers use integration to recover true totals.",
        "lens": "engineering"
      }
    ],
    "review_zh": "1 天后解释“积分=求总量/面积”；3 天后手算 ∫_0^1 x² dx；7 天后说出“发散积分”的一个例子并说明为什么无穷。",
    "review_en": "Explain 'integration = total/area' tomorrow; compute ∫_0^1 x² dx in 3 days; give a divergent integral example in 7 days.",
    "lenses": [
      "physics",
      "finance",
      "engineering"
    ],
    "courseId": "calculus"
  },
  {
    "id": "trig",
    "title_zh": "三角函数",
    "title_en": "Trigonometry",
    "subjectId": "geometry",
    "subject_zh": "几何与拓扑",
    "subject_en": "Geometry & Topology",
    "level": [
      "middle",
      "high"
    ],
    "diagram": "trigonometry",
    "core_zh": "三角函数描述“旋转与周期”：在单位圆上，一个角度对应一个点，它的横、纵坐标就是 cos 和 sin。它把“转了多少圈”翻译成“横竖各多少”。",
    "core_en": "Trigonometry describes rotation and periodicity: on the unit circle, an angle picks a point whose x,y coordinates are cos and sin. It translates 'how far you rotated' into 'how far across and up'.",
    "pro_zh": "设角 θ 终边与单位圆交于 (cosθ, sinθ)，则 tanθ=sinθ/cosθ。基本恒等式 sin²θ+cos²θ=1。周期函数满足 f(θ+2π)=f(θ)。",
    "pro_en": "On the unit circle, angle θ meets the circle at (cosθ, sinθ), tanθ=sinθ/cosθ, and sin²θ+cos²θ=1. Periodic: f(θ+2π)=f(θ).",
    "analogy_zh": "像摩天轮：你转到某个角度，座舱在水平方向离中心多远（cos）、竖直方向多高（sin），就由三角函数给出。转一圈又回到原处——这就是“周期”。",
    "analogy_en": "Like a Ferris wheel: at a given angle, how far across (cos) and how high (sin) the cabin is, given by trig. One full turn returns you — that's 'periodicity'.",
    "analogyLimit_zh": "摩天轮类比会失效：真实角度可超过 360°（多圈），三角函数照样定义；且三角不只描述圆，还描述任意周期波（声音、光）。",
    "analogyLimit_en": "The Ferris wheel breaks: angles exceed 360° (many turns) and trig still works; and trig models any periodic wave (sound, light), not just circles.",
    "derivation_zh": "从直角三角形到单位圆：先在直角三角形里定义 对边/斜边=sin、邻边/斜边=cos；再推广到任意角——让角对应单位圆上的点，坐标天然就是 cos、sin，负值角度自然表示反向旋转。",
    "derivation_en": "From right triangles to the unit circle: define sin=opposite/hypotenuse, cos=adjacent/hypotenuse in a right triangle; then generalize any angle by mapping it to a point on the unit circle, whose coordinates are cos, sin, with negative angles as reverse rotation.",
    "examples": [
      {
        "q_zh": "sin(90°)、cos(0°) 各是多少？",
        "q_en": "What are sin(90°) and cos(0°)?",
        "a_zh": "sin(90°)=1（顶点在正上方，纵标 1）；cos(0°)=1（起点在正右方，横标 1）。",
        "a_en": "sin(90°)=1 (top, y=1); cos(0°)=1 (start, x=1)."
      },
      {
        "q_zh": "若 sinθ=3/5 且 θ 在第一象限，cosθ=？",
        "q_en": "If sinθ=3/5 in Q1, what is cosθ?",
        "a_zh": "由 sin²+cos²=1 得 cosθ=4/5。",
        "a_en": "From sin²+cos²=1, cosθ=4/5."
      }
    ],
    "boundary_zh": "反例：cosθ=0 时 tanθ 无定义（分母为 0），对应 90°、270° 处的“竖直渐近线”；提醒分母为零要单独处理。",
    "boundary_en": "Counterexample: tanθ is undefined where cosθ=0 (90°, 270°), the vertical asymptotes — division by zero must be handled separately.",
    "feynman_zh": "讲清：为什么单位圆上的横/纵坐标就是 cos/sin？为什么三角函数是“周期”的？",
    "feynman_en": "Explain why the unit-circle x,y coordinates are cos/sin, and why trig functions are 'periodic'.",
    "realWorld": [
      {
        "industry_zh": "设计",
        "industry_en": "Design",
        "scene_zh": "周期性图案、波纹、对称造型与黄金角分布都靠三角函数生成。",
        "scene_en": "Periodic patterns, ripples, symmetric motifs and golden-angle layouts are generated with trig.",
        "why_zh": "设计师用 sin/cos 控制重复与节奏，做出不杂乱的规律美。",
        "why_en": "Designers use sin/cos to control repetition and rhythm for ordered beauty.",
        "lens": "design"
      },
      {
        "industry_zh": "物理",
        "industry_en": "Physics",
        "scene_zh": "简谐振动、声波光波、交流电压都是正弦/余弦形式。",
        "scene_en": "Simple harmonic motion, sound/light waves, AC voltage are all sine/cosine forms.",
        "why_zh": "会解三角，才能算波长、相位、共振频率。",
        "why_en": "Trig lets you compute wavelength, phase, and resonance.",
        "lens": "physics"
      },
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "2D/3D 旋转、游戏角色转向、动画缓动曲线都用三角函数。",
        "scene_en": "2D/3D rotation, character turning, easing curves all use trig.",
        "why_zh": "图形学里“转一个角度”本质就是乘一个旋转（三角函数）矩阵。",
        "why_en": "In graphics, 'rotate by an angle' is essentially a trig rotation matrix.",
        "lens": "programming"
      }
    ],
    "review_zh": "1 天后解释“单位圆与 cos/sin”；3 天后用 sin²+cos²=1 求 cos（已知 sin）；7 天后说明 tan 在 90° 为何无定义。",
    "review_en": "Explain 'unit circle & cos/sin' tomorrow; use sin²+cos²=1 to find cos given sin in 3 days; explain why tan is undefined at 90° in 7 days.",
    "lenses": [
      "design",
      "physics",
      "programming"
    ],
    "courseId": "analytic_geom"
  },
  {
    "id": "statistics",
    "title_zh": "统计",
    "title_en": "Statistics",
    "subjectId": "applied",
    "subject_zh": "应用与计算",
    "subject_en": "Applied & Computational",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "statistics",
    "core_zh": "统计是从“一堆杂乱数据”里提炼“可信结论”的学问：用均值/方差描述数据长什么样，用概率推断“看到样本，能相信总体怎样”。核心是“用部分猜全体，并知道猜得有多稳”。",
    "core_en": "Statistics extracts trustworthy conclusions from messy data: use mean/variance to describe what data looks like, and probability to infer 'from a sample, what can we believe about the whole'. Core: guess the whole from a part, and know how stable the guess is.",
    "pro_zh": "样本均值 x̄=Σx_i/n；样本方差 s²=Σ(x_i−x̄)²/(n−1)。中心极限定理：样本均值近似正态分布。置信区间给出参数可能落的范围。",
    "pro_en": "Sample mean x̄=Σx_i/n; sample variance s²=Σ(x_i−x̄)²/(n−1). Central Limit Theorem: the sample mean is approx. normal. A confidence interval gives a plausible range for a parameter.",
    "analogy_zh": "像尝一勺汤判断整锅咸淡：一勺（样本）能估出整锅（总体）的味道，但勺子太小或搅匀不够，判断就会飘。",
    "analogy_en": "Like tasting one spoon of soup to judge the whole pot: a spoon (sample) estimates the pot (population), but a tiny or unstirred spoon makes the judgment shaky.",
    "analogyLimit_zh": "“尝汤”会失效：真实数据可能偏态、有异常值（一颗超咸的料），一勺会严重误导；且抽样必须随机，否则偏差系统性存在。",
    "analogyLimit_en": "The soup story breaks: real data can be skewed with outliers (one super-salty chunk) that mislead a spoon; and sampling must be random or bias is systematic.",
    "derivation_zh": "从描述到推断：先算样本均值/方差刻画集中与离散；再由中心极限定理说明“均值分布趋近正态”，于是能用正态分布给总体均值画置信区间——把“不确定性”量化成区间。",
    "derivation_en": "From description to inference: compute sample mean/variance for center and spread; the CLT says the mean's distribution nears normal, so we use the normal to draw a confidence interval for the population mean — quantifying uncertainty as a range.",
    "examples": [
      {
        "q_zh": "数据 2,4,6,8 的均值与样本方差？",
        "q_en": "Mean and sample variance of 2,4,6,8?",
        "a_zh": "均值=5；方差=Σ(x−5)²/3=(9+1+1+9)/3=20/3≈6.67。",
        "a_en": "Mean=5; variance=Σ(x−5)²/3=(9+1+1+9)/3≈6.67."
      },
      {
        "q_zh": "为什么样本方差分母是 n−1 而不是 n？",
        "q_en": "Why is sample variance divided by n−1, not n?",
        "a_zh": "用样本均值估计会“吃掉”一个自由度，n−1 使方差估计无偏（更准）。",
        "a_en": "Using the sample mean 'costs' one degree of freedom; n−1 makes the variance estimate unbiased."
      }
    ],
    "boundary_zh": "反例：用均值描述“收入”会严重失真（少数人极高），此时中位数/分位数更诚实；提醒“平均数”不等于“典型”。",
    "boundary_en": "Counterexample: the mean badly distorts 'income' (a few very high values); median/quantiles are more honest — 'average' ≠ 'typical'.",
    "feynman_zh": "讲清：为什么“样本均值分布趋近正态”（中心极限定理的大意）？为什么收入不能只报平均数？",
    "feynman_en": "Explain why 'the sample mean's distribution nears normal' (gist of CLT), and why income shouldn't be reported as just an average.",
    "realWorld": [
      {
        "industry_zh": "数据科学",
        "industry_en": "Data Science",
        "scene_zh": "A/B 测试用置信区间判断“新方案是否真更好”，而非只看点估计。",
        "scene_en": "A/B tests use confidence intervals to judge 'is the new version truly better', not just point estimates.",
        "why_zh": "不懂区间与显著性，会把随机波动当真实效果。",
        "why_en": "Without intervals and significance, you mistake noise for real effect.",
        "lens": "datascience"
      },
      {
        "industry_zh": "生物",
        "industry_en": "Life & Health",
        "scene_zh": "流行病学用发病率均值与置信区间评估疫情趋势；医学检验看灵敏度/特异度。",
        "scene_en": "Epidemiology uses mean incidence and CIs to assess trends; medical tests use sensitivity/specificity.",
        "why_zh": "把“不确定”量化，才能决定要不要收紧防控。",
        "why_en": "Quantifying uncertainty decides whether to tighten controls.",
        "lens": "bio"
      },
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "波动率（标准差）是风险的核心度量；VaR 用分布尾部估计极端损失。",
        "scene_en": "Volatility (std dev) is core risk; VaR uses distribution tails to estimate extreme loss.",
        "why_zh": "方差/标准差让“风险多大”变成可比较的数字。",
        "why_en": "Variance/std dev turn 'how risky' into a comparable number.",
        "lens": "finance"
      }
    ],
    "review_zh": "1 天后解释“统计=用样本猜总体”；3 天后手算一组数的均值与方差；7 天后解释为何收入要看中位数。",
    "review_en": "Explain 'statistics = guess population from sample' tomorrow; compute mean & variance of a set in 3 days; explain why income needs the median in 7 days.",
    "lenses": [
      "datascience",
      "bio",
      "finance"
    ],
    "courseId": "prob"
  },
  {
    "id": "complex",
    "title_zh": "复数",
    "title_en": "Complex Numbers",
    "subjectId": "algebra",
    "subject_zh": "代数",
    "subject_en": "Algebra",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "complex",
    "core_zh": "复数给实数“补上了一个方向”：在横轴（实部）之外，加一条纵轴（虚部 i，满足 i²=−1）。一个数变成平面上的一个点/向量，旋转和伸缩变得异常简单。",
    "core_en": "Complex numbers add a direction to the reals: besides the horizontal real axis, a vertical imaginary axis with i where i²=−1. A number becomes a point/vector on a plane, making rotation and scaling remarkably simple.",
    "pro_zh": "复数 z=a+bi（a,b 实数）。加减按分量；乘法 (a+bi)(c+di)=(ac−bd)+(ad+bc)i。模 |z|=√(a²+b²)，辐角 arg z 表示方向。乘以 i 等于逆时针转 90°。",
    "pro_en": "Complex z=a+bi (a,b real). Add/subtract by components; multiply (a+bi)(c+di)=(ac−bd)+(ad+bc)i. Modulus |z|=√(a²+b²), argument arg z the direction. Multiplying by i rotates 90° CCW.",
    "analogy_zh": "像在平面上走步：实数只能左右走（横轴），复数还能前后走（纵轴）。两个复数相乘，等于“先伸缩再旋转”——比在一条直线上折腾灵活太多。",
    "analogy_en": "Like walking on a plane: reals only go left/right (x-axis), complexes also go forward/back (y-axis). Multiplying two complexes = 'scale then rotate' — far more flexible than a single line.",
    "analogyLimit_zh": "“平面走步”会失效：复数的“乘”不是普通面积，而是旋转+伸缩的复合；且 i²=−1 在现实三维空间没有对应物，它是代数构造。",
    "analogyLimit_en": "The walk breaks: complex multiplication is rotation+scaling, not ordinary area; and i²=−1 has no 3D-real counterpart — it is an algebraic construction.",
    "derivation_zh": "从“方程 x²=−1 无解”出发：为让它有解，引入新数 i 使 i²=−1，把数扩成 a+bi。几何上，复数平面让“乘 i”=转 90°，于是乘法天然带旋转语义，n 次单位根均匀分布在圆上。",
    "derivation_en": "Start from 'x²=−1 has no real solution': introduce i with i²=−1, extending numbers to a+bi. Geometrically the complex plane makes 'multiply by i' = turn 90°, so multiplication carries rotation; nth roots of unity sit evenly on the circle.",
    "examples": [
      {
        "q_zh": "计算 (1+i)² 与 |1+i|。",
        "q_en": "Compute (1+i)² and |1+i|.",
        "a_zh": "(1+i)²=1+2i+i²=2i；|1+i|=√(1+1)=√2。",
        "a_en": "(1+i)²=1+2i+i²=2i; |1+i|=√2."
      },
      {
        "q_zh": "i³ 等于多少？",
        "q_en": "What is i³?",
        "a_zh": "i³=i²·i=(−1)i=−i（相当于转 270°）。",
        "a_en": "i³=i²·i=−i (a 270° turn)."
      }
    ],
    "boundary_zh": "反例：复数不能像实数那样简单“比大小”（平面没有天然全序）；且复数的“函数”（如 e^{iθ}）会绕圈周期，不能用实数直觉套。",
    "boundary_en": "Counterexample: complexes can't be simply ordered like reals (a plane has no natural total order); and complex functions like e^{iθ} wrap periodically — don't apply real-number intuition.",
    "feynman_zh": "讲清：为什么发明 i（i²=−1）？为什么“乘 i 就是转 90°”？复数乘法为什么同时包含旋转和伸缩？",
    "feynman_en": "Explain why i (i²=−1) was invented, why 'multiply by i = turn 90°', and why complex multiplication combines rotation and scaling.",
    "realWorld": [
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "交流电路用“相量”（复数）表示电压电流，阻抗运算就是复数乘除。",
        "scene_en": "AC circuits use phasors (complex numbers); impedance is complex multiply/divide.",
        "why_zh": "用复数，正弦稳态分析从微分方程变成代数，极省事。",
        "why_en": "Complex numbers turn differential equations of AC steady-state into algebra.",
        "lens": "engineering"
      },
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "图形学旋转、分形（曼德博集）、信号 FFT 都依赖复数。",
        "scene_en": "Graphics rotation, fractals (Mandelbrot), and FFT all rely on complex numbers.",
        "why_zh": "复数让“旋转”变成一次乘法，分形与频域由此可算。",
        "why_en": "Complex numbers make 'rotate' a single multiplication; fractals & frequency domains become computable.",
        "lens": "programming"
      },
      {
        "industry_zh": "物理",
        "industry_en": "Physics",
        "scene_zh": "量子力学波函数、电磁场都用复数表示，相位=核心信息。",
        "scene_en": "Quantum wavefunctions and EM fields use complex numbers; phase is the key information.",
        "why_zh": "复数的“相位”恰好编码了波动的干涉与叠加。",
        "why_en": "The complex 'phase' encodes wave interference and superposition.",
        "lens": "physics"
      }
    ],
    "review_zh": "1 天后解释“复数=平面上的点”；3 天后手算 (2+3i)+(1−i) 与模；7 天后说明“乘 i 转 90°”为什么成立。",
    "review_en": "Explain 'complex = point on a plane' tomorrow; compute (2+3i)+(1−i) and its modulus in 3 days; show why 'multiply by i = turn 90°' in 7 days.",
    "lenses": [
      "engineering",
      "programming",
      "physics"
    ],
    "courseId": "linalg"
  },
  {
    "id": "lineq",
    "title_zh": "线性方程",
    "title_en": "Linear Equation",
    "subjectId": "algebra",
    "subject_zh": "代数",
    "subject_en": "Algebra",
    "level": [
      "middle",
      "high"
    ],
    "diagram": "linearEquation",
    "interactive": {
      "type": "functionPlot",
      "prompt_zh": "拖动红球沿直线 y=2x+1 移动，观察当它落到橙色目标线 y=5 时 x 是多少——那就是方程的解。",
      "prompt_en": "Drag the red dot along y=2x+1; read x when it meets the orange target line y=5 — that is the equation's solution.",
      "params": {
        "expr": "2*x+1",
        "xmin": -1,
        "xmax": 5,
        "target": 5
      }
    },
    "core_zh": "线性方程就是“找出让等式成立的那个未知数”。比如 2x+1=5，你要找一个数 x，代进去两边一样多。它把“未知”变成一个可以一步步逼出来的确定值。",
    "core_en": "A linear equation is 'find the unknown that makes the equality true'. E.g. 2x+1=5 — find x so both sides match. It turns the 'unknown' into a definite value you pin down step by step.",
    "pro_zh": "一元一次方程标准形 ax+b=0（a≠0），解为 x=−b/a。二元一次方程组可用代入法或消元法化为一元一次后求解；解可能是唯一、无解或无穷多解。",
    "pro_en": "A linear equation in one variable has standard form ax+b=0 (a≠0), solved by x=−b/a. A 2-variable system is solved by substitution or elimination; it may have a unique solution, none, or infinitely many.",
    "analogy_zh": "像天平：左边放 2x+1，右边放 5，平衡说明两边相等；要找 x，就两边同减 1、同除以 2，天平始终保持平衡——这就是“同解变形”。",
    "analogy_en": "Like a balance: left pan 2x+1, right pan 5; balance means equal. To find x, subtract 1 then divide by 2 on both sides — balance is preserved. That is 'equivalent transformation'.",
    "analogyLimit_zh": "天平类比会失效：有些方程“无解”（两边永远不等，如 x=x+1，化简出 0=1）或“无穷多解”（恒成立，如 2x=2x）；且方程未必只有一个未知数。",
    "analogyLimit_en": "The scale breaks: some equations have 'no solution' (never equal, e.g. x=x+1 → 0=1) or 'infinitely many' (always true, e.g. 2x=2x); and equations may have more than one unknown.",
    "derivation_zh": "从“保持相等”出发：等式两边同时做同一件事（加/减/乘非零数、或除以非零数），等式仍成立。于是 2x+1=5 → 两边减 1 得 2x=4 → 两边除以 2 得 x=2。这个“同解变形”是解方程的总原则。",
    "derivation_en": "From 'keep equal': do the same thing to both sides (add/subtract, multiply or divide by a nonzero number), equality holds. So 2x+1=5 → subtract 1: 2x=4 → divide by 2: x=2. This 'equivalent transformation' is the master rule for solving equations.",
    "examples": [
      {
        "q_zh": "解方程 3x−2=7。",
        "q_en": "Solve 3x−2=7.",
        "a_zh": "两边加 2 得 3x=9，再除以 3 得 x=3。",
        "a_en": "Add 2: 3x=9; divide by 3: x=3."
      },
      {
        "q_zh": "方程组 {x+y=5, x−y=1}，求 x、y。",
        "q_en": "Solve the system {x+y=5, x−y=1}.",
        "a_zh": "两式相加得 2x=6 → x=3；代回第一式得 y=2。",
        "a_en": "Add the two equations: 2x=6 → x=3; substitute back: y=2."
      }
    ],
    "boundary_zh": "反例：x=x+1 无解（化简出 0=1 矛盾）；2x=2x 有无穷多解（恒成立）。提醒“变形要同解”，除以含 x 的式子可能丢解或增解。",
    "boundary_en": "Counterexample: x=x+1 has no solution (0=1 contradiction); 2x=2x has infinitely many (always true). 'Transformations must preserve solutions'; dividing by an x-containing expression can lose or add solutions.",
    "feynman_zh": "讲清：为什么“两边同除以 2”等式仍然成立？什么是“无解”和“无穷多解”？用生活例子说明。",
    "feynman_en": "Explain why 'divide both sides by 2' keeps the equality; what 'no solution' and 'infinitely many solutions' mean; use a life example.",
    "realWorld": [
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "算“保本点”：收入 = 成本 时刚好不亏，本质就是解一个一次方程。",
        "scene_en": "Break-even: revenue = cost means no loss — essentially solving one linear equation.",
        "why_zh": "会列方程，才能说清“卖多少才回本”。",
        "why_en": "Modeling with equations tells you 'how many to sell to break even'.",
        "lens": "finance"
      },
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "单位换算、配置比例、动画插值里到处是解线性方程。",
        "scene_en": "Unit conversion, config ratios, animation interpolation all solve linear equations.",
        "why_zh": "它是程序里“从条件反推参数”的底层工具。",
        "why_en": "It is the low-level tool for 'infer a parameter from constraints' in code.",
        "lens": "programming"
      },
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "混合配比：用两种浓度配出目标浓度，列方程求各取多少。",
        "scene_en": "Mixing: combine two concentrations to a target; set up an equation for the amounts.",
        "why_zh": "配比、平衡、预算都靠“条件等式”求解。",
        "why_en": "Blending, balancing, and budgeting all rely on constraint equations.",
        "lens": "engineering"
      }
    ],
    "review_zh": "1 天后解释“两边同除以 2 为何等式仍成立”；3 天后手解 4x+3=15；7 天后用代入法解一个二元一次方程组。",
    "review_en": "Explain 'divide both sides by 2 keeps equality' tomorrow; solve 4x+3=15 in 3 days; solve a 2-variable system by substitution in 7 days.",
    "lenses": [
      "finance",
      "programming",
      "engineering"
    ],
    "courseId": "linalg"
  },
  {
    "id": "modarithm",
    "title_zh": "质数与模运算",
    "title_en": "Primes & Modular Arithmetic",
    "subjectId": "number",
    "subject_zh": "数论",
    "subject_en": "Number Theory",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "modCircle",
    "interactive": {
      "type": "modClock",
      "prompt_zh": "拨动红色指针，看它落在 0–11 哪一格——那就是模 12 的余数；超过 12 自动绕回。",
      "prompt_en": "Spin the red hand; the slot 0–11 it points to is the remainder mod 12; past 12 it wraps.",
      "params": {
        "mod": 12
      }
    },
    "core_zh": "模运算把整数“排成一个圈”：除以 m 的余数就是它落在第几格（钟面就是模 12——13 点=1 点）。质数是“只能被 1 和自身整除”的整数，是数论的原子。",
    "core_en": "Modular arithmetic wraps integers into a circle: the remainder mod m is which slot it lands in (a clock is mod 12 — 13:00 = 1:00). Primes are integers divisible only by 1 and themselves — the atoms of number theory.",
    "pro_zh": "同余 a≡b (mod m) 当且仅当 m | (a−b)。素数 p 恰有两个正因子；算术基本定理：每个 >1 整数可唯一分解为素数之积。",
    "pro_en": "a≡b (mod m) iff m divides (a−b). A prime p has exactly two positive divisors; the Fundamental Theorem of Arithmetic: every integer >1 uniquely factors into primes.",
    "analogy_zh": "像钟面：转一圈回到原点，13、25、37… 都落在“1”这一格——它们模 12 同余。",
    "analogy_en": "Like a clock: go full circle and you're back; 13, 25, 37… all land on slot '1' — congruent mod 12.",
    "analogyLimit_zh": "钟面类比只在“整除/周期”上好用；模运算里“除法”不能随意做（只有与 m 互素才能求逆），和实数除法不同。",
    "analogyLimit_en": "The clock works for divisibility/periods; but 'division' mod m is restricted (invertible only when coprime to m), unlike real division.",
    "derivation_zh": "13 mod 12：13−12=1，余数 1。一般 a mod m = a − m·⌊a/m⌋。素数判定：试除到 √n 即可，若都除不尽则为素数。",
    "derivation_en": "13 mod 12: 13−12=1, remainder 1. In general a mod m = a − m·⌊a/m⌋. Primality: trial-divide up to √n; if none divides, n is prime.",
    "examples": [
      {
        "q_zh": "17 mod 5 等于多少？",
        "q_en": "What is 17 mod 5?",
        "a_zh": "17−15=2，所以 17 mod 5 = 2。",
        "a_en": "17−15=2, so 17 mod 5 = 2."
      },
      {
        "q_zh": "判断 29 是否为素数。",
        "q_en": "Is 29 prime?",
        "a_zh": "√29≈5.4，试除 2、3、5 都不整除 → 是素数。",
        "a_en": "√29≈5.4; 2,3,5 none divide → prime."
      }
    ],
    "boundary_zh": "0 和 1 不是素数（须恰有两个正因子）；模 0 无意义；负余数要归到 0..m−1。",
    "boundary_en": "0 and 1 are not prime (need exactly two positive divisors); mod 0 is undefined; negative residues map into 0..m−1.",
    "feynman_zh": "讲清：为什么 13 点和 1 点一样？什么是“模 m 同余”？用密码/时钟举例。",
    "feynman_en": "Explain why 13:00 = 1:00; what 'congruent mod m' means; use a clock or crypto example.",
    "realWorld": [
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "RSA 加密靠“大数模幂”和“模逆”保证安全；哈希常用取模分桶。",
        "scene_en": "RSA security rests on modular exponentiation and modular inverses; hashing buckets by modulo.",
        "why_zh": "不懂模运算，就无法理解现代加密为什么“难破解”。",
        "why_en": "Without modular arithmetic you can't grasp why modern crypto is 'hard to break'.",
        "lens": "programming"
      },
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "通信的 CRC 差错检测是模 2 多项式运算。",
        "scene_en": "CRC error detection is polynomial arithmetic mod 2.",
        "why_zh": "数据在线上传错一位，靠模运算立刻发现。",
        "why_en": "A single flipped bit is caught instantly via modular checks.",
        "lens": "engineering"
      }
    ],
    "lenses": [
      "programming",
      "engineering"
    ],
    "review_zh": "1 天后口述“模 12 同余”是什么意思；3 天后手算 100 mod 7；7 天后解释为什么 RSA 要用素数。",
    "review_en": "Explain 'congruent mod 12' tomorrow; compute 100 mod 7 in 3 days; explain why RSA uses primes in 7 days.",
    "courseId": "elem_nt"
  },
  {
    "id": "sets",
    "title_zh": "集合与运算",
    "title_en": "Sets & Operations",
    "subjectId": "discrete",
    "subject_zh": "离散数学",
    "subject_en": "Discrete",
    "level": [
      "middle",
      "high"
    ],
    "diagram": "venn",
    "interactive": {
      "type": "vennDrag",
      "prompt_zh": "拖动两个圆改变重叠，看 |A∩B| 与 |A∪B| 实时变化，验证 |A∪B|=|A|+|B|−|A∩B|。",
      "prompt_en": "Drag the two circles to change overlap; watch |A∩B| and |A∪B| update and verify |A∪B|=|A|+|B|−|A∩B|.",
      "params": {
        "a": 5,
        "b": 4
      }
    },
    "core_zh": "集合就是“一堆东西的全体”。并集 A∪B（两者都要）、交集 A∩B（公共部分）、补集（不要的部分）。它是离散数学与逻辑的基石。",
    "core_en": "A set is 'a collection of things'. Union A∪B (either), intersection A∩B (common), complement (the rest). It is the bedrock of discrete math and logic.",
    "pro_zh": "集合由元素组成，用 ∈ 表属于。|A∪B| = |A| + |B| − |A∩B|（容斥原理）。空集 ∅ 不含任何元素。",
    "pro_en": "Sets are built from elements (∈). |A∪B| = |A| + |B| − |A∩B| (inclusion–exclusion). ∅ has no elements.",
    "analogy_zh": "像两堆水果：A 堆苹果、B 堆香蕉；A∩B 是“既在 A 又在 B”的（这里没有），A∪B 是全部水果。",
    "analogy_en": "Like two piles of fruit: A apples, B bananas; A∩B is 'in both' (none here), A∪B is all fruit.",
    "analogyLimit_zh": "日常“两堆”是物理分开的；数学集合可重叠、可无限、元素可本身是集合，不能用体积去想。",
    "analogyLimit_en": "Real piles are physically separate; math sets can overlap, be infinite, and contain sets — don't think in physical volume.",
    "derivation_zh": "容斥：数 A∪B 时 A、B 各数一次会重复算交集一次，故减去 |A∩B|。拖动两圆改变重叠，公式始终成立。",
    "derivation_en": "Inclusion–exclusion: counting A then B double-counts the overlap, so subtract |A∩B|. Drag the circles — the formula holds as overlap changes.",
    "examples": [
      {
        "q_zh": "A={1,2,3}, B={3,4}，求 A∪B、A∩B。",
        "q_en": "A={1,2,3}, B={3,4}; find A∪B, A∩B.",
        "a_zh": "A∪B={1,2,3,4}，A∩B={3}。",
        "a_en": "A∪B={1,2,3,4}, A∩B={3}."
      },
      {
        "q_zh": "|A|=5,|B|=4,|A∩B|=2，求 |A∪B|。",
        "q_en": "|A|=5,|B|=4,|A∩B|=2; find |A∪B|.",
        "a_zh": "5+4−2=7。",
        "a_en": "5+4−2=7."
      }
    ],
    "boundary_zh": "反例：A∩A=A（不是空）；∅ 与任何集合交为空；无限集的“大小”不能用普通计数。",
    "boundary_en": "Counterexample: A∩A=A (not empty); ∅ meets anything in ∅; infinite sets' size isn't ordinary counting.",
    "feynman_zh": "讲清：并集和交集的区别？为什么容斥要减去交集？",
    "feynman_en": "Explain union vs intersection; why inclusion–exclusion subtracts the overlap.",
    "realWorld": [
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "数据库的 INNER JOIN=交集、FULL JOIN≈并集；去重就是集合。",
        "scene_en": "DB INNER JOIN = intersection, FULL JOIN ≈ union; deduplication is a set.",
        "why_zh": "几乎所有数据查询底层都是集合运算。",
        "why_en": "Nearly every data query is set algebra underneath.",
        "lens": "programming"
      },
      {
        "industry_zh": "数据科学",
        "industry_en": "Data Science",
        "scene_zh": "用户画像里用集合的交并做人群圈选。",
        "scene_en": "Audience targeting uses set union/intersection.",
        "why_zh": "“既买A又看B的人群”就是交集。",
        "why_en": "'bought A and viewed B' is an intersection.",
        "lens": "datascience"
      }
    ],
    "lenses": [
      "programming",
      "datascience"
    ],
    "review_zh": "1 天后画 Venn 图解释容斥；3 天后用集合写“既会 Python 又会 SQL”的人数；7 天后解释空集。",
    "review_en": "Draw a Venn for inclusion–exclusion tomorrow; count 'knows both Python and SQL' in 3 days; explain the empty set in 7 days.",
    "courseId": "set_graph"
  },
  {
    "id": "proplogic",
    "title_zh": "命题逻辑",
    "title_en": "Propositional Logic",
    "subjectId": "logic",
    "subject_zh": "逻辑与基础",
    "subject_en": "Logic & Foundations",
    "level": [
      "high",
      "undergrad"
    ],
    "diagram": "truthTable",
    "interactive": {
      "type": "truthToggle",
      "prompt_zh": "点击 p、q 开关，看不同连接词下结论的真假（可改下方参数换 AND/OR/IMPLY…）。",
      "prompt_en": "Toggle p, q and see the result under each connective (change params for AND/OR/IMPLY…).",
      "params": {
        "op": "AND"
      }
    },
    "core_zh": "命题逻辑研究“真假”与“连接词”：且(∧)、或(∨)、非(¬)、推出(→)。它是所有严谨推理与计算机电路的语法底层。",
    "core_en": "Propositional logic studies 'truth' and connectives: and(∧), or(∨), not(¬), implies(→). It is the syntactic bedrock of rigorous reasoning and computer circuits.",
    "pro_zh": "命题非真即假。p→q 仅在 p 真 q 假时为假（前件真、后件假才假）。真值表枚举所有赋值。",
    "pro_en": "A proposition is true or false. p→q is false only when p true, q false. Truth tables enumerate all assignments.",
    "analogy_zh": "像电路开关：两个开关串联=“且”（都通才亮），并联=“或”（通一个就亮）。",
    "analogy_en": "Like circuit switches: two in series = 'and' (both on to light), in parallel = 'or' (any on lights).",
    "analogyLimit_zh": "电路“或”是包容或（两者都通也亮）；日常“或”有时是“二选一”（异或），要分清。",
    "analogyLimit_en": "Circuit 'or' is inclusive (both on still lights); everyday 'or' is sometimes exclusive (XOR) — keep them distinct.",
    "derivation_zh": "真值表：p,q 各 T/F，共 4 行。p∧q 仅 T,T 为 T；p→q 在 p 为假时全为 T（前件假则蕴含“空真”）。点击开关即可验证。",
    "derivation_en": "Truth table: p,q each T/F → 4 rows. p∧q true only at T,T; p→q true whenever p is F (vacuous truth). Toggle to verify.",
    "examples": [
      {
        "q_zh": "p=“下雨”，q=“地湿”，p→q 何时为假？",
        "q_en": "p='rains', q='ground wet'; when is p→q false?",
        "a_zh": "下雨但地没湿（被遮住）——p 真 q 假，才假。",
        "a_en": "Rains but ground not wet — p true, q false, the only false case."
      },
      {
        "q_zh": "(p∧q)∨¬q 在 p=T,q=F 时值？",
        "q_en": "Value of (p∧q)∨¬q when p=T,q=F?",
        "a_zh": "p∧q=F，¬q=T，故 F∨T = T。",
        "a_en": "p∧q=F, ¬q=T, so F∨T = T."
      }
    ],
    "boundary_zh": "反例：p→q 不等价于 q→p（顺序重要）；“p 或 q”在两者皆真时仍为真（包容或）。",
    "boundary_en": "Counterexample: p→q ≠ q→p (order matters); 'p or q' is still true when both hold (inclusive or).",
    "feynman_zh": "讲清：为什么“前件假时蕴含为真”？用生活句子举例。",
    "feynman_en": "Explain why 'false implies anything' is true; use a life sentence.",
    "realWorld": [
      {
        "industry_zh": "编程",
        "industry_en": "Programming",
        "scene_zh": "if/else、布尔表达式、SQL WHERE 全是命题逻辑；短路求值对应蕴含。",
        "scene_en": "if/else, Boolean expressions, SQL WHERE are all propositional logic; short-circuit eval matches implication.",
        "why_zh": "写对条件，程序才不崩。",
        "why_en": "Correct conditions keep programs from breaking.",
        "lens": "programming"
      },
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "数字电路与控制器用与/或/非门实现所有逻辑。",
        "scene_en": "Digital circuits and controllers realize all logic with AND/OR/NOT gates.",
        "why_zh": "CPU 亿万个晶体管，本质就是命题逻辑。",
        "why_en": "A CPU's billions of transistors are, at heart, propositional logic.",
        "lens": "engineering"
      }
    ],
    "lenses": [
      "programming",
      "engineering"
    ],
    "review_zh": "1 天后背出 p→q 的真值表；3 天后化简 (p∧q)∨¬q；7 天后解释“蕴含空真”。",
    "review_en": "Recite p→q truth table tomorrow; simplify (p∧q)∨¬q in 3 days; explain 'vacuous truth' in 7 days.",
    "courseId": "mathlogic"
  },
  {
    "id": "eigen",
    "title_zh": "特征值与特征向量",
    "title_en": "Eigenvalues & Eigenvectors",
    "subjectId": "algebra",
    "subject_zh": "代数",
    "subject_en": "Algebra",
    "level": [
      "undergrad",
      "grad"
    ],
    "diagram": "eigenvector",
    "interactive": {
      "type": "eigenDrag",
      "prompt_zh": "拖动蓝色向量（红为其像），当它落进浅红虚线（特征方向）时，方向不再变、只被拉长——那条直线就是特征向量方向。",
      "prompt_en": "Drag the blue vector (red is its image); when it lands on a dashed line, direction stays fixed and only length changes — that line is an eigen-direction.",
      "params": {
        "a": 2,
        "b": 0,
        "c": 0,
        "d": 0.5
      }
    },
    "core_zh": "特征向量是“被线性变换作用后方向不变、只被拉长/压扁”的特殊向量；那个倍数就是特征值 λ。它是理解矩阵“内在方向”的钥匙。",
    "core_en": "An eigenvector is a vector whose direction is unchanged by a linear transformation — only stretched/shrunk by λ, the eigenvalue. It reveals a matrix's intrinsic directions.",
    "pro_zh": "对矩阵 A，若存在 v≠0 使 A v = λ v，则 v 是特征向量、λ 是特征值。特征方程 det(A−λI)=0 给出所有 λ。",
    "pro_en": "For matrix A, if A v = λ v for some v≠0, v is an eigenvector and λ its eigenvalue. det(A−λI)=0 yields all λ.",
    "analogy_zh": "像用一面“歪镜子”照筷子：大多数被照歪，但有一两根正好沿镜面主轴——照完只变长变短、方向没变，那根就是特征向量。",
    "analogy_en": "Like a warped mirror on a stick: most sticks tilt, but one lies along the mirror's axis — it only changes length, not direction. That stick is an eigenvector.",
    "analogyLimit_zh": "不是所有矩阵都有“实数”特征方向（旋转矩阵的特征值是复数）；且特征向量只定义方向，长度任意。",
    "analogyLimit_en": "Not every matrix has real eigen-directions (a rotation's eigenvalues are complex); eigenvectors define direction only, length is free.",
    "derivation_zh": "A−λI 把 v 映射到自身方向需行列式为 0（否则可逆、只能得零向量）。解 det(A−λI)=0 得 λ，再解 (A−λI)v=0 得 v。拖动向量贴近浅红虚线即可“看见”方向不变。",
    "derivation_en": "det(A−λI)=0 is required so (A−λI) is singular (else only v=0). Solve for λ, then (A−λI)v=0 for v. Drag the vector onto a dashed line to 'see' fixed direction.",
    "examples": [
      {
        "q_zh": "A=diag(2,0.5)，求特征值与特征向量。",
        "q_en": "A=diag(2,0.5); find eigenvalues and eigenvectors.",
        "a_zh": "λ=2 对应 x 轴方向，λ=0.5 对应 y 轴方向。",
        "a_en": "λ=2 along x-axis, λ=0.5 along y-axis."
      },
      {
        "q_zh": "为何 A v=λ v 中 v 不能是零向量？",
        "q_en": "Why can't v be the zero vector in A v=λ v?",
        "a_zh": "零向量对任意 λ 都满足，失去“方向”意义，故要求 v≠0。",
        "a_en": "Zero works for any λ, loses 'direction' meaning, so v≠0 required."
      }
    ],
    "boundary_zh": "反例：纯旋转矩阵无实特征值（λ 为复数）；重复特征值可能只有 1 个独立方向（亏损矩阵）。",
    "boundary_en": "Counterexample: a pure rotation has no real eigenvalues (complex λ); repeated eigenvalues may yield only one independent direction (defective matrix).",
    "feynman_zh": "讲清：特征向量为什么“方向不变”？特征值的正负/大小各意味着什么？",
    "feynman_en": "Explain why an eigenvector keeps its direction; what positive/negative/large λ mean.",
    "realWorld": [
      {
        "industry_zh": "数据科学",
        "industry_en": "Data Science",
        "scene_zh": "PCA 主成分就是数据协方差矩阵的特征向量，用于降维。",
        "scene_en": "PCA principal components are eigenvectors of the covariance matrix — used for dimensionality reduction.",
        "why_zh": "把高维数据压到少数“主方向”上而不丢信息。",
        "why_en": "Compress high-dimensional data onto a few 'main directions' without losing info.",
        "lens": "datascience"
      },
      {
        "industry_zh": "物理",
        "industry_en": "Physics",
        "scene_zh": "振动系统的固有模态是刚度/质量矩阵的特征向量。",
        "scene_en": "Vibration modes of a system are eigenvectors of stiffness/mass matrices.",
        "why_zh": "桥梁、琴弦“怎么晃”由特征方向决定。",
        "why_en": "How a bridge or string oscillates is set by eigen-directions.",
        "lens": "physics"
      },
      {
        "industry_zh": "工程",
        "industry_en": "Engineering",
        "scene_zh": "稳定性分析里特征值实部符号决定系统是否发散。",
        "scene_en": "In stability analysis, the sign of an eigenvalue's real part decides if a system diverges.",
        "why_zh": "控制飞机/电网别“跑飞”靠它。",
        "why_en": "Keeping planes/power grids from 'running away' relies on it.",
        "lens": "engineering"
      }
    ],
    "lenses": [
      "datascience",
      "physics",
      "engineering"
    ],
    "review_zh": "1 天后口述 A v=λ v 的含义；3 天后手算 2×2 对角阵的特征值；7 天后解释 PCA 为什么用特征向量。",
    "review_en": "Explain A v=λ v tomorrow; compute eigenvalues of a 2×2 diagonal in 3 days; explain why PCA uses eigenvectors in 7 days.",
    "courseId": "linalg"
  },
  {
    "id": "measure",
    "title_zh": "测度论",
    "title_en": "Measure Theory",
    "subjectId": "analysis",
    "subject_zh": "分析",
    "subject_en": "Analysis",
    "level": [
      "grad",
      "phd"
    ],
    "diagram": "measureBar",
    "interactive": {
      "type": "measureLine",
      "prompt_zh": "拖动两条区间的端点，看各自长度与并集测度；不重叠时两长相加（可加性）。",
      "prompt_en": "Drag interval endpoints; see each length and the union measure; when disjoint the lengths add (additivity).",
      "params": {}
    },
    "core_zh": "测度给“集合”一个广义的“大小/长度/面积/体积”。区间 [a,b] 的测度就是 b−a。它让“无穷大”和“概率”能被严谨计量。",
    "core_en": "A measure assigns a generalized 'size/length/area/volume' to sets. Interval [a,b] has measure b−a. It lets 'infinity' and 'probability' be counted rigorously.",
    "pro_zh": "测度 μ 满足非负、μ(∅)=0、可加性（互不相交集合的并，测度=各测度之和）。勒贝格测度把长度推广到复杂集合。",
    "pro_en": "A measure μ is non-negative, μ(∅)=0, and additive (disjoint union's measure = sum). Lebesgue measure extends length to complicated sets.",
    "analogy_zh": "像用尺量线段：区间越长“测度”越大；两段不重叠的线段，总长=两段之和（可加性）。",
    "analogy_en": "Like measuring segments with a ruler: longer interval → larger measure; two disjoint segments' total = sum (additivity).",
    "analogyLimit_zh": "日常“尺”只能量规则形状；测度能处理极不规则甚至“稠密”的集合，且单点测度=0（和直觉不同）。",
    "analogyLimit_en": "A ruler measures regular shapes; measure handles wildly irregular or dense sets, and a single point has measure 0 (unlike gut intuition).",
    "derivation_zh": "区间测度定义为右端减左端：μ([a,b])=b−a。可加性：若两区间不交，μ(并集)=μ 各自之和。拖动端点改长度，总和实时验证可加性。",
    "derivation_en": "Interval measure = right minus left: μ([a,b])=b−a. Additivity: disjoint intervals, μ(union)=sum. Drag endpoints — the total verifies additivity live.",
    "examples": [
      {
        "q_zh": "μ([1,4]) 与 μ([5,8]) 各多少？并集测度？",
        "q_en": "μ([1,4]) and μ([5,8])? measure of the union?",
        "a_zh": "各 3，不交，并集测度=6。",
        "a_en": "Each 3, disjoint, union measure = 6."
      },
      {
        "q_zh": "单点 {2} 的测度是多少？",
        "q_en": "Measure of the single point {2}?",
        "a_zh": "0（长度为 0 的区间极限）。",
        "a_en": "0 (limit of a zero-length interval)."
      }
    ],
    "boundary_zh": "反例：两段重叠时并集测度 < 两长之和（要扣重叠）；不可测集（如维塔利集）存在但超出初学范围。",
    "boundary_en": "Counterexample: overlapping intervals → union measure < sum (subtract overlap); non-measurable sets exist but are beyond basics.",
    "feynman_zh": "讲清：为什么单点长度为 0？可加性对概率有什么意义？",
    "feynman_en": "Explain why a point has length 0; what additivity means for probability.",
    "realWorld": [
      {
        "industry_zh": "金融",
        "industry_en": "Finance",
        "scene_zh": "风险价值(VaR)等用概率测度给“亏损超某值”定价。",
        "scene_en": "Value-at-Risk prices 'loss exceeds a threshold' via a probability measure.",
        "why_zh": "银行要算“最坏情况有多大概率”。",
        "why_en": "Banks must ask 'how likely is the worst case'.",
        "lens": "finance"
      },
      {
        "industry_zh": "生命数学",
        "industry_en": "Life & Health",
        "scene_zh": "流行病学用测度定义“感染人群集合”的概率大小。",
        "scene_en": "Epidemiology defines the probability of an 'infected-population set' via measure.",
        "why_zh": "R0、“染病概率”本质是测度。",
        "why_en": "R0 and 'infection probability' are measures at heart.",
        "lens": "bio"
      },
      {
        "industry_zh": "数据科学",
        "industry_en": "Data Science",
        "scene_zh": "概率空间本质是“样本空间的测度”，机器学习靠它算似然。",
        "scene_en": "A probability space is essentially a measure on the sample space; ML computes likelihood via it.",
        "why_zh": "模型“有多可能”由测度回答。",
        "why_en": "How 'likely' a model is is answered by measure.",
        "lens": "datascience"
      }
    ],
    "lenses": [
      "finance",
      "bio",
      "datascience"
    ],
    "review_zh": "1 天后口述“测度=广义长度”；3 天后算两不交区间的并测度；7 天后解释为什么概率建立在测度上。",
    "review_en": "Explain 'measure = generalized length' tomorrow; compute union measure of two disjoint intervals in 3 days; explain why probability rests on measure in 7 days.",
    "courseId": "realana"
  }
];
})();
