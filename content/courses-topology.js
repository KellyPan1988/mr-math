/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "topo_space",
  "title_zh": "拓扑空间",
  "title_en": "Topological Space",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "topology",
  "level": [
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "拓扑学研究“连续、连通、洞”这类不依赖距离/角度的性质。拓扑空间用一组“开集”来定义：开集满足三条公理（空集与全集是开集、任意并开、有限交开）。这把“邻近”“连续”抽象到极致。",
  "core_en": "Topology studies properties like continuity, connectedness, holes — independent of distance/angle. A topological space is defined by a family of 'open sets' satisfying three axioms (∅ and whole set open; arbitrary unions open; finite intersections open). It abstracts 'nearness' and 'continuity' to the extreme.",
  "pro_zh": "拓扑 𝒯 是 X 的子集族，满足：∅,X∈𝒯；任意并∈𝒯；有限交∈𝒯。两点能否用开集分开（Hausdorff）、是否有“邻域”等由此定义。",
  "pro_en": "A topology 𝒯 on X: ∅,X∈𝒯; arbitrary unions in 𝒯; finite intersections in 𝒯. Separation (Hausdorff) and neighborhoods are defined from it.",
  "analogy_zh": "像不量尺寸只认“哪些区域算邻居”：把橡皮泥任意拉伸（不撕裂、不粘连）后，洞的数量不变——拓扑关心洞，不关心形状大小。",
  "analogy_en": "Like caring only 'which regions are neighbors' without measuring: stretch clay freely (no tear, no glue), holes stay — topology cares about holes, not size/shape.",
  "analogyLimit_zh": "橡皮泥类比失效：拓扑不依赖任何度量，甚至可以有“怪异”拓扑（离散/平凡拓扑）；“洞”要用同调严格定义，类比只是直觉。",
  "analogyLimit_en": "The clay analogy breaks: topology needs no metric at all, even 'weird' topologies exist; 'holes' are rigorously homology, not intuition.",
  "derivation_zh": "从度量空间（用距离定义开球→开集）抽象掉距离，只保留开集满足的三公理，得到一般拓扑空间——于是连续、收敛等可仅用开集定义。",
  "derivation_en": "From metric spaces (open balls→open sets), drop the distance and keep only the three axioms on open sets — yielding general topological spaces where continuity/convergence are defined via open sets alone.",
  "examples": [
    {
      "q_zh": "实数轴上开区间为什么是开集？",
      "q_en": "Why is an open interval on ℝ an open set?",
      "a_zh": "每点都有一小段完全包含在内的邻域。",
      "a_en": "Every point has a small fully-contained neighborhood."
    },
    {
      "q_zh": "离散拓扑是什么？",
      "q_en": "What is the discrete topology?",
      "a_zh": "每个单点集都开——所有子集都是开集。",
      "a_en": "Every singleton is open — all subsets are open."
    }
  ],
  "boundary_zh": "反例：不是所有子集族都成拓扑（要满足三公理）；同一个集合可带不同拓扑；开集不能等同于“不含边界点的区间”在一般空间。",
  "boundary_en": "Counterexample: not every family of subsets is a topology (needs the three axioms); the same set can carry different topologies; 'open' ≠ 'interval without endpoints' generally.",
  "feynman_zh": "用自己的话说：拓扑空间用“开集”在抽象什么？为什么它不关心距离？",
  "feynman_en": "What does a topological space abstract via 'open sets'? Why does it ignore distance?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "拓扑数据分析（TDA）用“持久同调”数数据的洞，抗噪。",
      "scene_en": "Topological Data Analysis (TDA) counts data's holes via persistent homology, noise-robust.",
      "why_zh": "拓扑特征比距离更稳，适合高维脏数据。",
      "why_en": "Topological features are stabler than distances, good for dirty high-dim data.",
      "lens": "datascience"
    },
    {
      "industry_zh": "programming",
      "industry_en": "Programming",
      "scene_zh": "网络拓扑描述节点连通结构（与具体距离无关）。",
      "scene_en": "Network topology describes connectivity (independent of physical distance).",
      "why_zh": "拓扑视角帮理解路由、容错。",
      "why_en": "Topological view aids routing and fault tolerance.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述拓扑三公理；3 天后举离散/平凡拓扑；7 天后讲“拓扑不关心距离”。",
  "review_en": "Re-state the three topology axioms tomorrow; give discrete/trivial topologies in 3 days; explain 'topology ignores distance' in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "continuity_topo",
  "title_zh": "连续与同胚",
  "title_en": "Continuity & Homeomorphism",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "topology",
  "level": [
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "拓扑意义下的连续：f 连续 ⇔ 开集的原像仍是开集（比 ε–δ 更本质）。若两个空间之间存在“双向连续”的双射，就叫同胚——它们拓扑上完全相同（一个能不撕不粘地变形成另一个）。",
  "core_en": "Topological continuity: f continuous ⇔ the preimage of every open set is open (more fundamental than ε–δ). A bijection with continuous inverse both ways is a homeomorphism — the spaces are topologically identical (one deforms into the other without tearing/gluing).",
  "pro_zh": "f:(X,𝒯ₓ)→(Y,𝒯_y) 连续 ⇔ ∀V∈𝒯_y, f⁻¹(V)∈𝒯ₓ。同胚是拓扑等价；拓扑性质（连通、紧致、洞数）在同胚下不变。",
  "pro_en": "f continuous ⇔ ∀V open, f⁻¹(V) open. Homeomorphism = topological equivalence; topological properties (connected, compact, hole count) are preserved under homeomorphism.",
  "analogy_zh": "像咖啡杯和甜甜圈：都能不撕不粘地捏成彼此（都有 1 个洞），故拓扑上等价；但与球（0 洞）不等价。",
  "analogy_en": "Like a coffee mug and a donut: each morphs into the other without tearing/gluing (both 1 hole), so topologically equivalent; not equivalent to a sphere (0 holes).",
  "analogyLimit_zh": "杯圈类比失效：同胚要求双向连续双射，是严格代数条件；且“洞数”只是最简单的不变量，复杂空间要用同调群精细区分。",
  "analogyLimit_en": "The mug-donut analogy breaks: homeomorphism needs a bijective continuous inverse (strict algebra); 'hole count' is the simplest invariant, finer ones use homology groups.",
  "derivation_zh": "由“邻近用开集表达”得连续的开集定义；同胚 = 连续双射且逆连续，于是它把开集映成开集、保持所有拓扑性质。",
  "derivation_en": "Express 'nearness' via open sets to get the open-set definition of continuity; a homeomorphism is a continuous bijection with continuous inverse, mapping open sets to open sets and preserving all topological properties.",
  "examples": [
    {
      "q_zh": "(0,1) 与 ℝ 是否同胚？",
      "q_en": "Are (0,1) and ℝ homeomorphic?",
      "a_zh": "是（如 x↦tan(π(x−1/2)) 给出同胚）。",
      "a_en": "Yes (e.g. x↦tan(π(x−1/2)) is a homeomorphism)."
    },
    {
      "q_zh": "为什么甜甜圈与球不同胚？",
      "q_en": "Why aren't a donut and a sphere homeomorphic?",
      "a_zh": "洞数不同（1 vs 0），剪不断连不上。",
      "a_en": "Different hole counts (1 vs 0); you'd have to tear or glue."
    }
  ],
  "boundary_zh": "反例：连续不一定有连续逆（如 x↦x² 在 ℝ 连续但逆不连续于负半轴）；同胚要求双射+双边连续，缺一不可。",
  "boundary_en": "Counterexample: continuous need not have continuous inverse (x↦x² isn't invertible continuously on ℝ); homeomorphism needs bijection AND two-sided continuity.",
  "feynman_zh": "用自己的话说：拓扑里“连续”换成了什么定义？同胚为什么比“连续”更强？",
  "feynman_en": "What definition replaces 'continuous' in topology? Why is homeomorphism stronger than 'continuous'?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "判断两类数据是否“同一形状”靠拓扑不变量。",
      "scene_en": "Deciding if two datasets are 'the same shape' uses topological invariants.",
      "why_zh": "同胚不变性让分类对形变鲁棒。",
      "why_en": "Homeomorphism invariance makes classification robust to deformation.",
      "lens": "datascience"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "相变、拓扑绝缘体的性质由拓扑不变量刻画。",
      "scene_en": "Phase transitions and topological insulators are characterized by topological invariants.",
      "why_zh": "拓扑性质在扰动下不变，解释了材料的稳健性。",
      "why_en": "Topological properties survive perturbations, explaining material robustness.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述连续的开集定义；3 天后说明同胚比连续强在哪；7 天后讲“洞数”为何是同胚不变量。",
  "review_en": "Re-state continuity's open-set definition tomorrow; show how homeomorphism exceeds continuity in 3 days; explain why 'hole count' is a homeomorphism invariant in 7 days.",
  "lenses": [
    "datascience",
    "physics"
  ]
},
{
  "id": "compactness",
  "title_zh": "紧致性",
  "title_en": "Compactness",
  "subjectId": "geometry",
  "subject_zh": "几何与拓扑",
  "subject_en": "Geometry & Topology",
  "courseId": "topology",
  "level": [
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "紧致性把“有界且闭”推广到一般拓扑：一个空间紧致 = 它的任意开覆盖都有有限子覆盖。直观说：紧致集“又小又完整”，在上面连续的函数必取到最大最小值。",
  "core_en": "Compactness generalizes 'bounded and closed' to general topology: a space is compact if every open cover has a finite subcover. Intuitively: compact sets are 'small yet complete'; a continuous function on a compact set always attains max/min.",
  "pro_zh": "紧致 ⇔ 任意开覆盖有有限子覆盖。ℝ 中紧致 ⇔ 闭且有界（Heine–Borel）。连续映射把紧致映到紧致；紧致上的连续函数有最大值/最小值。",
  "pro_en": "Compact ⇔ every open cover has a finite subcover. In ℝ, compact ⇔ closed and bounded (Heine–Borel). Continuous maps send compact to compact; continuous functions on compact sets attain max/min.",
  "analogy_zh": "像一盒刚好装下所有东西的有限套抽屉：无论你用多少张网（开覆盖）去罩它，总能挑出有限张就罩全——它“有限可控”。",
  "analogy_en": "Like a box covered by nets (open cover): no matter how many, finitely many always suffice — it's 'finitely controllable'.",
  "analogyLimit_zh": "抽屉类比失效：紧致是纯拓扑的“有限子覆盖”性质，不限维度、不依赖距离；且无限维空间里“有界闭”未必紧致，类比会误导。",
  "analogyLimit_en": "The drawer analogy breaks: compactness is purely topological (finite subcover), dimension/metric-free; in infinite dimensions 'bounded+closed' need not be compact.",
  "derivation_zh": "从 ℝ 的“闭且有界⇒任意开覆盖有有限子覆盖”抽象为一般拓扑定义；紧致性的威力在于把“无限”问题化为“有限”处理（如一致连续性）。",
  "derivation_en": "Abstract ℝ's 'closed+bounded ⇒ finite subcover' to a general topological definition; compactness' power is turning infinite problems finite (e.g. uniform continuity).",
  "examples": [
    {
      "q_zh": "闭区间 [0,1] 紧致吗？开区间 (0,1) 呢？",
      "q_en": "Is [0,1] compact? (0,1)?",
      "a_zh": "[0,1] 是（闭且有界）；(0,1) 否（开覆盖 { (1/n,1) } 无有限子覆盖）。",
      "a_en": "[0,1] yes (closed+bounded); (0,1) no."
    },
    {
      "q_zh": "紧致集上连续函数有什么保证？",
      "q_en": "What does compactness guarantee for continuous functions?",
      "a_zh": "必取得最大值与最小值。",
      "a_en": "It attains maximum and minimum values."
    }
  ],
  "boundary_zh": "反例：开区间、无界集都不紧致；紧致≠有界闭在一般空间；连续映射保紧致但未必保连通。",
  "boundary_en": "Counterexample: open intervals and unbounded sets aren't compact; compact ≠ closed+bounded generally; continuous maps preserve compactness but not always connectedness.",
  "feynman_zh": "用自己的话说：紧致在“保证”什么？为什么它能把无限问题变有限？",
  "feynman_en": "What does compactness guarantee? Why does it turn infinite problems finite?",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "最优控制要求状态集紧致以保证最优解存在。",
      "scene_en": "Optimal control needs a compact state set so an optimum exists.",
      "why_zh": "紧致性保证“最优值真能取到”，算法才收敛。",
      "why_en": "Compactness guarantees the optimum is actually attained, so algorithms converge.",
      "lens": "engineering"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "聚类/覆盖算法用有限覆盖思想，与紧致性相关。",
      "scene_en": "Clustering/covering algorithms use finite-cover ideas related to compactness.",
      "why_zh": "紧致性解释了“有限样本能近似覆盖”的合理性。",
      "why_en": "Compactness justifies 'finite samples can approx cover'.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述紧致定义；3 天后用 Heine–Borel 判 [0,1]；7 天后讲“紧致上连续函数取极值”。",
  "review_en": "Re-state compactness's definition tomorrow; use Heine–Borel on [0,1] in 3 days; explain 'continuous on compact attains extrema' in 7 days.",
  "lenses": [
    "engineering",
    "datascience"
  ]
}
  );
})();
