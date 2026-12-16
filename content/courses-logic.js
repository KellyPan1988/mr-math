/* =====================================================================
 * Mr. Math — 课程扩展内容：逻辑与基础（Logic & Foundations）
 * 涵盖：数理逻辑 / 范畴论 / 公理化集合论
 * 自动并入 window.MRMATH_CONCEPTS，阅读器按「课程」筛选。
 * 字段与 concepts.js 完全一致；courseId / lenses 显式给出。
 * ===================================================================== */
(function(){
  const SZ="逻辑与基础", SE="Logic & Foundations", SID="logic";
  const add=[
    /* 1. 谓词逻辑与量词 */
    {
      id:"predicate_logic", title_zh:"谓词逻辑与量词", title_en:"Predicate Logic & Quantifiers",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["undergrad","grad"], diagram:"truthTable",
      core_zh:"命题逻辑只能处理「整个句子」的真假，谓词逻辑则深入句子内部：引入「对所有 ∀」和「存在 ∃」，加上对象的属性与关系。它让数学语言第一次能精确表达「每个偶数都可写成两个素数之和」这样的陈述。",
      core_en:"Propositional logic only handles whole-sentence truth values; predicate logic goes inside, adding 'for all ∀' and 'there exists ∃' plus properties and relations. It lets mathematics precisely state things like 'every even number is a sum of two primes'.",
      pro_zh:"语法：个体变量 x、谓词 P(x)、量词 ∀x P(x)、∃x P(x)。量词顺序至关重要：∀x∃y R(x,y) 与 ∃y∀x R(x,y) 含义完全不同。辖域：量词作用范围。等值式：¬∀x P ≡ ∃x ¬P；¬∃x P ≡ ∀x ¬P（量词否定律）。一阶逻辑允许对个体量化，不允许对谓词量化（那是二阶逻辑）。",
      pro_en:"Syntax: individual variables x, predicates P(x), quantifiers ∀x P(x), ∃x P(x). Order matters: ∀x∃y R(x,y) differs from ∃y∀x R(x,y). Scope: the range a quantifier binds. Laws: ¬∀x P ≡ ∃x ¬P; ¬∃x P ≡ ∀x ¬P. First-order logic quantifies individuals, not predicates (that is second-order).",
      analogy_zh:"像「所有人都有妈妈」vs「存在一个人是所有人的妈妈」：中文里一字之差，逻辑里是 ∀x∃y 与 ∃y∀x 的区别。谓词逻辑把这种歧义彻底钉死。",
      analogy_en:"Like 'everyone has a mother' vs 'there is someone who is everyone's mother': one word apart in Chinese, but ∀x∃y vs ∃y∀x in logic. Predicate logic removes the ambiguity.",
      analogyLimit_zh:"类比失效点：日常语言有大量隐含语境与省略，谓词逻辑要求显式写出论域与谓词；而且它只能处理「真/假」二值，无法表达「大概」「可能」这类模糊或模态概念。",
      analogyLimit_en:"The analogy breaks: everyday language relies on implicit context, while logic demands explicit domains and predicates. It is also bivalent — it can't express 'probably' or 'possibly' without extensions.",
      derivation_zh:"从命题逻辑升级：把命题拆成「主语+谓语」，用谓词 P(x) 表示「x 具有性质 P」，用 ∀、∃ 表示数量。语义用「解释」定义：指定论域 D 与谓词在 D 上的含义；∀xP(x) 为真当且仅当 D 中每个对象满足 P。量词否定律由「不是所有都满足」等价于「至少有一个不满足」推出。量词顺序差别可用「每人有自己的钥匙」与「有一把万能钥匙」对比验证。",
      derivation_en:"Upgrade from propositional logic: split sentences into subject+predicate, write P(x), add ∀/∃. Semantics uses an interpretation: a domain D plus predicate extensions; ∀xP(x) is true iff every object in D satisfies P. Quantifier negation follows from 'not all' ≡ 'some not'. Order matters: 'everyone has their own key' vs 'one master key'.",
      examples:[
        { q_zh:"把「存在偶数大于 100」写成谓词逻辑式。", q_en:"Write 'there is an even number greater than 100' in predicate logic.",
          a_zh:"∃x (Even(x) ∧ x>100)，论域为自然数。", a_en:"∃x (Even(x) ∧ x>100) over naturals." },
        { q_zh:"否定 ∀x (P(x)→Q(x)) 得到什么？", q_en:"Negate ∀x (P(x)→Q(x)).",
          a_zh:"∃x (P(x) ∧ ¬Q(x))，即存在满足 P 却不满足 Q 的对象。", a_en:"∃x (P(x) ∧ ¬Q(x)) — some object satisfying P but not Q." }
      ],
      boundary_zh:"反例：空论域下 ∀xP(x) 恒真而 ∃xP(x) 恒假，直觉容易出错；一阶逻辑无法表达「只有有限多个」等性质（紧致性定理的推论），需要二阶逻辑或附加结构。",
      boundary_en:"Caveats: over an empty domain ∀xP is vacuously true while ∃xP is false — counterintuitive. First-order logic can't express 'finitely many' (by compactness), needing second-order or extra structure.",
      feynman_zh:"讲清：∀x∃y 与 ∃y∀x 为什么不同？量词否定律怎么记？一阶与二阶逻辑的分界在哪？",
      feynman_en:"Explain why ∀x∃y differs from ∃y∀x, how to remember quantifier negation, and the first/second-order boundary.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"数据库 SQL 的 SELECT/WHERE 本质上是谓词逻辑查询；形式化验证用一阶逻辑写规格。", scene_en:"SQL queries are predicate-logic expressions; formal verification writes specs in first-order logic.", why_zh:"会读谓词逻辑就能写正确的查询与规格。", why_en:"Reading predicate logic enables correct queries and specifications.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"合规规则（「所有超过阈值的交易须报备」）用谓词逻辑表达最精确，避免条款歧义。", scene_en:"Compliance rules ('all transactions above threshold must be reported') are precise in predicate logic.", why_zh:"消除自然语言合同的模糊地带。", why_en:"Removes ambiguity from natural-language contracts.", lens:"finance" }
      ],
      review_zh:"1 天后默写量词否定律；3 天后把两句中文翻译成谓词逻辑；7 天后用反例说明两种量词顺序之别。",
      review_en:"Write quantifier negation tomorrow; translate two sentences in 3 days; show the order difference by counterexample in 7 days.",
      lenses:["programming","finance"]
    },

    /* 2. 证明方法 */
    {
      id:"proof_methods", title_zh:"证明方法", title_en:"Methods of Proof",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["high","undergrad"], diagram:"truthTable",
      core_zh:"证明是数学的「说服力工程」。直接证、反证法、数学归纳法、构造法——不同的命题适合不同的工具。掌握它们，就掌握了从「我觉得对」到「我证明它对」的跨越。",
      core_en:"Proof is mathematics' engineering of conviction: direct, contradiction, induction, construction — different statements call for different tools. Mastering them bridges 'I think so' and 'I proved it'.",
      pro_zh:"直接证明：由前提按定义与定理推出结论。反证法：假设结论不成立，推出矛盾。逆否命题：证 P→Q 等价于证 ¬Q→¬P。数学归纳法：证 n=1 成立，且假设 n=k 成立可推出 n=k+1，则对所有自然数成立；强归纳用「假设所有小于 k 的都成立」。构造法与存在性证明：给出实例或证明存在。",
      pro_en:"Direct: derive conclusion from premises. Contradiction: assume the negation and derive absurdity. Contrapositive: P→Q ≡ ¬Q→¬P. Induction: prove base case and step k→k+1; strong induction assumes all smaller cases. Constructive vs existence proofs: exhibit an example or prove existence.",
      analogy_zh:"像「证明清白」：直接证明是列出不在场证据；反证法是假设你在场会推出荒唐结论；归纳法像多米诺骨牌——推倒第一块、保证每块推倒下一块，于是全倒。",
      analogy_en:"Like proving innocence: direct proof presents an alibi; contradiction assumes guilt and derives absurdity; induction is dominoes — knock the first, ensure each knocks the next, so all fall.",
      analogyLimit_zh:"类比失效点：反证法在直觉主义逻辑里不被接受（不能用排中律），多米诺比喻只适合自然数结构，对良序集之外（如实数）要用超限归纳。归纳的「传递步骤」才是难点，第一块骨牌往往是简单的。",
      analogyLimit_en:"The analogy breaks: contradiction is rejected in intuitionistic logic (no excluded middle); dominoes fit natural numbers, but reals need transfinite induction. The hard part is the inductive step, not the base case.",
      derivation_zh:"反证法的合法性来自排中律：P∨¬P 为真，若 ¬P 导致矛盾（假），则 P 必真。逆否等价由真值表验证：P→Q 与 ¬Q→¬P 真值完全相同。归纳法的合法性来自自然数的良序性：若存在反例，取最小反例 n；n=1 不成立，n>1 时由 n−1 成立推出 n 成立，矛盾。这个「最小反例」论证正是归纳法的逻辑基础。",
      derivation_en:"Contradiction rests on excluded middle: P∨¬P; if ¬P implies false, P must hold. Contrapositive equivalence is verified by truth tables. Induction rests on well-ordering: if a counterexample exists, take the smallest n; base rules out n=1, and the step from n−1 gives n — contradiction. This 'least counterexample' argument is induction's logical foundation.",
      examples:[
        { q_zh:"用反证法证明 √2 是无理数。", q_en:"Prove √2 is irrational by contradiction.",
          a_zh:"假设 √2=p/q（最简），则 p²=2q²，p 偶，设 p=2k，得 q²=2k²，q 也偶，与最简矛盾。", a_en:"Assume √2=p/q in lowest terms ⇒ p²=2q² ⇒ p even ⇒ q even, contradicting lowest terms." },
        { q_zh:"用归纳法证 1+2+…+n=n(n+1)/2。", q_en:"Prove 1+…+n=n(n+1)/2 by induction.",
          a_zh:"n=1 成立；若 n=k 成立，则加到 k+1：k(k+1)/2+(k+1)=(k+1)(k+2)/2，成立。", a_en:"Base n=1; step: k(k+1)/2+(k+1)=(k+1)(k+2)/2." }
      ],
      boundary_zh:"反例：反证法依赖排中律，构造主义者拒绝；归纳法只能证可数良序结构上的命题，不能证「所有实数」这类连续统命题；归纳假设用错（如跳过边界情况）会得到错误证明。",
      boundary_en:"Caveats: contradiction relies on excluded middle (rejected by constructivists); induction works on well-ordered countable structures, not directly on all reals. Misapplying the inductive hypothesis yields false proofs.",
      feynman_zh:"讲清：反证法为什么合法？归纳法的最小反例论证是什么？逆否命题与原命题为什么等价？",
      feynman_en:"Explain why contradiction works, the least-counterexample argument behind induction, and why contrapositive is equivalent.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"算法正确性证明常用归纳（循环不变式），形式化验证工具（Coq/Lean）把证明写成可检查的代码。", scene_en:"Algorithm correctness uses induction (loop invariants); proof assistants (Coq/Lean) turn proofs into checkable code.", why_zh:"归纳法让「循环一定正确」有严格依据。", why_en:"Induction rigorously justifies 'the loop is correct'.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"风控模型的单调性、界限性质常用反证与不等式证明，确保策略鲁棒。", scene_en:"Risk models' monotonicity and bounds are proven by contradiction/inequalities for robustness.", why_zh:"证明过的性质比回测更可靠。", why_en:"Proven properties are more reliable than backtests.", lens:"finance" }
      ],
      review_zh:"1 天后复述四种证明法；3 天后用反证法证一道题；7 天后用归纳法证一个求和公式。",
      review_en:"Restate four proof methods tomorrow; do a contradiction proof in 3 days; an induction proof in 7 days.",
      lenses:["programming","finance"]
    },

    /* 3. 公理化集合论 ZF */
    {
      id:"zf_set_theory", title_zh:"公理化集合论 ZF", title_en:"Axiomatic Set Theory (ZF)",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["grad"], diagram:"set",
      core_zh:"朴素集合论说「任何性质都能定义一个集合」，结果导出罗素悖论。ZF 公理系统给「造集合」立下规矩：只能从已有集合用明确规则构造。它是现代数学的地基——绝大多数数学对象都能在 ZF 里编码。",
      core_en:"Naive set theory let any property define a set, yielding Russell's paradox. ZF axioms lay down rules: sets may only be built from existing ones by explicit operations. It is the foundation of modern mathematics — most objects can be encoded in ZF.",
      pro_zh:"ZF 主要公理：外延公理（集合由元素唯一决定）、空集公理、配对公理、并集公理、幂集公理、分离公理模式、替换公理模式、无穷公理、正则公理、选择公理（加选择公理为 ZFC）。分离公理限制「按性质取子集必须来自已有集合」，避免罗素悖论。正则公理禁止 x∈x 的无限下降链。",
      pro_en:"Main ZF axioms: extensionality, empty set, pairing, union, power set, separation schema, replacement schema, infinity, regularity (foundation); adding choice gives ZFC. Separation blocks Russell's paradox by requiring subsets of an existing set. Regularity forbids infinite descending ∈-chains.",
      analogy_zh:"像「乐高积木规则」：不是任何想象中的形状都能造，只能用现成的积木按说明书拼。规矩看似束缚，恰恰保证不会拼出「自相矛盾的怪物」（罗素悖论）。",
      analogy_en:"Like LEGO rules: not any imagined shape can be built — you combine existing pieces by explicit instructions. The constraints prevent 'monsters' (Russell's paradox) rather than limiting creativity.",
      analogyLimit_zh:"类比失效点：乐高积木是有限具体的，ZF 的无穷公理允许无限集合；而且公理是形式符号规则，不是物理拼装，「说明书」比喻传达不了形式系统的严格性。",
      analogyLimit_en:"The analogy breaks: LEGO pieces are finite and physical, while ZF's axiom of infinity allows infinite sets. Axioms are formal rules, not physical assembly.",
      derivation_zh:"罗素悖论：令 R={x | x∉x}，问 R∈R？若 R∈R 则 R∉R，若 R∉R 则 R∈R，矛盾。ZF 用分离公理化解：只能形成 {x∈A | x∉x}（A 为已有集合），此时若 R∈R 则 R∈A 且 R∉R，若 R∉R 则无矛盾——R 只是 A 的一个子集，不构成悖论，反而证明 R∉A。正则公理进一步禁止 x∈x。",
      derivation_en:"Russell's paradox: R={x | x∉x}; is R∈R? Either answer contradicts. ZF defuses it via separation: you may form only {x∈A | x∉x} for existing A — then R∈R is impossible rather than paradoxical, showing R∉A. Regularity also forbids x∈x outright.",
      examples:[
        { q_zh:"罗素悖论的集合 R 为什么在 ZF 里造不出来？", q_en:"Why can't Russell's set R be formed in ZF?",
          a_zh:"因为「所有不属于自身的集合」不是一个已有集合的子集，违反分离公理的前提；ZF 不允许无限制的概括。", a_en:"Because 'all sets not in themselves' isn't a subset of any existing set — unrestricted comprehension is disallowed." },
        { q_zh:"外延公理说什么？", q_en:"What does extensionality say?",
          a_zh:"两集合元素完全相同则相等：A=B ⇔ ∀x(x∈A↔x∈B)。集合由元素决定，与描述方式无关。", a_en:"Sets with identical members are equal: A=B ⇔ ∀x(x∈A↔x∈B)." }
      ],
      boundary_zh:"反例：ZF 不是唯一的公理系统（还有 NBG、MK）；选择公理在 ZF 中独立，加与不加得到不同数学（ZFC vs ZF）。哥德尔不完备定理说明 ZF 的一致性不能在 ZF 内部证明。",
      boundary_en:"Caveats: ZF isn't the only system (NBG, MK exist); choice is independent of ZF (ZFC vs ZF). Gödel's incompleteness means ZF can't prove its own consistency.",
      feynman_zh:"讲清：罗素悖论怎么产生？分离公理如何化解？ZF 与 ZFC 的区别是什么？",
      feynman_en:"Explain Russell's paradox, how separation defuses it, and the difference between ZF and ZFC.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"类型论与形式化验证系统的设计直接受公理化集合论启发，避免「自指」导致的系统崩溃。", scene_en:"Type systems and proof assistants are inspired by axiomatic set theory, avoiding self-reference breakdowns.", why_zh:"理解公理化限制，才能设计一致的形式系统。", why_en:"Understanding axiomatic constraints enables consistent formal systems.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"数据库与知识图谱的本体设计需要明确的「集合构造规则」，避免循环定义。", scene_en:"Ontology design in databases/knowledge graphs needs explicit construction rules to avoid circular definitions.", why_zh:"公理化思维帮助发现隐式循环依赖。", why_en:"Axiomatic thinking exposes hidden circular dependencies.", lens:"finance" }
      ],
      review_zh:"1 天后复述罗素悖论与分离公理；3 天后列出 ZF 几条核心公理；7 天后解释为什么 x∉x 型集合被禁。",
      review_en:"Restate Russell's paradox and separation tomorrow; list core ZF axioms in 3 days; explain why x∉x sets are banned in 7 days.",
      lenses:["programming","finance"]
    },

    /* 4. 选择公理 */
    {
      id:"axiom_of_choice", title_zh:"选择公理", title_en:"Axiom of Choice",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["grad"], diagram:"set",
      core_zh:"选择公理说：给一堆非空集合，即使没有明确的选取规则，也能从每个集合里各挑一个元素。它看似理所当然，却推出巴拿赫-塔斯基悖论（把一个球拆成几块重拼成两个球）——数学里最争议的公理。",
      core_en:"The Axiom of Choice says: given a family of nonempty sets, you can pick one element from each — even with no explicit rule. Seemingly obvious, it implies the Banach–Tarski paradox (split a ball into pieces, reassemble into two) — math's most controversial axiom.",
      pro_zh:"AC：对任意非空集合族 {Aᵢ}，存在选择函数 f 使 f(Aᵢ)∈Aᵢ。等价命题：良序定理（任何集合可良序）、佐恩引理（每个偏序链有上界则存在极大元）、每个向量空间有基、每个满射有右逆。AC 在 ZF 中独立（哥德尔 1938 证明相对一致，Cohen 1963 用forcing证明不可证）。",
      pro_en:"AC: for any family of nonempty sets {Aᵢ} there is a choice function f with f(Aᵢ)∈Aᵢ. Equivalents: well-ordering theorem, Zorn's lemma, every vector space has a basis, every surjection has a right inverse. AC is independent of ZF (Gödel 1938 consistency; Cohen 1963 forcing independence).",
      analogy_zh:"像「 infinitely 多双袜子里各挑一只」：有限时闭眼挑没问题；无穷多双时，如果没有左右标签（无规则），你能保证挑出一只每双各一只吗？选择公理说能——尽管你说不出怎么挑。",
      analogy_en:"Like picking one sock from infinitely many pairs: with finitely many, easy; with infinitely many and no left/right labels (no rule), can you still pick one from each? AC says yes — though you can't say how.",
      analogyLimit_zh:"类比失效点：袜子比喻暗示「逐个挑」，但无穷情形恰恰不能逐个完成；AC 是非构造性的——它保证存在，不给出选取方法，这正是争议所在。",
      analogyLimit_en:"The analogy breaks: it suggests picking one by one, which fails for infinity. AC is non-constructive: it asserts existence without a method — precisely the controversy.",
      derivation_zh:"AC 的「危险性」来自非构造性：它不告诉你怎么选，只保证能选。巴拿赫-塔斯基悖论用 AC 把球面分成若干非空部分，经旋转拼成两个等大球（不违背体积守恒，因为切块非可测，体积无定义）。Zorn 引理的证明从 AC 出发对偏序集构造极大链，是代数中「极大理想存在」等定理的工具。独立性由哥德尔（构造可满足 AC 的模型）与 Cohen（forcing 构造不满足 AC 的模型）共同确立。",
      derivation_en:"AC's 'danger' is non-constructiveness: it asserts selection without a method. Banach–Tarski uses AC to split a sphere into nonmeasurable pieces and reassemble two spheres (no volume contradiction since pieces lack volume). Zorn's lemma derives from AC and underpins 'maximal ideal exists'. Independence: Gödel built models satisfying AC; Cohen used forcing for models without it.",
      examples:[
        { q_zh:"为什么无限集合的笛卡尔积非空需要 AC？", q_en:"Why does AC imply infinite products are nonempty?",
          a_zh:"积 ∏Aᵢ 的元素就是选择函数；没有 AC，无法保证无穷多个非空集合的积非空。有限情形不需要 AC。", a_en:"An element of ∏Aᵢ is a choice function; without AC, infinite products of nonempty sets may be empty. Finite products need no AC." },
        { q_zh:"佐恩引理怎么用于证明「每个向量空间有基」？", q_en:"How does Zorn's lemma prove every vector space has a basis?",
          a_zh:"考虑线性无关子集构成的偏序（按包含），任一链的上界是其并（仍线性无关），由佐恩引理有极大元，即基。", a_en:"Order linearly independent subsets by inclusion; chains have upper bounds (their union); Zorn gives a maximal element — a basis." }
      ],
      boundary_zh:"反例：不使用 AC 也能证明有限集的选择、良序集的选择；但「任意向量空间有基」「Tychonoff 定理」等需要 AC。接受 AC 会得到反直觉结论，拒绝它会失去很多便利定理——数学界多数采用 ZFC，但保留选择。",
      boundary_en:"Caveats: finite and well-ordered choices need no AC; but 'every vector space has a basis' and Tychonoff do. Accepting AC yields counterintuitive results; rejecting it loses convenient theorems. Most mathematicians use ZFC.",
      feynman_zh:"讲清：选择公理在说什么？为什么无穷情形需要它？它与巴拿赫-塔斯基悖论有什么关系？",
      feynman_en:"Explain what AC says, why infinity requires it, and its link to Banach–Tarski.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"分布式系统中的一致性选择、无穷状态空间的抽象论证借用了选择公理的思想。", scene_en:"Consensus in distributed systems and abstract arguments over infinite state spaces borrow choice-like ideas.", why_zh:"理解非构造性存在，避免把「存在」误当「可计算」。", why_en:"Distinguishing 'exists' from 'computable' prevents design errors.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"无限维模型中的基与极大化论证（如某些最优投资组合存在性）依赖与 AC 等价的工具。", scene_en:"Bases and maximality arguments in infinite-dimensional models rely on AC-equivalent tools.", why_zh:"知道哪些存在性定理是非构造的，才能判断能否实际求解。", why_en:"Knowing which existence results are nonconstructive tells you if a solution is computable.", lens:"finance" }
      ],
      review_zh:"1 天后复述 AC 及其等价命题；3 天后用 Zorn 引理证明一个存在性结论；7 天后解释巴拿赫-塔斯基悖论为何不违背体积守恒。",
      review_en:"Restate AC and equivalents tomorrow; use Zorn in 3 days; explain Banach–Tarski in 7 days.",
      lenses:["programming","finance"]
    },

    /* 5. 哥德尔不完备定理 */
    {
      id:"goddel_incompleteness", title_zh:"哥德尔不完备定理", title_en:"Gödel's Incompleteness Theorems",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["grad"], diagram:"truthTable",
      core_zh:"哥德尔证明：任何足够强（能装下算术）且一致的形式系统，都存在它既不能证明也不能证伪的命题；而且它的一致性无法在系统内部证明。这击碎了「数学可以完全形式化、self-contained」的梦想。",
      core_en:"Gödel proved: any sufficiently strong (arithmetic-capable) consistent formal system contains statements it can neither prove nor disprove, and cannot prove its own consistency. This shattered the dream of a fully formalised, self-contained mathematics.",
      pro_zh:"第一不完备定理：一致的形式系统 T（含皮亚诺算术）中存在命题 G，使 T⊬G 且 T⊬¬G。第二不完备定理：这样的一致系统不能证明自身一致性 Con(T)。关键手法：哥德尔编码，把公式与证明映射为自然数；构造自指句 G≡「G 在 T 中不可证」。若 T 一致，G 为真但不可证。",
      pro_en:"First incompleteness: a consistent system T containing arithmetic has a statement G with T⊬G and T⊬¬G. Second: such T can't prove its own consistency. Key device: Gödel numbering maps formulas/proofs to naturals; build the self-referential G ≡ 'G is unprovable in T'. If T is consistent, G is true but unprovable.",
      analogy_zh:"像一本「不能谈论自己」的书里硬写了一句：「这句话在本书中永远无法被证明」。如果书能证明它，它就说了假话；如果书不能证明它，它说的正是实话——于是书里存在一个真却无法被书证明的句子。",
      analogy_en:"Like a book that writes: 'This sentence can never be proven within this book.' If the book proves it, the sentence is false; if not, it's true — so the book contains a true statement it cannot prove.",
      analogyLimit_zh:"类比失效点：哥德尔编码的严格性远超「自指」这个说法——必须把「可证明」彻底算术化；而且定理针对「足够强的形式系统」，不是所有系统（如只有加法的 Presburger 算术是完备的）。",
      analogyLimit_en:"The analogy breaks: Gödel numbering is far more rigorous than mere self-reference — provability must be arithmetised. The theorem targets 'sufficiently strong' systems; weak ones like Presburger arithmetic are complete.",
      derivation_zh:"哥德尔编码给每个符号、公式、证明序列分配唯一自然数，使「x 是公式 y 的证明」成为可表达的算术关系 Proof(x,y)。令 Prov(y)=∃x Proof(x,y)。用对角化构造 G↔¬Prov(⌜G⌝)（G 说「自己的编码不可证」）。若 T 证明 G，则 Prov(⌜G⌝) 为真，与 G 内容矛盾（假设 T 一致）；若 T 证明 ¬G，则 T 证明「G 可证」，但 G 实际不可证（前面已证），若 T 可靠则矛盾。第二定理由「若 T 能证 Con(T)，则能证 G」推出。",
      derivation_en:"Gödel numbering assigns naturals to symbols/formulas/proofs so 'x proves y' becomes an arithmetical relation Proof(x,y). Let Prov(y)=∃x Proof(x,y). Diagonalisation builds G↔¬Prov(⌜G⌝). If T proves G it contradicts G's content; if T proves ¬G, it asserts G is provable when it isn't. The second theorem follows since proving Con(T) would yield G.",
      examples:[
        { q_zh:"不完备定理是否意味着「数学有矛盾」？", q_en:"Does incompleteness mean mathematics is inconsistent?",
          a_zh:"不是。定理假设系统一致，结论是「不完备」——有真命题证不了，不是系统内部矛盾。", a_en:"No. The theorem assumes consistency and concludes incompleteness — true but unprovable statements, not internal contradictions." },
        { q_zh:"Presburger 算术（只有加法）违反不完备定理吗？", q_en:"Does Presburger arithmetic violate the theorem?",
          a_zh:"不违反。它不够强（无乘法），因而是完备且可判定的，定理的前提不满足。", a_en:"No — it lacks multiplication, is complete and decidable, so the theorem's premise fails." }
      ],
      boundary_zh:"反例：定理适用于「一致、递归可枚举、含算术」的系统；不一致系统什么都能证（爆炸原理），完备性无意义。定理不说「 humans 超越机器」——这是常见误读。",
      boundary_en:"Caveats: the theorem needs consistency + recursive enumerability + arithmetic. Inconsistent systems prove everything (explosion). It does not say 'humans surpass machines' — a common misreading.",
      feynman_zh:"讲清：哥德尔编码起什么作用？自指句 G 为什么导致不完备？第一与第二定理的关系是什么？",
      feynman_en:"Explain the role of Gödel numbering, why the self-referential G forces incompleteness, and how the two theorems connect.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"程序验证的极限：不存在能判定所有程序性质的通用算法（停机问题），与不完备定理同源。", scene_en:"Limits of program verification: no algorithm decides all program properties (halting problem) — kin to incompleteness.", why_zh:"知道「什么不可判定」，才不会白费力气造万能验证器。", why_en:"Knowing what's undecidable avoids building impossible universal verifiers.", lens:"programming" },
        { industry_zh:"设计", industry_en:"Design", scene_zh:"形式化设计系统的完备性边界提醒我们：任何规则集都有无法覆盖的情形，需留人工判断接口。", scene_en:"Formal design systems have completeness limits: any rule set leaves cases uncovered, so keep human judgement hooks.", why_zh:"避免过度依赖自动化规则。", why_en:"Avoids over-reliance on automated rules.", lens:"design" }
      ],
      review_zh:"1 天后复述两条定理；3 天后解释哥德尔编码；7 天后澄清一个常见误读。",
      review_en:"Restate both theorems tomorrow; explain Gödel numbering in 3 days; debunk a misreading in 7 days.",
      lenses:["programming","design"]
    },

    /* 6. 可计算性与图灵机 */
    {
      id:"computability_turing", title_zh:"可计算性与图灵机", title_en:"Computability & Turing Machines",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["undergrad","grad"], diagram:"functionMachine",
      core_zh:"图灵机是一个极简的「理想计算机」：一条纸带、一个读写头、一张规则表。就是用这么简单的装置，图灵定义了「什么是可计算的」，并证明有些问题（停机问题）永远无法用算法解决。",
      core_en:"A Turing machine is a minimal 'ideal computer': a tape, a read/write head, a rule table. With this tiny device Turing defined 'computable' and proved some problems (the halting problem) have no algorithmic solution — ever.",
      pro_zh:"图灵机 M=(Q,Σ,Γ,δ,q₀,q_accept,q_reject)：状态集、输入/带字母表、转移函数 δ、初始与停机状态。丘奇-图灵论题：直觉上可计算的函数 = 图灵机可计算的函数（这是论题，不是定理）。停机问题：不存在算法判定任意程序在任意输入上是否停机。等价模型：λ 演算、递归函数、RAM 机等，计算能力相同。",
      pro_en:"A Turing machine M=(Q,Σ,Γ,δ,q₀,q_acc,q_rej): states, alphabets, transition function, start/halt states. Church–Turing thesis: effectively computable = Turing-computable (a thesis, not a theorem). Halting problem: no algorithm decides whether arbitrary programs halt. Equivalent models: lambda calculus, recursive functions, RAM — all same power.",
      analogy_zh:"像一个遵守严格说明书的小人：面前一条无限纸带，每次看一格、按规则改写或移动。说明书再复杂，也只有机械步骤——图灵证明「机械步骤」本身有不可逾越的界限。",
      analogy_en:"Like a clerk following a strict manual: an infinite tape, each step read one cell, rewrite or move per rules. However complex the manual, the steps are mechanical — and Turing showed mechanical steps have hard limits.",
      analogyLimit_zh:"类比失效点：真实计算机有内存与速度上限，图灵机是无限纸带理想模型；「可计算」只关心「原则上能否算完」，不管要多久（那属于复杂度理论）。",
      analogyLimit_en:"The analogy breaks: real machines have finite memory and speed; the Turing machine is idealised with infinite tape. 'Computable' asks 'can it finish in principle', ignoring time (that's complexity theory).",
      derivation_zh:"停机问题不可判定的证明：假设有 H(P,x) 能判定程序 P 在输入 x 上是否停机。构造「捣蛋程序」D：D 读自己的编码，若 H(D,D) 说「停机」则 D 进入死循环，否则 D 立即停机。问 H(D,D) 会怎样？若答「停机」，D 实际死循环；若答「不停机」，D 实际停机——无论如何都矛盾，故 H 不存在。这个对角化手法与哥德尔、罗素一脉相承。",
      derivation_en:"Proof of undecidability: assume H(P,x) decides halting. Build 'spoiler' D: on its own code, if H(D,D) says 'halts', D loops forever; else D halts. Now H(D,D) is wrong either way — contradiction, so H cannot exist. The diagonalisation echoes Gödel and Russell.",
      examples:[
        { q_zh:"停机问题能被「更强的计算机」解决吗？", q_en:"Can a 'stronger computer' solve the halting problem?",
          a_zh:"不能。图灵机模型已捕捉「机械计算」的全部能力；任何可实现的算法都对应某台图灵机，仍受不可判定性限制。", a_en:"No. Turing machines capture all mechanical computation; any realisable algorithm is a TM and remains subject to undecidability." },
        { q_zh:"图灵完备是什么意思？", q_en:"What does Turing-complete mean?",
          a_zh:"一个系统能模拟任意图灵机（因而能表达任何可计算函数），现代通用编程语言基本都图灵完备。", a_en:"A system can simulate any Turing machine (hence express any computable function); most general-purpose languages are Turing-complete." }
      ],
      boundary_zh:"反例：停机问题不可判定 ≠ 永远无法知道某个具体程序停不停（可以手工分析很多实例）；不可判定指「不存在对所有实例通用的算法」。图灵机不等于现代计算机的工程细节（缓存、并行），但能力等价。",
      boundary_en:"Caveats: undecidability ≠ we can never tell if a specific program halts (we often can by analysis); it means no single algorithm works for all instances. TMs ignore engineering details but match computational power.",
      feynman_zh:"讲清：图灵机为什么能代表「所有计算」？停机问题的对角化证明怎么走？丘奇-图灵论题是定理吗？",
      feynman_en:"Explain why TMs capture all computation, the diagonal proof of halting, and why Church–Turing is a thesis not a theorem.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"静态分析工具只能做保守近似：完全精确的停机/性质判定不存在，所以会有误报。", scene_en:"Static analysers are necessarily conservative: exact halting/property decisions don't exist, so false positives occur.", why_zh:"理解不可判定性，才能合理设置工具预期。", why_en:"Understanding undecidability sets realistic tool expectations.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"量化策略回测系统要承认「无法证明所有未来情形」，因此依赖压力测试而非完全验证。", scene_en:"Backtesting can't prove all future cases, so stress testing supplements verification.", why_zh:"承认计算边界，转向概率化风控。", why_en:"Acknowledging computational limits leads to probabilistic risk controls.", lens:"finance" }
      ],
      review_zh:"1 天后复述图灵机构成与丘奇-图灵论题；3 天后写出停机问题反证；7 天后解释图灵完备。",
      review_en:"Restate TM components and Church–Turing tomorrow; write the halting proof in 3 days; explain Turing-completeness in 7 days.",
      lenses:["programming","finance"]
    },

    /* 7. 模型论基础 */
    {
      id:"model_theory", title_zh:"模型论基础", title_en:"Model Theory Basics",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["grad"], diagram:"set",
      core_zh:"模型论研究「形式语言与它描述的数学结构之间的关系」：同一个公理系统可以有多个模型（不同的解释）。它揭示了一个深刻事实——公理往往无法唯一确定它想描述的对象。",
      core_en:"Model theory studies the relation between formal languages and the structures they describe: one axiom system can have many models (different interpretations). It reveals a deep fact — axioms often fail to pin down the intended object.",
      pro_zh:"结构 M 由论域与解释函数组成；M⊨φ 表示句子 φ 在 M 中为真。紧致性定理：若理论 T 的任意有限子集都有模型，则 T 有模型。洛温海姆-斯科伦定理：若一阶理论有无限模型，则对任意基数 κ 都有模型——一阶逻辑无法区分不同无限基数。完全性定理（哥德尔）：语法可证 ⇔ 语义真（在所有模型中真）。",
      pro_en:"A structure M has a domain plus interpretations; M⊨φ means φ is true in M. Compactness: if every finite subset of T has a model, T has a model. Löwenheim–Skolem: a first-order theory with an infinite model has models of every cardinality — first-order logic can't distinguish infinite sizes. Completeness (Gödel): syntactic provability ⇔ semantic truth in all models.",
      analogy_zh:"像一份「菜谱」与按它做出的无数道菜：菜谱（公理）相同，不同厨师（模型）做出的菜略有差异。模型论研究「这份菜谱到底允许多少种菜」，以及「菜单上写的能否唯一确定味道」。",
      analogy_en:"Like a recipe and the many dishes made from it: same recipe (axioms), slightly different cooks (models). Model theory asks how many dishes the recipe permits and whether the text pins down the taste.",
      analogyLimit_zh:"类比失效点：菜谱允许「大致相似」，而模型要求严格满足每个公理；洛温海姆-斯科伦这种「不同大小都有模型」的结论远超日常类比，需要形式语义才能理解。",
      analogyLimit_en:"The analogy breaks: recipes allow approximation while models must satisfy every axiom exactly. Results like Löwenheim–Skolem ('models of every size') exceed everyday intuition and need formal semantics.",
      derivation_zh:"紧致性定理的证明用超滤或完备性定理：若 T 无模型，则 T 不一致（由完备性），不一致的证明只用到有限多条公理，故某有限子集无模型——取逆否命题即得。洛温海姆-斯科伦用向下/向上构造：从给定模型出发，用语言的基数和初等子结构构造任意基数的模型。这解释了为什么一阶皮亚诺算术有「非标准模型」（含无限大的「自然数」）。",
      derivation_en:"Compactness follows from completeness: if T has no model, T is inconsistent, and an inconsistency proof uses finitely many axioms — hence some finite subset has no model; contrapositive gives the theorem. Löwenheim–Skolem builds elementary substructures/extensions of prescribed cardinality. This explains nonstandard models of first-order Peano arithmetic (with 'infinite' naturals).",
      examples:[
        { q_zh:"紧致性定理如何证明「存在含无限大元素的自然数模型」？", q_en:"How does compactness give a nonstandard model of naturals?",
          a_zh:"在皮亚诺公理外加无穷多条式子 c>1,c>2,c>3,…；任意有限子集可满足（取足够大的普通自然数作 c），由紧致性整体有模型，其中 c 比所有标准自然数都大。", a_en:"Add axioms c>1, c>2, … to Peano; every finite subset is satisfiable (pick a large standard numeral), so by compactness the whole theory has a model with c larger than every standard natural." },
        { q_zh:"完全性定理说什么？", q_en:"What does the completeness theorem say?",
          a_zh:"对一阶逻辑，Γ⊨φ ⇔ Γ⊢φ：语义蕴含当且仅当存在形式证明。它把「真」与「可证」在一阶范围内统一起来。", a_en:"Γ⊨φ ⇔ Γ⊢φ: semantic entailment coincides with formal provability in first-order logic." }
      ],
      boundary_zh:"反例：紧致性与洛温海姆-斯科伦只对一阶逻辑成立；二阶逻辑（可表达「有限」「良序」）不满足这些定理。哥德尔不完备性与完全性定理不矛盾：完全性讲一阶逻辑的证明系统，不完备性讲含算术的理论自身。",
      boundary_en:"Caveats: compactness and Löwenheim–Skolem hold only for first-order logic; second-order logic (which can express 'finite') fails them. Completeness and incompleteness aren't contradictory: the former is about first-order proof systems, the latter about theories containing arithmetic.",
      feynman_zh:"讲清：模型是什么？紧致性定理为什么反直觉？它怎么导出非标准自然数？",
      feynman_en:"Explain what a model is, why compactness is counterintuitive, and how it yields nonstandard naturals.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"程序的形式语义、数据库理论（查询等价性）都建立在模型论骨架上。", scene_en:"Formal semantics and database theory (query equivalence) rest on model-theoretic foundations.", why_zh:"理解「模型」才能严格定义「程序含义」。", why_en:"Understanding models enables rigorous program meaning.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"金融模型的「规格 vs 实现」差异可借模型论视角理解：同一假设有多种校准结果。", scene_en:"Spec-vs-implementation gaps in financial models mirror model theory: one assumption set admits many calibrations.", why_zh:"提醒我们模型不是现实唯一镜像。", why_en:"Reminds us a model is not a unique mirror of reality.", lens:"finance" }
      ],
      review_zh:"1 天后复述紧致性与洛温海姆-斯科伦；3 天后复述非标准模型的构造；7 天后区分完全性与不完备性。",
      review_en:"Restate compactness and Löwenheim–Skolem tomorrow; reconstruct nonstandard models in 3 days; distinguish completeness from incompleteness in 7 days.",
      lenses:["programming","finance"]
    },

    /* 8. 范畴、函子与自然变换 */
    {
      id:"category_functor", title_zh:"范畴、函子与自然变换", title_en:"Categories, Functors & Natural Transformations",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"category",
      level:["grad"], diagram:"functionMachine",
      core_zh:"范畴论不问「对象内部是什么」，只问「对象之间怎么连」：范畴=对象+态射；函子=范畴之间的映射；自然变换=函子之间的映射。它是数学的「通用语法」，把群、拓扑空间、向量空间放进同一套语言。",
      core_en:"Category theory ignores what objects are and asks how they connect: category = objects + morphisms; functor = map between categories; natural transformation = map between functors. It is math's universal grammar, putting groups, spaces and vector spaces in one language.",
      pro_zh:"范畴 C 含对象 Ob(C)、态射 Hom(A,B)、复合 ∘ 与恒等态射 id，满足结合律与单位律。函子 F:C→D 保持对象、态射、复合与恒等。自然变换 η:F⇒G 是一族态射 η_A:F(A)→G(A)，对任意 f:A→B 满足 G(f)∘η_A=η_B∘F(f)（自然性方块交换）。例子：群、环、拓扑空间各自成范畴；forgetful 函子忘掉结构；对偶空间是反变函子。",
      pro_en:"A category C has objects, morphisms Hom(A,B), composition and identities obeying associativity/unit laws. A functor F:C→D preserves objects, morphisms, composition and identities. A natural transformation η:F⇒G is a family η_A:F(A)→G(A) with G(f)∘η_A=η_B∘F(f) for all f (naturality square commutes). Examples: categories of groups/rings/spaces; forgetful functors; dual space is contravariant.",
      analogy_zh:"像「翻译」与「翻译规则」：范畴是不同语言的社群，函子是把一种语言的句子翻成另一种的翻译器；自然变换是「无论原文怎么变，两种翻译方式都保持一致的对照表」——这就是交换方块的含义。",
      analogy_en:"Like translation: categories are language communities, functors translate between them; a natural transformation is a 'alignment table' showing two translation methods stay consistent however the source changes — the commuting square.",
      analogyLimit_zh:"类比失效点：范畴论的态射不一定是函数（可是关系、射线、证明），「翻译」比喻太窄；自然性的严格含义是方块交换，日常「自然」一词带主观色彩，容易误解。",
      analogyLimit_en:"The analogy breaks: morphisms needn't be functions (they can be relations, paths, proofs); and naturality is a precise commuting condition, unlike everyday 'natural'.",
      derivation_zh:"从具体范畴抽象：观察群同态、连续映射、线性映射都满足「可复合、有恒等、满足结合律」，把这些共同结构抽出即得范畴定义。函子保持结构，故把范畴的交换图映到另一个范畴的交换图。自然变换的交换方块保证 η 对态射「无偏」：先变换再映射 = 先映射再变换。Yoneda 引理进一步说：一个对象完全由它与其他对象的关系（ Hom(−,A) ）决定，这是「只问连接」哲学的巅峰。",
      derivation_en:"Abstract from concrete categories: group homomorphisms, continuous maps and linear maps all compose with identities and associativity — axiomatise that. Functors preserve structure, hence commute diagrams. The naturality square says 'transform then map = map then transform'. Yoneda's lemma crowns the philosophy: an object is determined by its relations to all others (Hom(−,A)).",
      examples:[
        { q_zh:"给出「从群范畴到集合范畴」的一个函子。", q_en:"Give a functor from groups to sets.",
          a_zh:"遗忘函子 U:Grp→Set，把群送到其底层集合、群同态送到底层函数，忘掉运算结构。", a_en:"The forgetful functor U:Grp→Set sends a group to its underlying set and a homomorphism to its underlying function." },
        { q_zh:"自然变换的例子？", q_en:"An example of a natural transformation?",
          a_zh:"向量空间范畴上，恒等函子 Id 与「取双重对偶」函子 ** 之间有自然变换 v↦(f↦f(v))（有限维时是同构）。", a_en:"On vector spaces, Id and the double-dual functor have a natural transformation v↦(f↦f(v)) (an isomorphism in finite dimensions)." }
      ],
      boundary_zh:"反例：「大范畴」（如所有集合的范畴）在 ZF 中要小心处理（真类问题）；不是所有函子都有自然变换；自然变换要求方块严格交换，近似交换不算。",
      boundary_en:"Caveats: 'large categories' need care in ZF (proper classes). Not all functor pairs admit natural transformations. Natural transformations require strictly commuting squares, not approximations.",
      feynman_zh:"讲清：范畴为什么不看对象内部？函子保持什么？自然变换的交换方块在说什么？",
      feynman_en:"Explain why categories ignore internals, what functors preserve, and what the naturality square means.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"函数式编程的类型、泛型与 Monad 本质上是范畴论概念（Monad=自函子上的单子）。", scene_en:"Types, generics and monads in functional programming are category-theoretic (a monad is a monoid in the endofunctor category).", why_zh:"掌握范畴语言能看透抽象接口的本质。", why_en:"Category language reveals the essence of abstract interfaces.", lens:"programming" },
        { industry_zh:"设计", industry_en:"Design", scene_zh:"系统架构中的「抽象层之间的映射一致性」可借函子与自然变换建模。", scene_en:"Consistency of mappings between abstraction layers in system architecture can be modelled by functors/natural transformations.", why_zh:"帮助设计可组合、可迁移的模块体系。", why_en:"Helps design composable, portable module systems.", lens:"design" }
      ],
      review_zh:"1 天后复述范畴/函子/自然变换定义；3 天后画一个自然性方块；7 天后用 Monad 例子解释范畴观点。",
      review_en:"Restate the three definitions tomorrow; draw a naturality square in 3 days; explain a monad categorically in 7 days.",
      lenses:["programming","design"]
    },

    /* 9. 极限与余极限 */
    {
      id:"limits_colimits", title_zh:"极限与余极限", title_en:"Limits & Colimits",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"category",
      level:["grad"], diagram:"set",
      core_zh:"范畴里的「极限」是把一族对象按图拼接出的通用构造：乘积、拉回、等化子都是极限；余极限（余积、推出、余等化子）是它的对偶。它把「拼装」与「粘合」统一成一套普适语法。",
      core_en:"A categorical limit is a universal way to glue a diagram of objects: products, pullbacks, equalisers are limits; colimits (coproducts, pushouts, coequalisers) are dual. It unifies 'assembling' and 'gluing' into one grammar.",
      pro_zh:"极限 cone 是对象 L 配一族态射 L→Dᵢ 与图兼容，且对任意其他 cone 存在唯一态射因子化通过 L（通用性质）。余极限对偶：余锥 Dᵢ→C，唯一因子化。常见：乘积 ∏、余积 ∐、拉回（纤维积）、推出、等化子、余等化子。完备范畴有所有小极限；集合、群、拓扑空间范畴完备且余完备。",
      pro_en:"A limit is an object L with maps L→Dᵢ compatible with the diagram, universal among such cones (unique factorisation). Colimits are dual. Common ones: products, coproducts, pullbacks, pushouts, equalisers, coequalisers. Complete categories have all small limits; Set, Grp, Top are complete and cocomplete.",
      analogy_zh:"像「按图纸拼装家具」：极限是按若干约束条件拼出的「最一般的成品」——任何别的成品都能由它调整得到（唯一因子化）；余极限像把几块木板粘成一件，也是「最一般」的粘法。",
      analogy_en:"Like assembling furniture from a plan: a limit is the 'most general' finished piece satisfying constraints — any other piece factors through it uniquely. A colimit is the 'most general' gluing of pieces.",
      analogyLimit_zh:"类比失效点：范畴极限与分析里的极限（数列收敛）不是一回事，只是都叫「极限」；通俗比喻传达不了「唯一因子化」这条严格的通用性质。",
      analogyLimit_en:"The analogy breaks: categorical limits aren't analytic limits (sequence convergence) despite the name; the picture misses the strict universal property of unique factorisation.",
      derivation_zh:"以乘积为例：A×B 配投影 π₁,π₂，对任意 X 及映射 f:X→A,g:X→B，存在唯一 ⟨f,g⟩:X→A×B 使 π₁⟨f,g⟩=f、π₂⟨f,g⟩=g。这条通用性质完全刻画乘积（差同构唯一），故可脱离具体构造定义。拉回是「在共同目标上的乘积」：对 f:A→C,g:B→C，拉回 A×_C B 是满足 f∘p₁=g∘p₂ 的最一般对象。对偶地定义余积、推出。",
      derivation_en:"For products: A×B with projections π₁,π₂; any f:X→A, g:X→B factors uniquely through ⟨f,g⟩. This universal property characterises the product up to unique isomorphism, so it can be defined without construction. Pullback is 'product over a common base' for f:A→C, g:B→C. Dually define coproducts and pushouts.",
      examples:[
        { q_zh:"集合范畴里两个集合的余积是什么？", q_en:"What is the coproduct of two sets?",
          a_zh:"不相交并 A⊔B（把元素标上来源以避免重叠），带两个嵌入映射。", a_en:"The disjoint union A⊔B with two inclusions." },
        { q_zh:"拉回在数据库里对应什么？", q_en:"What does a pullback correspond to in databases?",
          a_zh:"关系连接（join）：按共同字段把两张表对齐，只保留匹配的行。", a_en:"A relational join: aligning two tables on a common field, keeping matching rows." }
      ],
      boundary_zh:"反例：「完备」只保证小图（small diagram）的极限存在；大图需要额外条件。通用性质只确定到「唯一同构」，不存在绝对唯一的乘积对象。",
      boundary_en:"Caveats: completeness covers small diagrams only; large diagrams need extra assumptions. Universal properties determine objects only up to unique isomorphism.",
      feynman_zh:"讲清：通用性质是什么？为什么它比具体构造更重要？拉回与乘积有什么关系？",
      feynman_en:"Explain universal properties, why they matter more than constructions, and how pullbacks relate to products.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"类型系统中的积类型、和类型、代数数据类型对应范畴的积与余积。", scene_en:"Product/sum types and algebraic data types correspond to categorical products/coproducts.", why_zh:"通用性质指导 API 与 DSL 的设计。", why_en:"Universal properties guide API and DSL design.", lens:"programming" },
        { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"数据集成中的 join 本质上是拉回，理解通用性质能优化多表对齐逻辑。", scene_en:"Joins in data integration are pullbacks; universal properties help optimise multi-table alignment.", why_zh:"把工程操作上升为可推理的结构。", why_en:"Turns engineering operations into reasoning-friendly structure.", lens:"datascience" }
      ],
      review_zh:"1 天后复述极限的通用性质；3 天后举例乘积与余积；7 天后解释拉回与 join 的关系。",
      review_en:"Restate the universal property tomorrow; give product/coproduct examples in 3 days; relate pullbacks to joins in 7 days.",
      lenses:["programming","datascience"]
    },

    /* 10. 哥德尔编码与对角化 */
    {
      id:"diagonalization", title_zh:"哥德尔编码与对角化", title_en:"Gödel Numbering & Diagonalisation",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"mathlogic",
      level:["grad"], diagram:"functionMachine",
      core_zh:"对角化是一种「自己引用自己」的构造技巧：从康托尔证明实数不可数，到罗素悖论、哥德尔不完备、图灵停机问题，同一招反复出现。哥德尔编码把符号与公式变成数字，让系统能「谈论自己」。",
      core_en:"Diagonalisation is a self-reference construction: from Cantor's uncountability of reals to Russell's paradox, Gödel's incompleteness and Turing's halting problem, the same trick recurs. Gödel numbering turns symbols into numbers so a system can 'talk about itself'.",
      pro_zh:"哥德尔编码：给每个基本符号分配一个数，公式是符号序列，用素数幂乘积 2^{s₁}3^{s₂}5^{s₃}… 唯一编码（算术基本定理保证唯一性）。对角化：把「x 是公式 ⌜x⌝ 的编号」这类自指关系用固定点定理（Kleene 递归定理）实现。康托尔对角法：列出所有实数的小数，构造一个新数使第 n 位与第 n 个数不同，故不在表中。",
      pro_en:"Gödel numbering: assign numbers to symbols; encode a formula as a product of prime powers 2^{s₁}3^{s₂}… (unique by unique factorisation). Diagonalisation: realise self-reference via fixed-point theorems (Kleene). Cantor's method: list all reals' decimals, build a number differing from the nth at digit n — so it's not in the list.",
      analogy_zh:"像「一份列出所有名单的名单」：你写出一份声称包含所有清单的目录，然后构造一份「与目录里每一份都至少差一项」的新清单——它不可能在目录里。这种「用自身做对照」就是对角化。",
      analogy_en:"Like a 'list of all lists': you claim a catalogue contains every list, then construct one differing from each listed list in at least one entry — so it can't be in the catalogue. That self-contrast is diagonalisation.",
      analogyLimit_zh:"类比失效点：康托尔对角法处理的是集合的基数，哥德尔编码则要把「证明关系」彻底算术化，技术细节远超「改一位数字」；而且自指不总导致悖论——哥德尔用它造出的是「真而不可证」，不是矛盾。",
      analogyLimit_en:"The analogy breaks: Cantor's method concerns cardinality, while Gödel must arithmetise provability — far beyond 'change a digit'. And self-reference isn't always paradoxical: Gödel produces 'true but unprovable', not a contradiction.",
      derivation_zh:"哥德尔编码的合法性：算术基本定理保证每个数有唯一素因子分解，故公式↔数是一一对应（可解码）。自指的构造用对角线引理：对任意公式 P(x)，存在句子 G 使 G↔P(⌜G⌝) 在系统内可证。取 P(x)=¬Prov(x)，即得 G↔¬Prov(⌜G⌝)。停机问题、罗素悖论、康托尔定理都是同一结构的实例：假设有「完整的枚举/判定」，构造一个对象在关键位置与枚举中每一个都不同，导出矛盾。",
      derivation_en:"Gödel numbering is legitimate because unique factorisation gives a bijection formulas↔numbers (decodable). Self-reference uses the diagonalisation lemma: for any formula P(x) there's a sentence G with G↔P(⌜G⌝) provable. Take P(x)=¬Prov(x) to get G↔¬Prov(⌜G⌝). Halting, Russell and Cantor are instances of one pattern: assume a complete enumeration/decision, then build an object disagreeing with each entry at a key position.",
      examples:[
        { q_zh:"康托尔对角法为什么证明实数不可数？", q_en:"Why does Cantor's diagonal argument prove reals are uncountable?",
          a_zh:"假设能列出所有 [0,1] 实数的小数，构造新数第 n 位与第 n 个数的第 n 位不同，则新数与列表中每个都不同，矛盾。", a_en:"Assume a list of all decimals in [0,1]; build a number whose nth digit differs from the nth entry's nth digit — it's absent from the list." },
        { q_zh:"哥德尔编码为什么可行？", q_en:"Why does Gödel numbering work?",
          a_zh:"因为算术基本定理：2^a·3^b·5^c… 的指数序列唯一，可从数解码回符号序列。", a_en:"Unique factorisation: the exponent sequence of 2^a·3^b·5^c… is unique, so numbers decode back to symbol sequences." }
      ],
      boundary_zh:"反例：对角化要求「可枚举」的前提；不可枚举的对象（如真正的全体实数）不能直接用「列出再改对角」。自指句要满足可表示性条件，不是任何句子都能找到固定点。",
      boundary_en:"Caveats: diagonalisation needs enumerability; you can't 'list then flip' genuinely unenumerable objects. Self-referential sentences require representability conditions; fixed points aren't automatic for arbitrary formulas.",
      feynman_zh:"讲清：对角化的共同套路是什么？哥德尔编码为什么能一一对应？自指与悖论是什么关系？",
      feynman_en:"Explain the common diagonal pattern, why Gödel numbering is bijective, and the relation between self-reference and paradox.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"编译器把程序编码成数据（AST、字节码），元编程与自省能力建立在类似的编码思想上。", scene_en:"Compilers encode programs as data (AST, bytecode); metaprogramming and reflection rest on similar encoding ideas.", why_zh:"理解代码即数据，才能设计元编程工具。", why_en:"Understanding code-as-data enables metaprogramming tools.", lens:"programming" },
        { industry_zh:"设计", industry_en:"Design", scene_zh:"自指结构（分形、递归界面）在视觉设计中既有趣又需谨慎——可能陷入无限递归。", scene_en:"Self-referential structures (fractals, recursive UIs) are intriguing but risky in design — they can spiral into infinite recursion.", why_zh:"对角化思维提醒我们检查系统的self-reference边界。", why_en:"Diagonal thinking prompts checks on a system's self-reference limits.", lens:"design" }
      ],
      review_zh:"1 天后复述对角化套路；3 天后写出康托尔论证；7 天后解释哥德尔编码为何一一对应。",
      review_en:"Restate the diagonal pattern tomorrow; write Cantor's argument in 3 days; explain Gödel numbering's bijection in 7 days.",
      lenses:["programming","design"]
    }
  ];
  window.MRMATH_CONCEPTS.push.apply(window.MRMATH_CONCEPTS, add);
})();
