/* =====================================================================
 * Mr. Math — 课程扩展内容：离散数学（Discrete Mathematics）
 * 涵盖：集合论与图论 / 组合数学 / 离散数学
 * 自动并入 window.MRMATH_CONCEPTS，阅读器按「课程」筛选。
 * 字段与 concepts.js 完全一致；courseId / lenses 显式给出。
 * ===================================================================== */
(function(){
  const SZ="离散数学", SE="Discrete", SID="discrete";
  const add=[
    /* 1. 鸽巢原理 */
    {
      id:"pigeonhole", title_zh:"鸽巢原理", title_en:"Pigeonhole Principle",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"discmth",
      level:["middle","high","undergrad"], diagram:"set",
      core_zh:"如果有 n+1 只鸽子飞进 n 个鸽巢，那么至少有一个巢里有两只鸽子。它简单到像废话，却是组合数学里最强大的存在性工具：不用找出是哪两只，就能证明「一定存在」。",
      core_en:"If n+1 pigeons fly into n holes, at least one hole holds two. Trivial sounding, yet it is combinatorics' most powerful existence tool: without finding which pair, it proves 'there must exist'.",
      pro_zh:"基础形式：n+1 个物体放入 n 个盒子 ⇒ 某盒至少 2 个。推广（平均值形式）：把 N 个物体放入 n 个盒子，则某盒至少 ⌈N/n⌉ 个。无限形式：无限个元素放进有限个集合，则某集合含无限多个元素。",
      pro_en:"Basic form: n+1 objects into n boxes ⇒ some box has ≥2. Generalized (averaging): N objects into n boxes ⇒ some box has ≥⌈N/n⌉. Infinite form: infinitely many elements into finitely many sets ⇒ some set is infinite.",
      analogy_zh:"像 13 个人里必有两个同星座（12 星座）：你不用知道是谁，人数超过类别数就必然撞车。抽屉比人少，东西比抽屉多，一定有抽屉塞了两件。",
      analogy_en:"Like 13 people with 12 star signs: two must share a sign, though you needn't know who. More items than drawers forces a drawer to hold two.",
      analogyLimit_zh:"类比失效点：原理只保证「存在」，不告诉你具体是哪个巢、哪两只；想找出对象还得另想办法。而且「物体」与「盒子」的划分必须清晰，强行套用会得到假结论。",
      analogyLimit_en:"The analogy breaks: the principle guarantees existence but not which hole or which pair; finding them needs another argument. The items/boxes partition must be well-defined or the conclusion is bogus.",
      derivation_zh:"反证：假设每个盒子至多 1 个，则总数至多 n，与 n+1 矛盾。推广形式同理：若每盒至多 ⌈N/n⌉−1 个，则总数 ≤ n(⌈N/n⌉−1)<N，矛盾。看似平凡，但结合「把对象按某种属性分类」的构造，它能证明 surprising 的结论（如任意 6 人中必有 3 人互相认识或互相不认识）。",
      derivation_en:"Contradiction: if every box held at most 1, total ≤n, contradicting n+1. The generalized form is similar: if each held ≤⌈N/n⌉−1, total <N. Trivial alone, but combined with a clever classification it yields surprising results (e.g. among any 6 people, 3 mutually know or mutually don't).",
      examples:[
        { q_zh:"一年 366 天，367 人中至少几人生日同天？", q_en:"Among 367 people, at least how many share a birthday?",
          a_zh:"至少 2 人（366 个「巢」，367 只「鸽子」）。", a_en:"At least 2 (366 'holes', 367 'pigeons')." },
        { q_zh:"任意 5 个整数中，必有两个之差能被 4 整除，为什么？", q_en:"Why do any 5 integers contain two whose difference is divisible by 4?",
          a_zh:"按除以 4 的余数分 4 类（0,1,2,3），5 个数进 4 类 ⇒ 两个同类，同余相减可被 4 整除。", a_en:"Classify by remainder mod 4 (4 classes); 5 numbers into 4 classes ⇒ two share a remainder, so their difference is divisible by 4." }
      ],
      boundary_zh:"反例：n 只鸽子进 n 个巢不能保证 crowded（可以一一对应）；「至少两只」的巢不唯一，原理不指定位置。若盒子数无限（如自然数分到自然数），有限形式不适用。",
      boundary_en:"Caveats: n pigeons into n holes needn't crowd (a bijection is possible). The crowded hole isn't identified. If there are infinitely many boxes, the finite form doesn't apply.",
      feynman_zh:"用自己的话讲：为什么反证法这么短就能证明「一定存在」？把「鸽子/巢」换成「除以 4 的余数」时，谁是鸽子谁是巢？",
      feynman_en:"Explain in your own words why a one-line contradiction proves existence, and identify pigeons vs holes in the 'mod 4' example.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"哈希表冲突不可避免：键数大于桶数时必有碰撞，鸽巢原理解释为什么冲突处理是必须的。", scene_en:"Hash collisions are unavoidable: more keys than buckets forces a collision, as the pigeonhole principle shows.", why_zh:"它告诉你冲突不是 bug，而是数学必然。", why_en:"It shows collisions are mathematically inevitable, not a bug.", lens:"programming" },
        { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"去重与基数估计：样本量超过可能取值数必有重复，用于检测数据质量。", scene_en:"Deduplication and cardinality: more samples than possible values forces duplicates, useful for data-quality checks.", why_zh:"不用逐条比对就能断言存在重复。", why_en:"You can assert duplicates exist without pairwise comparison.", lens:"datascience" }
      ],
      review_zh:"1 天后复述原理与推广形式；3 天后做一道生日问题；7 天后用鸽巢原理解释哈希冲突的必然性。",
      review_en:"Restate the principle tomorrow; solve a birthday problem in 3 days; explain hash collisions via pigeonhole in 7 days.",
      lenses:["programming","datascience"]
    },

    /* 2. 容斥原理 */
    {
      id:"inclusion_exclusion", title_zh:"容斥原理", title_en:"Inclusion–Exclusion Principle",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"comb",
      level:["high","undergrad"], diagram:"venn",
      core_zh:"要数「至少满足一个条件」的对象，先把各集合加起来，再减去重叠部分，加回三重重叠……符号一加一减，正好把重复计数抵消掉。它是「别数重了」的系统化算法。",
      core_en:"To count objects satisfying at least one condition, sum the sets, subtract overlaps, add back triple overlaps… alternating signs cancel double counting. It is 'don't count twice' made systematic.",
      pro_zh:"两集合：|A∪B|=|A|+|B|−|A∩B|。n 集合：|∪Aᵢ|=Σ|Aᵢ|−Σ|Aᵢ∩Aⱼ|+Σ|Aᵢ∩Aⱼ∩Aₖ|−…+(−1)^{n+1}|∩Aᵢ|。补集形式（数「一个都不满足」）：|∩Aᵢᶜ|=Σ_{k=0}^n (−1)^k Σ_{|S|=k} |∩_{i∈S} Aᵢ|。",
      pro_en:"Two sets: |A∪B|=|A|+|B|−|A∩B|. For n sets: |∪Aᵢ|=Σ|Aᵢ|−Σ|Aᵢ∩Aⱼ|+Σ|Aᵢ∩Aⱼ∩Aₖ|−…+(−1)^{n+1}|∩Aᵢ|. Complement form (count 'none'): |∩Aᵢᶜ|=Σ_{k=0}^n(−1)^k Σ_{|S|=k}|∩_{i∈S}Aᵢ|.",
      analogy_zh:"像给一群人统计「喜欢咖啡或茶的人数」：先数爱咖啡的、再数爱茶的，两边都爱的人被数了两次，减掉一次就对了；若还有第三类，减多了再补回来，像反复对账。",
      analogy_en:"Like counting 'people who like coffee or tea': count coffee-lovers, count tea-lovers, those liking both were counted twice — subtract once. With a third category, subtract too much and add back, like repeated reconciliation.",
      analogyLimit_zh:"类比失效点：集合很多时项数 2ⁿ−1 爆炸，原理虽然正确却可能不实用；而且每一项的 intersection 大小本身难算时，公式只是把问题换个形式。",
      analogyLimit_en:"The analogy breaks: with many sets the 2ⁿ−1 terms explode — correct but impractical. And if intersections are hard to compute, the formula just restates the problem.",
      derivation_zh:"对某个元素 x 属于恰好 r 个集合，它在右边的贡献为 C(r,1)−C(r,2)+C(r,3)−…+(−1)^{r+1}C(r,r)=1−(1−1)^r=1，正好计一次；若 r=0 贡献 0。逐元素验证即得公式。补集形式由 De Morgan 律把「全不」转成「并集的补」再展开。",
      derivation_en:"An element in exactly r sets contributes C(r,1)−C(r,2)+…+(−1)^{r+1}C(r,r)=1−(1−1)^r=1 on the right — counted once; r=0 gives 0. Verify elementwise. The complement form follows from De Morgan and expanding the union's complement.",
      examples:[
        { q_zh:"1–100 中能被 2 或 3 整除的数有几个？", q_en:"How many integers 1–100 are divisible by 2 or 3?",
          a_zh:"⌊100/2⌋+⌊100/3⌋−⌊100/6⌋=50+33−16=67。", a_en:"50+33−16=67." },
        { q_zh:"错排问题：5 封信随机放进 5 个信封，全错的概率？", q_en:"Derangements: 5 letters into 5 envelopes, none correct?",
          a_zh:"!5=5!(1−1/1!+1/2!−1/3!+1/4!−1/5!)=44，概率 44/120≈0.367。", a_en:"!5=44, probability 44/120≈0.367." }
      ],
      boundary_zh:"反例：别把「至少一个」与「恰好一个」混淆——容斥给的是至少一个；「恰好一个」需另算。集合数大时公式项数指数增长，实践中常用近似或递推替代。",
      boundary_en:"Caveats: inclusion–exclusion counts 'at least one', not 'exactly one' — the latter needs a different formula. Term count grows exponentially; approximations or recurrences are often preferred.",
      feynman_zh:"讲清：为什么交替符号能抵消重复计数？用「某元素属于 r 个集合」的视角解释它为什么恰好被数 1 次。",
      feynman_en:"Explain how alternating signs cancel double counting, using the 'element in r sets' argument to show it is counted exactly once.",
      realWorld:[
        { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"统计多个营销渠道覆盖的用户总数（去重叠），是容斥的直接应用。", scene_en:"Counting unique users reached by several marketing channels (removing overlap) is direct inclusion–exclusion.", why_zh:"避免把同一用户算多次导致 ROI 虚高。", why_en:"Avoids double-counting users and inflating ROI.", lens:"datascience" },
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"数据库多条件查询的计数优化、错排检测、集合运算都用到容斥思想。", scene_en:"Count queries, derangement checks and set operations in databases use inclusion–exclusion.", why_zh:"把「或」查询转成可优化的「与」计数。", why_en:"Turns OR queries into optimizable AND counts.", lens:"programming" }
      ],
      review_zh:"1 天后默写两集合与 n 集合公式；3 天后算错排数 !4；7 天后用容斥解释渠道去重。",
      review_en:"Write both formulas tomorrow; compute !4 in 3 days; explain channel dedup in 7 days.",
      lenses:["datascience","programming"]
    },

    /* 3. 生成函数 */
    {
      id:"generating_function", title_zh:"生成函数", title_en:"Generating Functions",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"comb",
      level:["undergrad","grad"], diagram:"functionMachine",
      core_zh:"生成函数把一列数 a₀,a₁,a₂,… 装进一个多项式的系数里：G(x)=Σaₙxⁿ。于是「数数」变成了「代数运算」——两个序列的卷积就是两个生成函数相乘，递推关系变成函数方程。",
      core_en:"A generating function packs a sequence a₀,a₁,… into coefficients of G(x)=Σaₙxⁿ. Counting becomes algebra: convolution of sequences is multiplication of functions, and recurrences become functional equations.",
      pro_zh:"普通生成函数 OGF：A(x)=Σ_{n≥0}aₙxⁿ。常用恒等式：1/(1−x)=Σxⁿ（全 1 序列）；1/(1−x)^k=ΣC(n+k−1,k−1)xⁿ。指数生成函数 EGF：A(x)=Σaₙxⁿ/n!，适合带标号对象。卷积：cₙ=Σ_{k=0}^n aₖb_{n−k} ⇔ C(x)=A(x)B(x)。",
      pro_en:"Ordinary GF: A(x)=Σ_{n≥0}aₙxⁿ. Useful identities: 1/(1−x)=Σxⁿ; 1/(1−x)^k=ΣC(n+k−1,k−1)xⁿ. Exponential GF: A(x)=Σaₙxⁿ/n! for labelled objects. Convolution cₙ=Σaₖb_{n−k} ⇔ C(x)=A(x)B(x).",
      analogy_zh:"像把一列数「串成一串珠子」，每颗珠子标上位置 n；乘法就是把两串珠子按位置配对相加——原本要逐项手算的卷积，变成串与串的代数相乘，像用机器代替手工。",
      analogy_en:"Like threading a sequence into beads labelled by position n; multiplying two strings pairs beads by position and adds — the hand computation of convolution becomes an algebraic product, a machine replacing manual work.",
      analogyLimit_zh:"类比失效点：生成函数里的 x 通常不是要「代入求值」的变量，而是装系数的「衣架」；把 x 当真数代入会丢失形式幂级数的含义。收敛性问题在形式幂级数视角下可暂不管。",
      analogyLimit_en:"The analogy breaks: x is usually a 'coat hanger' for coefficients, not a value to substitute; treating it as a real number loses the formal power-series meaning. Convergence can be ignored in the formal view.",
      derivation_zh:"从卷积出发：若 cₙ=Σaₖb_{n−k}，则 C(x)=ΣₙΣₖaₖb_{n−k}xⁿ=ΣₖaₖxᵏΣₘbₘxᵐ=A(x)B(x)（令 m=n−k）。解递推：把 a_{n}=a_{n−1}+a_{n−2} 两边乘 xⁿ 求和，得 A(x)−a₀−a₁x=xA(x)−a₀x+x²A(x)，解出 A(x)=(a₀+(a₁−a₀)x)/(1−x−x²)，再展开取系数即得斐波那契通项。",
      derivation_en:"From convolution: cₙ=Σaₖb_{n−k} ⇒ C(x)=ΣₖaₖxᵏΣₘbₘxᵐ=A(x)B(x). To solve a recurrence aₙ=aₙ₋₁+aₙ₋₂, multiply by xⁿ and sum: A(x)−a₀−a₁x=xA(x)−a₀x+x²A(x), hence A(x)=(a₀+(a₁−a₀)x)/(1−x−x²); expanding yields Binet's formula.",
      examples:[
        { q_zh:"用生成函数求斐波那契数列通项（F₀=0,F₁=1）。", q_en:"Derive Binet's formula via generating functions.",
          a_zh:"F(x)=x/(1−x−x²)，部分分式展开得 Fₙ=(φⁿ−ψⁿ)/√5，φ=(1+√5)/2。", a_en:"F(x)=x/(1−x−x²); partial fractions give Fₙ=(φⁿ−ψⁿ)/√5." },
        { q_zh:"用 1/(1−x)^k 求从 5 种水果中选 10 个（可重复）的方案数。", q_en:"Count ways to choose 10 fruits from 5 types with repetition.",
          a_zh:"系数为 C(10+5−1,5−1)=C(14,4)=1001。", a_en:"Coefficient is C(10+5−1,5−1)=C(14,4)=1001." }
      ],
      boundary_zh:"反例：普通生成函数适合「无序可重复」选择，带标号对象要用 EGF，用错会得到错误计数；形式幂级数不考虑收敛，若真要代入数值需另check收敛域。",
      boundary_en:"Caveats: OGFs suit unordered selections with repetition; labelled objects need EGFs — using the wrong one miscounts. Formal series ignore convergence; substituting values requires a convergence check.",
      feynman_zh:"讲清：为什么「序列卷积」对应「函数相乘」？为什么递推能变成函数方程？OGF 与 EGF 各适合什么场景？",
      feynman_en:"Explain why convolution corresponds to multiplication, why recurrences become functional equations, and when to use OGF vs EGF.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"多项式乘法/卷积是信号处理与快速算法的核心，生成函数提供统一视角。", scene_en:"Polynomial multiplication/convolution underlies signal processing and fast algorithms; generating functions unify them.", why_zh:"FFT 加速的正是这种卷积结构。", why_en:"FFT accelerates exactly this convolution structure.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"赔款总额分布、复合泊松模型用生成函数求矩与尾概率。", scene_en:"Aggregate loss distributions and compound Poisson models use generating functions for moments and tails.", why_zh:"把复杂求和转成函数运算，便于精算定价。", why_en:"Turns complex sums into function operations for actuarial pricing.", lens:"finance" }
      ],
      review_zh:"1 天后复述 OGF/EGF 区别；3 天后用生成函数解一道递推；7 天后解释卷积与乘法为何对应。",
      review_en:"Restate OGF vs EGF tomorrow; solve a recurrence in 3 days; explain convolution–multiplication duality in 7 days.",
      lenses:["programming","finance"]
    },

    /* 4. 递推关系 */
    {
      id:"recurrence", title_zh:"递推关系", title_en:"Recurrence Relations",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"discmth",
      level:["high","undergrad"], diagram:"functionMachine",
      core_zh:"递推关系用「前几项」定义「后一项」：斐波那契、汉诺塔、动态规划都靠它。它把无限序列压缩成一条规则加几个初始值——复杂对象由简单规则反复生成。",
      core_en:"A recurrence defines the next term from earlier ones: Fibonacci, Tower of Hanoi and dynamic programming all rely on it. It compresses an infinite sequence into one rule plus a few initial values.",
      pro_zh:"线性常系数递推 aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ：特征方程 rᵏ=c₁r^{k−1}+…+cₖ，根 rᵢ 给出通解 aₙ=ΣPᵢ(n)rᵢⁿ（Pᵢ 为多项式，重根时次数升高）。求解三步骤：写特征方程 → 求通解 → 用初值定系数。非线性递推（如 aₙ₊₁=aₙ²）通常无统一解法。",
      pro_en:"Linear recurrence with constant coefficients aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ: characteristic equation rᵏ=c₁r^{k−1}+…+cₖ; roots give aₙ=ΣPᵢ(n)rᵢⁿ. Three steps: form equation → general solution → fit initial values. Nonlinear recurrences (e.g. aₙ₊₁=aₙ²) have no general method.",
      analogy_zh:"像「传话游戏」：每个人只听前一个人说什么，再加自己的规则说出下一句；整串话由第一条和规则完全决定。递推就是这种「一代带一代」的链条。",
      analogy_en:"Like a whisper chain: each person hears only the previous message and applies a rule to produce the next; the whole chain is determined by the first message and the rule.",
      analogyLimit_zh:"类比失效点：传话会失真，数学递推是精确等式；而且「只依赖前一项」是一阶情形，高阶递推要记好几代，链条比喻容易把人带偏。",
      analogyLimit_en:"The chain breaks: whispers distort while recurrences are exact; and 'depends on the previous one' is first-order — higher orders need several ancestors, which the chain picture obscures.",
      derivation_zh:"特征方程法：猜 aₙ=rⁿ 代入 aₙ=c₁aₙ₋₁+…+cₖaₙ₋ₖ，约去 r^{n−k} 得 rᵏ−c₁r^{k−1}−…−cₖ=0。若有 k 个不同根，通解是其线性组合（线性性保证叠加）；重根 r 时取 rⁿ, nrⁿ, …, n^{m−1}rⁿ 保证线性无关。最后用 k 个初值解线性方程组定系数。",
      derivation_en:"Guess aₙ=rⁿ, substitute, cancel r^{n−k} to get the characteristic equation. With k distinct roots, linearity gives their linear combination as general solution; repeated roots r need rⁿ, nrⁿ,… for independence. Fit k initial values via a linear system.",
      examples:[
        { q_zh:"解 aₙ=2aₙ₋₁+3aₙ₋₂, a₀=1,a₁=1。", q_en:"Solve aₙ=2aₙ₋₁+3aₙ₋₂, a₀=1,a₁=1.",
          a_zh:"特征方程 r²−2r−3=0，根 3,−1；aₙ=A·3ⁿ+B·(−1)ⁿ，代入初值得 A=1/2,B=1/2，故 aₙ=(3ⁿ+(−1)ⁿ)/2。", a_en:"Roots 3,−1; fit initials gives aₙ=(3ⁿ+(−1)ⁿ)/2." },
        { q_zh:"汉诺塔移动步数满足什么递推？", q_en:"What recurrence does Tower of Hanoi satisfy?",
          a_zh:"T(n)=2T(n−1)+1, T(1)=1，解为 T(n)=2ⁿ−1。", a_en:"T(n)=2T(n−1)+1, T(1)=1, solution T(n)=2ⁿ−1." }
      ],
      boundary_zh:"反例：非线性递推如 aₙ₊₁=aₙ² 增长超指数，不能用特征方程；特征根为复数时解会震荡，需写成三角形式。初值不足则解不唯一。",
      boundary_en:"Caveats: nonlinear recurrences (aₙ₊₁=aₙ²) grow super-exponentially and have no characteristic equation; complex roots give oscillatory solutions best written trigonometrically. Without enough initial values the solution isn't unique.",
      feynman_zh:"讲清：为什么猜 aₙ=rⁿ 可行？重根为什么要乘 n 的幂？递推与动态规划有什么关系？",
      feynman_en:"Explain why guessing rⁿ works, why repeated roots need powers of n, and how recurrences relate to dynamic programming.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"动态规划把最优子结构写成递推（如背包、最短路径），递推式就是算法核心。", scene_en:"Dynamic programming writes optimal substructure as recurrences (knapsack, shortest paths) — the recurrence is the algorithm.", why_zh:"会写递推就会写 DP；特征方程还帮助分析复杂度。", why_en:"Writing the recurrence is writing the DP; characteristic equations aid complexity analysis.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"贷款余额、复利增长都是一阶线性递推；种群与销量预测也常用递推模型。", scene_en:"Loan balances and compound interest are first-order linear recurrences; population and sales forecasts use them too.", why_zh:"掌握递推就能预测长期趋势。", why_en:"Mastery of recurrences enables long-horizon forecasting.", lens:"finance" }
      ],
      review_zh:"1 天后复述求解三步；3 天后解一道二阶递推；7 天后用递推写一道简单 DP。",
      review_en:"Restate the three steps tomorrow; solve a second-order recurrence in 3 days; write a simple DP in 7 days.",
      lenses:["programming","finance"]
    },

    /* 5. 布尔代数 */
    {
      id:"boolean_algebra", title_zh:"布尔代数", title_en:"Boolean Algebra",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"discmth",
      level:["high","undergrad"], diagram:"truthTable",
      core_zh:"布尔代数把逻辑变成计算：只有 0 和 1，运算是与、或、非。乔治·布尔发现思维规则可以像代数一样演算，一百多年后这成了所有数字电路的数学基础。",
      core_en:"Boolean algebra turns logic into calculation: only 0 and 1, with AND/OR/NOT. Boole found that rules of thought can be computed like algebra; a century later this became the math of all digital circuits.",
      pro_zh:"基本律：交换律、结合律、分配律 a∧(b∨c)=(a∧b)∨(a∧c)、吸收律 a∨(a∧b)=a、互补律 a∨¬a=1、德摩根律 ¬(a∨b)=¬a∧¬b。任何布尔函数可由析取范式（DNF）或合取范式（CNF）表示。香农展开：f(x)=x·f(1)∨¬x·f(0)。",
      pro_en:"Laws: commutativity, associativity, distributivity, absorption a∨(a∧b)=a, complement a∨¬a=1, De Morgan ¬(a∨b)=¬a∧¬b. Every Boolean function has DNF/CNF forms. Shannon expansion: f(x)=x·f(1)∨¬x·f(0).",
      analogy_zh:"像电路开关：开关闭合=1，断开=0；两个开关串联是「与」（都通才通），并联是「或」（任一通就通）。复杂电路就是这些开关按规则搭出来的逻辑表达式。",
      analogy_en:"Like circuit switches: closed=1, open=0; two in series are AND (both closed), in parallel are OR (either closed). A complex circuit is a logical expression built from these switches.",
      analogyLimit_zh:"类比失效点：「非」在电路里要加反相器，不是简单的一个开关；而且布尔代数抽象掉电流、延迟等物理因素，真实电路还要考虑扇出、竞争冒险，类比只讲逻辑层。",
      analogyLimit_en:"The analogy breaks: NOT needs an inverter, not a simple switch; and Boolean algebra abstracts away current and delay — real circuits face fan-out and hazards, which the switch picture ignores.",
      derivation_zh:"从真值表出发：列出所有 2ⁿ 种输入组合及输出，取输出为 1 的行写成最小项之或（DNF），或取输出为 0 的行写成最大项之与（CNF），即得表达式。德摩根律可由真值表逐行验证。香农展开由 x=1 与 x=0 两种情况覆盖全部可能，故相等。卡诺图利用相邻最小项合并化简。",
      derivation_en:"From a truth table: take rows with output 1 as a disjunction of minterms (DNF), or rows with 0 as a conjunction of maxterms (CNF). De Morgan is verified row by row. Shannon expansion holds because x=1 and x=0 exhaust all cases. Karnaugh maps simplify by merging adjacent minterms.",
      examples:[
        { q_zh:"化简 ¬(a∨b)∨(¬a∧b)。", q_en:"Simplify ¬(a∨b)∨(¬a∧b).",
          a_zh:"¬(a∨b)=¬a∧¬b，原式=¬a∧¬b∨¬a∧b=¬a∧(¬b∨b)=¬a。", a_en:"¬(a∨b)=¬a∧¬b, so =¬a∧¬b∨¬a∧b=¬a∧(¬b∨b)=¬a." },
        { q_zh:"用与或非表示异或 a⊕b。", q_en:"Express XOR a⊕b using AND/OR/NOT.",
          a_zh:"a⊕b=(a∧¬b)∨(¬a∧b)。", a_en:"a⊕b=(a∧¬b)∨(¬a∧b)." }
      ],
      boundary_zh:"反例：布尔代数只有 0,1，不能表达「三值逻辑」中的未知态；实际编程语言里 && 有短路求值，与布尔代数的纯运算不同（副作用会导致不等价）。",
      boundary_en:"Caveats: Boolean algebra has only 0/1, no 'unknown' of three-valued logic. Programming languages short-circuit &&, unlike pure algebraic operations — side effects can break equivalence.",
      feynman_zh:"讲清：为什么与/或/非足以表示任何逻辑函数？德摩根律在电路里意味着什么？真值表怎么变成表达式？",
      feynman_en:"Explain why AND/OR/NOT suffice for any Boolean function, what De Morgan means for circuits, and how a truth table becomes an expression.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"条件判断、位运算、数据库查询的 WHERE 子句全是布尔表达式。", scene_en:"Conditionals, bit operations and SQL WHERE clauses are all Boolean expressions.", why_zh:"化简布尔式就是优化代码与查询。", why_en:"Simplifying Boolean expressions optimizes code and queries.", lens:"programming" },
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"数字芯片由布尔门电路搭成，卡诺图化简直接减少晶体管数量。", scene_en:"Digital chips are built from Boolean gates; Karnaugh simplification reduces transistor count.", why_zh:"代数化简直接变成面积与功耗的节省。", why_en:"Algebraic simplification saves silicon area and power.", lens:"engineering" }
      ],
      review_zh:"1 天后默写基本律与德摩根律；3 天后化简一个布尔式；7 天后用真值表写出 DNF。",
      review_en:"Write the laws and De Morgan tomorrow; simplify an expression in 3 days; derive a DNF from a truth table in 7 days.",
      lenses:["programming","engineering"]
    },

    /* 6. 连通性与割点 */
    {
      id:"connectivity", title_zh:"连通性与割点", title_en:"Connectivity & Cut Vertices",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"set_graph",
      level:["undergrad","grad"], diagram:"set",
      core_zh:"连通性问「图是不是一整块」；割点问「删掉哪个点会把它分成两块」。这是网络鲁棒性的数学语言：有的节点是枢纽，一旦失效网络就断开。",
      core_en:"Connectivity asks whether a graph is 'one piece'; cut vertices ask which node's removal splits it. This is the math of network robustness: some nodes are hubs whose failure disconnects everything.",
      pro_zh:"连通：任意两点间有路径。割点：删除该顶点（及关联边）后连通分量数增加。桥：删除后增加连通分量的边。点连通度 κ(G) 是使图不连通需删的最少顶点数；边连通度 λ(G) 类似。Tarjan 算法用 dfn/low 数组在线性时间找割点与桥：u 是割点 ⇔ 存在子节点 v 使 low(v)≥dfn(u)。",
      pro_en:"Connected: a path between every pair. Cut vertex: removing it increases component count; bridge: same for an edge. Vertex connectivity κ(G) is the fewest vertices whose removal disconnects G; edge connectivity λ(G) analogously. Tarjan's algorithm finds cut vertices/bridges in linear time via dfn/low: u is a cut vertex iff some child v has low(v)≥dfn(u).",
      analogy_zh:"像一张公路网：有的城市只是普通路口，删了绕一下还能走；有的城市是唯一跨江大桥的桥头，一旦封掉南北就断联。割点就是那个「不可替代的桥头」。",
      analogy_en:"Like a road network: some cities are ordinary junctions you can bypass; others are the only bridgehead across a river — close it and north/south disconnect. A cut vertex is that irreplaceable bridgehead.",
      analogyLimit_zh:"类比失效点：现实路网有备用路线和容量限制，图论的割点只关心「是否存在路径」，不管多绕、多堵；双重连通也不是绝对安全，只是删一个点还连通。",
      analogyLimit_en:"The analogy breaks: real roads have detours and capacity; graph cut vertices only ask 'does a path exist', ignoring length or congestion. Biconnectivity isn't absolute safety — only survival of a single removal.",
      derivation_zh:"Tarjan 深度优先搜索中记录 dfn(u)（首次访问时刻）与 low(u)（u 子树能回溯到的最早祖先）。对根，子节点数≥2 即为割点；对非根 u，若某子节点 v 满足 low(v)≥dfn(u)，说明 v 子树无法通过回边绕到 u 之上，删 u 就把它隔离，故 u 是割点。桥的判定类似：low(v)>dfn(u) 则边 (u,v) 是桥。",
      derivation_en:"In DFS, dfn(u) is discovery time, low(u) the earliest ancestor reachable from u's subtree. Root is a cut vertex iff it has ≥2 children; non-root u is a cut vertex iff some child v has low(v)≥dfn(u) — v's subtree can't bypass u via a back edge. A bridge satisfies low(v)>dfn(u).",
      examples:[
        { q_zh:"路径图 P₃（三点一线）的割点是哪个？", q_en:"Which vertex is a cut vertex in path graph P₃?",
          a_zh:"中间那个点；删掉它左右两点断开。两端点不是割点。", a_en:"The middle vertex; removing it separates the two ends. Endpoints are not cut vertices." },
        { q_zh:"环图 C₄ 有割点吗？", q_en:"Does cycle graph C₄ have cut vertices?",
          a_zh:"没有；删任一点后其余三点仍连成一条路径。环是 2-连通的。", a_en:"None; removing any vertex leaves a path on the other three. A cycle is biconnected." }
      ],
      boundary_zh:"反例：孤立点不算割点（删掉不增加分量数）；有向图的连通性分强连通与弱连通，割点定义要相应调整。割点只针对单点失效，抗多点攻击要看 κ(G) 整体。",
      boundary_en:"Caveats: an isolated vertex isn't a cut vertex (removal doesn't increase components). Directed graphs distinguish strong/weak connectivity. Cut vertices handle single failures; resilience to multiple failures needs κ(G).",
      feynman_zh:"讲清：为什么 low(v)≥dfn(u) 说明 u 是割点？环为什么没有割点？割点概念对网络设计意味着什么？",
      feynman_en:"Explain why low(v)≥dfn(u) implies u is a cut vertex, why cycles have none, and what cut vertices mean for network design.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"社交网络、服务器拓扑、依赖图中找关键节点，用的就是割点与连通度。", scene_en:"Finding critical nodes in social networks, server topologies and dependency graphs uses cut vertices.", why_zh:"提前识别单点故障，做冗余设计。", why_en:"Identifies single points of failure for redundancy planning.", lens:"programming" },
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"电网与通信网的鲁棒性评估：删一个变电站会不会导致大面积停电。", scene_en:"Power/telecom robustness: would losing one substation cause a blackout?", why_zh:"割点分析把「抗毁性」变成可计算的图性质。", why_en:"Turns 'robustness' into a computable graph property.", lens:"engineering" }
      ],
      review_zh:"1 天后复述割点与桥的定义；3 天后手找一张图的割点；7 天后解释 Tarjan 的 low 值含义。",
      review_en:"Restate cut vertex/bridge tomorrow; find cut vertices in a graph in 3 days; explain Tarjan's low value in 7 days.",
      lenses:["programming","engineering"]
    },

    /* 7. 平面图与欧拉公式 */
    {
      id:"planar_graph", title_zh:"平面图与欧拉公式", title_en:"Planar Graphs & Euler's Formula",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"set_graph",
      level:["undergrad","grad"], diagram:"set",
      core_zh:"平面图是能画在纸上且边不相交的图。欧拉发现一个惊人的不变量：任何连通平面图都满足 V−E+F=2（顶点−边+面=2）——不管画成什么形状，这个数都不变。",
      core_en:"A planar graph can be drawn without crossing edges. Euler found a stunning invariant: every connected planar graph satisfies V−E+F=2 (vertices−edges+faces), regardless of how it's drawn.",
      analogy_zh:"像给一张地图数「国家、边界、区域」：不管地图怎么拉伸变形，只要不撕破，「顶点数−边数+区域数=2」永远成立，像隐藏在地图里的守恒律。",
      analogy_en:"Like counting countries, borders and regions on a map: however you stretch it, V−E+F=2 always holds — a hidden conservation law of the map.",
      analogyLimit_zh:"类比失效点：公式只对连通平面图成立；非连通图要改成 V−E+F=1+c（c 为连通分量数减一）。而且「面」包括外部无限区域，容易漏数。",
      analogyLimit_en:"The analogy breaks: the formula needs connectivity; for c+1 components use V−E+F=2−c. And 'faces' includes the unbounded outer face, easy to forget.",
      derivation_zh:"对连通平面图用归纳：从一棵生成树开始（V−E+F=V−(V−1)+1=2），每加一条边必把某个面一分为二，E 与 F 同时加 1，故 V−E+F 不变。由此可推出平面简单图 E≤3V−6（V≥3），从而 K₅ 非平面；若无非三角面则 E≤2V−4，推出 K₃,₃ 非平面。这两条是库拉托夫斯基定理的核心判据。",
      derivation_en:"Induction: start from a spanning tree (V−E+F=2); adding an edge splits a face, increasing E and F by 1, so the invariant persists. This yields E≤3V−6 for simple planar graphs (so K₅ is nonplanar) and E≤2V−4 if no triangular faces (so K₃,₃ is nonplanar) — the core of Kuratowski's theorem.",
      examples:[
        { q_zh:"立方体图有 8 个顶点、12 条边，几个面？", q_en:"A cube has 8 vertices, 12 edges — how many faces?",
          a_zh:"由 V−E+F=2 得 F=2−8+12=6，正好是立方体的 6 个面。", a_en:"F=2−8+12=6, matching the cube's six faces." },
        { q_zh:"K₅（5 点完全图）能平面画吗？", q_en:"Can K₅ be drawn planar?",
          a_zh:"不能。V=5,E=10，但平面图需 E≤3V−6=9，10>9 矛盾。", a_en:"No: V=5,E=10 but planarity requires E≤3V−6=9." }
      ],
      boundary_zh:"反例：同一个图换一种画法可能看似有交叉，但「平面图」只要求「存在」一种无交叉画法；欧拉公式要求连通，非连通另算。多重边、自环会破坏 E≤3V−6 的推导条件。",
      boundary_en:"Caveats: a planar graph need only have some crossing-free drawing — a bad drawing may show crossings. Euler needs connectivity. Multiedges/loops break the E≤3V−6 derivation.",
      feynman_zh:"讲清：为什么加一条边 E 和 F 同时加 1？V−E+F=2 怎么推出 K₅ 非平面？「面」为什么包括外部区域？",
      feynman_en:"Explain why adding an edge increments E and F together, how V−E+F=2 rules out K₅, and why the outer face counts.",
      realWorld:[
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"电路板布线与芯片布局本质上是平面图判定：导线不能交叉。", scene_en:"PCB routing and chip layout are planarity problems: wires must not cross.", why_zh:"欧拉公式给出边数上限，提前判断布局是否可能。", why_en:"Euler's bound tells you early whether a layout is feasible.", lens:"engineering" },
        { industry_zh:"设计", industry_en:"Design", scene_zh:"地图着色、分区规划依赖平面图结构（四色定理的前提）。", scene_en:"Map coloring and zoning rely on planar structure (the premise of the four-color theorem).", why_zh:"知道图是平面的，才能套用四色等结论。", why_en:"Planarity is the precondition for applying results like four-color.", lens:"design" }
      ],
      review_zh:"1 天后默写欧拉公式与两个推论；3 天后验证一个多面体；7 天后用 E≤3V−6 证明某图非平面。",
      review_en:"Write Euler's formula and corollaries tomorrow; verify a polyhedron in 3 days; prove nonplanarity in 7 days.",
      lenses:["engineering","design"]
    },

    /* 8. 匹配与霍尔定理 */
    {
      id:"matching_hall", title_zh:"匹配与霍尔定理", title_en:"Matchings & Hall's Theorem",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"set_graph",
      level:["undergrad","grad"], diagram:"venn",
      core_zh:"匹配是在图里挑若干条互不相邻的边（没有共用顶点）。霍尔定理给出一个优雅的存在条件：二分图里左侧任意 k 个点的邻居总数都不少于 k，就能把左侧全部匹配掉。",
      core_en:"A matching picks edges with no shared vertices. Hall's theorem gives an elegant existence criterion: in a bipartite graph, if every k left vertices have at least k neighbours, all left vertices can be matched.",
      pro_zh:"霍尔条件：对左部任意子集 S，|N(S)|≥|S| ⇔ 存在覆盖左部所有顶点的匹配。推论：正则二分图（左右度数都相同且非零）必有完美匹配。最大匹配可用增广路算法（匈牙利算法）在多项式时间求出；Kőnig 定理：二分图中最大匹配数=最小点覆盖数。",
      pro_en:"Hall's condition: for every subset S of the left part, |N(S)|≥|S| iff a matching saturating the left part exists. Corollary: regular bipartite graphs have perfect matchings. Maximum matching is found by augmenting paths (Hungarian algorithm); Kőnig: max matching = min vertex cover in bipartite graphs.",
      analogy_zh:"像给Workers分配任务：每个人有几个能做的任务，只要「任意 k 个人合起来能做的任务种类≥k」，就一定能给每人分到不同的任务。不会出现几个人抢同一个坑位。",
      analogy_en:"Like assigning workers to tasks: if any k workers collectively can do at least k different tasks, everyone can get a distinct task. No unavoidable pile-up on one slot.",
      analogyLimit_zh:"类比失效点：霍尔条件是存在性判据，不告诉你怎么分配（算法另说）；条件失败时只说明「必有某群人抢不够任务」，不直接指出是哪群。非二分图（如一般图）的匹配要用更复杂的 Edmonds 算法。",
      analogyLimit_en:"The analogy breaks: Hall is an existence criterion, not a construction; when it fails you know some group is short of tasks but not which. Non-bipartite matching needs Edmonds' blossom algorithm.",
      derivation_zh:"必要性显然：若 |N(S)|<|S|，S 中的点只能匹配到 N(S) 里的点，不够分。充分性用增广路反证：设最大匹配 M 未覆盖某左点 u，令 Z 为从 u 出发经「未匹配边→匹配边」交替可达的点集。由 M 最大性，Z 的左部邻居全在 Z 的右部，且 Z 右部都被匹配到 Z 左部（否则有增广路），故 |N(Z∩L)|=|Z∩R|<|Z∩L|，违反霍尔条件。",
      derivation_en:"Necessity is clear. For sufficiency, suppose maximum matching M misses u; let Z be vertices reachable by alternating unmatched/matched edges from u. Maximality implies every neighbour of Z∩L lies in Z∩R, and Z∩R is matched into Z∩L, so |N(Z∩L)|<|Z∩L| — violating Hall. Contradiction.",
      examples:[
        { q_zh:"3 个工人：甲会 A,B；乙会 A；丙会 B,C。能各分一活吗？", q_en:"Workers: A/B, A, B/C. Can all get distinct tasks?",
          a_zh:"能。检查霍尔条件：乙只连 A（1≥1），甲乙共连 A,B（2≥2），三人共连 A,B,C（3≥3），成立。分配乙→A，甲→B，丙→C。", a_en:"Yes — Hall holds; assign worker2→A, worker1→B, worker3→C." },
        { q_zh:"上例中乙也只会 A、丙只会 A，还能全部分配吗？", q_en:"If both second and third workers only know A, can all be assigned?",
          a_zh:"不能。三人邻居只有 {A}，|N|=1<3，违反霍尔条件。", a_en:"No: all three have neighbour set {A}, size 1<3, violating Hall." }
      ],
      boundary_zh:"反例：霍尔条件只保证「覆盖左部」，左右数量不等时不可能完美匹配；条件检查要对所有 2^|L| 个子集，暴力验证指数级，实际用匈牙利算法更划算。",
      boundary_en:"Caveats: Hall guarantees saturating the left side only; perfect matching needs equal parts. Checking all subsets is exponential; the Hungarian algorithm is more practical.",
      feynman_zh:"讲清：霍尔条件为什么必要又充分？增广路反证的关键一步是什么？Kőnig 定理把匹配和什么量连起来了？",
      feynman_en:"Explain why Hall's condition is necessary and sufficient, the key step in the augmenting-path proof, and what Kőnig relates matching to.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"任务调度、广告位分配、文件系统分配都建模为二分图匹配。", scene_en:"Task scheduling, ad-slot assignment and resource allocation model as bipartite matching.", why_zh:"霍尔定理帮你判断「是否存在可行方案」，匈牙利算法帮你算出来。", why_en:"Hall tells you if a solution exists; Hungarian finds it.", lens:"programming" },
        { industry_zh:"数据科学", industry_en:"Data Science", scene_zh:"推荐系统中用户—物品的匹配、去重后的实体对齐借用了匹配思想。", scene_en:"User–item matching in recommenders and entity alignment use matching ideas.", why_zh:"一对一约束天然对应匹配结构。", why_en:"One-to-one constraints map naturally to matchings.", lens:"datascience" }
      ],
      review_zh:"1 天后复述霍尔条件；3 天后判断一道分配题能否完成；7 天后解释增广路反证思路。",
      review_en:"Restate Hall's condition tomorrow; check an assignment problem in 3 days; explain the augmenting-path proof in 7 days.",
      lenses:["programming","datascience"]
    },

    /* 9. 网络流与最大流最小割 */
    {
      id:"network_flow", title_zh:"网络流与最大流最小割", title_en:"Network Flows & Max-Flow Min-Cut",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"set_graph",
      level:["undergrad","grad"], diagram:"set",
      core_zh:"网络流问「从源头到终点最多能送多少东西」；最大流最小割定理给出一个惊人的对偶：能送的最大值，恰好等于卡住它的最小瓶颈容量。流与割，一攻一守，数值相等。",
      core_en:"Network flow asks how much can be sent from source to sink; the max-flow min-cut theorem gives a stunning duality: the maximum achievable flow equals the capacity of the tightest bottleneck cut.",
      pro_zh:"流 f 满足容量约束 0≤f(e)≤c(e) 与守恒（除源汇外流入=流出）。割 (S,T) 把点分成含源与含汇两部分，割容量 = 从 S 到 T 的边容量和。定理：最大流值 = 最小割容量。Ford–Fulkerson 方法找增广路；Edmonds–Karp 用 BFS 保证多项式时间 O(VE²)；Dinic 用分层图更快。",
      pro_en:"A flow respects capacities and conservation (in=out except at source/sink). A cut (S,T) partitions vertices with source in S, sink in T; cut capacity is the sum of capacities from S to T. Theorem: max flow = min cut. Ford–Fulkerson uses augmenting paths; Edmonds–Karp (BFS) is polynomial; Dinic uses level graphs.",
      analogy_zh:"像水管网络：从自来水厂到城市，各段管道有最大流量；总供水量由「最细的那几段」决定。你可以加大其他管道，但瓶颈不变，供水上限就不会提高。",
      analogy_en:"Like a pipe network from a reservoir to a city: each pipe has a capacity; total delivery is capped by the narrowest bottleneck. Widening other pipes won't help until the bottleneck is widened.",
      analogyLimit_zh:"类比失效点：真实水流有压力、湍流、非线性损耗，网络流模型假设线性容量与瞬时守恒；「最小割」是抽象瓶颈，可能由多条边共同构成，不一定是「一根最细的管子」。",
      analogyLimit_en:"The analogy breaks: real water has pressure, turbulence and nonlinear losses; flow models assume linear capacities. A min cut can be several edges together, not one thin pipe.",
      derivation_zh:"弱对偶：任意流 f 与任意割 (S,T)，净流量=穿过割的流量≤割容量，故 max flow ≤ min cut。强对偶（关键）：当找不到增广路时，令 S 为残量网络中从源可达的点集，T 为其余。因无增广路，汇不在 S；对每条 S→T 的边，残量容量必为 0（否则可增广），即该边已饱和；每条 T→S 的边流量必为 0。于是流值=割容量，等号成立。",
      derivation_en:"Weak duality: any flow's value equals net flow across any cut ≤ cut capacity, so max ≤ min. Strong duality: when no augmenting path remains, let S be vertices reachable from source in the residual graph, T the rest. Sink ∉S; every S→T edge is saturated and every T→S edge carries zero flow, hence flow value = cut capacity.",
      examples:[
        { q_zh:"网络 S→A 容量 3，S→B 容量 2，A→T 容量 2，B→T 容量 3，最大流是多少？", q_en:"S→A:3, S→B:2, A→T:2, B→T:3 — max flow?",
          a_zh:"最大流 5：S→A 送 2、S→B 送 3？但 S→B 只有 2，故 S→A 送 3、S→B 送 2，A→T 只能 2，总 4。实际瓶颈在 A→T(2)+B→T(3)=5 与 S 出边 5，但 A→T 限 2，所以最大流=2+2=4。", a_en:"Max flow = 4: S→A can send 3 but A→T caps at 2; S→B sends 2, so total 4." },
        { q_zh:"上述网络的最小割是哪条？", q_en:"What is the min cut in that network?",
          a_zh:"割 {S,A} / {B,T} 容量 = S→B(2)+A→T(2)=4，等于最大流；这就是瓶颈。", a_en:"Cut {S,A}/{B,T} has capacity 2+2=4, matching max flow." }
      ],
      boundary_zh:"反例：若边容量不是整数，Ford–Fulkerson 的原始实现可能不收敛（无限逼近）；Edmonds–Karp 修正此问题。多源多汇要加超级源汇，不能直接套用单源单汇版本。",
      boundary_en:"Caveats: with irrational capacities naive Ford–Fulkerson may fail to terminate; Edmonds–Karp fixes this. Multi-source/sink needs a super source/sink.",
      feynman_zh:"讲清：为什么「最大流 = 最小割」？无增广路时为什么能构造出等容量的割？弱对偶与强对偶各说什么？",
      feynman_en:"Explain why max flow equals min cut, how no augmenting path yields a matching cut, and the roles of weak/strong duality.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"带宽分配、任务调度、图像分割（图割）都归结为最大流最小割。", scene_en:"Bandwidth allocation, scheduling and graph-cut image segmentation reduce to max-flow/min-cut.", why_zh:"一个定理解决一大类「瓶颈」问题。", why_en:"One theorem solves a whole class of bottleneck problems.", lens:"programming" },
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"供应链与交通网的吞吐量分析，找瓶颈环节做扩容决策。", scene_en:"Throughput analysis of supply chains and traffic networks finds bottlenecks for capacity planning.", why_zh:"最小割直接指出该投资在哪条边。", why_en:"The min cut tells you exactly which edge to upgrade.", lens:"engineering" }
      ],
      review_zh:"1 天后复述流守恒与最大流最小割；3 天后手算一个小网络的最大流；7 天后解释无增广路时的割构造。",
      review_en:"Restate conservation and max-flow min-cut tomorrow; compute a small network in 3 days; explain the cut construction in 7 days.",
      lenses:["programming","engineering"]
    },

    /* 10. 图着色 */
    {
      id:"graph_coloring", title_zh:"图着色", title_en:"Graph Coloring",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"set_graph",
      level:["undergrad","grad"], diagram:"set",
      core_zh:"图着色给每个顶点涂颜色，要求相邻顶点不同色；最少颜色数叫色数 χ(G)。四色定理说平面图的色数不超过 4——一个起源于地图着色、困扰数学界百余年的猜想，最终靠计算机证明。",
      core_en:"Graph coloring assigns colours so adjacent vertices differ; the fewest colours is χ(G). The Four Color Theorem says planar graphs need at most four — a map-coloring puzzle that haunted mathematics for a century and was finally proved by computer.",
      pro_zh:"χ(G)≤Δ(G)+1（Δ 为最大度，贪心可证）；完备图 Kₙ 的 χ=n；偶环 χ=2，奇环 χ=3。布鲁克斯定理：连通图若非完全图也非奇环，则 χ≤Δ。四色定理：任意平面图 χ≤4（1976 年 Appel–Haken 用计算机证明）。判定 k-着色对 k≥3 是 NP 完全问题。",
      pro_en:"χ(G)≤Δ(G)+1 by greedy; χ(Kₙ)=n; even cycles need 2, odd cycles 3. Brooks: connected graphs that aren't complete or odd cycles have χ≤Δ. Four Color Theorem: every planar graph has χ≤4 (Appel–Haken, 1976, computer-assisted). Deciding k-colourability is NP-complete for k≥3.",
      analogy_zh:"像给地图上的国家涂色：相邻国家颜色不同，省颜料的同时还要好看。地图能抽象成平面图，四色定理说四种颜色永远够用。",
      analogy_en:"Like colouring countries on a map: neighbours must differ, and you want as few paints as possible. The map is a planar graph; four colours always suffice.",
      analogyLimit_zh:"类比失效点：地图涂色假设国家连通，现实中的飞地与海外领地会让「相邻」关系更复杂；而且四色定理只保证存在，不给出好看或均衡的涂法，实际设计还要考虑美学。",
      analogyLimit_en:"The analogy breaks: real maps have enclaves and overseas territories complicating adjacency; and the theorem only guarantees existence, not an aesthetically pleasing colouring.",
      derivation_zh:"χ≤Δ+1 由贪心：按任意顺序给顶点着色，每个顶点至多避开 Δ 个已用颜色，故 Δ+1 色够用。二分图 χ=2（按部涂色）；奇环需 3 色（2 色无法闭合）。四色定理的证明把平面图归约到有限个「不可约构形」，用计算机逐一验证它们都可约——这是首个大规模计算机辅助证明，曾引发关于证明本质的哲学争论。",
      derivation_en:"Greedy gives χ≤Δ+1: each vertex avoids at most Δ used colours. Bipartite graphs have χ=2; odd cycles need 3. The Four Color Theorem reduces planar graphs to finitely many unavoidable configurations, each checked by computer — the first major computer-assisted proof, sparking philosophical debate.",
      examples:[
        { q_zh:"五边形（奇环 C₅）的色数是多少？", q_en:"What is χ(C₅)?",
          a_zh:"3。2 色交替到第五个顶点会与第一个同色相邻，必须第三色。", a_en:"3 — alternating two colours fails at the closing edge of an odd cycle." },
        { q_zh:"完全二分图 K₃,₃ 的色数？", q_en:"What is χ(K₃,₃)?",
          a_zh:"2。左部同色、右部另一色即可。注意它不是平面图，所以不受四色限制。", a_en:"2 — colour each part. It isn't planar, so the four-colour bound doesn't apply." }
      ],
      boundary_zh:"反例：四色定理只对平面图成立，K₅ 需要 5 色；求一般图的色数是 NP 难，别指望有多项式算法。贪心给出的 Δ+1 色通常不是最优。",
      boundary_en:"Caveats: four colours apply only to planar graphs; K₅ needs five. General graph colouring is NP-hard; greedy's Δ+1 is usually not optimal.",
      feynman_zh:"讲清：为什么贪心保证 Δ+1 色？奇环为什么至少要 3 色？四色定理为什么特别——它的证明方式有什么争议？",
      feynman_en:"Explain the greedy Δ+1 bound, why odd cycles need three colours, and why the Four Color Theorem's computer proof was controversial.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"寄存器分配、时间表安排、冲突图着色都用图着色模型。", scene_en:"Register allocation, timetabling and conflict graphs all use colouring models.", why_zh:"颜色数就是所需资源数（寄存器、时段、频道）。", why_en:"Colours correspond to resources: registers, time slots, frequencies.", lens:"programming" },
        { industry_zh:"设计", industry_en:"Design", scene_zh:"地图着色、排班表、考试安排避免冲突，本质是给冲突图着色。", scene_en:"Map colouring, rostering and exam scheduling avoid conflicts via graph colouring.", why_zh:"把「不冲突」约束变成图结构，就可套用着色算法。", why_en:"Turning 'no conflicts' into a graph lets you apply colouring algorithms.", lens:"design" }
      ],
      review_zh:"1 天后复述色数与四色定理；3 天后给一张小图着色；7 天后解释为什么求最小色数是 NP 难。",
      review_en:"Restate χ(G) and the four-colour theorem tomorrow; colour a small graph in 3 days; explain NP-hardness in 7 days.",
      lenses:["programming","design"]
    }
  ];
  window.MRMATH_CONCEPTS.push.apply(window.MRMATH_CONCEPTS, add);
})();
