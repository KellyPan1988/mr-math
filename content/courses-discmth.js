/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "pigeonhole",
  "title_zh": "鸽巢原理",
  "title_en": "Pigeonhole Principle",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "discmth",
  "level": [
    "middle",
    "high",
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "如果有 n+1 只鸽子飞进 n 个鸽巢，那么至少有一个巢里有两只鸽子。它简单到像废话，却是组合数学里最强大的存在性工具：不用找出是哪两只，就能证明「一定存在」。",
  "core_en": "If n+1 pigeons fly into n holes, at least one hole holds two. Trivial sounding, yet it is combinatorics' most powerful existence tool: without finding which pair, it proves 'there must exist'.",
  "pro_zh": "基础形式：n+1 个物体放入 n 个盒子 ⇒ 某盒至少 2 个。推广（平均值形式）：把 N 个物体放入 n 个盒子，则某盒至少 ⌈N/n⌉ 个。无限形式：无限个元素放进有限个集合，则某集合含无限多个元素。",
  "pro_en": "Basic form: n+1 objects into n boxes ⇒ some box has ≥2. Generalized (averaging): N objects into n boxes ⇒ some box has ≥⌈N/n⌉. Infinite form: infinitely many elements into finitely many sets ⇒ some set is infinite.",
  "analogy_zh": "像 13 个人里必有两个同星座（12 星座）：你不用知道是谁，人数超过类别数就必然撞车。抽屉比人少，东西比抽屉多，一定有抽屉塞了两件。",
  "analogy_en": "Like 13 people with 12 star signs: two must share a sign, though you needn't know who. More items than drawers forces a drawer to hold two.",
  "analogyLimit_zh": "类比失效点：原理只保证「存在」，不告诉你具体是哪个巢、哪两只；想找出对象还得另想办法。而且「物体」与「盒子」的划分必须清晰，强行套用会得到假结论。",
  "analogyLimit_en": "The analogy breaks: the principle guarantees existence but not which hole or which pair; finding them needs another argument. The items/boxes partition must be well-defined or the conclusion is bogus.",
  "derivation_zh": "反证：假设每个盒子至多 1 个，则总数至多 n，与 n+1 矛盾。推广形式同理：若每盒至多 ⌈N/n⌉−1 个，则总数 ≤ n(⌈N/n⌉−1)<N，矛盾。看似平凡，但结合「把对象按某种属性分类」的构造，它能证明 surprising 的结论（如任意 6 人中必有 3 人互相认识或互相不认识）。",
  "derivation_en": "Contradiction: if every box held at most 1, total ≤n, contradicting n+1. The generalized form is similar: if each held ≤⌈N/n⌉−1, total <N. Trivial alone, but combined with a clever classification it yields surprising results (e.g. among any 6 people, 3 mutually know or mutually don't).",
  "examples": [
    {
      "q_zh": "一年 366 天，367 人中至少几人生日同天？",
      "q_en": "Among 367 people, at least how many share a birthday?",
      "a_zh": "至少 2 人（366 个「巢」，367 只「鸽子」）。",
      "a_en": "At least 2 (366 'holes', 367 'pigeons')."
    },
    {
      "q_zh": "任意 5 个整数中，必有两个之差能被 4 整除，为什么？",
      "q_en": "Why do any 5 integers contain two whose difference is divisible by 4?",
      "a_zh": "按除以 4 的余数分 4 类（0,1,2,3），5 个数进 4 类 ⇒ 两个同类，同余相减可被 4 整除。",
      "a_en": "Classify by remainder mod 4 (4 classes); 5 numbers into 4 classes ⇒ two share a remainder, so their difference is divisible by 4."
    }
  ],
  "boundary_zh": "反例：n 只鸽子进 n 个巢不能保证 crowded（可以一一对应）；「至少两只」的巢不唯一，原理不指定位置。若盒子数无限（如自然数分到自然数），有限形式不适用。",
  "boundary_en": "Caveats: n pigeons into n holes needn't crowd (a bijection is possible). The crowded hole isn't identified. If there are infinitely many boxes, the finite form doesn't apply.",
  "feynman_zh": "用自己的话讲：为什么反证法这么短就能证明「一定存在」？把「鸽子/巢」换成「除以 4 的余数」时，谁是鸽子谁是巢？",
  "feynman_en": "Explain in your own words why a one-line contradiction proves existence, and identify pigeons vs holes in the 'mod 4' example.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "哈希表冲突不可避免：键数大于桶数时必有碰撞，鸽巢原理解释为什么冲突处理是必须的。",
      "scene_en": "Hash collisions are unavoidable: more keys than buckets forces a collision, as the pigeonhole principle shows.",
      "why_zh": "它告诉你冲突不是 bug，而是数学必然。",
      "why_en": "It shows collisions are mathematically inevitable, not a bug.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "去重与基数估计：样本量超过可能取值数必有重复，用于检测数据质量。",
      "scene_en": "Deduplication and cardinality: more samples than possible values forces duplicates, useful for data-quality checks.",
      "why_zh": "不用逐条比对就能断言存在重复。",
      "why_en": "You can assert duplicates exist without pairwise comparison.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述原理与推广形式；3 天后做一道生日问题；7 天后用鸽巢原理解释哈希冲突的必然性。",
  "review_en": "Restate the principle tomorrow; solve a birthday problem in 3 days; explain hash collisions via pigeonhole in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "recurrence",
  "title_zh": "递推关系",
  "title_en": "Recurrence Relations",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "discmth",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "functionMachine",
  "core_zh": "递推关系用「前几项」定义「后一项」：斐波那契、汉诺塔、动态规划都靠它。它把无限序列压缩成一条规则加几个初始值——复杂对象由简单规则反复生成。",
  "core_en": "A recurrence defines the next term from earlier ones: Fibonacci, Tower of Hanoi and dynamic programming all rely on it. It compresses an infinite sequence into one rule plus a few initial values.",
  "pro_zh": "线性常系数递推 aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ：特征方程 rᵏ=c₁r^{k−1}+…+cₖ，根 rᵢ 给出通解 aₙ=ΣPᵢ(n)rᵢⁿ（Pᵢ 为多项式，重根时次数升高）。求解三步骤：写特征方程 → 求通解 → 用初值定系数。非线性递推（如 aₙ₊₁=aₙ²）通常无统一解法。",
  "pro_en": "Linear recurrence with constant coefficients aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ: characteristic equation rᵏ=c₁r^{k−1}+…+cₖ; roots give aₙ=ΣPᵢ(n)rᵢⁿ. Three steps: form equation → general solution → fit initial values. Nonlinear recurrences (e.g. aₙ₊₁=aₙ²) have no general method.",
  "analogy_zh": "像「传话游戏」：每个人只听前一个人说什么，再加自己的规则说出下一句；整串话由第一条和规则完全决定。递推就是这种「一代带一代」的链条。",
  "analogy_en": "Like a whisper chain: each person hears only the previous message and applies a rule to produce the next; the whole chain is determined by the first message and the rule.",
  "analogyLimit_zh": "类比失效点：传话会失真，数学递推是精确等式；而且「只依赖前一项」是一阶情形，高阶递推要记好几代，链条比喻容易把人带偏。",
  "analogyLimit_en": "The chain breaks: whispers distort while recurrences are exact; and 'depends on the previous one' is first-order — higher orders need several ancestors, which the chain picture obscures.",
  "derivation_zh": "特征方程法：猜 aₙ=rⁿ 代入 aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ，约去 r^{n−k} 得 rᵏ−c₁r^{k−1}−…−cₖ=0。若有 k 个不同根，通解是其线性组合（线性性保证叠加）；重根 r 时取 rⁿ, nrⁿ, …, n^{m−1}rⁿ 保证线性无关。最后用 k 个初值解线性方程组定系数。",
  "derivation_en": "Guess aₙ=rⁿ, substitute, cancel r^{n−k} to get the characteristic equation. With k distinct roots, linearity gives their linear combination as general solution; repeated roots r need rⁿ, nrⁿ,… for independence. Fit k initial values via a linear system.",
  "examples": [
    {
      "q_zh": "解 aₙ=2aₙ₋₁+3aₙ₋₂, a₀=1,a₁=1。",
      "q_en": "Solve aₙ=2aₙ₋₁+3aₙ₋₂, a₀=1,a₁=1.",
      "a_zh": "特征方程 r²−2r−3=0，根 3,−1；aₙ=A·3ⁿ+B·(−1)ⁿ，代入初值得 A=1/2,B=1/2，故 aₙ=(3ⁿ+(−1)ⁿ)/2。",
      "a_en": "Roots 3,−1; fit initials gives aₙ=(3ⁿ+(−1)ⁿ)/2."
    },
    {
      "q_zh": "汉诺塔移动步数满足什么递推？",
      "q_en": "What recurrence does Tower of Hanoi satisfy?",
      "a_zh": "T(n)=2T(n−1)+1, T(1)=1，解为 T(n)=2ⁿ−1。",
      "a_en": "T(n)=2T(n−1)+1, T(1)=1, solution T(n)=2ⁿ−1."
    }
  ],
  "boundary_zh": "反例：非线性递推如 aₙ₊₁=aₙ² 增长超指数，不能用特征方程；特征根为复数时解会震荡，需写成三角形式。初值不足则解不唯一。",
  "boundary_en": "Caveats: nonlinear recurrences (aₙ₊₁=aₙ²) grow super-exponentially and have no characteristic equation; complex roots give oscillatory solutions best written trigonometrically. Without enough initial values the solution isn't unique.",
  "feynman_zh": "讲清：为什么猜 aₙ=rⁿ 可行？重根为什么要乘 n 的幂？递推与动态规划有什么关系？",
  "feynman_en": "Explain why guessing rⁿ works, why repeated roots need powers of n, and how recurrences relate to dynamic programming.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "动态规划把最优子结构写成递推（如背包、最短路径），递推式就是算法核心。",
      "scene_en": "Dynamic programming writes optimal substructure as recurrences (knapsack, shortest paths) — the recurrence is the algorithm.",
      "why_zh": "会写递推就会写 DP；特征方程还帮助分析复杂度。",
      "why_en": "Writing the recurrence is writing the DP; characteristic equations aid complexity analysis.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "贷款余额、复利增长都是一阶线性递推；种群与销量预测也常用递推模型。",
      "scene_en": "Loan balances and compound interest are first-order linear recurrences; population and sales forecasts use them too.",
      "why_zh": "掌握递推就能预测长期趋势。",
      "why_en": "Mastery of recurrences enables long-horizon forecasting.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述求解三步；3 天后解一道二阶递推；7 天后用递推写一道简单 DP。",
  "review_en": "Restate the three steps tomorrow; solve a second-order recurrence in 3 days; write a simple DP in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "boolean_algebra",
  "title_zh": "布尔代数",
  "title_en": "Boolean Algebra",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "discmth",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "truthTable",
  "core_zh": "布尔代数把逻辑变成计算：只有 0 和 1，运算是与、或、非。乔治·布尔发现思维规则可以像代数一样演算，一百多年后这成了所有数字电路的数学基础。",
  "core_en": "Boolean algebra turns logic into calculation: only 0 and 1, with AND/OR/NOT. Boole found that rules of thought can be computed like algebra; a century later this became the math of all digital circuits.",
  "pro_zh": "基本律：交换律、结合律、分配律 a∧(b∨c)=(a∧b)∨(a∧c)、吸收律 a∨(a∧b)=a、互补律 a∨¬a=1、德摩根律 ¬(a∨b)=¬a∧¬b。任何布尔函数可由析取范式（DNF）或合取范式（CNF）表示。香农展开：f(x)=x·f(1)∨¬x·f(0)。",
  "pro_en": "Laws: commutativity, associativity, distributivity, absorption a∨(a∧b)=a, complement a∨¬a=1, De Morgan ¬(a∨b)=¬a∧¬b. Every Boolean function has DNF/CNF forms. Shannon expansion: f(x)=x·f(1)∨¬x·f(0).",
  "analogy_zh": "像电路开关：开关闭合=1，断开=0；两个开关串联是「与」（都通才通），并联是「或」（任一通就通）。复杂电路就是这些开关按规则搭出来的逻辑表达式。",
  "analogy_en": "Like circuit switches: closed=1, open=0; two in series are AND (both closed), in parallel are OR (either closed). A complex circuit is a logical expression built from these switches.",
  "analogyLimit_zh": "类比失效点：「非」在电路里要加反相器，不是简单的一个开关；而且布尔代数抽象掉电流、延迟等物理因素，真实电路还要考虑扇出、竞争冒险，类比只讲逻辑层。",
  "analogyLimit_en": "The analogy breaks: NOT needs an inverter, not a simple switch; and Boolean algebra abstracts away current and delay — real circuits face fan-out and hazards, which the switch picture ignores.",
  "derivation_zh": "从真值表出发：列出所有 2ⁿ 种输入组合及输出，取输出为 1 的行写成最小项之或（DNF），或取输出为 0 的行写成最大项之与（CNF），即得表达式。德摩根律可由真值表逐行验证。香农展开由 x=1 与 x=0 两种情况覆盖全部可能，故相等。卡诺图利用相邻最小项合并化简。",
  "derivation_en": "From a truth table: take rows with output 1 as a disjunction of minterms (DNF), or rows with 0 as a conjunction of maxterms (CNF). De Morgan is verified row by row. Shannon expansion holds because x=1 and x=0 exhaust all cases. Karnaugh maps simplify by merging adjacent minterms.",
  "examples": [
    {
      "q_zh": "化简 ¬(a∨b)∨(¬a∧b)。",
      "q_en": "Simplify ¬(a∨b)∨(¬a∧b).",
      "a_zh": "¬(a∨b)=¬a∧¬b，原式=¬a∧¬b∨¬a∧b=¬a∧(¬b∨b)=¬a。",
      "a_en": "¬(a∨b)=¬a∧¬b, so =¬a∧¬b∨¬a∧b=¬a∧(¬b∨b)=¬a."
    },
    {
      "q_zh": "用与或非表示异或 a⊕b。",
      "q_en": "Express XOR a⊕b using AND/OR/NOT.",
      "a_zh": "a⊕b=(a∧¬b)∨(¬a∧b)。",
      "a_en": "a⊕b=(a∧¬b)∨(¬a∧b)."
    }
  ],
  "boundary_zh": "反例：布尔代数只有 0,1，不能表达「三值逻辑」中的未知态；实际编程语言里 && 有短路求值，与布尔代数的纯运算不同（副作用会导致不等价）。",
  "boundary_en": "Caveats: Boolean algebra has only 0/1, no 'unknown' of three-valued logic. Programming languages short-circuit &&, unlike pure algebraic operations — side effects can break equivalence.",
  "feynman_zh": "讲清：为什么与/或/非足以表示任何逻辑函数？德摩根律在电路里意味着什么？真值表怎么变成表达式？",
  "feynman_en": "Explain why AND/OR/NOT suffice for any Boolean function, what De Morgan means for circuits, and how a truth table becomes an expression.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "条件判断、位运算、数据库查询的 WHERE 子句全是布尔表达式。",
      "scene_en": "Conditionals, bit operations and SQL WHERE clauses are all Boolean expressions.",
      "why_zh": "化简布尔式就是优化代码与查询。",
      "why_en": "Simplifying Boolean expressions optimizes code and queries.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "数字芯片由布尔门电路搭成，卡诺图化简直接减少晶体管数量。",
      "scene_en": "Digital chips are built from Boolean gates; Karnaugh simplification reduces transistor count.",
      "why_zh": "代数化简直接变成面积与功耗的节省。",
      "why_en": "Algebraic simplification saves silicon area and power.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后默写基本律与德摩根律；3 天后化简一个布尔式；7 天后用真值表写出 DNF。",
  "review_en": "Write the laws and De Morgan tomorrow; simplify an expression in 3 days; derive a DNF from a truth table in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
}
  );
})();
