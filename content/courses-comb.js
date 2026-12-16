/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "inclusion_exclusion",
  "title_zh": "容斥原理",
  "title_en": "Inclusion–Exclusion Principle",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "comb",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "venn",
  "core_zh": "要数「至少满足一个条件」的对象，先把各集合加起来，再减去重叠部分，加回三重重叠……符号一加一减，正好把重复计数抵消掉。它是「别数重了」的系统化算法。",
  "core_en": "To count objects satisfying at least one condition, sum the sets, subtract overlaps, add back triple overlaps… alternating signs cancel double counting. It is 'don't count twice' made systematic.",
  "pro_zh": "两集合：|A∪B|=|A|+|B|−|A∩B|。n 集合：|∪Aᵢ|=Σ|Aᵢ|−Σ|Aᵢ∩Aⱼ|+Σ|Aᵢ∩Aⱼ∩Aₖ|−…+(−1)^{n+1}|∩Aᵢ|。补集形式（数「一个都不满足」）：|∩Aᵢᶜ|=Σ_{k=0}^n (−1)^k Σ_{|S|=k} |∩_{i∈S} Aᵢ|。",
  "pro_en": "Two sets: |A∪B|=|A|+|B|−|A∩B|. For n sets: |∪Aᵢ|=Σ|Aᵢ|−Σ|Aᵢ∩Aⱼ|+Σ|Aᵢ∩Aⱼ∩Aₖ|−…+(−1)^{n+1}|∩Aᵢ|. Complement form (count 'none'): |∩Aᵢᶜ|=Σ_{k=0}^n(−1)^k Σ_{|S|=k}|∩_{i∈S}Aᵢ|.",
  "analogy_zh": "像给一群人统计「喜欢咖啡或茶的人数」：先数爱咖啡的、再数爱茶的，两边都爱的人被数了两次，减掉一次就对了；若还有第三类，减多了再补回来，像反复对账。",
  "analogy_en": "Like counting 'people who like coffee or tea': count coffee-lovers, count tea-lovers, those liking both were counted twice — subtract once. With a third category, subtract too much and add back, like repeated reconciliation.",
  "analogyLimit_zh": "类比失效点：集合很多时项数 2ⁿ−1 爆炸，原理虽然正确却可能不实用；而且每一项的 intersection 大小本身难算时，公式只是把问题换个形式。",
  "analogyLimit_en": "The analogy breaks: with many sets the 2ⁿ−1 terms explode — correct but impractical. And if intersections are hard to compute, the formula just restates the problem.",
  "derivation_zh": "对某个元素 x 属于恰好 r 个集合，它在右边的贡献为 C(r,1)−C(r,2)+C(r,3)−…+(−1)^{r+1}C(r,r)=1−(1−1)^r=1，正好计一次；若 r=0 贡献 0。逐元素验证即得公式。补集形式由 De Morgan 律把「全不」转成「并集的补」再展开。",
  "derivation_en": "An element in exactly r sets contributes C(r,1)−C(r,2)+…+(−1)^{r+1}C(r,r)=1−(1−1)^r=1 on the right — counted once; r=0 gives 0. Verify elementwise. The complement form follows from De Morgan and expanding the union's complement.",
  "examples": [
    {
      "q_zh": "1–100 中能被 2 或 3 整除的数有几个？",
      "q_en": "How many integers 1–100 are divisible by 2 or 3?",
      "a_zh": "⌊100/2⌋+⌊100/3⌋−⌊100/6⌋=50+33−16=67。",
      "a_en": "50+33−16=67."
    },
    {
      "q_zh": "错排问题：5 封信随机放进 5 个信封，全错的概率？",
      "q_en": "Derangements: 5 letters into 5 envelopes, none correct?",
      "a_zh": "!5=5!(1−1/1!+1/2!−1/3!+1/4!−1/5!)=44，概率 44/120≈0.367。",
      "a_en": "!5=44, probability 44/120≈0.367."
    }
  ],
  "boundary_zh": "反例：别把「至少一个」与「恰好一个」混淆——容斥给的是至少一个；「恰好一个」需另算。集合数大时公式项数指数增长，实践中常用近似或递推替代。",
  "boundary_en": "Caveats: inclusion–exclusion counts 'at least one', not 'exactly one' — the latter needs a different formula. Term count grows exponentially; approximations or recurrences are often preferred.",
  "feynman_zh": "讲清：为什么交替符号能抵消重复计数？用「某元素属于 r 个集合」的视角解释它为什么恰好被数 1 次。",
  "feynman_en": "Explain how alternating signs cancel double counting, using the 'element in r sets' argument to show it is counted exactly once.",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "统计多个营销渠道覆盖的用户总数（去重叠），是容斥的直接应用。",
      "scene_en": "Counting unique users reached by several marketing channels (removing overlap) is direct inclusion–exclusion.",
      "why_zh": "避免把同一用户算多次导致 ROI 虚高。",
      "why_en": "Avoids double-counting users and inflating ROI.",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "数据库多条件查询的计数优化、错排检测、集合运算都用到容斥思想。",
      "scene_en": "Count queries, derangement checks and set operations in databases use inclusion–exclusion.",
      "why_zh": "把「或」查询转成可优化的「与」计数。",
      "why_en": "Turns OR queries into optimizable AND counts.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后默写两集合与 n 集合公式；3 天后算错排数 !4；7 天后用容斥解释渠道去重。",
  "review_en": "Write both formulas tomorrow; compute !4 in 3 days; explain channel dedup in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
},
{
  "id": "generating_function",
  "title_zh": "生成函数",
  "title_en": "Generating Functions",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "comb",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "生成函数把一列数 a₀,a₁,a₂,… 装进一个多项式的系数里：G(x)=Σaₙxⁿ。于是「数数」变成了「代数运算」——两个序列的卷积就是两个生成函数相乘，递推关系变成函数方程。",
  "core_en": "A generating function packs a sequence a₀,a₁,… into coefficients of G(x)=Σaₙxⁿ. Counting becomes algebra: convolution of sequences is multiplication of functions, and recurrences become functional equations.",
  "pro_zh": "普通生成函数 OGF：A(x)=Σ_{n≥0}aₙxⁿ。常用恒等式：1/(1−x)=Σxⁿ（全 1 序列）；1/(1−x)^k=ΣC(n+k−1,k−1)xⁿ。指数生成函数 EGF：A(x)=Σaₙxⁿ/n!，适合带标号对象。卷积：cₙ=Σ_{k=0}^n aₖb_{n−k} ⇔ C(x)=A(x)B(x)。",
  "pro_en": "Ordinary GF: A(x)=Σ_{n≥0}aₙxⁿ. Useful identities: 1/(1−x)=Σxⁿ; 1/(1−x)^k=ΣC(n+k−1,k−1)xⁿ. Exponential GF: A(x)=Σaₙxⁿ/n! for labelled objects. Convolution cₙ=Σaₖb_{n−k} ⇔ C(x)=A(x)B(x).",
  "analogy_zh": "像把一列数「串成一串珠子」，每颗珠子标上位置 n；乘法就是把两串珠子按位置配对相加——原本要逐项手算的卷积，变成串与串的代数相乘，像用机器代替手工。",
  "analogy_en": "Like threading a sequence into beads labelled by position n; multiplying two strings pairs beads by position and adds — the hand computation of convolution becomes an algebraic product, a machine replacing manual work.",
  "analogyLimit_zh": "类比失效点：生成函数里的 x 通常不是要「代入求值」的变量，而是装系数的「衣架」；把 x 当真数代入会丢失形式幂级数的含义。收敛性问题在形式幂级数视角下可暂不管。",
  "analogyLimit_en": "The analogy breaks: x is usually a 'coat hanger' for coefficients, not a value to substitute; treating it as a real number loses the formal power-series meaning. Convergence can be ignored in the formal view.",
  "derivation_zh": "从卷积出发：若 cₙ=Σaₖb_{n−k}，则 C(x)=ΣₙΣₖaₖb_{n−k}xⁿ=ΣₖaₖxᵏΣₘbₘxᵐ=A(x)B(x)（令 m=n−k）。解递推：把 a_{n}=a_{n−1}+a_{n−2} 两边乘 xⁿ 求和，得 A(x)−a₀−a₁x=xA(x)−a₀x+x²A(x)，解出 A(x)=(a₀+(a₁−a₀)x)/(1−x−x²)，再展开取系数即得斐波那契通项。",
  "derivation_en": "From convolution: cₙ=Σaₖb_{n−k} ⇒ C(x)=ΣₖaₖxᵏΣₘbₘxᵐ=A(x)B(x). To solve a recurrence aₙ=aₙ₋₁+aₙ₋₂, multiply by xⁿ and sum: A(x)−a₀−a₁x=xA(x)−a₀x+x²A(x), hence A(x)=(a₀+(a₁−a₀)x)/(1−x−x²); expanding yields Binet's formula.",
  "examples": [
    {
      "q_zh": "用生成函数求斐波那契数列通项（F₀=0,F₁=1）。",
      "q_en": "Derive Binet's formula via generating functions.",
      "a_zh": "F(x)=x/(1−x−x²)，部分分式展开得 Fₙ=(φⁿ−ψⁿ)/√5，φ=(1+√5)/2。",
      "a_en": "F(x)=x/(1−x−x²); partial fractions give Fₙ=(φⁿ−ψⁿ)/√5."
    },
    {
      "q_zh": "用 1/(1−x)^k 求从 5 种水果中选 10 个（可重复）的方案数。",
      "q_en": "Count ways to choose 10 fruits from 5 types with repetition.",
      "a_zh": "系数为 C(10+5−1,5−1)=C(14,4)=1001。",
      "a_en": "Coefficient is C(10+5−1,5−1)=C(14,4)=1001."
    }
  ],
  "boundary_zh": "反例：普通生成函数适合「无序可重复」选择，带标号对象要用 EGF，用错会得到错误计数；形式幂级数不考虑收敛，若真要代入数值需另check收敛域。",
  "boundary_en": "Caveats: OGFs suit unordered selections with repetition; labelled objects need EGFs — using the wrong one miscounts. Formal series ignore convergence; substituting values requires a convergence check.",
  "feynman_zh": "讲清：为什么「序列卷积」对应「函数相乘」？为什么递推能变成函数方程？OGF 与 EGF 各适合什么场景？",
  "feynman_en": "Explain why convolution corresponds to multiplication, why recurrences become functional equations, and when to use OGF vs EGF.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "多项式乘法/卷积是信号处理与快速算法的核心，生成函数提供统一视角。",
      "scene_en": "Polynomial multiplication/convolution underlies signal processing and fast algorithms; generating functions unify them.",
      "why_zh": "FFT 加速的正是这种卷积结构。",
      "why_en": "FFT accelerates exactly this convolution structure.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "赔款总额分布、复合泊松模型用生成函数求矩与尾概率。",
      "scene_en": "Aggregate loss distributions and compound Poisson models use generating functions for moments and tails.",
      "why_zh": "把复杂求和转成函数运算，便于精算定价。",
      "why_en": "Turns complex sums into function operations for actuarial pricing.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 OGF/EGF 区别；3 天后用生成函数解一道递推；7 天后解释卷积与乘法为何对应。",
  "review_en": "Restate OGF vs EGF tomorrow; solve a recurrence in 3 days; explain convolution–multiplication duality in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
}
  );
})();
