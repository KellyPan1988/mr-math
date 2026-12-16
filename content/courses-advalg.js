/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "polynomial_ring",
  "title_zh": "多项式环",
  "title_en": "Polynomial Rings",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "courseId": "advalg",
  "core_zh": "把多项式当成\"数\"来做加法和乘法，就得到多项式环 F[x]。它保留了整数环的许多性质，却多了\"次数\"这把尺子。",
  "core_en": "Treating polynomials as \"numbers\" under addition and multiplication gives the ring F[x]. It keeps many integer-ring properties but adds a ruler called degree.",
  "pro_zh": "F[x] 对加法、乘法封闭，有零元与单位元；带余除法：任意 f 除以非零 g，存在唯一 q、r 使 f=qg+r 且 deg r<deg g。",
  "pro_en": "F[x] is closed under + and × with 0 and 1; division algorithm: for f and nonzero g there are unique q, r with f=qg+r and deg r<deg g.",
  "analogy_zh": "像整数除法带余数：17=5×3+2，多项式也能\"商+余数\"。",
  "analogy_en": "Like integer division with remainder: 17=5×3+2; polynomials also split into quotient plus remainder.",
  "analogyLimit_zh": "整数的\"大小\"是数值，多项式的\"大小\"是次数；次数不满足加法单调，不能把所有整数直觉搬过来。",
  "analogyLimit_en": "Integer \"size\" is numerical while polynomial \"size\" is degree, which is not additive-monotone — do not import all integer intuition.",
  "derivation_zh": "从长除法逐项消去最高次项出发，每步降低 deg r，必定终止；唯一性由次数估计反证得到。",
  "derivation_en": "Long division cancels leading terms step by step, strictly lowering deg r, so it terminates; uniqueness follows by a degree argument.",
  "examples": [
    {
      "q_zh": "在 ℝ[x] 中用 x²+1 除 x³+x+1，求商与余数。",
      "q_en": "In ℝ[x] divide x³+x+1 by x²+1; find quotient and remainder.",
      "a_zh": "商 x，余数 1：x³+x+1 = x(x²+1) + 1。",
      "a_en": "Quotient x, remainder 1: x³+x+1 = x(x²+1) + 1."
    }
  ],
  "boundary_zh": "带余除法要求除式非零且系数在域中；在一般整环上不一定成立。",
  "boundary_en": "Division with remainder needs a nonzero divisor over a field; it can fail over a general integral domain.",
  "feynman_zh": "为什么要研究多项式环？因为它是\"最简单的无限维结构\"，很多代数难题先在这里试出来。",
  "feynman_en": "Why study polynomial rings? They are the simplest infinite-dimensional structures where hard algebra can be tested first.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "纠错码把比特串编码为多项式，用带余除法检测传输错误。",
      "scene_en": "Error-correcting codes encode bit strings as polynomials and detect corruption by division remainders.",
      "why_zh": "理解余数结构，才能知道为什么某些校验位能定位错误位置。",
      "why_en": "Understanding remainders explains why certain parity bits locate errors.",
      "lens": "programming"
    }
  ],
  "review_zh": "回忆带余除法与整除判定：f 被 (x−a) 整除当且仅当 f(a)=0。",
  "review_en": "Recall division and divisibility: f is divisible by (x−a) iff f(a)=0.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "minimal_polynomial",
  "title_zh": "极小多项式",
  "title_en": "Minimal Polynomial",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "grad"
  ],
  "diagram": "matrix",
  "courseId": "advalg",
  "core_zh": "对代数元素 α，能\" annihilate 它\"（代入得 0）的次数最低、首项系数为 1 的多项式，叫 α 的极小多项式。",
  "core_en": "For an algebraic element α, the monic polynomial of least degree that vanishes at α is its minimal polynomial.",
  "pro_zh": "极小多项式不可约（否则可分解出更低次的零化多项式）；它整除任何以 α 为根的多项式。",
  "pro_en": "The minimal polynomial is irreducible (else a lower-degree annihilator exists) and divides every polynomial having α as a root.",
  "analogy_zh": "像\"最小配方\"：能恰好消灭 α 的最短说明书，其他配方都是它的倍数。",
  "analogy_en": "Like a minimal recipe: the shortest instruction that annihilates α; every other recipe is a multiple of it.",
  "analogyLimit_zh": "必须限定在基域上讨论；换一个基域，极小多项式会变。",
  "analogyLimit_en": "It is relative to a base field; change the field and the minimal polynomial changes.",
  "derivation_zh": "由域扩张中 α 的幂必然线性相关出发，取最小相关关系得到零化多项式；再用带余除法证明整除性。",
  "derivation_en": "Powers of α in a finite extension are linearly dependent; take the minimal relation, then use division to prove divisibility.",
  "examples": [
    {
      "q_zh": "求 √2 在 ℚ 上的极小多项式。",
      "q_en": "Find the minimal polynomial of √2 over ℚ.",
      "a_zh": "x²−2：它首一、不可约且 (√2)²−2=0。",
      "a_en": "x²−2: monic, irreducible, and (√2)²−2=0."
    }
  ],
  "boundary_zh": "超越元素（如 π 在 ℚ 上）没有极小多项式。",
  "boundary_en": "Transcendental elements such as π over ℚ have no minimal polynomial.",
  "feynman_zh": "它把\"一个元素\"翻译成\"一个多项式\"，于是可以用环论工具研究扩张域。",
  "feynman_en": "It translates an element into a polynomial, letting ring-theoretic tools study field extensions.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "有限域 GF(2ⁿ) 的运算依赖选定不可约多项式作为模数。",
      "scene_en": "Arithmetic in GF(2ⁿ) depends on choosing an irreducible polynomial as modulus.",
      "why_zh": "选错多项式会得到有零因子的结构，加密与编码直接失效。",
      "why_en": "A wrong choice yields zero divisors and breaks crypto and coding.",
      "lens": "programming"
    }
  ],
  "review_zh": "自问：为什么首一条件是必要的？为什么不可约？",
  "review_en": "Ask: why require monic? Why must it be irreducible?",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "jordan_form",
  "title_zh": "若尔当标准形",
  "title_en": "Jordan Normal Form",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "grad"
  ],
  "diagram": "eigenvector",
  "courseId": "advalg",
  "core_zh": "当矩阵不可对角化时，若尔当形是\"最接近对角\"的标准形状：对角线上是特征值，上对角线上是 1。",
  "core_en": "When a matrix is not diagonalizable, the Jordan form is the closest thing to diagonal: eigenvalues on the diagonal, ones on the superdiagonal.",
  "pro_zh": "任意复矩阵相似于若尔当形；每个特征值对应若干若尔当块，块数等于特征子空间维数。",
  "pro_en": "Every complex matrix is similar to a Jordan form; each eigenvalue has blocks whose count equals the eigenspace dimension.",
  "analogy_zh": "像把一台机器拆成\"能独立运转的轮子\"和\"必须串联的齿轮组\"。",
  "analogy_en": "Like dismantling a machine into independently spinning wheels and gear chains that must move together.",
  "analogyLimit_zh": "若尔当形在复数域上才保证存在；实数域上可能出现实若尔当形，数值计算中它对扰动极敏感。",
  "analogyLimit_en": "Existence needs an algebraically closed field; real Jordan forms differ and the form is numerically unstable.",
  "derivation_zh": "从广义特征子空间链出发，取链底向量为基，逐个写出线性变换作用，得到上对角线为 1 的块。",
  "derivation_en": "Take bases from generalized eigenvector chains; writing the action in that basis produces blocks with ones above the diagonal.",
  "examples": [
    {
      "q_zh": "矩阵 [[2,1],[0,2]] 的若尔当形是什么？",
      "q_en": "What is the Jordan form of [[2,1],[0,2]]?",
      "a_zh": "它本身就是若尔当块 J₂(2)：特征值 2 重数 2，但只有一个线性无关特征向量。",
      "a_en": "It is already a Jordan block J₂(2): eigenvalue 2 twice but only one independent eigenvector."
    }
  ],
  "boundary_zh": "不要把它用于数值求幂：微小误差可能把 1 放大成巨大数。",
  "boundary_en": "Avoid it for numerical powers: tiny perturbations can blow up the superdiagonal ones.",
  "feynman_zh": "为什么需要它？因为矩阵函数 f(A) 的计算在若尔当形上变得几乎像标量计算。",
  "feynman_en": "Why need it? Matrix functions f(A) become almost scalar computations in Jordan form.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "马尔可夫链的长期行为可由转移矩阵的若尔当块判断收敛速度。",
      "scene_en": "Long-run behavior of Markov chains is read off Jordan blocks of the transition matrix.",
      "why_zh": "不理解不可对角化情形，会在状态合并时误判收敛。",
      "why_en": "Ignoring non-diagonalizable cases misjudges convergence when states merge.",
      "lens": "datascience"
    }
  ],
  "review_zh": "复习：几何重数与代数重数如何决定块的数量与大小？",
  "review_en": "Review: how do geometric and algebraic multiplicities determine block count and size?",
  "lenses": [
    "datascience",
    "engineering"
  ]
},
{
  "id": "bilinear_form",
  "title_zh": "双线性型",
  "title_en": "Bilinear Forms",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "matrix",
  "courseId": "advalg",
  "core_zh": "双线性型是把两个向量送成一个数的函数，且对每个变量分别线性。内积就是它的一个特例。",
  "core_en": "A bilinear form maps two vectors to a scalar and is linear in each argument separately; an inner product is a special case.",
  "pro_zh": "在有限维空间中，双线性型可用矩阵 A 表示：B(u,v)=uᵀAv；换基时 A 变为 PᵀAP。",
  "pro_en": "In finite dimensions, B(u,v)=uᵀAv; under a change of basis A becomes PᵀAP.",
  "analogy_zh": "像一台双输入秤：左右各放一个向量，读出它们的\"相互作用强度\"。",
  "analogy_en": "Like a two-pan scale: put a vector on each side and read off their interaction strength.",
  "analogyLimit_zh": "双线性不等于\"分别连续\"在无限维中自动成立；内积还要求对称正定，一般双线性型没有。",
  "analogyLimit_en": "Separate linearity is not separate continuity in infinite dimensions; symmetry and positivity are extra requirements.",
  "derivation_zh": "取一组基 eᵢ，令 aᵢⱼ=B(eᵢ,eⱼ)，由双线性展开任意 u、v，即得矩阵表达式。",
  "derivation_en": "Choose a basis, set aᵢⱼ=B(eᵢ,eⱼ), expand arbitrary u and v by bilinearity to get the matrix form.",
  "examples": [
    {
      "q_zh": "B(u,v)=u₁v₁−u₂v₂ 在 ℝ² 上的矩阵是什么？",
      "q_en": "What is the matrix of B(u,v)=u₁v₁−u₂v₂ on ℝ²?",
      "a_zh": "A=diag(1,−1)，它不是正定的，所以不是内积。",
      "a_en": "A=diag(1,−1); it is not positive definite, hence not an inner product."
    }
  ],
  "boundary_zh": "在复空间要区分双线性与半双线性（sesquilinear），内积通常是后者。",
  "boundary_en": "Over ℂ distinguish bilinear from sesquilinear forms; inner products are usually sesquilinear.",
  "feynman_zh": "为什么重要？因为度量、能量、惯性张量本质上都是双线性型。",
  "feynman_en": "Why it matters: metrics, energy and inertia tensors are all bilinear forms underneath.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "相对论的时空间隔是一个不定双线性型，符号差决定光锥结构。",
      "scene_en": "The spacetime interval in relativity is an indefinite bilinear form whose signature defines the light cone.",
      "why_zh": "搞错符号差会把类时与类空间混淆。",
      "why_en": "Wrong signature confuses timelike and spacelike separations.",
      "lens": "physics"
    }
  ],
  "review_zh": "自问：正定、对称、非退化三个条件各排除什么？",
  "review_en": "Ask: what does each of positive definite, symmetric, nondegenerate rule out?",
  "lenses": [
    "physics",
    "design"
  ]
},
{
  "id": "quotient_space",
  "title_zh": "商空间",
  "title_en": "Quotient Spaces",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "courseId": "advalg",
  "core_zh": "把一个子空间 W \"整体收缩成零\"，剩下的等价类构成商空间 V/W。维数是 dim V−dim W。",
  "core_en": "Collapsing a subspace W to zero yields the quotient V/W of cosets, with dimension dim V−dim W.",
  "pro_zh": "元素形如 v+W；加法与数乘良好定义；自然投影 π:V→V/W 是满线性映射，核为 W。",
  "pro_en": "Elements are cosets v+W; operations are well defined; the projection π:V→V/W is surjective with kernel W.",
  "analogy_zh": "像把地图上所有同一条街的房子看成\"同一地点\"，只关心街与街之间的相对位置。",
  "analogy_en": "Like treating all houses on the same street as one location, caring only how streets relate to each other.",
  "analogyLimit_zh": "商掉的对象必须真的是子空间；对一般子集得不到向量空间。",
  "analogyLimit_en": "You must quotient by a subspace; quotienting an arbitrary subset does not give a vector space.",
  "derivation_zh": "定义等价关系 u~v ⟺ u−v∈W，验证加法与数乘与代表元无关，再取代表元作基得到维数公式。",
  "derivation_en": "Define u~v iff u−v∈W, check operations are independent of representatives, then count basis representatives.",
  "examples": [
    {
      "q_zh": "设 W 是 ℝ³ 中 z=0 平面，V/W 的维数与代表元如何取？",
      "q_en": "Let W be the plane z=0 in ℝ³; what is dim V/W and a representative choice?",
      "a_zh": "维数 1；每个陪集可用 (0,0,z) 表示，商空间同构于 z 轴。",
      "a_en": "Dimension 1; each coset is represented by (0,0,z), so V/W is isomorphic to the z-axis."
    }
  ],
  "boundary_zh": "商映射丢失了 W 内部信息；想恢复必须额外指定补子空间。",
  "boundary_en": "The quotient discards information inside W; recovering it requires choosing a complement.",
  "feynman_zh": "为什么有用？因为\"只看差别的差别\"能把复杂约束变成自由变量。",
  "feynman_en": "Why useful? Looking only at differences modulo constraints turns complicated constraints into free variables.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "把程序按\"可观测行为\"分组，等价于对实现细节取商。",
      "scene_en": "Grouping programs by observable behavior is quotienting away implementation details.",
      "why_zh": "这解释了为什么接口测试能替换内部实现而不改变正确性。",
      "why_en": "This explains why interface tests survive internal rewrites.",
      "lens": "programming"
    }
  ],
  "review_zh": "复习第一同构定理：V/ker T ≅ im T。",
  "review_en": "Review the first isomorphism theorem: V/ker T ≅ im T.",
  "lenses": [
    "programming",
    "design"
  ]
},
{
  "id": "module_over_ring",
  "title_zh": "模",
  "title_en": "Modules over a Ring",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "grad"
  ],
  "diagram": "vector",
  "courseId": "advalg",
  "core_zh": "模就是\"系数来自环而不是域\"的向量空间。标量不能随意除，这是全部困难的来源。",
  "core_en": "A module is a vector space whose scalars come from a ring rather than a field; you cannot divide, and that is the source of all difficulty.",
  "pro_zh": "模 M 满足加法阿贝尔群与 R 作用四条公理；子模、商模、同态定理仍成立，但\"基\"不一定存在。",
  "pro_en": "M is an abelian group with an R-action satisfying four axioms; submodules, quotients and isomorphism theorems survive, but bases may not exist.",
  "analogy_zh": "像用\"整数倍\"而不是\"任意实数倍\"来拼向量：只能走整数步的格点。",
  "analogy_en": "Like building vectors with integer rather than real multiples: a lattice you can only step through in whole units.",
  "analogyLimit_zh": "不是所有模都自由；把向量空间的直觉（\"总有基\"）照搬会立刻出错。",
  "analogyLimit_en": "Not every module is free; importing the vector-space intuition that a basis always exists fails immediately.",
  "derivation_zh": "从环作用公理验证 r(0)=0、0x=0 等基本性质；再用例子 ℤ/2ℤ 展示非自由模。",
  "derivation_en": "Derive r(0)=0 and 0x=0 from axioms, then exhibit ℤ/2ℤ as a non-free module.",
  "examples": [
    {
      "q_zh": "ℤ 作为 ℤ-模是自由的吗？ℤ/2ℤ 呢？",
      "q_en": "Is ℤ free as a ℤ-module? What about ℤ/2ℤ?",
      "a_zh": "ℤ 自由，基为 {1}；ℤ/2ℤ 不自由，因为任何元素被 2 乘都变 0。",
      "a_en": "ℤ is free with basis {1}; ℤ/2ℤ is not, since 2 annihilates every element."
    }
  ],
  "boundary_zh": "有限生成模的结构定理需要主理想整环；一般环上分类极其困难。",
  "boundary_en": "Structure theorems need a principal ideal domain; classification over general rings is hard.",
  "feynman_zh": "为什么学模？因为线性代数在整数系数下失效时，模是正确的推广语言。",
  "feynman_en": "Why modules? When linear algebra fails over integers, modules are the right generalization.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "代数结构里的\"可加状态\"若系数来自离散环，就该用模而非向量空间建模。",
      "scene_en": "Additive states with discrete-ring coefficients should be modeled as modules, not vector spaces.",
      "why_zh": "误用域上的线性代数会悄悄假设可除，导致算法在整数系统上出错。",
      "why_en": "Misusing field linear algebra silently assumes divisibility and breaks integer algorithms.",
      "lens": "programming"
    }
  ],
  "review_zh": "自问：自由模与向量空间差在哪一步？",
  "review_en": "Ask: exactly which step separates a free module from a vector space?",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "galois_group",
  "title_zh": "伽罗瓦群",
  "title_en": "Galois Groups",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "set",
  "courseId": "advalg",
  "core_zh": "伽罗瓦群是\"保持基域不动、却能把根互相置换\"的自同构集合。方程的对称性被编码成一个群。",
  "core_en": "The Galois group consists of automorphisms fixing the base field while permuting roots — the symmetry of an equation encoded as a group.",
  "pro_zh": "伽罗瓦扩张中 |Gal(L/K)|=[L:K]；子域与子群一一对应（伽罗瓦对应），包含关系反向。",
  "pro_en": "For a Galois extension |Gal(L/K)|=[L:K]; subfields correspond anti-monotonically to subgroups.",
  "analogy_zh": "像给方程的根拍一张\"对称合影\"：哪些根交换后照片看起来完全一样。",
  "analogy_en": "Like a symmetry portrait of the roots: which swaps leave the picture unchanged.",
  "analogyLimit_zh": "只有正规且可分的扩张才是伽罗瓦扩张；一般扩张的结论会失效。",
  "analogyLimit_en": "Only normal and separable extensions are Galois; the correspondence fails otherwise.",
  "derivation_zh": "先证自同构由根的像唯一决定，再数出所有可能的根置换，最后用扩张次数验证数量吻合。",
  "derivation_en": "An automorphism is determined by root images; count admissible permutations and match with the extension degree.",
  "examples": [
    {
      "q_zh": "x²−2 在 ℚ 上的伽罗瓦群是什么？",
      "q_en": "What is the Galois group of x²−2 over ℚ?",
      "a_zh": "二阶群：恒等变换与 √2↦−√2 的共轭。",
      "a_en": "The group of order 2: identity and conjugation √2↦−√2."
    }
  ],
  "boundary_zh": "高次多项式伽罗瓦群计算困难；可解群只保证根式可解，不代表公式好用。",
  "boundary_en": "Computing Galois groups is hard; a solvable group gives radical solutions only in principle.",
  "feynman_zh": "为什么伟大？因为它把\"能不能用根式解方程\"变成了一个有限群的结构问题。",
  "feynman_en": "Why is it great? It turns \"solvable by radicals\" into a finite group structure question.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "晶体对称性用群分类，伽罗瓦对应提供了\"对称性↔子结构\"的通用模板。",
      "scene_en": "Crystal symmetries are classified by groups; Galois correspondence provides the general symmetry/substructure template.",
      "why_zh": "掌握这个模板，迁移到规范群与守恒律会快得多。",
      "why_en": "Mastering this template speeds up transfer to gauge groups and conservation laws.",
      "lens": "physics"
    }
  ],
  "review_zh": "复习：五次方程为什么一般不可根式求解？",
  "review_en": "Review: why is the general quintic not solvable by radicals?",
  "lenses": [
    "physics",
    "programming"
  ]
}
  );
})();
