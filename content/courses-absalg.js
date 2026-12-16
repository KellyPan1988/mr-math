/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "group",
  "title_zh": "群",
  "title_en": "Group",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "absalg",
  "level": [
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "群是“带一种可逆运算的集合”：满足封闭、结合律、有单位元、每个元素有逆元。它抽象了“对称”与“可撤销操作”——是代数结构的大门。",
  "core_en": "A group is a set with one reversible operation: closure, associativity, an identity, and an inverse for every element. It abstracts 'symmetry' and 'undoable operations' — the gateway to algebraic structures.",
  "pro_zh": "(G,·) 是群 ⇔ 封闭、结合、(∃e) a·e=e·a=a、(∀a)(∃a⁻¹) a·a⁻¹=e。可交换（ab=ba）则称阿贝尔群。例子：整数加法群、旋转对称群、模 n 乘法群。",
  "pro_en": "(G,·) is a group ⇔ closure, associativity, identity e, inverse a⁻¹ for all a. Commutative (ab=ba) ⇒ Abelian. Examples: integers under +, rotation-symmetry group, multiplicative group mod n.",
  "analogy_zh": "像一支有“撤销键”的舞步集合：任意两步能合成一步（封闭），先合哪两步结果一样（结合），有“不动”那步（单位元），每步都能反着跳回（逆元）。",
  "analogy_en": "Like a dance set with an undo key: any two steps compose (closure), grouping doesn't matter (associative), a 'do nothing' step (identity), every step reversible (inverse).",
  "analogyLimit_zh": "舞步类比失效：群运算不要求“顺序无关”（非阿贝尔群 ab≠ba），且群是极抽象的公理结构，类比难以表达非交换的微妙。",
  "analogyLimit_en": "The dance analogy breaks: group operation needn't commute (non-Abelian ab≠ba), and a group is an abstract axiom system the analogy can't fully convey.",
  "derivation_zh": "从对称性操作（旋转、置换）归纳出四条公理；群的公理保证“方程 ax=b 在群内恒有唯一解 x=a⁻¹b”——这正是可逆性的代数表述。",
  "derivation_en": "From symmetry operations (rotations, permutations) distill four axioms; they guarantee 'ax=b has a unique solution x=a⁻¹b in the group' — the algebraic form of invertibility.",
  "examples": [
    {
      "q_zh": "非零实数乘法构成群吗？",
      "q_en": "Do nonzero reals under × form a group?",
      "a_zh": "是（单位元1，逆元1/x）。",
      "a_en": "Yes (identity 1, inverse 1/x)."
    },
    {
      "q_zh": "自然数加法是群吗？",
      "q_en": "Are natural numbers under + a group?",
      "a_zh": "否（缺逆元，如 3 没有自然数加数得0）。",
      "a_en": "No (no inverses, e.g. 3 has no natural x with 3+x=0)."
    }
  ],
  "boundary_zh": "反例：群不一定交换（如 3×3 可逆矩阵乘法、对称群 S₃ 非阿贝尔）；半群/幺半群只满足部分公理，不是群。",
  "boundary_en": "Counterexample: groups needn't commute (e.g. invertible 3×3 matrices, S₃ non-Abelian); semigroups/monoids satisfy fewer axioms, not groups.",
  "feynman_zh": "用自己的话说：群的四条公理在防止什么？为什么“对称性”常用群描述？",
  "feynman_en": "What do the four group axioms prevent? Why are symmetries described by groups?",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "晶体对称、粒子分类（标准模型）都用语群（李群/表示论）。",
      "scene_en": "Crystal symmetry and particle classification (Standard Model) use groups (Lie/representation theory).",
      "why_zh": "对称性=守恒律（诺特定理），群是对称的数学语言。",
      "why_en": "Symmetry=conservation (Noether); groups are symmetry's language.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "密码学（椭圆曲线）、纠错码都建在有限群/域上。",
      "scene_en": "Cryptography (elliptic curves) and codes rest on finite groups/fields.",
      "why_zh": "群的可逆与离散对数难题是安全基础。",
      "why_en": "Group invertibility and discrete-log hardness underpin security.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述群四公理；3 天后验证整数加法群；7 天后举一个非阿贝尔群。",
  "review_en": "Re-state the four group axioms tomorrow; verify integers under + in 3 days; give a non-Abelian group in 7 days.",
  "lenses": [
    "physics",
    "programming"
  ]
},
{
  "id": "subgroup_hom",
  "title_zh": "子群与同态",
  "title_en": "Subgroup & Homomorphism",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "absalg",
  "level": [
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "子群是“群里的群”——原群的子集若自身也成群（对运算和逆封闭）就是子群。同态则是“保结构的映射” f(ab)=f(a)f(b)：它把两个群联系起来，让我们用简单群研究复杂群。",
  "core_en": "A subgroup is a 'group within a group' — a subset that is itself a group. A homomorphism is a structure-preserving map f(ab)=f(a)f(b): it links two groups, letting us study complex groups via simpler ones.",
  "pro_zh": "H≤G ⇔ H 非空、对运算与逆封闭（或 a,b∈H⇒ab⁻¹∈H）。同态 f:G→H 满足 f(ab)=f(a)f(b)；核 ker f 是子群，像 im f 也是群。同构=双射同态（两群“本质相同”）。",
  "pro_en": "H≤G ⇔ non-empty, closed under operation and inverse (or a,b∈H⇒ab⁻¹∈H). Homomorphism f(ab)=f(a)f(b); kernel and image are subgroups. Isomorphism = bijective homomorphism (groups 'essentially equal').",
  "analogy_zh": "像大团体里的小圈子（子群），以及两团体间“按规则对应”的翻译官（同态）——翻译官保住了组合规则。",
  "analogy_en": "Like a clique within a big group (subgroup), and a translator between two groups (homomorphism) who preserves the combination rules.",
  "analogyLimit_zh": "圈子/翻译类比失效：子群必须是整块的子结构（不能随便挑人），同态不要求一一对应（多对一也行），类比掩盖了核/像的精确性。",
  "analogyLimit_en": "The clique/translator analogy breaks: a subgroup must be a self-contained substructure; a homomorphism needn't be one-to-one (many-to-one ok); analogy hides exact kernel/image.",
  "derivation_zh": "子群判别用“a,b∈H⇒ab⁻¹∈H”一次性验证；同态由 f(ab)=f(a)f(b) 推出 f(e)=e'、f(a⁻¹)=f(a)⁻¹，故核与像自然成子群。",
  "derivation_en": "Subgroup test: a,b∈H⇒ab⁻¹∈H (one-shot check). Homomorphism f(ab)=f(a)f(b) implies f(e)=e', f(a⁻¹)=f(a)⁻¹, so kernel/image are subgroups.",
  "examples": [
    {
      "q_zh": "偶数集合是整数加法群的子群吗？",
      "q_en": "Are even integers a subgroup of ℤ under +?",
      "a_zh": "是（对+和取负封闭）。",
      "a_en": "Yes (closed under + and negation)."
    },
    {
      "q_zh": "同态与同构差在哪？",
      "q_en": "How do homomorphism and isomorphism differ?",
      "a_zh": "同构多了“双射”，两群等价；同态可多对一。",
      "a_en": "Isomorphism adds 'bijective' (groups equivalent); homomorphism may be many-to-one."
    }
  ],
  "boundary_zh": "反例：子集未必是子群（要对运算逆封闭）；同态的核是正规子群才有自然的商群；同态不保大小只保结构。",
  "boundary_en": "Counterexample: a subset needn't be a subgroup (must close under op/inverse); the kernel is normal for a quotient group; homomorphisms preserve structure, not size.",
  "feynman_zh": "用自己的话说：子群判别为什么只用“ab⁻¹”？同态在“保”什么？",
  "feynman_en": "Why does the subgroup test use only 'ab⁻¹'? What does a homomorphism preserve?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "对称群同态用于哈希、纠错、群签名。",
      "scene_en": "Symmetric-group homomorphisms power hashing, codes, group signatures.",
      "why_zh": "结构保持的映射能在不安全信道上做校验。",
      "why_en": "Structure-preserving maps enable verification over insecure channels.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "规范对称的自同构群描述基本相互作用。",
      "scene_en": "Gauge-symmetry automorphism groups describe fundamental interactions.",
      "why_zh": "同态/表示把抽象对称落到具体物理态上。",
      "why_en": "Homomorphisms/representations land abstract symmetry onto physical states.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述子群判别与同态定义；3 天后验偶数子群；7 天后讲核与像。",
  "review_en": "Re-state the subgroup test and homomorphism def tomorrow; verify even integers in 3 days; explain kernel and image in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "ring",
  "title_zh": "环",
  "title_en": "Ring",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "absalg",
  "level": [
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "环是“带两种运算（加法群+乘法）的集合”：加法成阿贝尔群，乘法只要求结合与对加法的分配。它统一了整数、多项式、矩阵——是数系与代数的通用框架。",
  "core_en": "A ring is a set with two operations (an additive Abelian group + multiplication): addition is an Abelian group; multiplication need only be associative and distribute over addition. It unifies integers, polynomials, matrices — the general frame for number systems and algebra.",
  "pro_zh": "环 (R,+,·)：加法阿贝尔群、乘法结合、a(b+c)=ab+ac 与 (a+b)c=ac+bc。可交换环要求乘法交换；有乘法单位元称含幺环；乘法可逆元素构成单位群。",
  "pro_en": "Ring (R,+,·): additive Abelian group, multiplicative associativity, distributivity. Commutative if · commutes; with multiplicative identity ⇒ unital; invertible elements form the unit group.",
  "analogy_zh": "像一座“既能量又能量率”的集市：加法像凑份子（成群），乘法像批量计价（结合+分配），两者通过分配率联动。",
  "analogy_en": "Like a market doing both 'pooling' (addition, a group) and 'bulk pricing' (multiplication, associative+distributive), linked by distributivity.",
  "analogyLimit_zh": "集市类比失效：环的乘法可能不交换、可能没有单位元、可能没有逆；整数只是最常见的一种环，类比覆盖不了矩阵环等非交换情形。",
  "analogyLimit_en": "The market analogy breaks: ring multiplication may be non-commutative, lack identity, or lack inverses; integers are just the commonest ring, unlike matrix rings.",
  "derivation_zh": "把整数环的公理抽象化：保留加法群与分配律，弱化乘法（只结合），得到一般环；由此整数、多项式、矩阵同属“环家族”，可统一研究。",
  "derivation_en": "Abstract the integer-ring axioms: keep the additive group and distributivity, weaken multiplication (associative only), yielding general rings; integers, polynomials, matrices share the 'ring family'.",
  "examples": [
    {
      "q_zh": "2×2 实数矩阵构成环吗？",
      "q_en": "Do 2×2 real matrices form a ring?",
      "a_zh": "是（加成群、乘结合、分配），但乘法不交换、不可逆矩阵无逆。",
      "a_en": "Yes (additive group, mult associative, distributive) but non-commutative, non-invertibles exist."
    },
    {
      "q_zh": "环与域差在哪？",
      "q_en": "How does a ring differ from a field?",
      "a_zh": "域要求非零元乘法都可逆且交换；环不要求（如整数不可逆）。",
      "a_en": "A field needs all nonzero elements invertible and commutative; a ring doesn't (e.g. integers aren't invertible)."
    }
  ],
  "boundary_zh": "反例：环不一定有乘法单位元（如偶数环）；不一定交换（矩阵环）；不一定每个非零元可逆（整数环）。",
  "boundary_en": "Counterexample: a ring needn't have a multiplicative identity (even integers); needn't commute (matrix ring); needn't have invertible nonzeros (integers).",
  "feynman_zh": "用自己的话说：环比群多了什么？为什么整数、多项式、矩阵都是环？",
  "feynman_en": "What does a ring add beyond a group? Why are integers, polynomials, matrices all rings?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "多项式环用于编码（Reed–Solomon）、椭圆曲线算术。",
      "scene_en": "Polynomial rings power coding (Reed–Solomon) and elliptic-curve arithmetic.",
      "why_zh": "环结构让有限域上的运算高效且可证明。",
      "why_en": "Ring structure makes finite-field arithmetic efficient and provable.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "模运算环（模 n 整数）是密码与校验的基础。",
      "scene_en": "The ring of integers mod n underpins cryptography and checksums.",
      "why_zh": "环上的算术既是高效的又是难逆的。",
      "why_en": "Ring arithmetic is both efficient and hard to invert.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述环的公理；3 天后说明矩阵环非交换；7 天后对比环与域。",
  "review_en": "Re-state ring axioms tomorrow; show matrix rings are non-commutative in 3 days; contrast ring vs field in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "field",
  "title_zh": "域",
  "title_en": "Field",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "absalg",
  "level": [
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "域是“能自由做加减乘除（除零外）”的集合：加法和乘法都是阿贝尔群（乘法去掉 0），且分配成立。有理数、实数、复数、有限域都是域——是线性代数与编码的舞台。",
  "core_en": "A field is a set where you can freely add, subtract, multiply, divide (except by 0): both addition and multiplication are Abelian groups (excluding 0 for multiplication), with distributivity. Rationals, reals, complexes, finite fields are fields — the stage of linear algebra and coding.",
  "pro_zh": "域满足：加法阿贝尔群、乘法（去0）阿贝尔群、分配率。有限域 GF(pⁿ) 存在且唯一（同构意义）；特征 p 满足 p·1=0。",
  "pro_en": "A field: additive Abelian group, multiplicative (minus 0) Abelian group, distributivity. Finite fields GF(pⁿ) exist and are unique up to isomorphism; characteristic p satisfies p·1=0.",
  "analogy_zh": "像一套“四则运算都顺滑”的数系：无论加减乘除（除0），结果都还在体系内，不卡壳。",
  "analogy_en": "Like a number system where all four operations flow smoothly: add/subtract/multiply/divide (≠0), results stay in the system.",
  "analogyLimit_zh": "数系类比失效：有限域（如模 5）里“大小”“连续”都不存在，却仍是域；域强调的是代数封闭性，不是数值直觉。",
  "analogyLimit_en": "The number-system analogy breaks: finite fields (mod 5) have no 'order' or 'continuity' yet are fields; a field emphasizes algebraic closure, not numeric intuition.",
  "derivation_zh": "从有理数域抽象：加法群+乘法群+分配，去掉“大小”得一般域；有限域由素数幂阶构造，是编码与密码的核心。",
  "derivation_en": "Abstract from ℚ: additive group + multiplicative group + distributivity, dropping 'order' yields general fields; finite fields of prime-power order are central to coding and crypto.",
  "examples": [
    {
      "q_zh": "模 5 的剩余类 {0,1,2,3,4} 是域吗？",
      "q_en": "Residues mod 5 {0..4}: a field?",
      "a_zh": "是（5 为素数，每非零元有逆）。",
      "a_en": "Yes (5 prime; every nonzero has an inverse)."
    },
    {
      "q_zh": "整数集是域吗？",
      "q_en": "Are integers a field?",
      "a_zh": "不是（如 2 没有整数逆）。",
      "a_en": "No (e.g. 2 has no integer inverse)."
    }
  ],
  "boundary_zh": "反例：环升级为域需“非零元乘法可逆且交换”；特征 p 的域里 p 个 1 相加为 0，与实数域直觉相反。",
  "boundary_en": "Counterexample: upgrading ring→field needs invertible+commutative nonzero multiplication; in characteristic p, p copies of 1 sum to 0, opposite to real intuition.",
  "feynman_zh": "用自己的话说：域比环强在哪？为什么模 5 能成域而整数不能？",
  "feynman_en": "What makes a field stronger than a ring? Why mod 5 is a field but integers aren't?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "有限域 GF(2⁸) 是 AES 加密、CRC 校验的运算舞台。",
      "scene_en": "Finite field GF(2⁸) is the arithmetic stage of AES and CRC.",
      "why_zh": "域的“每元可逆”让加密变换可精确反算。",
      "why_en": "Field invertibility lets encryption be exactly reversible.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "纠错码（里德-所罗门）在有限域上重建丢失数据。",
      "scene_en": "Reed–Solomon codes reconstruct lost data over finite fields.",
      "why_zh": "域运算让冗余校验既强又高效。",
      "why_en": "Field arithmetic makes redundancy both strong and efficient.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述域的公理；3 天后说明模5成域；7 天后讲特征 p。",
  "review_en": "Re-state field axioms tomorrow; show mod 5 is a field in 3 days; explain characteristic p in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "cyclic_group",
  "title_zh": "循环群",
  "title_en": "Cyclic Group",
  "subjectId": "algebra",
  "subject_zh": "代数",
  "subject_en": "Algebra",
  "courseId": "absalg",
  "level": [
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "循环群是由“一个元素反复运算生成”的群：所有元素都是某个生成元 g 的幂（g⁰,e,g,g²,…）。它是最简单的群，却撑起了模运算与离散对数。",
  "core_en": "A cyclic group is generated by repeatedly applying the operation to one element: every element is a power of a generator g (g⁰=e,g,g²,…). The simplest group, yet it underpins modular arithmetic and discrete logarithms.",
  "pro_zh": "群 G 循环 ⇔ ∃g, G={gⁿ:n∈ℤ}。n 阶循环群同构于 ℤ_n（加法模 n）；无限循环群同构于 ℤ。生成元个数 = φ(n)。",
  "pro_en": "G cyclic ⇔ ∃g with G={gⁿ}. Order-n cyclic ≅ ℤ_n; infinite cyclic ≅ ℤ. Number of generators = φ(n).",
  "analogy_zh": "像一队人按“前进一格”的同一动作循环：只要一个起步指令，全队位置都由其重复生成。",
  "analogy_en": "Like a squad moving by 'step forward one' repeatedly: one start command generates every position by repetition.",
  "analogyLimit_zh": "小队类比失效：循环群可能是无限（整数）或有限（模 n），且生成元不一定唯一（如 ℤ₇ 有 φ(7)=6 个生成元），类比难表达。",
  "analogyLimit_en": "The squad analogy breaks: cyclic groups can be infinite (ℤ) or finite (mod n), and generators aren't unique (ℤ₇ has φ(7)=6), hard to convey.",
  "derivation_zh": "由一个生成元 g 的全体幂构成子群；若该群有限阶 n，则 gⁿ=e 且互异幂恰 n 个。模 n 加法群中 1 是生成元，故循环。",
  "derivation_en": "All powers of a generator g form a subgroup; if finite order n, gⁿ=e and the n powers are distinct. In ℤ_n, 1 is a generator, so it's cyclic.",
  "examples": [
    {
      "q_zh": "ℤ_7（模7加法）是循环群吗？生成元？",
      "q_en": "ℤ_7 additive: cyclic? generators?",
      "a_zh": "是；1 是生成元，φ(7)=6 个生成元（1,2,3,4,5,6 中除7倍数外都行，实际是 1,2,3,4,5,6）。",
      "a_en": "Yes; 1 is a generator; φ(7)=6 generators."
    },
    {
      "q_zh": "为什么循环群“最简单”？",
      "q_en": "Why is a cyclic group 'simplest'?",
      "a_zh": "只由一个元素决定，结构完全已知（同构于 ℤ 或 ℤ_n）。",
      "a_en": "Determined by one element; structure fully known (≅ ℤ or ℤ_n)."
    }
  ],
  "boundary_zh": "反例：并非所有群都循环（如克莱因四元群、S₃）；循环群必阿贝尔，但阿贝尔群未必循环。",
  "boundary_en": "Counterexample: not all groups are cyclic (Klein four-group, S₃); cyclic ⇒ Abelian, but Abelian ⇏ cyclic.",
  "feynman_zh": "用自己的话说：循环群为什么“由一个人决定”？φ(n) 在数什么？",
  "feynman_en": "Why is a cyclic group 'decided by one element'? What does φ(n) count?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "椭圆曲线/模幂密码依赖循环群与离散对数难题。",
      "scene_en": "ECC/modular-exponentiation crypto relies on cyclic groups and the discrete-log problem.",
      "why_zh": "循环群的生成元让“正向易、反向难”成立。",
      "why_en": "The generator makes 'forward easy, reverse hard' work.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "一次性口令（OTP）、密钥交换用模循环群的离散对数。",
      "scene_en": "OTP and key exchange use discrete logs in modular cyclic groups.",
      "why_zh": "循环群结构是安全协议的数学底座。",
      "why_en": "Cyclic-group structure is the base of secure protocols.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述循环群定义；3 天后验证 ℤ_7 循环；7 天后讲 φ(n) 与生成元个数。",
  "review_en": "Re-state cyclic group definition tomorrow; verify ℤ_7 cyclic in 3 days; explain φ(n) and generator count in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
}
  );
})();
