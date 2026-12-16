/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "vec_space",
  "title_zh": "向量空间",
  "title_en": "Vector Space",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "向量空间是一组“可以相加、可以数乘”的对象（叫向量），并且加与数乘之后还待在空间里、满足一套自然规则（交换律、结合律、零向量、负向量等）。它把“几何箭头”抽象成“任意满足这些规则的集合”。",
  "core_en": "A vector space is a set of objects (vectors) you can add and scale by numbers, where the results stay in the set and obey natural rules (commutativity, associativity, zero vector, negatives…). It abstracts 'geometric arrows' into 'any set obeying these rules'.",
  "pro_zh": "域 F 上的向量空间 V 是一个集合，配两种运算：加法 V×V→V 与数乘 F×V→V，满足八条公理（封闭性、结合律、交换律、零元、负元、单位元、分配律两条）。例：ℝⁿ、多项式集合、函数空间都是向量空间。",
  "pro_en": "A vector space V over a field F has addition and scalar multiplication satisfying eight axioms (closure, associativity, commutativity, zero, negatives, unit, two distributive laws). Examples: ℝⁿ, polynomials, function spaces.",
  "analogy_zh": "像一盒乐高：每块（向量）都能和另一块拼（相加），也能整体放大缩小（数乘）；拼完或缩放完，结果还是这盒里的合法积木，不会跑出盒子。",
  "analogy_en": "Like a box of LEGO: any two bricks (vectors) can be joined (added), and any brick can be scaled; the result is still a valid brick in the box.",
  "analogyLimit_zh": "乐高类比会失效：向量空间里的“相加/数乘”是抽象的代数规则，不是物理拼接；而且 ℝⁿ 之外的向量空间（如函数空间）根本不是“块”，没法想象成积木。",
  "analogyLimit_en": "The LEGO analogy breaks: vector addition/scaling are abstract algebraic rules, not physical joining; and spaces like function spaces aren't 'bricks' at all.",
  "derivation_zh": "从 ℝ² 的箭头出发：箭头可加（首尾相接）、可数乘（拉长/反向）。把这些性质抽成公理，就得到一般向量空间——于是“向量”不再只是箭头，任何满足规则的集合都算。",
  "derivation_en": "Start from arrows in ℝ²: add by tip-to-tail, scale by stretching/reversing. Abstract those properties into axioms and you get a general vector space — 'vector' is no longer just an arrow.",
  "examples": [
    {
      "q_zh": "判断 ℝ² 中“向量加法”是否满足交换律：u+v = v+u？",
      "q_en": "Does vector addition in ℝ² commute: u+v = v+u?",
      "a_zh": "满足。按分量相加，实数加法交换，故 (u₁+v₁,u₂+v₂)=(v₁+u₁,v₂+u₂)。",
      "a_en": "Yes. Componentwise addition uses commutative real addition."
    },
    {
      "q_zh": "所有次数为 2 的多项式集合，对加法和数乘是否构成向量空间？",
      "q_en": "Is the set of degree-2 polynomials a vector space under + and scalar ×?",
      "a_zh": "不构成：两个二次多项式相加可能次数降到 1（如 x² + (−x²+1) = 1），违反封闭性。",
      "a_en": "No: two degree-2 polynomials can sum to degree 1, violating closure."
    }
  ],
  "boundary_zh": "反例：仅含零向量的集合是空间（平凡空间）；但“正整数集合”对减法不封闭，不是空间。封闭性是底线。",
  "boundary_en": "Counterexample: the empty-like set {0} is a space, but positive integers fail closure under subtraction, so not a space.",
  "feynman_zh": "用自己的话说：为什么“封闭性 + 八条公理”就足以定义向量空间？举一个不是箭头的向量空间例子。",
  "feynman_en": "Explain why 'closure + eight axioms' suffice to define a vector space; give one example of a vector space that is not made of arrows.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "图形学里顶点就是向量，变换（平移/旋转）就是对向量空间做运算。",
      "scene_en": "In graphics, vertices are vectors; transforms (translate/rotate) are operations on a vector space.",
      "why_zh": "理解向量空间，才懂 3D 引擎为什么能把旋转/缩放写成矩阵乘法。",
      "why_en": "Understanding vector spaces explains why 3D engines express rotation/scaling as matrix multiplication.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "力、速度、位移都是向量，可加可分解。",
      "scene_en": "Force, velocity, displacement are vectors — addable and decomposable.",
      "why_zh": "合力 = 分力相加，正是向量空间加法。",
      "why_en": "Net force = sum of components is exactly vector-space addition.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述“向量空间八公理”中你最易忘的两条；3 天后举一个非 ℝⁿ 的向量空间；7 天后说明为什么封闭性重要。",
  "review_en": "Re-state the two axioms you forget most in 1 day; give a non-ℝⁿ vector space in 3 days; explain why closure matters in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动红色向量，看它的分量、模长与夹角——这就是向量空间里的一个“向量”。",
    "prompt_en": "Drag the red vector; watch its components, magnitude and angle — one 'vector' in the space.",
    "params": {
      "showProj": true
    }
  }
},
{
  "id": "linear_comb",
  "title_zh": "线性组合与张成",
  "title_en": "Linear Combination & Span",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "用一组向量做“数乘后相加”，得到的任何结果都叫它们的线性组合；所有这些组合构成的集合，叫这组向量的张成空间（span）。张成空间 = “这组向量能走到的全部地方”。",
  "core_en": "Take some vectors, scale each and add — any result is a linear combination. The set of all such combinations is their span. The span = 'everywhere this set of vectors can reach'.",
  "pro_zh": "给定向量 v₁,…,vₖ，其线性组合是 Σαᵢvᵢ（αᵢ 为标量）。张成空间 span{v₁,…,vₖ} = {Σαᵢvᵢ : αᵢ∈F}，它本身也是一个向量空间。",
  "pro_en": "Linear combination: Σαᵢvᵢ. Span{v₁,…,vₖ} = {Σαᵢvᵢ} — itself a vector subspace.",
  "analogy_zh": "像用几种基础颜料调色：每种颜料是一个向量，调色的比例就是系数，你能调出的所有颜色就是“张成空间”。",
  "analogy_en": "Like mixing base paints: each paint is a vector, the mixing ratio is the coefficient, and all colors you can make is the 'span'.",
  "analogyLimit_zh": "调色类比失效：颜色混合往往是减法/非线性（颜料越混越暗），而线性组合是纯加法缩放，永不“超出”子空间。",
  "analogyLimit_en": "The paint analogy breaks: mixing is often subtractive/nonlinear (darker), while a linear combination never leaves the subspace.",
  "derivation_zh": "从两个不共线向量 u,v 出发：αu+βv 在平面上铺满整张平面（span = 整个 ℝ²）；若一个向量是另一个的倍数，则 span 只是一条直线。所以张成空间的大小取决于这些向量“是否真的朝不同方向”。",
  "derivation_en": "From two non-collinear u,v: αu+βv fills the whole plane (span = ℝ²); if one is a multiple of the other, span is just a line. Span size depends on whether vectors 'point in genuinely different directions'.",
  "examples": [
    {
      "q_zh": "在 ℝ² 中，span{(1,0),(0,1)} 是什么？",
      "q_en": "In ℝ², what is span{(1,0),(0,1)}?",
      "a_zh": "是整个 ℝ²：任意 (x,y)=x(1,0)+y(0,1)。",
      "a_en": "All of ℝ²: any (x,y)=x(1,0)+y(0,1)."
    },
    {
      "q_zh": "span{(2,4)} 是什么？",
      "q_en": "What is span{(2,4)}?",
      "a_zh": "过原点、方向为 (2,4) 的一条直线（所有 (2t,4t)）。",
      "a_en": "A line through origin along (2,4): all (2t,4t)."
    }
  ],
  "boundary_zh": "反例：若向量组包含零向量，它不增加张成范围；张成空间永远包含原点（因为系数全 0 给出零向量）。",
  "boundary_en": "Counterexample: adding the zero vector doesn't enlarge the span; a span always contains the origin (all-zero coefficients give 0).",
  "feynman_zh": "用自己的话讲：为什么“两个不共线向量能张成整个平面”？如果两个向量共线会怎样？",
  "feynman_en": "Explain why 'two non-collinear vectors span the whole plane'; what happens if they are collinear?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "PCA 就是把数据投影到少数“主方向”张成的子空间上降维。",
      "scene_en": "PCA projects data onto a subspace spanned by a few 'principal directions' to reduce dimension.",
      "why_zh": "张成空间 = 数据能被这些方向“线性表示”的全部可能，是降维的数学地基。",
      "why_en": "Span = all points representable by those directions; the math foundation of dimension reduction.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构模态、振动振型就是一组基向量张成的空间。",
      "scene_en": "Structural modes / vibration shapes live in a space spanned by basis vectors.",
      "why_zh": "任何复杂振动都能写成这些振型的线性组合。",
      "why_en": "Any complex vibration is a linear combination of these modes.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后用一句话说清 span 是什么；3 天后画图说明“共线向量张成直线”；7 天后联系 PCA 讲张成空间。",
  "review_en": "State what a span is in one sentence tomorrow; sketch 'collinear vectors span a line' in 3 days; link span to PCA in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ],
  "interactive": {
    "type": "vecSum",
    "prompt_zh": "拖动蓝、绿两个向量，看红色“和向量”如何用平行四边形法则生成——这就是线性组合里 α=β=1 的特例。",
    "prompt_en": "Drag the blue & green vectors; watch the red sum via the parallelogram law — a linear combination with α=β=1.",
    "params": {}
  }
},
{
  "id": "lin_indep",
  "title_zh": "线性相关与无关",
  "title_en": "Linear (In)dependence",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "一组向量如果“谁也少不了”——没有任何一个能被其余的线性组合表示——就叫线性无关；反之，只要有一个能被其余表示（即存在非零系数使 Σαᵢvᵢ=0），就叫线性相关。相关 = 有冗余。",
  "core_en": "A set is linearly independent if no vector is redundant — none can be written as a combination of the others. If some nonzero coefficients make Σαᵢvᵢ=0, they are dependent. Dependent = redundant.",
  "pro_zh": "向量 v₁,…,vₖ 线性相关 ⇔ 存在不全为 0 的标量 αᵢ 使 Σαᵢvᵢ=0；否则线性无关。等价于齐次方程只有零解。",
  "pro_en": "v₁,…,vₖ are dependent ⇔ ∃ not-all-zero αᵢ with Σαᵢvᵢ=0; else independent. Equivalent to the homogeneous equation having only the zero solution.",
  "analogy_zh": "像做菜配方：如果“盐+糖”已经能调出某味，再加“鸡精”就冗余（相关）；若每种调料都带来独有味道，则无关。",
  "analogy_en": "Like a recipe: if 'salt+sugar' already makes a taste, adding 'MSG' is redundant (dependent); if each brings a unique flavor, they're independent.",
  "analogyLimit_zh": "配方类比失效：调料味道是主观叠加、非线性，而线性相关性是精确的代数“是否被表示”，与口味无关。",
  "analogyLimit_en": "The recipe analogy breaks: flavors are subjective/nonlinear, while (in)dependence is exact algebra about 'is it representable'.",
  "derivation_zh": "从方程 Σαᵢvᵢ=0 看：若有非零解，说明某个向量可移到等号另一边被其余表示 → 相关；若只有 αᵢ≡0，说明谁也替代不了谁 → 无关。所以“无关”等价于“零组合唯一”。",
  "derivation_en": "From Σαᵢvᵢ=0: a nonzero solution means one vector moves to the other side and is represented by the rest → dependent; only the zero solution → independent. So 'independent' = 'zero combination is unique'.",
  "examples": [
    {
      "q_zh": "{(1,0),(0,1),(1,1)} 在 ℝ² 中是否线性无关？",
      "q_en": "Are {(1,0),(0,1),(1,1)} linearly independent in ℝ²?",
      "a_zh": "相关。因为 (1,1)=(1,0)+(0,1)，第三个被前两个表示。",
      "a_en": "Dependent: (1,1)=(1,0)+(0,1)."
    },
    {
      "q_zh": "{(1,0,0),(0,1,0),(0,0,1)} 在 ℝ³ 中呢？",
      "q_en": "How about {(1,0,0),(0,1,0),(0,0,1)} in ℝ³?",
      "a_zh": "无关。只有全零系数能使和为零向量。",
      "a_en": "Independent: only all-zero coefficients give the zero sum."
    }
  ],
  "boundary_zh": "反例：含零向量的任何组必相关；两个向量相关 ⇔ 共线；三个向量相关 ⇔ 共面。",
  "boundary_en": "Counterexample: any set containing the zero vector is dependent; two vectors dependent ⇔ collinear; three ⇔ coplanar.",
  "feynman_zh": "用自己的话说：为什么“ℝ³ 里任意 4 个向量一定线性相关”？",
  "feynman_en": "Explain why 'any 4 vectors in ℝ³ must be linearly dependent'.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征冗余（强相关特征）会降低模型稳定性，类似线性相关。",
      "scene_en": "Redundant (highly correlated) features destabilize models — akin to linear dependence.",
      "why_zh": "去掉冗余特征 = 保留线性无关的一组，模型更稳。",
      "why_en": "Dropping redundant features keeps an independent set; models get stabler.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "着色器里用一组基向量表示方向，避免冗余。",
      "scene_en": "Shaders represent directions with a basis, avoiding redundancy.",
      "why_zh": "线性无关的基让坐标表示唯一，不会歧义。",
      "why_en": "An independent basis makes coordinate representation unique, no ambiguity.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述“相关/无关的判定方程”；3 天后证明 ℝⁿ 中最多 n 个无关向量；7 天后联系特征冗余。",
  "review_en": "Re-state the dependence test tomorrow; prove at most n independent vectors in ℝⁿ in 3 days; link to feature redundancy in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "basis_dim",
  "title_zh": "基与维数",
  "title_en": "Basis & Dimension",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "一组“线性无关、且能张成整个空间”的向量，就叫这个空间的一组基。基是空间里最精简又不丢信息的“坐标系骨架”。维数 = 任意一组基里向量的个数（所有基大小相同）。",
  "core_en": "A basis is a set of vectors that is linearly independent AND spans the whole space — the minimal non-redundant coordinate skeleton. Dimension = the number of vectors in any basis (all bases have the same size).",
  "pro_zh": "B 是 V 的基 ⇔ B 线性无关且 span(B)=V。维数 dim(V) = |B|。标准基 e₁,…,eₙ 是 ℝⁿ 最常用的一组基。",
  "pro_en": "B is a basis of V ⇔ B independent and span(B)=V. dim(V)=|B|. The standard basis e₁,…,eₙ is the usual basis of ℝⁿ.",
  "analogy_zh": "像一栋楼的设计骨架：用最少几根主梁（基）就能确定整栋楼的形状（空间）；主梁数 = 维数（楼层自由度）。",
  "analogy_en": "Like a building's skeleton: the fewest main beams (basis) determine the whole shape (space); the beam count = dimension.",
  "analogyLimit_zh": "骨架类比失效：基不是唯一的一组（楼可以换一套等价骨架），而且“线性无关”是代数精确概念，不是结构强度。",
  "analogyLimit_en": "The skeleton analogy breaks: a basis is not unique (another equivalent skeleton works), and independence is exact algebra, not structural strength.",
  "derivation_zh": "从张成集出发：若它相关，就删掉可被表示的多余向量，张成范围不变；反复删到无关为止，得到基。于是“基=极小的张成集=极大的无关集”。",
  "derivation_en": "From a spanning set: if dependent, drop a redundant vector (span unchanged); repeat until independent — you get a basis. So 'basis = minimal spanning set = maximal independent set'.",
  "examples": [
    {
      "q_zh": "ℝ³ 的标准基是什么？维数是多少？",
      "q_en": "What is the standard basis of ℝ³? Its dimension?",
      "a_zh": "{(1,0,0),(0,1,0),(0,0,1)}，维数 3。",
      "a_en": "{(1,0,0),(0,1,0),(0,0,1)}, dimension 3."
    },
    {
      "q_zh": "{(1,1),(1,−1)} 是 ℝ² 的基吗？",
      "q_en": "Is {(1,1),(1,−1)} a basis of ℝ²?",
      "a_zh": "是。两向量无关且张成 ℝ²。",
      "a_en": "Yes: two independent vectors spanning ℝ²."
    }
  ],
  "boundary_zh": "反例：{(1,0),(2,0)} 无关吗？不——共线，相关，不是基。基必须既无关又张成。",
  "boundary_en": "Counterexample: {(1,0),(2,0)} is dependent (collinear), not a basis. A basis must be both independent and spanning.",
  "feynman_zh": "用自己的话说：为什么“所有基的大小都一样”？用 ℝ² 举两个不同的基。",
  "feynman_en": "Explain why 'all bases have the same size'; give two different bases of ℝ².",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "PCA 选出的主成分就是数据子空间的一组基。",
      "scene_en": "PCA's principal components are a basis of the data subspace.",
      "why_zh": "基的“最少不冗余”正是降维要的：用最少的轴表达最多信息。",
      "why_en": "A basis's minimal-nonredundant nature is exactly what dimension reduction wants.",
      "lens": "datascience"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "用基向量定义图案的“自由度”，如网格、重复纹理。",
      "scene_en": "Basis vectors define a pattern's 'degrees of freedom' (grids, repeats).",
      "why_zh": "理解维数，才能控制图案可变的独立方向数。",
      "why_en": "Understanding dimension controls how many independent variation directions a pattern has.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后复述“基的两个条件”；3 天后举 ℝ² 的两个不同基；7 天后讲“为什么维数唯一”。",
  "review_en": "Re-state the two basis conditions tomorrow; give two bases of ℝ² in 3 days; explain 'why dimension is unique' in 7 days.",
  "lenses": [
    "datascience",
    "design"
  ]
},
{
  "id": "coords",
  "title_zh": "坐标",
  "title_en": "Coordinates",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "选定一组基后，空间里任何向量都能唯一写成基向量的线性组合，那组系数就是它在这组基下的坐标。坐标是“用基当尺子量出来的刻度”。换基 = 换尺子 = 坐标变，但向量本身没变。",
  "core_en": "Once a basis is fixed, every vector writes uniquely as a combination of basis vectors; those coefficients are its coordinates in that basis. Coordinates = 'measurements using the basis as a ruler'. Change basis = change ruler = coordinates change, but the vector is the same.",
  "pro_zh": "若 B={b₁,…,bₙ} 是 V 的基，则 ∀v∈V 存在唯一 (c₁,…,cₙ) 使 v=Σcᵢbᵢ，列向量 [v]_B=(cᵢ) 即坐标。",
  "pro_en": "If B={bᵢ} is a basis, every v has unique coefficients cᵢ with v=Σcᵢbᵢ; the column [v]_B=(cᵢ) is the coordinate.",
  "analogy_zh": "像用不同的地图投影：同一座城市（向量），墨卡托投影和罗宾逊投影给出的经纬刻度（坐标）不同，但城市本身没动。",
  "analogy_en": "Like different map projections: same city (vector), Mercator vs Robinson give different lon/lat (coordinates), but the city hasn't moved.",
  "analogyLimit_zh": "地图类比失效：地图投影还会扭曲面积/形状，而“换基”只是线性重刻度，不扭曲内积之外的结构。",
  "analogyLimit_en": "The map analogy breaks: projections distort area/shape, while a basis change is just linear rescaling, distorting nothing but the coordinate frame.",
  "derivation_zh": "基的线性无关保证表示唯一：若 v 有两种坐标表示，相减得非零系数组合 = 零向量，与无关矛盾。所以坐标存在且唯一。",
  "derivation_en": "Independence guarantees uniqueness: two coordinate representations of v would subtract to a nonzero combination equal to 0, contradicting independence. So coordinates exist and are unique.",
  "examples": [
    {
      "q_zh": "在基 {(1,1),(1,−1)} 下，向量 (3,1) 的坐标是什么？",
      "q_en": "Coordinates of (3,1) under basis {(1,1),(1,−1)}?",
      "a_zh": "解 a(1,1)+b(1,−1)=(3,1) → a+b=3, a−b=1 → a=2,b=1，坐标为 (2,1)。",
      "a_en": "a+b=3, a−b=1 ⇒ a=2,b=1, coords (2,1)."
    },
    {
      "q_zh": "同一向量在标准基与另一组基下坐标一定不同吗？",
      "q_en": "Must coordinates differ between the standard basis and another?",
      "a_zh": "不一定：若该向量恰是基向量之一，在新基下坐标为 (0,…,1,…,0)，仍可能不同。",
      "a_en": "Not necessarily, but generally yes; e.g. a basis vector itself has a simple coordinate under that basis."
    }
  ],
  "boundary_zh": "反例：若基选错（相关），坐标就不唯一；坐标有意义的前提是“基”确实无关且张成。",
  "boundary_en": "Counterexample: a wrong (dependent) 'basis' makes coordinates non-unique; coordinates require a true basis.",
  "feynman_zh": "用自己的话说：为什么换一组基，向量的“坐标”变了但“向量”没变？",
  "feynman_en": "Explain why changing the basis changes 'coordinates' but not 'the vector'.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "游戏里同一物体在不同坐标系（世界/本地）下坐标不同。",
      "scene_en": "The same object has different coordinates in world vs local space.",
      "why_zh": "坐标变换就是换基，是 3D 渲染的日常工作。",
      "why_en": "Coordinate transforms = basis changes, daily work in 3D rendering.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "有限元里不同单元局部坐标与全局坐标互转。",
      "scene_en": "FEM switches between local element and global coordinates.",
      "why_zh": "换基思想让复杂结构可分解计算再拼回。",
      "why_en": "Basis-change thinking lets complex structures be computed piecewise then reassembled.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述“坐标为什么唯一”；3 天后做一道换基坐标题；7 天后讲坐标变换与游戏渲染的关系。",
  "review_en": "Re-state 'why coordinates are unique' tomorrow; do a basis-change coordinate problem in 3 days; link to game rendering in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动向量，看它在“坐标轴投影”下读出的分量——这就是它在标准基下的坐标。",
    "prompt_en": "Drag the vector; read its components via axis projections — its coordinates under the standard basis.",
    "params": {
      "showProj": true
    }
  }
},
{
  "id": "matrix_ops",
  "title_zh": "矩阵运算",
  "title_en": "Matrix Operations",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "矩阵就是按行列排好的数表。同型矩阵可对应相加；数乘把每个元素乘遍；转置把行变列。矩阵是“线性变换”或“数据表”的容器。",
  "core_en": "A matrix is a rectangular table of numbers. Same-shape matrices add elementwise; scalar multiplication scales every entry; transpose swaps rows and columns. A matrix is a container for a linear map or a data table.",
  "pro_zh": "A=(aᵢⱼ)ₘₓₙ，B 同型则 (A+B)ᵢⱼ=aᵢⱼ+bᵢⱼ；(cA)ᵢⱼ=caᵢⱼ；(Aᵀ)ᵢⱼ=aⱼᵢ。矩阵加法满足交换/结合律。",
  "pro_en": "For A=(aᵢⱼ), B same shape: (A+B)ᵢⱼ=aᵢⱼ+bᵢⱼ; (cA)ᵢⱼ=caᵢⱼ; (Aᵀ)ᵢⱼ=aⱼᵢ. Matrix addition is commutative/associative.",
  "analogy_zh": "像 Excel 表格：两张同规格表逐格相加就是矩阵加；把整张表数字翻倍就是数乘。",
  "analogy_en": "Like an Excel sheet: adding two same-size sheets cell-by-cell is matrix addition; doubling every cell is scalar multiplication.",
  "analogyLimit_zh": "表格类比失效：矩阵乘法不是逐格乘（见下条），且矩阵有“方向/顺序”，表格没有。",
  "analogyLimit_en": "The sheet analogy breaks: matrix multiplication is NOT cellwise (next concept), and matrices have order/direction sheets lack.",
  "derivation_zh": "把矩阵看作 m 个行向量或 n 个列向量的排列；加法/数乘逐元素定义，是为了让“矩阵的线性组合”对应“线性变换的线性组合”。",
  "derivation_en": "View a matrix as m row-vectors or n column-vectors; elementwise + and × are defined so that linear combinations of matrices correspond to linear combinations of the maps they represent.",
  "examples": [
    {
      "q_zh": "A=[[1,2],[3,4]]，求 2A 与 Aᵀ。",
      "q_en": "For A=[[1,2],[3,4]], find 2A and Aᵀ.",
      "a_zh": "2A=[[2,4],[6,8]]；Aᵀ=[[1,3],[2,4]]。",
      "a_en": "2A=[[2,4],[6,8]]; Aᵀ=[[1,3],[2,4]]."
    },
    {
      "q_zh": "[[1,2],[3,4]] 与 [[5,6]] 能相加吗？",
      "q_en": "Can [[1,2],[3,4]] and [[5,6]] be added?",
      "a_zh": "不能：形状不同（2×2 vs 1×2），需同型才可加。",
      "a_en": "No: different shapes (2×2 vs 1×2); must match."
    }
  ],
  "boundary_zh": "反例：不同形状的矩阵不能相加；矩阵加法可交换，但乘法（下条）不可交换。",
  "boundary_en": "Counterexample: different shapes can't be added; matrix addition commutes, but multiplication (next) does not.",
  "feynman_zh": "用自己的话说：矩阵的“形状”为什么决定了它能不能相加？转置在干什么？",
  "feynman_en": "Explain why a matrix's 'shape' decides whether it can be added; what does transpose do?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "数据集就是矩阵（每行一个样本，每列一个特征）。",
      "scene_en": "A dataset is a matrix (rows = samples, columns = features).",
      "why_zh": "矩阵运算就是批处理整张表，是机器学习的基础操作。",
      "why_en": "Matrix ops batch-process the whole table — the bedrock of ML.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "图像是像素矩阵，滤镜是矩阵运算。",
      "scene_en": "An image is a pixel matrix; a filter is a matrix operation.",
      "why_zh": "模糊、锐化等就是对矩阵做卷积/运算。",
      "why_en": "Blur/sharpen = convolution/operations on the matrix.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述矩阵加法与数乘规则；3 天后手算一个 2×2 转置；7 天后讲矩阵如何表示数据表。",
  "review_en": "Re-state matrix addition/scaling rules tomorrow; hand-compute a 2×2 transpose in 3 days; explain matrices as data tables in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "matrix_mul",
  "title_zh": "矩阵乘法",
  "title_en": "Matrix Multiplication",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "矩阵乘法不是逐格相乘，而是“行点乘列”：结果第(i,j)元 = A 的第 i 行与 B 的第 j 列对应相乘再求和。它本质是“线性变换的复合”——先做 B 再做 A。",
  "core_en": "Matrix multiplication is NOT cellwise; it is 'row dot column': entry (i,j) = dot product of A's i-th row and B's j-th column. It is the composition of linear maps — apply B, then A.",
  "pro_zh": "若 A 是 m×n、B 是 n×p，则 AB 是 m×p，且 (AB)ᵢⱼ=Σₖ aᵢₖbₖⱼ。要求 A 的列数 = B 的行数。",
  "pro_en": "If A is m×n and B is n×p, then AB is m×p with (AB)ᵢⱼ=Σₖ aᵢₖbₖⱼ. Requires A's columns = B's rows.",
  "analogy_zh": "像流水线：B 是第一步加工，A 是第二步加工，AB 是两步合起来的总加工；顺序不同，总加工不同。",
  "analogy_en": "Like an assembly line: B is step 1, A is step 2; AB is the combined process. Different order → different result.",
  "analogyLimit_zh": "流水线类比失效：矩阵乘法要“中间维度匹配”（A 列数=B 行数），流水线没有这种硬性维度约束；且矩阵乘法不可交换。",
  "analogyLimit_en": "The line analogy breaks: multiplication needs matching inner dimensions, and it is non-commutative.",
  "derivation_zh": "把 A、B 看成线性变换：向量 x 先经 B 得 Bx，再经 A 得 A(Bx)。要一个矩阵直接表示“先 B 后 A”，其第 j 列应等于 A 作用在 B 的第 j 列上 = A·(B 的第 j 列)，这正是行点乘列公式。",
  "derivation_en": "View A,B as linear maps: x → Bx → A(Bx). The matrix for 'B then A' must send basis vector j to A applied to B's j-th column — exactly the row-dot-column formula.",
  "examples": [
    {
      "q_zh": "A=[[1,0],[0,1]]（单位阵），任意 B 有 AB=？",
      "q_en": "A=I (identity), what is AB for any B?",
      "a_zh": "AB=B：单位阵像“不做任何变换”，乘法单位元。",
      "a_en": "AB=B: the identity does nothing — the multiplicative identity."
    },
    {
      "q_zh": "A=[[1,1]]（1×2），B=[[1],[2]]（2×1），AB 是多少？",
      "q_en": "A=[[1,1]] (1×2), B=[[1],[2]] (2×1); what is AB?",
      "a_zh": "AB=[1·1+1·2]=[3]（1×1）。",
      "a_en": "AB=[1·1+1·2]=[3] (1×1)."
    }
  ],
  "boundary_zh": "反例：AB 有定义不代表 BA 有定义，更不代表相等；且 AB=0 不一定 A=0 或 B=0（如非零矩阵相乘得零）。",
  "boundary_en": "Counterexample: AB defined does not imply BA defined or equal; AB=0 does not force A=0 or B=0 (nonzero matrices can multiply to zero).",
  "feynman_zh": "用自己的话说：为什么矩阵乘法“不可交换”？用变换复合解释。",
  "feynman_en": "Explain why matrix multiplication is non-commutative, using composition of maps.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "3D 里多个变换（旋转·缩放·平移）用矩阵连乘表示。",
      "scene_en": "Multiple 3D transforms (rotate·scale·translate) chain via matrix multiplication.",
      "why_zh": "变换顺序写在乘法的左右，错序画面就错。",
      "why_en": "Transform order is matrix order; wrong order = wrong picture.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "神经网络一层 = 一次矩阵乘+激活，多层就是连乘。",
      "scene_en": "One NN layer = one matrix multiply + activation; deep = chained multiplies.",
      "why_zh": "前向传播本质是一串矩阵乘法。",
      "why_en": "Forward pass is essentially a chain of matrix multiplications.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述“行点乘列”规则；3 天后手算一个 2×2×2×2；7 天后讲为什么不可交换。",
  "review_en": "Re-state the 'row-dot-column' rule tomorrow; hand-compute a 2×2×2×2 in 3 days; explain non-commutativity in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "transpose",
  "title_zh": "转置与对称矩阵",
  "title_en": "Transpose & Symmetric Matrix",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "转置把矩阵“沿主对角线翻折”：行变列、列变行。若翻折后和原来一模一样（A=Aᵀ），就叫对称矩阵。对称矩阵在许多应用里代表“对称的关系/协方差”。",
  "core_en": "Transpose flips a matrix across its main diagonal: rows become columns. If it looks identical after flipping (A=Aᵀ), it's symmetric. Symmetric matrices often encode 'symmetric relations / covariances'.",
  "pro_zh": "(Aᵀ)ᵢⱼ=aⱼᵢ；(Aᵀ)ᵀ=A；(AB)ᵀ=BᵀAᵀ。对称矩阵满足 Aᵀ=A（必为方阵）。",
  "pro_en": "(Aᵀ)ᵢⱼ=aⱼᵢ; (Aᵀ)ᵀ=A; (AB)ᵀ=BᵀAᵀ. Symmetric: Aᵀ=A (must be square).",
  "analogy_zh": "像把一张方格纸沿主对角线对折，左上↔右下互换；对称矩阵就是对折后完全重合的纸。",
  "analogy_en": "Like folding grid paper along the main diagonal; a symmetric matrix is one that matches itself after folding.",
  "analogyLimit_zh": "折叠类比失效：转置不要求“数值对称的美观”，只要求 aᵢⱼ=aⱼᵢ；非方阵永远谈不上对称。",
  "analogyLimit_en": "The fold analogy breaks: transpose only requires aᵢⱼ=aⱼᵢ, not visual beauty; non-square matrices can't be symmetric.",
  "derivation_zh": "从内积角度：对任意 x,y，(Ax)·y = x·(Aᵀy)。若 A 对称，则 (Ax)·y = x·(Ay)，说明 A 在两边“对称地”作用——这是对称矩阵在二次型、协方差里好用的根源。",
  "derivation_en": "From inner products: (Ax)·y = x·(Aᵀy). If A symmetric, (Ax)·y = x·(Ay) — A acts symmetrically on both sides, the root of its nice behavior in quadratic forms and covariance.",
  "examples": [
    {
      "q_zh": "A=[[1,2],[2,3]] 是否对称？",
      "q_en": "Is A=[[1,2],[2,3]] symmetric?",
      "a_zh": "是，Aᵀ=A。",
      "a_en": "Yes, Aᵀ=A."
    },
    {
      "q_zh": "任意方阵 A，A+Aᵀ 有什么性质？",
      "q_en": "For any square A, what about A+Aᵀ?",
      "a_zh": "必对称：因为 (A+Aᵀ)ᵀ=Aᵀ+A=A+Aᵀ。",
      "a_en": "Always symmetric: (A+Aᵀ)ᵀ=Aᵀ+A=A+Aᵀ."
    }
  ],
  "boundary_zh": "反例：非方阵无对称性可言；Aᵀ=A 必须方阵；(AB)ᵀ=BᵀAᵀ 顺序颠倒，易错。",
  "boundary_en": "Counterexample: non-square matrices aren't symmetric; Aᵀ=A needs square; (AB)ᵀ reverses order.",
  "feynman_zh": "用自己的话说：为什么“(AB)ᵀ=BᵀAᵀ”的顺序是反的？",
  "feynman_en": "Explain why '(AB)ᵀ=BᵀAᵀ' reverses the order.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "协方差矩阵必对称，描述特征间两两关系。",
      "scene_en": "The covariance matrix is symmetric, describing pairwise feature relations.",
      "why_zh": "对称性让特征值都是实数，PCA 才稳。",
      "why_en": "Symmetry makes eigenvalues real, keeping PCA stable.",
      "lens": "datascience"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "惯性张量、应力张量都是对称矩阵。",
      "scene_en": "Inertia and stress tensors are symmetric matrices.",
      "why_zh": "对称代表“作用与反作用”在矩阵层面的体现。",
      "why_en": "Symmetry reflects action-reaction at the matrix level.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述转置定义与 (AB)ᵀ 公式；3 天后证 A+Aᵀ 对称；7 天后讲协方差矩阵为何对称。",
  "review_en": "Re-state transpose & (AB)ᵀ tomorrow; prove A+Aᵀ symmetric in 3 days; explain why covariance matrices are symmetric in 7 days.",
  "lenses": [
    "datascience",
    "physics"
  ]
},
{
  "id": "row_op",
  "title_zh": "初等行变换与行阶梯形",
  "title_en": "Row Operations & Echelon Form",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "对矩阵的行做三种“合法操作”（交换两行、某行乘非零常数、某行加另一行的倍数），叫初等行变换。不断做下去把矩阵化成“行阶梯形”（像阶梯），是解线性方程组的通用武器。",
  "core_en": "Three legal row moves — swap rows, multiply a row by a nonzero constant, add a multiple of one row to another — are elementary row operations. Repeatedly applying them reaches 'row echelon form' (staircase), the universal tool for solving linear systems.",
  "pro_zh": "初等行变换不改变方程组的解集。行阶梯形：非零行都在全零行之上；每级“台阶”的首个非零元（主元）所在列，严格比上一行靠右。再进一步可得简化行阶梯形（RREF）。",
  "pro_en": "Row operations preserve the solution set. Echelon form: nonzero rows above zero rows; each pivot is strictly right of the one above. Further gives Reduced Row Echelon Form (RREF).",
  "analogy_zh": "像整理乱抽屉：把东西按规则归位（行变换），最后每层只留一个“主角”（主元），一眼看清结构。",
  "analogy_en": "Like tidying a messy drawer: apply rules (row ops) until each layer has one 'lead' item (pivot), revealing structure.",
  "analogyLimit_zh": "抽屉类比失效：行变换有严格的代数等价性（保持解），不是随意整理；且“阶梯”有精确的主元位置定义。",
  "analogyLimit_en": "The drawer analogy breaks: row ops are exact equivalence (preserve solutions), not arbitrary tidying; 'staircase' has a precise pivot-position definition.",
  "derivation_zh": "把增广矩阵 [A|b] 当成方程组的紧凑写法；三种行变换对应“交换方程、方程乘常数、方程加减”，都不改变解。化到阶梯形后，从最后一行往回代（回代法）即得解。",
  "derivation_en": "Write the augmented matrix [A|b] as a compact system; the three row ops correspond to swapping equations, scaling, and adding — none change solutions. From echelon form, back-substitute from the last row up.",
  "examples": [
    {
      "q_zh": "用行变换把 [[1,2,5],[2,4,10]] 化简，说明解的情况。",
      "q_en": "Row-reduce [[1,2,5],[2,4,10]]; describe solutions.",
      "a_zh": "第二行−2×第一行→全零行，说明两方程等价，有无限多解（1 个自由变量）。",
      "a_en": "Row2−2·Row1 → zero row: equations equivalent, infinitely many solutions (1 free variable)."
    },
    {
      "q_zh": "RREF 中主元所在列有什么特征？",
      "q_en": "What characterizes pivot columns in RREF?",
      "a_zh": "每个主元为 1，且它所在列其他元素全 0。",
      "a_en": "Each pivot is 1, and its column is all zeros elsewhere."
    }
  ],
  "boundary_zh": "反例：若阶梯形出现“0=非零”行，则方程组无解；主元个数为自由变量数 = 列数−主元数。",
  "boundary_en": "Counterexample: a '0 = nonzero' row means no solution; #free variables = #columns − #pivots.",
  "feynman_zh": "用自己的话说：为什么“初等行变换不改方程组的解”？回代法在干什么？",
  "feynman_en": "Explain why elementary row ops don't change solutions; what back-substitution does.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电路网、结构平衡都落成线性方程组，靠行变换求解。",
      "scene_en": "Circuit networks and structural equilibrium become linear systems solved by row reduction.",
      "why_zh": "阶梯形让大规模方程组求解可程序化。",
      "why_en": "Echelon form makes large systems solvable by algorithm.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "图形学里求解约束、消元也用行变换思想。",
      "scene_en": "Graphics solves constraints/elimination with row-reduction ideas.",
      "why_zh": "高斯消元是数值线性代数最常调用的例程。",
      "why_en": "Gaussian elimination is the most-called routine in numerical LA.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述三种初等行变换；3 天后手化一个 3×3 为阶梯形；7 天后讲“自由变量”的含义。",
  "review_en": "Re-state the three row ops tomorrow; hand-reduce a 3×3 to echelon in 3 days; explain 'free variables' in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "rank",
  "title_zh": "秩",
  "title_en": "Rank",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "矩阵的秩 = 它的列（或行）向量中，最多能挑出几个线性无关的。秩衡量“矩阵真正携带的独立信息量”：秩越小，冗余越多。",
  "core_en": "Rank = the maximum number of linearly independent columns (or rows) of a matrix. Rank measures 'how much truly independent information the matrix carries': lower rank = more redundancy.",
  "pro_zh": "rank(A) = 列秩 = 行秩（二者恒等）。也等于阶梯形中主元的个数。对 m×n 矩阵，rank ≤ min(m,n)。",
  "pro_en": "rank(A) = column rank = row rank (always equal) = number of pivots in echelon form. For m×n, rank ≤ min(m,n).",
  "analogy_zh": "像一支乐队的独立声部数：总人数（行列数）再多，若大家都在重复同一段，独立声部（秩）还是很少。",
  "analogy_en": "Like the number of independent musical parts in a band: even with many players, if they repeat the same line, independent parts (rank) stay few.",
  "analogyLimit_zh": "乐队类比失效：秩是精确代数数（主元个数），不依赖“听感”；且行秩=列秩这一事实类比难以表达。",
  "analogyLimit_en": "The band analogy breaks: rank is an exact algebraic count (pivots), and row-rank=column-rank is hard to convey by analogy.",
  "derivation_zh": "把 A 的列看成向量：rank = 这些列能张成的维数。行变换不改列之间的线性关系（只整体做可逆操作），故阶梯形主元数 = 原矩阵列秩。行秩=列秩由此成立。",
  "derivation_en": "View A's columns as vectors: rank = dimension of their span. Row ops (invertible) preserve column linear relations, so pivot count = original column rank. Row-rank = column-rank follows.",
  "examples": [
    {
      "q_zh": "A=[[1,2],[2,4]] 的秩是多少？",
      "q_en": "What is rank of A=[[1,2],[2,4]]?",
      "a_zh": "2 列共线，秩 = 1。",
      "a_en": "Columns collinear, rank = 1."
    },
    {
      "q_zh": "3×5 矩阵的最大秩是多少？",
      "q_en": "Max rank of a 3×5 matrix?",
      "a_zh": "≤ min(3,5)=3。",
      "a_en": "≤ min(3,5)=3."
    }
  ],
  "boundary_zh": "反例：满秩方阵（秩=阶数）才可逆；秩亏（秩<阶数）必不可逆，对应变换把空间“压扁”到更低维。",
  "boundary_en": "Counterexample: only full-rank square matrices are invertible; rank-deficient ones 'squash' space to lower dimension and are not invertible.",
  "feynman_zh": "用自己的话说：为什么“行秩等于列秩”？秩小说明了矩阵的什么？",
  "feynman_en": "Explain why row rank = column rank; what a small rank tells you about a matrix.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征矩阵的秩 = 独立特征数；秩不足说明多重共线性。",
      "scene_en": "Rank of the feature matrix = number of independent features; low rank signals multicollinearity.",
      "why_zh": "秩帮助诊断“数据是不是其实没那么多独立维度”。",
      "why_en": "Rank diagnoses whether data really has fewer independent dimensions.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "系统可控性、可观性判据都涉及矩阵秩。",
      "scene_en": "Controllability/observability criteria involve matrix rank.",
      "why_zh": "秩决定一个系统是否真的能被驱动/被观测。",
      "why_en": "Rank decides whether a system can actually be driven/observed.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述秩的定义；3 天后用阶梯形求一个矩阵秩；7 天后讲秩与可逆的关系。",
  "review_en": "Re-state rank's definition tomorrow; find a matrix's rank via echelon in 3 days; explain rank vs invertibility in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ]
},
{
  "id": "det",
  "title_zh": "行列式",
  "title_en": "Determinant",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "行列式是把一个方阵“压缩”成一个数，它等于该矩阵所表示的线性变换对体积的缩放倍数（带正负号，负号表示翻转了方向/手性）。det=0 说明空间被压扁、不可逆。",
  "core_en": "The determinant compresses a square matrix into one number: the factor by which its linear map scales volume (signed; negative means it flips orientation). det=0 means space is squashed flat — not invertible.",
  "pro_zh": "det(A) 对 2×2 为 ad−bc；多阶按一行/列展开（余子式）。性质：det(AB)=det(A)det(B)，det(Aᵀ)=det(A)，某行加倍则 det 加倍，两行相等则 det=0。",
  "pro_en": "For 2×2, det=ad−bc; larger by cofactor expansion. Properties: det(AB)=det(A)det(B), det(Aᵀ)=det(A), scaling a row scales det, equal rows ⇒ det=0.",
  "analogy_zh": "像一块橡皮泥被变换揉捏：行列式就是“揉完后的体积”相对于原来的倍数；揉成 0 厚度（压扁）就 det=0。",
  "analogy_en": "Like clay reshaped by a transform: the determinant is 'final volume ÷ original'. Squashed to zero thickness ⇒ det=0.",
  "analogyLimit_zh": "橡皮泥类比失效：行列式是带符号的（翻转方向为负），且只对“方阵”有定义；非方阵没有行列式。",
  "analogyLimit_en": "The clay analogy breaks: determinant is signed (flip = negative) and defined only for square matrices.",
  "derivation_zh": "从 2×2 看：det=ad−bc 恰是平行四边形有向面积。高维用“多线性+交错”公理唯一确定：对每一行线性、交换两行变号、单位阵 det=1——由此推出所有性质。",
  "derivation_en": "For 2×2, ad−bc is the signed area of a parallelogram. Higher dimensions are fixed uniquely by multilinearity + alternation + det(I)=1, from which all properties follow.",
  "examples": [
    {
      "q_zh": "A=[[a,0],[0,b]]（对角阵）的行列式？",
      "q_en": "Determinant of diagonal A=[[a,0],[0,b]]?",
      "a_zh": "det=a·b：两个方向各自缩放相乘 = 面积缩放。",
      "a_en": "det=a·b: scale in each direction multiplies = area scaling."
    },
    {
      "q_zh": "两行相同的矩阵行列式是多少？",
      "q_en": "Determinant of a matrix with two equal rows?",
      "a_zh": "0（交换这两行矩阵不变，但 det 应变号，只能为 0）。",
      "a_en": "0 (swapping equal rows leaves it unchanged yet must negate det, so 0)."
    }
  ],
  "boundary_zh": "反例：只有方阵有行列式；det(A)=0 ⇔ 矩阵不可逆 ⇔ 列向量线性相关；det 可负。",
  "boundary_en": "Counterexample: only square matrices have determinants; det=0 ⇔ not invertible ⇔ columns dependent; det can be negative.",
  "feynman_zh": "用自己的话说：为什么 det=0 就“不可逆”？行列式和“体积”是什么关系？",
  "feynman_en": "Explain why det=0 means 'not invertible'; how determinant relates to volume.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "雅可比行列式判断坐标变换是否保体积/翻转。",
      "scene_en": "Jacobian determinant tells if a coordinate change preserves/flips volume.",
      "why_zh": "多重积分换元时必须除/乘雅可比行列式。",
      "why_en": "Change of variables in multiple integrals needs the Jacobian determinant.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "判断 3D 变换是否退化（det≈0 会压扁模型）。",
      "scene_en": "Detect degenerate 3D transforms (det≈0 squashes the model).",
      "why_zh": "游戏引擎用行列式快速判断是否“翻转/压扁”。",
      "why_en": "Engines use determinants to spot flips/squashes fast.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述行列式=体积缩放；3 天后手算 2×2；7 天后讲 det=0 与不可逆的关系。",
  "review_en": "Re-state 'determinant = volume scaling' tomorrow; compute a 2×2 by hand in 3 days; explain det=0 ⇔ not invertible in 7 days.",
  "lenses": [
    "physics",
    "programming"
  ]
},
{
  "id": "inverse",
  "title_zh": "逆矩阵",
  "title_en": "Inverse Matrix",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "若方阵 A 表示的变换“可被反着做回来”，就有逆矩阵 A⁻¹，满足 A·A⁻¹=A⁻¹·A=I（单位阵）。逆矩阵就是“撤销键”——把 A 的效果一笔勾销。仅当 det(A)≠0（满秩）时逆才存在。",
  "core_en": "If square A's transform can be undone, it has an inverse A⁻¹ with A·A⁻¹=A⁻¹·A=I. The inverse is the 'undo button' — it cancels A's effect. It exists only when det(A)≠0 (full rank).",
  "pro_zh": "A 可逆 ⇔ det(A)≠0 ⇔ rank(A)=n ⇔ 列线性无关。求逆方法：高斯-约当（对 [A|I] 行变换成 [I|A⁻¹]）、伴随矩阵法 A⁻¹=adj(A)/det(A)。",
  "pro_en": "A invertible ⇔ det≠0 ⇔ rank n ⇔ columns independent. Methods: Gauss-Jordan ([A|I]→[I|A⁻¹]), adjugate A⁻¹=adj(A)/det(A).",
  "analogy_zh": "像“加密—解密”：A 是加密，A⁻¹ 是解密，连起来（A·A⁻¹）回到原文 I。锁上了还能打开，才是可逆。",
  "analogy_en": "Like encrypt–decrypt: A encrypts, A⁻¹ decrypts; together (A·A⁻¹) returns the original I.",
  "analogyLimit_zh": "加解密类比失效：逆矩阵对所有输入统一“反做”，不是密码学里靠密钥的单向函数；且很多矩阵根本没逆（锁上了打不开）。",
  "analogyLimit_en": "The crypto analogy breaks: the inverse uniformly undoes for all inputs, unlike a one-way cryptographic hash; and many matrices have no inverse.",
  "derivation_zh": "从方程组 Ax=b 想：若 A 可逆，则 x=A⁻¹b 一步得解。高斯-约当法对 [A|I] 行变换：左边化到 I 时，右边自然积出 A⁻¹（因为每次行变换=左乘一个可逆阵，最终左乘的恰是 A⁻¹）。",
  "derivation_en": "From Ax=b: if A invertible, x=A⁻¹b solves it directly. Gauss-Jordan on [A|I]: reducing left to I leaves A⁻¹ on the right (each row op = left-multiply by an invertible matrix; the accumulated product is A⁻¹).",
  "examples": [
    {
      "q_zh": "A=[[2,0],[0,3]] 的逆是？",
      "q_en": "Inverse of A=[[2,0],[0,3]]?",
      "a_zh": "A⁻¹=[[1/2,0],[0,1/3]]（对角阵逆=对角元取倒数）。",
      "a_en": "A⁻¹=[[1/2,0],[0,1/3]] (invert diagonal entries)."
    },
    {
      "q_zh": "det(A)=0 的矩阵有逆吗？",
      "q_en": "Does a matrix with det=0 have an inverse?",
      "a_zh": "没有：会把空间压扁，无法唯一反推原向量。",
      "a_en": "No: it squashes space, so original vectors can't be uniquely recovered."
    }
  ],
  "boundary_zh": "反例：非方阵没有逆（但可有伪逆）；AB 都可逆则 (AB)⁻¹=B⁻¹A⁻¹（顺序反）；逆不唯一不成立（逆若存必唯一）。",
  "boundary_en": "Counterexample: non-square matrices have no inverse (but a pseudoinverse); if A,B invertible then (AB)⁻¹=B⁻¹A⁻¹ (reversed); the inverse, if it exists, is unique.",
  "feynman_zh": "用自己的话说：为什么“det(A)≠0 才能有逆”？高斯-约当法在干什么？",
  "feynman_en": "Explain why det(A)≠0 is needed for an inverse; what Gauss-Jordan does.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "相机变换里“逆视图矩阵”把世界坐标变回相机坐标。",
      "scene_en": "The inverse view matrix turns world coords back to camera coords.",
      "why_zh": "渲染管线大量用到逆矩阵做坐标来回切换。",
      "why_en": "Render pipelines use inverses constantly to switch coordinate frames.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "结构反分析：由响应反推载荷，需系数矩阵可逆。",
      "scene_en": "Inverse analysis: recover loads from responses needs an invertible matrix.",
      "why_zh": "不可逆=信息丢失，反推无解。",
      "why_en": "Non-invertible = lost information, no unique recovery.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述逆矩阵定义与存在条件；3 天后手算 2×2 逆；7 天后讲高斯-约当法原理。",
  "review_en": "Re-state inverse definition & existence condition tomorrow; compute a 2×2 inverse in 3 days; explain Gauss-Jordan in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "lsolve",
  "title_zh": "线性方程组",
  "title_en": "Linear Systems",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "线性方程组就是一堆“未知数的一次关系”：Ax=b。解的情况只有三种——唯一解、无限多解、无解。行变换/秩/Rouché–Capelli 定理统一判定。",
  "core_en": "A linear system is a set of first-degree relations among unknowns: Ax=b. There are only three outcomes — unique solution, infinitely many, or none. Row reduction, rank, and the Rouché–Capelli theorem decide which.",
  "pro_zh": "记增广矩阵 [A|b]。有解 ⇔ rank(A)=rank([A|b])；若有解，解数 = 1（当 rank=n）或无穷多（当 rank<n）。齐次 Ax=0 必有零解。",
  "pro_en": "Augmented [A|b]: solvable ⇔ rank(A)=rank([A|b]); if solvable, 1 solution (rank=n) or infinitely many (rank<n). Homogeneous Ax=0 always has the zero solution.",
  "analogy_zh": "像几条直线/平面求公共交点：平行（无解）、重合（无限解）、交于一点（唯一解）。",
  "analogy_en": "Like lines/planes seeking a common intersection: parallel (none), coincident (infinite), meeting at a point (unique).",
  "analogyLimit_zh": "交点类比只在低维直观；高维“平面交线”无法画图，但秩与行变换仍精确判定——这正是代数胜过几何之处。",
  "analogyLimit_en": "The intersection picture is only intuitive in low dimensions; high-dimensional intersections aren't drawable, yet rank/row-reduction decide exactly — where algebra beats geometry.",
  "derivation_zh": "把方程组写成 Ax=b；做行变换得阶梯形，比较 A 与增广矩阵的秩：若增广矩阵的秩更大，说明出现“0=非零”矛盾→无解；否则自由变量数 = n−rank，决定唯一或无穷多。",
  "derivation_en": "Write Ax=b; row-reduce. Compare rank(A) and rank([A|b]): if the latter is larger, a '0=nonzero' contradiction appears → no solution; otherwise #free variables = n−rank decides unique vs infinite.",
  "examples": [
    {
      "q_zh": "x+y=2, 2x+2y=5 有解吗？",
      "q_en": "Does x+y=2, 2x+2y=5 have a solution?",
      "a_zh": "无解：第二式=2×第一式左边，右边却 5≠4，矛盾。",
      "a_en": "No: second LHS is 2×first but RHS 5≠4, contradiction."
    },
    {
      "q_zh": "秩为 2 的 3 未知数方程组解如何？",
      "q_en": "A 3-unknown system with rank 2?",
      "a_zh": "rank=rank(增广) 时有 1 个自由变量，无穷多解。",
      "a_en": "If consistent, 1 free variable ⇒ infinitely many solutions."
    }
  ],
  "boundary_zh": "反例：未知数比方程多（rank<n）未必无穷多解——要先确认相容（增广秩相等），否则可能无解。",
  "boundary_en": "Counterexample: more unknowns than equations (rank<n) doesn't guarantee infinite solutions — consistency (equal augmented rank) must hold first, else none.",
  "feynman_zh": "用自己的话说：为什么线性方程组的解“只有三种情况”？秩怎么判定？",
  "feynman_en": "Explain why a linear system has 'only three outcomes'; how rank decides.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电路、结构、热传导最终都落成 Ax=b 求未知量。",
      "scene_en": "Circuits, structures, heat flow all reduce to Ax=b.",
      "why_zh": "线性系统求解是工程计算的日常。",
      "why_en": "Solving linear systems is everyday engineering computation.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "最小二乘回归是“近似解”线性系统（见正交投影）。",
      "scene_en": "Least-squares regression approximates a linear system (see orthogonal projection).",
      "why_zh": "现实常无解（数据有噪），转而求最优近似解。",
      "why_en": "Real systems are often inconsistent (noisy); we seek the best approximate solution.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述三种解的情况；3 天后用秩判定一个 3 元方程组；7 天后讲齐次方程组必有零解。",
  "review_en": "Re-state the three solution cases tomorrow; use rank to classify a 3-unknown system in 3 days; explain why homogeneous systems always have the zero solution in 7 days.",
  "lenses": [
    "engineering",
    "datascience"
  ]
},
{
  "id": "diagonalize",
  "title_zh": "对角化",
  "title_en": "Diagonalization",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "matrix",
  "core_zh": "如果一个方阵能写成 A=PDP⁻¹（D 是对角阵、P 是特征向量拼成的矩阵），就叫可对角化。对角化把复杂变换“拆”成沿特征方向各自缩放——让矩阵的高次幂、指数等计算变得极简单。",
  "core_en": "If a square matrix writes as A=PDP⁻¹ (D diagonal, P built from eigenvectors), it's diagonalizable. Diagonalization 'takes apart' a transform into independent scalings along eigen-directions, making powers, exponentials, etc. trivial.",
  "pro_zh": "A 可对角化 ⇔ 有 n 个线性无关的特征向量（即每个特征值的几何重数=代数重数）。此时 D=diag(λ₁,…,λₙ)，P 的列是对应的特征向量，Aᵏ=PDᵏP⁻¹。",
  "pro_en": "A diagonalizable ⇔ n linearly independent eigenvectors. Then D=diag(λᵢ), P's columns are eigenvectors, and Aᵏ=PDᵏP⁻¹.",
  "analogy_zh": "像把一团乱麻的变换，换成“沿几条主轴各自拉伸”的清爽动作——先在特征方向上看，再拼回原坐标。",
  "analogy_en": "Like replacing a tangled transform with clean 'stretch along a few axes', viewed in eigen-directions then converted back.",
  "analogyLimit_zh": "乱麻类比失效：并非所有矩阵都能对角化（缺足够特征向量时不行），类比暗示“总能理顺”是错误的。",
  "analogyLimit_en": "The tangle analogy breaks: not every matrix diagonalizes (when eigenvectors are insufficient), so 'always untangle' is wrong.",
  "derivation_zh": "若 AV=VD（V 为特征向量矩阵，D 为特征值对角阵），且 V 可逆，则 A=VDV⁻¹=PDP⁻¹。于是 Aᵏ=VDᵏV⁻¹，把“k 次幂”化简为对角元各自 k 次幂——这是动力系统、马尔可夫链的核心技巧。",
  "derivation_en": "From AV=VD (V eigenvectors, D eigenvalues), if V invertible then A=V DV⁻¹. So Aᵏ=V Dᵏ V⁻¹ — k-th powers reduce to powers of diagonal entries. Core trick in dynamical systems and Markov chains.",
  "examples": [
    {
      "q_zh": "A=[[2,0],[0,3]] 本身已对角，A¹⁰=？",
      "q_en": "A=[[2,0],[0,3]] already diagonal; A¹⁰=?",
      "a_zh": "A¹⁰=[[2¹⁰,0],[0,3¹⁰]]，对角化让幂运算秒算。",
      "a_en": "A¹⁰=[[2¹⁰,0],[0,3¹⁰]] — diagonalization makes powers instant."
    },
    {
      "q_zh": "什么矩阵不可对角化？",
      "q_en": "What matrices aren't diagonalizable?",
      "a_zh": "缺少足够线性无关特征向量的，如 [[1,1],[0,1]]（仅 1 个特征方向）。",
      "a_en": "Those lacking enough eigenvectors, e.g. [[1,1],[0,1]] (only one eigen-direction)."
    }
  ],
  "boundary_zh": "反例：可对角化要求“几何重数=代数重数”；实矩阵的特征值可能复数，但复域下仍可能对角化。",
  "boundary_en": "Counterexample: diagonalizability needs geometric multiplicity = algebraic; real matrices may have complex eigenvalues but can still diagonalize over ℂ.",
  "feynman_zh": "用自己的话说：为什么“对角化后求幂变得简单”？哪些矩阵对角化不了？",
  "feynman_en": "Explain why diagonalization simplifies powers; which matrices can't be diagonalized.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "主成分分析、谱聚类都基于特征值/对角化思想。",
      "scene_en": "PCA and spectral clustering rely on eigenvalues/diagonalization.",
      "why_zh": "把协方差矩阵对角化=找到互不相关的主方向。",
      "why_en": "Diagonalizing the covariance matrix = finding uncorrelated principal directions.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "多期复利、马尔可夫状态转移矩阵用对角化求长期分布。",
      "scene_en": "Multi-period compounding and Markov transitions use diagonalization for steady states.",
      "why_zh": "Aᵏ 的极限行为靠特征值揭示。",
      "why_en": "The limiting behavior of Aᵏ is revealed by eigenvalues.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 A=PDP⁻¹ 含义；3 天后说明何时可对角化；7 天后讲 Aᵏ 如何简化。",
  "review_en": "Re-state A=PDP⁻¹ tomorrow; state when diagonalizable in 3 days; explain how Aᵏ simplifies in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ],
  "interactive": {
    "type": "eigenDrag",
    "prompt_zh": "拖动蓝色向量，落进浅红虚线（特征方向）时被拉长而方向不变——对角化就是把这些方向“拉直”成坐标轴。",
    "prompt_en": "Drag the blue vector; on a dashed red line it stretches without turning — diagonalization 'straightens' these directions into axes.",
    "params": {
      "a": 2,
      "b": 0,
      "c": 0,
      "d": 0.5
    }
  }
},
{
  "id": "inner_product",
  "title_zh": "内积与正交",
  "title_en": "Inner Product & Orthogonality",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "内积（点积）把两个向量“乘”出一个数：u·v=|u||v|cosθ。它同时测量了“长度”和“夹角”。当 u·v=0（夹角 90°）时两向量正交——互相垂直、互不干扰。",
  "core_en": "The inner product (dot product) multiplies two vectors into a scalar: u·v=|u||v|cosθ. It measures both length and angle. When u·v=0 (90°), they are orthogonal — perpendicular, non-interfering.",
  "pro_zh": "标准内积 u·v=Σuᵢvᵢ；性质：对称、双线性、正定（u·u≥0，等号仅 u=0）。正交 ⇔ u·v=0。由它定义长度 ‖u‖=√(u·u) 与夹角。",
  "pro_en": "Standard inner product u·v=Σuᵢvᵢ; symmetric, bilinear, positive-definite. Orthogonal ⇔ u·v=0. Defines length ‖u‖=√(u·u) and angle.",
  "analogy_zh": "像两个人用力推同一辆车：内积大=两人方向一致、合力强；内积 0=一个人横着推、一个人顺着推，互不添力。",
  "analogy_en": "Like two people pushing a cart: large inner product = same direction, strong combined force; 0 = one pushes sideways, adding no force along the other's.",
  "analogyLimit_zh": "推车类比失效：内积是精确代数投影（投影长度×被投影长度），“合力”只是特例；正交在抽象空间（如函数空间）没有几何垂直。",
  "analogyLimit_en": "The cart analogy breaks: inner product is exact algebraic projection; orthogonality in abstract spaces (e.g. function spaces) has no geometric perpendicularity.",
  "derivation_zh": "从余弦公式 u·v=|u||v|cosθ 反推：令 v 为单位向量 e，则 u·e=|u|cosθ= u 在 e 方向上的投影长度。所以内积=“投影”的量化；正交即投影为 0。",
  "derivation_en": "From u·v=|u||v|cosθ: with unit e, u·e=|u|cosθ = projection length of u onto e. So inner product quantifies projection; orthogonal = zero projection.",
  "examples": [
    {
      "q_zh": "u=(1,0), v=(0,1) 内积多少？",
      "q_en": "u=(1,0), v=(0,1): dot product?",
      "a_zh": "0 → 正交（互相垂直）。",
      "a_en": "0 → orthogonal (perpendicular)."
    },
    {
      "q_zh": "u=(3,4) 的长度？",
      "q_en": "Length of u=(3,4)?",
      "a_zh": "‖u‖=√(9+16)=5。",
      "a_en": "‖u‖=√(9+16)=5."
    }
  ],
  "boundary_zh": "反例：内积为 0 只说明“正交/垂直”，不代表向量本身是零；复向量内积需取共轭（u·v=Σūᵢvᵢ）。",
  "boundary_en": "Counterexample: inner product 0 means orthogonal, not that vectors are zero; for complex vectors take conjugates.",
  "feynman_zh": "用自己的话说：为什么“内积=投影”？正交在现实里意味着什么？",
  "feynman_en": "Explain why 'inner product = projection'; what orthogonality means in practice.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征正交=互不相关，回归系数互不干扰；余弦相似度就是内积。",
      "scene_en": "Orthogonal features are uncorrelated; cosine similarity is an inner product.",
      "why_zh": "内积是相似度、主成分、最小二乘的共同数学基础。",
      "why_en": "Inner product underlies similarity, PCA, least squares.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "信号正交=互不串扰（傅里叶基正交）。",
      "scene_en": "Orthogonal signals don't interfere (Fourier basis is orthogonal).",
      "why_zh": "正交基让信号可独立分解再合成。",
      "why_en": "Orthogonal bases let signals be decomposed and recombined independently.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述内积公式；3 天后算一个夹角；7 天后讲正交与“互不干扰”的关系。",
  "review_en": "Re-state the inner-product formula tomorrow; compute an angle in 3 days; explain orthogonality as 'non-interference' in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ],
  "interactive": {
    "type": "vector2d",
    "prompt_zh": "拖动向量，看它与 x 轴（或 y 轴）的投影长度——内积就是这种投影的量化。",
    "prompt_en": "Drag the vector; watch its projection onto the axes — the inner product quantifies this projection.",
    "params": {
      "showProj": true
    }
  }
},
{
  "id": "ortho_proj",
  "title_zh": "正交投影与最小二乘",
  "title_en": "Orthogonal Projection & Least Squares",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "undergrad"
  ],
  "diagram": "vector",
  "core_zh": "把向量 v 垂直“投”到子空间 W 上，得到投影 p——它是 W 里离 v 最近的点。当方程组 Ax=b 无解（现实常有）时，就改为求“投影到 A 的列空间”的那个 b'，再解 Ay=b'，这叫最小二乘——在误差平方和最小意义下的最优近似解。",
  "core_en": "Project vector v perpendicularly onto subspace W to get p — the closest point in W to v. When Ax=b is inconsistent (common in reality), project b onto A's column space to b', then solve Ay=b'. This is least squares — the optimal approximation minimizing squared error.",
  "pro_zh": "投影 p 满足 v−p 与 W 正交；法方程 AᵀAx=Aᵀb 给出最小二乘解 x̂=(AᵀA)⁻¹Aᵀb（当 AᵀA 可逆）。投影矩阵 P=A(AᵀA)⁻¹Aᵀ。",
  "pro_en": "Projection p has v−p orthogonal to W; normal equations AᵀAx=Aᵀb give x̂=(AᵀA)⁻¹Aᵀb (if AᵀA invertible). Projection matrix P=A(AᵀA)⁻¹Aᵀ.",
  "analogy_zh": "像把歪掉的书架影子垂直投到墙上：墙是子空间，影子是最贴近原物的平面像；最小二乘=在墙上找“看起来最像”的那幅。",
  "analogy_en": "Like casting a tilted shelf's shadow perpendicularly onto a wall: the wall is the subspace, the shadow the closest planar image; least squares = finding the 'most like' image on the wall.",
  "analogyLimit_zh": "影子类比失效：投影是“最短距离”的数学保证（不止视觉像），且子空间可高维、抽象；最小二乘还带权重与正则化，类比覆盖不了。",
  "analogyLimit_en": "The shadow analogy breaks: projection is the mathematical guarantee of shortest distance (not just visual), subspaces can be high/abstract, and least squares adds weights/regularization.",
  "derivation_zh": "要 p∈W 使 ‖v−p‖ 最小，几何上最小处必满足 v−p⊥W（否则沿 W 再挪一点能更短）。由此得正交条件 (v−p)·w=0（∀w∈W），化为法方程 Aᵀ(v−p)=0 → AᵀAx=Aᵀb。",
  "derivation_en": "For p∈W minimizing ‖v−p‖, the minimum requires v−p⊥W (else moving along W shortens it). Orthogonality (v−p)·w=0 ∀w∈W gives normal equations Aᵀ(v−p)=0 → AᵀAx=Aᵀb.",
  "examples": [
    {
      "q_zh": "v=(3,4) 投影到 x 轴（span{(1,0)}）上得？",
      "q_en": "Project v=(3,4) onto the x-axis?",
      "a_zh": "p=(3,0)：垂直投下，丢掉 y 分量。",
      "a_en": "p=(3,0): drop the y component."
    },
    {
      "q_zh": "为什么无解方程组要用最小二乘？",
      "q_en": "Why use least squares for an inconsistent system?",
      "a_zh": "现实数据有噪声、方程互相矛盾，求“最优近似”比求精确解更合理。",
      "a_en": "Real data is noisy/contradictory; the best approximation beats an exact (nonexistent) solution."
    }
  ],
  "boundary_zh": "反例：若 A 的列线性相关，AᵀA 不可逆，需加正则化（岭回归）或降维；最小二乘最小化的是“误差平方和”，对离群点敏感。",
  "boundary_en": "Counterexample: if A's columns are dependent, AᵀA isn't invertible — need regularization (ridge) or dimensionality reduction; least squares minimizes squared error and is outlier-sensitive.",
  "feynman_zh": "用自己的话说：为什么“最小二乘”要投影？法方程 AᵀAx=Aᵀb 从哪来？",
  "feynman_en": "Explain why least squares 'projects'; where the normal equations come from.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "线性回归的本质就是最小二乘投影：找最接近数据的那条线。",
      "scene_en": "Linear regression IS least-squares projection: the line closest to the data.",
      "why_zh": "几乎所有拟合问题都归到“投影到假设空间”。",
      "why_en": "Nearly all fitting reduces to 'project onto a hypothesis space'.",
      "lens": "datascience"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "传感器冗余测量用最小二乘求最可信值。",
      "scene_en": "Redundant sensor readings use least squares for the most可信 value.",
      "why_zh": "多读数互相矛盾时，最小二乘给统计最优估计。",
      "why_en": "When readings conflict, least squares gives the statistically optimal estimate.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述“投影=最近点”；3 天后写最小二乘的法方程；7 天后把线性回归连到投影。",
  "review_en": "Re-state 'projection = closest point' tomorrow; write the normal equations in 3 days; link linear regression to projection in 7 days.",
  "lenses": [
    "datascience",
    "engineering"
  ]
},
{
  "id": "qr",
  "title_zh": "QR 分解",
  "title_en": "QR Decomposition",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "QR 分解把一个矩阵拆成 Q（列正交、像“纯旋转/反射”）和 R（上三角）的乘积：A=QR。它用施密特正交化把一组向量变成一组正交向量，是解最小二乘、求特征值（QR 算法）的数值利器。",
  "core_en": "QR decomposition splits a matrix into Q (orthonormal columns — like pure rotation/reflection) times R (upper triangular): A=QR. Gram–Schmidt turns a vector set into an orthogonal one; it powers least squares and eigenvalue algorithms (QR algorithm).",
  "pro_zh": "对任意列满秩 A，存在 Q（QᵀQ=I）与 R 上三角使 A=QR。可由施密特正交化构造；数值上更常用 Householder/Givens 变换避免误差累积。",
  "pro_en": "For full-column-rank A, A=QR with QᵀQ=I and R upper triangular. Built via Gram–Schmidt; numerically, Householder/Givens are preferred to limit error.",
  "analogy_zh": "像把一组歪斜的杆（A 的列）先正交化成标准脚手架（Q），再记录每根在原坐标里多长多斜（R）。",
  "analogy_en": "Like turning a set of slanted rods (A's columns) into an orthogonal scaffold (Q), while R records each rod's length/tilt in original coords.",
  "analogyLimit_zh": "脚手架类比失效：Q 的“正交”是精确代数关系（QᵀQ=I），且 QR 是唯一的（在符号约定下），不是随意搭的架子。",
  "analogyLimit_en": "The scaffold analogy breaks: Q's orthogonality is exact algebra (QᵀQ=I) and QR is essentially unique, not an arbitrary frame.",
  "derivation_zh": "施密特法：把 A 的列 v₁,v₂,… 依次减去在前面的投影，得到正交的 uᵢ，再单位化得 Q 的列；R 记录组合系数。于是 A=QR，且解最小二乘可转为 Rx=Qᵀb（上三角，回代即得）。",
  "derivation_en": "Gram–Schmidt: subtract each vᵢ's projection onto previous ones to get orthogonal uᵢ, normalize to Q's columns; R holds the combination coefficients. So A=QR, and least squares reduces to Rx=Qᵀb (upper triangular, back-substitute).",
  "examples": [
    {
      "q_zh": "若 A 的两列已正交且单位长度，QR 中 Q=？",
      "q_en": "If A's columns are already orthonormal, what is Q?",
      "a_zh": "Q=A，R=I。",
      "a_en": "Q=A, R=I."
    },
    {
      "q_zh": "QR 怎么帮解最小二乘？",
      "q_en": "How does QR help least squares?",
      "a_zh": "A=QR → AᵀAx=Aᵀb ⇒ RᵀQᵀQRx=RᵀQᵀb ⇒ Rx=Qᵀb（因 QᵀQ=I），上三角易解。",
      "a_en": "A=QR ⇒ Rx=Qᵀb (since QᵀQ=I), upper triangular, easy."
    }
  ],
  "boundary_zh": "反例：A 列不满秩时 QR 仍可做（R 出现零对角），但最小二乘解不唯一；数值上施密特不如 Householder 稳。",
  "boundary_en": "Counterexample: rank-deficient A still admits QR (R has zero diagonal) but least-squares isn't unique; Gram–Schmidt is less stable than Householder numerically.",
  "feynman_zh": "用自己的话说：QR 分解把矩阵拆成了什么？为什么它对最小二乘友好？",
  "feynman_en": "Explain what QR splits a matrix into; why it's friendly to least squares.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "计算 QR 求最小二乘、做正交化特征工程。",
      "scene_en": "QR solves least squares and orthonormalizes features.",
      "why_zh": "比直接解 AᵀAx=b 数值更稳（避免条件数平方）。",
      "why_en": "More numerically stable than AᵀAx=b (avoids squared condition number).",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "图形学/机器人用 QR 做正交基、姿态估计。",
      "scene_en": "Graphics/robotics use QR for orthonormal bases and pose estimation.",
      "why_zh": "Q 的正交列天然适合表示旋转/坐标系。",
      "why_en": "Q's orthonormal columns naturally represent rotations/frames.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 A=QR 含义；3 天后说明 QR 如何解最小二乘；7 天后对比 QR 与 (AᵀA)⁻¹ 的稳定性。",
  "review_en": "Re-state A=QR tomorrow; show how QR solves least squares in 3 days; compare QR vs (AᵀA)⁻¹ stability in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "svd",
  "title_zh": "奇异值分解 SVD",
  "title_en": "Singular Value Decomposition",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "linalg",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "core_zh": "任意矩阵（哪怕不是方阵）都能拆成 A=UΣVᵀ：U、V 是正交矩阵（纯旋转/反射），Σ 是对角阵（对角上是“奇异值”，代表各方向的缩放强度）。SVD 是数据压缩、降噪、伪逆的万能钥匙。",
  "core_en": "ANY matrix (even non-square) splits as A=UΣVᵀ: U,V orthogonal (pure rotation/reflection), Σ diagonal with 'singular values' (scaling strength per direction). SVD is the master key for compression, denoising, and pseudoinverses.",
  "pro_zh": "A (m×n) = U(m×m)Σ(m×n)Vᵀ(n×n)，U,V 列正交，Σ 对角元 σ₁≥σ₂≥…≥0 为奇异值。AᵀA 的特征值 = σᵢ²。截断小奇异值即得低秩近似（ Eckart–Young 最优）。",
  "pro_en": "A=UΣVᵀ with U,V orthogonal, Σ diagonal σ₁≥σ₂≥…≥0 singular values. Eigenvalues of AᵀA are σᵢ². Truncating small σ gives the optimal low-rank approximation (Eckart–Young).",
  "analogy_zh": "像把一段任意变形（A）拆成“先转一下(Vᵀ)、再按各方向拉伸(Σ)、再转一下(U)”——无论多歪的数据都能这么规整地读懂。",
  "analogy_en": "Like decomposing any distortion (A) into 'rotate (Vᵀ), stretch per axis (Σ), rotate again (U)' — any messy data becomes readable this way.",
  "analogyLimit_zh": "变形类比失效：SVD 的 U、V 是正交的精确代数对象，且奇异值按大小排序带来“主成分”解释，类比难以表达这种最优性。",
  "analogyLimit_en": "The distortion analogy breaks: U,V are exact orthogonal algebra, and sorted singular values give 'principal components' with optimality that analogy can't convey.",
  "derivation_zh": "对 AᵀA（对称半正定）做谱分解得特征向量 V、特征值 λᵢ=σᵢ²；再令 U 的列 = Avᵢ/σᵢ。于是 A=UΣVᵀ。σᵢ 小说明该方向“信息少”，截掉它损失最小——这就是压缩的数学保证。",
  "derivation_en": "Spectral-decompose AᵀA (symmetric PSD) to get eigenvectors V, eigenvalues λᵢ=σᵢ²; set U's columns = Avᵢ/σᵢ. Then A=UΣVᵀ. Small σᵢ means little information; dropping it loses the least — the math guarantee of compression.",
  "examples": [
    {
      "q_zh": "秩为 r 的矩阵，最多有几个非零奇异值？",
      "q_en": "A rank-r matrix: at most how many nonzero singular values?",
      "a_zh": "r 个（非零奇异值个数=秩）。",
      "a_en": "r (number of nonzero singular values = rank)."
    },
    {
      "q_zh": "SVD 如何做图像压缩？",
      "q_en": "How does SVD compress an image?",
      "a_zh": "只保留前 k 个大奇异值对应的项，低秩近似即压缩。",
      "a_en": "Keep only the top-k singular terms; the low-rank approximation compresses."
    }
  ],
  "boundary_zh": "反例：SVD 总存在（不要求方阵/可逆）；但截断近似会丢信息，k 太小图就糊；复数情形用共轭转置。",
  "boundary_en": "Counterexample: SVD always exists (no square/invertible needed); truncation loses info (too-small k blurs); complex case uses conjugate transpose.",
  "feynman_zh": "用自己的话说：为什么 SVD 对任意矩阵都存在？截掉小奇异值为什么“丢得最少”？",
  "feynman_en": "Explain why SVD exists for any matrix; why dropping small singular values loses the least.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "推荐系统（矩阵补全）、PCA、潜在语义分析都靠 SVD。",
      "scene_en": "Recommendation (matrix completion), PCA, LSA all use SVD.",
      "why_zh": "SVD 把“用户-物品”大矩阵拆成低维隐含因子。",
      "why_en": "SVD factors a huge user-item matrix into low-dim latent factors.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "图像压缩、降噪（截小奇异值）直接在像素矩阵上做。",
      "scene_en": "Image compression/denoising (drop small σ) acts on the pixel matrix.",
      "why_zh": "SVD 是 OpenCV/数值库的标准工具。",
      "why_en": "SVD is a standard tool in OpenCV/numerical libs.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述 A=UΣVᵀ；3 天后说明奇异值与特征值关系；7 天后讲截断 SVD 为何是最优压缩。",
  "review_en": "Re-state A=UΣVᵀ tomorrow; relate singular to eigenvalues in 3 days; explain why truncated SVD is optimal compression in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
}
  );
})();
