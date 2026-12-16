/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "category_functor",
  "title_zh": "范畴、函子与自然变换",
  "title_en": "Categories, Functors & Natural Transformations",
  "subjectId": "logic",
  "subject_zh": "逻辑与基础",
  "subject_en": "Logic & Foundations",
  "courseId": "category",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "范畴论不问「对象内部是什么」，只问「对象之间怎么连」：范畴=对象+态射；函子=范畴之间的映射；自然变换=函子之间的映射。它是数学的「通用语法」，把群、拓扑空间、向量空间放进同一套语言。",
  "core_en": "Category theory ignores what objects are and asks how they connect: category = objects + morphisms; functor = map between categories; natural transformation = map between functors. It is math's universal grammar, putting groups, spaces and vector spaces in one language.",
  "pro_zh": "范畴 C 含对象 Ob(C)、态射 Hom(A,B)、复合 ∘ 与恒等态射 id，满足结合律与单位律。函子 F:C→D 保持对象、态射、复合与恒等。自然变换 η:F⇒G 是一族态射 η_A:F(A)→G(A)，对任意 f:A→B 满足 G(f)∘η_A=η_B∘F(f)（自然性方块交换）。例子：群、环、拓扑空间各自成范畴；forgetful 函子忘掉结构；对偶空间是反变函子。",
  "pro_en": "A category C has objects, morphisms Hom(A,B), composition and identities obeying associativity/unit laws. A functor F:C→D preserves objects, morphisms, composition and identities. A natural transformation η:F⇒G is a family η_A:F(A)→G(A) with G(f)∘η_A=η_B∘F(f) for all f (naturality square commutes). Examples: categories of groups/rings/spaces; forgetful functors; dual space is contravariant.",
  "analogy_zh": "像「翻译」与「翻译规则」：范畴是不同语言的社群，函子是把一种语言的句子翻成另一种的翻译器；自然变换是「无论原文怎么变，两种翻译方式都保持一致的对照表」——这就是交换方块的含义。",
  "analogy_en": "Like translation: categories are language communities, functors translate between them; a natural transformation is a 'alignment table' showing two translation methods stay consistent however the source changes — the commuting square.",
  "analogyLimit_zh": "类比失效点：范畴论的态射不一定是函数（可是关系、射线、证明），「翻译」比喻太窄；自然性的严格含义是方块交换，日常「自然」一词带主观色彩，容易误解。",
  "analogyLimit_en": "The analogy breaks: morphisms needn't be functions (they can be relations, paths, proofs); and naturality is a precise commuting condition, unlike everyday 'natural'.",
  "derivation_zh": "从具体范畴抽象：观察群同态、连续映射、线性映射都满足「可复合、有恒等、满足结合律」，把这些共同结构抽出即得范畴定义。函子保持结构，故把范畴的交换图映到另一个范畴的交换图。自然变换的交换方块保证 η 对态射「无偏」：先变换再映射 = 先映射再变换。Yoneda 引理进一步说：一个对象完全由它与其他对象的关系（ Hom(−,A) ）决定，这是「只问连接」哲学的巅峰。",
  "derivation_en": "Abstract from concrete categories: group homomorphisms, continuous maps and linear maps all compose with identities and associativity — axiomatise that. Functors preserve structure, hence commute diagrams. The naturality square says 'transform then map = map then transform'. Yoneda's lemma crowns the philosophy: an object is determined by its relations to all others (Hom(−,A)).",
  "examples": [
    {
      "q_zh": "给出「从群范畴到集合范畴」的一个函子。",
      "q_en": "Give a functor from groups to sets.",
      "a_zh": "遗忘函子 U:Grp→Set，把群送到其底层集合、群同态送到底层函数，忘掉运算结构。",
      "a_en": "The forgetful functor U:Grp→Set sends a group to its underlying set and a homomorphism to its underlying function."
    },
    {
      "q_zh": "自然变换的例子？",
      "q_en": "An example of a natural transformation?",
      "a_zh": "向量空间范畴上，恒等函子 Id 与「取双重对偶」函子 ** 之间有自然变换 v↦(f↦f(v))（有限维时是同构）。",
      "a_en": "On vector spaces, Id and the double-dual functor have a natural transformation v↦(f↦f(v)) (an isomorphism in finite dimensions)."
    }
  ],
  "boundary_zh": "反例：「大范畴」（如所有集合的范畴）在 ZF 中要小心处理（真类问题）；不是所有函子都有自然变换；自然变换要求方块严格交换，近似交换不算。",
  "boundary_en": "Caveats: 'large categories' need care in ZF (proper classes). Not all functor pairs admit natural transformations. Natural transformations require strictly commuting squares, not approximations.",
  "feynman_zh": "讲清：范畴为什么不看对象内部？函子保持什么？自然变换的交换方块在说什么？",
  "feynman_en": "Explain why categories ignore internals, what functors preserve, and what the naturality square means.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "函数式编程的类型、泛型与 Monad 本质上是范畴论概念（Monad=自函子上的单子）。",
      "scene_en": "Types, generics and monads in functional programming are category-theoretic (a monad is a monoid in the endofunctor category).",
      "why_zh": "掌握范畴语言能看透抽象接口的本质。",
      "why_en": "Category language reveals the essence of abstract interfaces.",
      "lens": "programming"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "系统架构中的「抽象层之间的映射一致性」可借函子与自然变换建模。",
      "scene_en": "Consistency of mappings between abstraction layers in system architecture can be modelled by functors/natural transformations.",
      "why_zh": "帮助设计可组合、可迁移的模块体系。",
      "why_en": "Helps design composable, portable module systems.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后复述范畴/函子/自然变换定义；3 天后画一个自然性方块；7 天后用 Monad 例子解释范畴观点。",
  "review_en": "Restate the three definitions tomorrow; draw a naturality square in 3 days; explain a monad categorically in 7 days.",
  "lenses": [
    "programming",
    "design"
  ]
},
{
  "id": "limits_colimits",
  "title_zh": "极限与余极限",
  "title_en": "Limits & Colimits",
  "subjectId": "logic",
  "subject_zh": "逻辑与基础",
  "subject_en": "Logic & Foundations",
  "courseId": "category",
  "level": [
    "grad"
  ],
  "diagram": "set",
  "core_zh": "范畴里的「极限」是把一族对象按图拼接出的通用构造：乘积、拉回、等化子都是极限；余极限（余积、推出、余等化子）是它的对偶。它把「拼装」与「粘合」统一成一套普适语法。",
  "core_en": "A categorical limit is a universal way to glue a diagram of objects: products, pullbacks, equalisers are limits; colimits (coproducts, pushouts, coequalisers) are dual. It unifies 'assembling' and 'gluing' into one grammar.",
  "pro_zh": "极限 cone 是对象 L 配一族态射 L→Dᵢ 与图兼容，且对任意其他 cone 存在唯一态射因子化通过 L（通用性质）。余极限对偶：余锥 Dᵢ→C，唯一因子化。常见：乘积 ∏、余积 ∐、拉回（纤维积）、推出、等化子、余等化子。完备范畴有所有小极限；集合、群、拓扑空间范畴完备且余完备。",
  "pro_en": "A limit is an object L with maps L→Dᵢ compatible with the diagram, universal among such cones (unique factorisation). Colimits are dual. Common ones: products, coproducts, pullbacks, pushouts, equalisers, coequalisers. Complete categories have all small limits; Set, Grp, Top are complete and cocomplete.",
  "analogy_zh": "像「按图纸拼装家具」：极限是按若干约束条件拼出的「最一般的成品」——任何别的成品都能由它调整得到（唯一因子化）；余极限像把几块木板粘成一件，也是「最一般」的粘法。",
  "analogy_en": "Like assembling furniture from a plan: a limit is the 'most general' finished piece satisfying constraints — any other piece factors through it uniquely. A colimit is the 'most general' gluing of pieces.",
  "analogyLimit_zh": "类比失效点：范畴极限与分析里的极限（数列收敛）不是一回事，只是都叫「极限」；通俗比喻传达不了「唯一因子化」这条严格的通用性质。",
  "analogyLimit_en": "The analogy breaks: categorical limits aren't analytic limits (sequence convergence) despite the name; the picture misses the strict universal property of unique factorisation.",
  "derivation_zh": "以乘积为例：A×B 配投影 π₁,π₂，对任意 X 及映射 f:X→A,g:X→B，存在唯一 ⟨f,g⟩:X→A×B 使 π₁⟨f,g⟩=f、π₂⟨f,g⟩=g。这条通用性质完全刻画乘积（差同构唯一），故可脱离具体构造定义。拉回是「在共同目标上的乘积」：对 f:A→C,g:B→C，拉回 A×_C B 是满足 f∘p₁=g∘p₂ 的最一般对象。对偶地定义余积、推出。",
  "derivation_en": "For products: A×B with projections π₁,π₂; any f:X→A, g:X→B factors uniquely through ⟨f,g⟩. This universal property characterises the product up to unique isomorphism, so it can be defined without construction. Pullback is 'product over a common base' for f:A→C, g:B→C. Dually define coproducts and pushouts.",
  "examples": [
    {
      "q_zh": "集合范畴里两个集合的余积是什么？",
      "q_en": "What is the coproduct of two sets?",
      "a_zh": "不相交并 A⊔B（把元素标上来源以避免重叠），带两个嵌入映射。",
      "a_en": "The disjoint union A⊔B with two inclusions."
    },
    {
      "q_zh": "拉回在数据库里对应什么？",
      "q_en": "What does a pullback correspond to in databases?",
      "a_zh": "关系连接（join）：按共同字段把两张表对齐，只保留匹配的行。",
      "a_en": "A relational join: aligning two tables on a common field, keeping matching rows."
    }
  ],
  "boundary_zh": "反例：「完备」只保证小图（small diagram）的极限存在；大图需要额外条件。通用性质只确定到「唯一同构」，不存在绝对唯一的乘积对象。",
  "boundary_en": "Caveats: completeness covers small diagrams only; large diagrams need extra assumptions. Universal properties determine objects only up to unique isomorphism.",
  "feynman_zh": "讲清：通用性质是什么？为什么它比具体构造更重要？拉回与乘积有什么关系？",
  "feynman_en": "Explain universal properties, why they matter more than constructions, and how pullbacks relate to products.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "类型系统中的积类型、和类型、代数数据类型对应范畴的积与余积。",
      "scene_en": "Product/sum types and algebraic data types correspond to categorical products/coproducts.",
      "why_zh": "通用性质指导 API 与 DSL 的设计。",
      "why_en": "Universal properties guide API and DSL design.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "数据集成中的 join 本质上是拉回，理解通用性质能优化多表对齐逻辑。",
      "scene_en": "Joins in data integration are pullbacks; universal properties help optimise multi-table alignment.",
      "why_zh": "把工程操作上升为可推理的结构。",
      "why_en": "Turns engineering operations into reasoning-friendly structure.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述极限的通用性质；3 天后举例乘积与余积；7 天后解释拉回与 join 的关系。",
  "review_en": "Restate the universal property tomorrow; give product/coproduct examples in 3 days; relate pullbacks to joins in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
}
  );
})();
