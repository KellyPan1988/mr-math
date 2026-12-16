/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "crt",
  "title_zh": "中国剩余定理",
  "title_en": "Chinese Remainder Theorem",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "中国剩余定理说：如果模数两两互质，那么一组同余方程 x≡a₁(mod m₁), …, x≡aₖ(mod mₖ) 在模 M=m₁m₂…mₖ 下有唯一解。它把「一个大模数的问题」拆成「几个小模数的问题」，再拼回来。",
  "core_en": "CRT says: if moduli are pairwise coprime, the system x≡a₁(mod m₁), …, x≡aₖ(mod mₖ) has a unique solution modulo M=m₁…mₖ. It splits a big-modulus problem into small ones, then glues them back.",
  "pro_zh": "设 m₁,…,mₖ 两两互质，M=∏mᵢ，Mᵢ=M/mᵢ，令 tᵢ=Mᵢ⁻¹ mod mᵢ。则解为 x≡Σ aᵢMᵢtᵢ (mod M)，且唯一。推广：同余方程组有解当且仅当 aᵢ≡aⱼ (mod gcd(mᵢ,mⱼ)) 对所有 i,j 成立。",
  "pro_en": "With pairwise coprime mᵢ, M=∏mᵢ, Mᵢ=M/mᵢ, tᵢ=Mᵢ⁻¹ mod mᵢ, the unique solution is x≡ΣaᵢMᵢtᵢ (mod M). General version: solvable iff aᵢ≡aⱼ (mod gcd(mᵢ,mⱼ)) for all i,j.",
  "analogy_zh": "像「韩信点兵」：把士兵按 3 人一排、5 人一排、7 人一排报数，各得余数；不用逐个数，用定理就能算出总人数的模 105 唯一余数。每个小除法是一条线索，线索拼起来锁定答案。",
  "analogy_en": "Like Han Xin counting troops: line them up in rows of 3, 5, 7 and record remainders; CRT recovers the count mod 105 without counting one by one. Each small division is a clue; clues combine to pin the answer.",
  "analogyLimit_zh": "类比失效点：故事里的总人数是具体整数，而 CRT 只唯一确定到模 M；差一个 M 的倍数都算同一解。另外若模数不互质，故事直觉会失灵，必须先检验相容条件。",
  "analogyLimit_en": "The story breaks: a real troop count is a specific integer, while CRT determines it only mod M — adding any multiple of M gives the same solution. And when moduli aren't coprime, intuition fails; a compatibility check is required.",
  "derivation_zh": "构造法：对每个 i，令 Mᵢ=M/mᵢ。因 gcd(Mᵢ,mᵢ)=1，可取 tᵢ 使 Mᵢtᵢ≡1 (mod mᵢ)。于是 eᵢ=Mᵢtᵢ 满足 eᵢ≡1 (mod mᵢ) 且 eᵢ≡0 (mod mⱼ)（j≠i），像一组「开关」。把它们按余数加权求和 x=Σaᵢeᵢ，逐模检验即得 x≡aᵢ (mod mᵢ)。唯一性：若 x,y 都是解，则 mᵢ | (x−y) 对所有 i，因两两互质有 M | (x−y)。",
  "derivation_en": "Constructively: let Mᵢ=M/mᵢ. Since gcd(Mᵢ,mᵢ)=1, choose tᵢ with Mᵢtᵢ≡1 (mod mᵢ). Then eᵢ=Mᵢtᵢ is 1 mod mᵢ and 0 mod mⱼ (j≠i) — a set of switches. Sum x=Σaᵢeᵢ and check each modulus. Uniqueness: if x,y both solve, every mᵢ divides x−y, hence their coprime product M divides it.",
  "examples": [
    {
      "q_zh": "求 x≡2(mod 3), x≡3(mod 5), x≡2(mod 7) 的最小正整数解。",
      "q_en": "Solve x≡2(mod 3), x≡3(mod 5), x≡2(mod 7).",
      "a_zh": "M=105，M₁=35,t₁=2；M₂=21,t₂=1；M₃=15,t₃=1。x=2·70+3·21+2·15=233≡23(mod 105)，最小正解 23。",
      "a_en": "M=105; e₁=70, e₂=21, e₃=15; x=2·70+3·21+2·15=233≡23 (mod 105)."
    },
    {
      "q_zh": "x≡1(mod 4), x≡3(mod 6) 有解吗？",
      "q_en": "Does x≡1(mod 4), x≡3(mod 6) have a solution?",
      "a_zh": "无解。因 gcd(4,6)=2，但 1≢3(mod 2)（奇偶不同），不满足相容条件。",
      "a_en": "No. gcd(4,6)=2 but 1≢3 (mod 2), so the compatibility condition fails."
    }
  ],
  "boundary_zh": "反例：模数不互质时不能直接用标准公式；例如 x≡1(mod 4), x≡3(mod 6) 无解。两解相差 M 的整数倍，所谓「唯一」是模 M 意义下的唯一。",
  "boundary_en": "Counterexample: the standard formula fails for non-coprime moduli — x≡1(mod 4), x≡3(mod 6) is unsolvable. Solutions differ by multiples of M; 'unique' means unique mod M.",
  "feynman_zh": "用自己的话讲：为什么 eᵢ 像「开关」？两两互质在证明里用在哪一步？不互质时为什么会无解？",
  "feynman_en": "Explain in your own words: why is eᵢ a 'switch'? Where is pairwise coprimality used? Why can the system be unsolvable otherwise?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "大整数运算把模大数拆成模几个小素数，用 CRT 并行计算再合并（RSA 加速）。",
      "scene_en": "Big-integer arithmetic splits a large modulus into small primes, computes in parallel, then recombines via CRT (RSA speedup).",
      "why_zh": "这是密码库里最实用的加速手段之一。",
      "why_en": "It is one of the most practical speedups in crypto libraries.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "多传感器按不同周期采样，用 CRT 找共同对齐的时刻。",
      "scene_en": "Sensors sampling at different periods use CRT to find a common alignment time.",
      "why_zh": "把「周期错配」变成可解的同步问题。",
      "why_en": "It turns period mismatch into a solvable synchronization problem.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述 CRT 的构造步骤；3 天后手算一道三模数题；7 天后解释不互质时为何要先检验相容性。",
  "review_en": "Reconstruct CRT tomorrow; solve a three-modulus system in 3 days; explain the compatibility check in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "quadratic_reciprocity",
  "title_zh": "二次互反律",
  "title_en": "Quadratic Reciprocity",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "modCircle",
  "core_zh": "二次互反律回答：奇素数 p、q 之间，『q 是不是 p 的平方剩余』与『p 是不是 q 的平方剩余』有什么关系？它用一个漂亮的符号公式把两个看似无关的问题绑在一起，是数论最深刻的初等定理之一。",
  "core_en": "Quadratic reciprocity links two seemingly unrelated questions for odd primes p,q: 'is q a square mod p?' and 'is p a square mod q?' It binds them in one elegant formula — one of the deepest elementary theorems in number theory.",
  "pro_zh": "用勒让德符号 (a/p)∈{−1,0,1}：对奇素数 p,q，(p/q)(q/p)=(−1)^((p−1)(q−1)/4)。等价写法：若 p≡q≡3(mod 4) 则 (p/q)=−(q/p)，否则 (p/q)=(q/p)。补充律：(−1/p)=(−1)^((p−1)/2)，(2/p)=(−1)^((p²−1)/8)。",
  "pro_en": "With the Legendre symbol (a/p)∈{−1,0,1}, for odd primes p,q: (p/q)(q/p)=(−1)^((p−1)(q−1)/4). Equivalently, (p/q)=−(q/p) iff both p,q≡3(mod 4). Supplements: (−1/p)=(−1)^((p−1)/2), (2/p)=(−1)^((p²−1)/8).",
  "analogy_zh": "像两面互相照的镜子：你问「甲国是否认乙国的通行证」，答案与反过来的问题只差一个符号——而这个符号只看两国是否都属于「3 型」。看似两个独立问题，其实由一条对称律统一。",
  "analogy_en": "Like two facing mirrors: asking 'does country A accept B's passport' differs from the reverse only by a sign, determined by whether both are 'type 3'. Two questions, one symmetry law.",
  "analogyLimit_zh": "类比失效点：镜子比喻不解释为什么符号由 (p−1)(q−1)/4 的奇偶决定；真正的证明要靠高斯引理或二次域中的范数，类比只记住形式不够。",
  "analogyLimit_en": "The mirror breaks: it doesn't explain why the sign depends on the parity of (p−1)(q−1)/4. Real proofs need Gauss's lemma or norms in quadratic fields; remembering the form isn't enough.",
  "derivation_zh": "高斯引理路线：令 (a/p)=(−1)^n，n 是集合 {a,2a,…,(p−1)/2·a} 模 p 后落在 (p/2,p) 的元素个数。把 a=q 与 a=p 分别代入并计数格点，Eisenstein 用格点三角形的面积比把两次计数相乘，得到 (−1)^((p−1)(q−1)/4)。这是「格点计数 → 符号」的经典形式。",
  "derivation_en": "Via Gauss's lemma: (a/p)=(−1)^n where n counts elements of {a,2a,…,((p−1)/2)a} whose residues mod p lie in (p/2,p). Substituting a=q and a=p, Eisenstein's lattice-point argument multiplies the two counts via triangle areas, yielding (−1)^((p−1)(q−1)/4).",
  "examples": [
    {
      "q_zh": "判断 3 是否是模 7 的平方剩余。",
      "q_en": "Is 3 a quadratic residue mod 7?",
      "a_zh": "(3/7)=−(7/3)=−(1/3)=−1，所以 3 不是模 7 的平方剩余（平方剩余为 1,2,4）。",
      "a_en": "(3/7)=−(7/3)=−(1/3)=−1; residues mod 7 are 1,2,4, so 3 is not one."
    },
    {
      "q_zh": "判断 5 是否是模 13 的平方剩余。",
      "q_en": "Is 5 a quadratic residue mod 13?",
      "a_zh": "(5/13)=(13/5)=(3/5)=−1，故 5 不是模 13 的平方剩余。",
      "a_en": "(5/13)=(13/5)=(3/5)=−1, so 5 is not a residue mod 13."
    }
  ],
  "boundary_zh": "反例：只适用于奇素数；p=2 要另用补充律 (2/p)。勒让德符号为 0 表示整除（a≡0 mod p），与「剩余/非剩余」不同，别混淆。",
  "boundary_en": "Caveats: only for odd primes; p=2 needs the supplement (2/p). Legendre symbol 0 means p|a — distinct from residue/non-residue; don't confuse them.",
  "feynman_zh": "用勒让德符号讲清：(p/q)(q/p) 的符号什么时候是 −1？补充律各管什么？为什么不能用于 p=2？",
  "feynman_en": "Explain with Legendre symbols: when is (p/q)(q/p) negative? What do the supplements cover? Why not p=2?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "素数判定与二次剩余测试是密码学基础；互反律让判定不用枚举平方根。",
      "scene_en": "Primality and quadratic-residue tests underpin cryptography; reciprocity avoids enumerating square roots.",
      "why_zh": "把指数级搜索变成对数级符号计算。",
      "why_en": "Turns exponential search into logarithmic symbol manipulation.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "某些伪随机数发生器与加密协议依赖二次剩余结构。",
      "scene_en": "Some PRNGs and cryptographic protocols rely on quadratic-residue structure.",
      "why_zh": "理解剩余分布才能评估可预测性风险。",
      "why_en": "Understanding residue distribution is needed to assess predictability risk.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后默写互反律公式与两个补充律；3 天后算两道勒让德符号；7 天后用自己的话解释高斯引理的计数思路。",
  "review_en": "Write the reciprocity formula and supplements tomorrow; compute two Legendre symbols in 3 days; explain Gauss's lemma counting in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "primitive_root",
  "title_zh": "原根与离散对数",
  "title_en": "Primitive Roots & Discrete Logs",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "modCircle",
  "core_zh": "模 p 的乘法群里，若某个元素 g 的幂能跑遍所有非零剩余类，就叫原根。有了原根，任意 a 都可写成 gᵏ，这个 k 就是离散对数——把乘法问题变成加法问题，也正是 Diffie–Hellman 密钥交换的数学地基。",
  "core_en": "In the multiplicative group mod p, a primitive root g is one whose powers run through every nonzero residue. Then any a=gᵏ, and k is the discrete log — turning multiplication into addition, the bedrock of Diffie–Hellman key exchange.",
  "pro_zh": "定义：g 是模 p 的原根 ⇔ g 的阶 ordₚ(g)=p−1。定理：模奇素数 p 必有 φ(p−1) 个原根；模 m 有原根当且仅当 m=1,2,4,pᵏ,2pᵏ（p 奇素数）。离散对数 log_g(a)=k 满足 gᵏ≡a(mod p)，0≤k<p−1。",
  "pro_en": "Definition: g is a primitive root mod p iff its order ordₚ(g)=p−1. Theorem: mod an odd prime p there are φ(p−1) primitive roots; mod m one exists iff m=1,2,4,pᵏ,2pᵏ (p odd prime). The discrete log log_g(a)=k satisfies gᵏ≡a(mod p), 0≤k<p−1.",
  "analogy_zh": "像时钟上的「 generator」：从 0 点开始每次跳 g 格，若跳满 12 次才回到起点且中间经过每一个刻度，g 就是原根。离散对数就是问「要跳几次才到某个刻度」。",
  "analogy_en": "Like a clock generator: starting at 0, jump g ticks each time; if you visit every tick before returning, g is a primitive root. The discrete log asks 'how many jumps to reach a given tick?'.",
  "analogyLimit_zh": "类比失效点：钟面加法是显式可算的，离散对数在真实大素数下被认为很难（正向快、反向难），这正是密码学需要的单向性——类比不能传达这种计算不对称。",
  "analogyLimit_en": "The clock analogy breaks: clock addition is easy to invert, but discrete logs are believed hard for large primes (easy forward, hard backward) — the one-wayness crypto needs, which the analogy cannot convey.",
  "derivation_zh": "由费马小定理，任意 a 的阶整除 p−1。若存在阶恰为 p−1 的元素，其幂 g⁰,…,g^{p−2} 互不相同（否则阶会变小），正好覆盖全部 p−1 个非零类，故为原根。原根存在性可用群论证明：有限循环群生成元个数为 φ(|G|)。离散对数把群运算映到指数上的加法：log_g(ab)≡log_g(a)+log_g(b) (mod p−1)。",
  "derivation_en": "By Fermat, every order divides p−1. If an element has order exactly p−1, its powers g⁰,…,g^{p−2} are distinct (else order drops), covering all nonzero classes. Existence follows from group theory: a finite cyclic group has φ(|G|) generators. Discrete logs turn group multiplication into addition mod p−1.",
  "examples": [
    {
      "q_zh": "2 是模 11 的原根吗？",
      "q_en": "Is 2 a primitive root mod 11?",
      "a_zh": "2¹=2,2²=4,2³=8,2⁴=5,2⁵=10,2⁶=9,2⁷=7,2⁸=3,2⁹=6,2¹⁰=1，跑遍 1–10，故 2 是原根。",
      "a_en": "Powers of 2 mod 11 hit 2,4,8,5,10,9,7,3,6,1 — all nonzero classes, so yes."
    },
    {
      "q_zh": "求 log₂(6) 在模 11 下的值。",
      "q_en": "Find log₂(6) mod 11.",
      "a_zh": "由上表 2⁹≡6，故 log₂(6)=9。",
      "a_en": "From the table 2⁹≡6, so log₂(6)=9."
    }
  ],
  "boundary_zh": "反例：不是所有模数都有原根，例如模 8 的非零类 {1,3,5,7} 每个平方都是 1，没有阶为 4 的元素。离散对数解不唯一，只在模 p−1 意义下确定。",
  "boundary_en": "Counterexample: not every modulus has a primitive root — mod 8 every nonzero class squares to 1, so no element has order 4. Discrete logs are determined only mod p−1.",
  "feynman_zh": "讲清：原根的「阶等于 p−1」为什么能保证跑遍所有剩余类？为什么正向幂运算快、离散对数难？",
  "feynman_en": "Explain why order p−1 guarantees covering all residues, and why computing powers is fast while discrete logs are hard.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "Diffie–Hellman 密钥交换：双方公开 g 和 p，各自选秘密指数，用离散对数难解性保护私钥。",
      "scene_en": "Diffie–Hellman: parties publish g and p, keep secret exponents; hardness of discrete logs protects keys.",
      "why_zh": "这是理解现代公钥密码的第一块砖。",
      "why_en": "It is the first building block of modern public-key crypto.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "区块链与数字签名中的群运算依赖循环群结构。",
      "scene_en": "Blockchain and digital signatures rely on cyclic group structure.",
      "why_zh": "明白单向性来源，才能判断哪些方案有长期安全性。",
      "why_en": "Knowing the source of one-wayness helps judge long-term security.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述原根定义与存在条件；3 天后找模 7 的原根；7 天后用离散对数解释 DH 交换为什么安全。",
  "review_en": "Restate the definition tomorrow; find a primitive root mod 7 in 3 days; explain DH security via discrete logs in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "continued_fraction",
  "title_zh": "连分数",
  "title_en": "Continued Fractions",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "连分数把一个数写成 a₀+1/(a₁+1/(a₂+…)) 的嵌套形式。它给无理数提供「最佳有理逼近」：截断到哪一层，就得到在给定分母下最接近的分数——圆周率的分母 113 近似 355/113 就是这么来的。",
  "core_en": "A continued fraction writes a number as a₀+1/(a₁+1/(a₂+…)). It gives best rational approximations: truncate at any depth for the closest fraction with that denominator size — 355/113 for π is a classic example.",
  "pro_zh": "简单连分数 [a₀;a₁,a₂,…]，aᵢ 为正整数（i≥1）。有限连分数必为有理数，无限连分数必为无理数；二次无理数的连分数最终循环（拉格朗日定理）。渐近分数 pₙ/qₙ 满足 pₙ=qₙ₋₁ 的递推，且 |x−pₙ/qₙ|<1/(qₙqₙ₊₁)。",
  "pro_en": "A simple continued fraction [a₀;a₁,a₂,…] has positive integers aᵢ for i≥1. Finite ones are exactly rationals; infinite ones are irrationals; quadratic irrationals have eventually periodic expansions (Lagrange). Convergents pₙ/qₙ obey recurrences and satisfy |x−pₙ/qₙ|<1/(qₙqₙ₊₁).",
  "analogy_zh": "像「不断取整数、再对余数取倒数」的剥洋葱：先拿走整数部分，剩下的倒数再拿走整数部分……每剥一层，近似就更准一层。",
  "analogy_en": "Like peeling an onion: take the integer part, invert the remainder, take its integer part, and so on. Each layer peeled gives a sharper approximation.",
  "analogyLimit_zh": "类比失效点：「剥洋葱」暗示有限层能剥完，但无理数会永远剥下去；而且「最佳逼近」有严格含义（分母不超过 qₙ 时误差最小），不是「看起来更接近」。",
  "analogyLimit_en": "The onion breaks: it suggests peeling ends, but irrationals never terminate. 'Best approximation' is precise — minimal error among denominators ≤qₙ — not just 'looks closer'.",
  "derivation_zh": "算法：x₀=x，aₙ=⌊xₙ⌋，xₙ₊₁=1/(xₙ−aₙ)。渐近分数由递推 p₋₂=0,p₋₁=1,pₙ=aₙpₙ₋₁+pₙ₋₂ 与 q 同理给出。最佳性证明：任意分母 0<q<qₙ₊₁ 的分数 p/q 都有 |qₙx−pₙ|≤|qx−p|，故 pₙ/qₙ 是最优逼近。循环性：二次无理数满足二次方程，变换 x↦1/(x−a) 只取有限个值，故终归循环。",
  "derivation_en": "Algorithm: x₀=x, aₙ=⌊xₙ⌋, xₙ₊₁=1/(xₙ−aₙ). Convergents via pₙ=aₙpₙ₋₁+pₙ₋₂ (same for q). Best-approximation proof: any p/q with 0<q<qₙ₊₁ satisfies |qₙx−pₙ|≤|qx−p|. Periodicity: a quadratic irrational satisfies a quadratic equation, and x↦1/(x−a) takes finitely many values, so it cycles.",
  "examples": [
    {
      "q_zh": "求 √2 的连分数前几项。",
      "q_en": "Find the first terms of √2's continued fraction.",
      "a_zh": "√2=1+0.414…；1/0.414…=2.414…，反复得 [1;2,2,2,…]，循环节为 2。",
      "a_en": "√2=[1;2,2,2,…], an eventually periodic expansion with period 2."
    },
    {
      "q_zh": "[3;7,15,1] 的渐近分数是多少？",
      "q_en": "Compute the convergent of [3;7,15,1].",
      "a_zh": "[3;7]=22/7，[3;7,15]=333/106，[3;7,15,1]=355/113≈3.1415929。",
      "a_en": "Convergents: 22/7, 333/106, 355/113≈3.1415929."
    }
  ],
  "boundary_zh": "反例：并非所有无理数连分数都循环——只有二次无理数才循环；π、e 的连分数不循环（e 有规律但不循环）。有限连分数表示不唯一：末项 aₙ 可拆为 aₙ−1,1。",
  "boundary_en": "Counterexample: not all irrationals have periodic expansions — only quadratic irrationals do; π and e do not (e is patterned but not periodic). Finite expansions aren't unique: [..,aₙ]=[..,aₙ−1,1].",
  "feynman_zh": "讲清：为什么截断连分数给出「最佳」有理逼近？为什么二次无理数必然循环？",
  "feynman_en": "Explain why truncating gives best rational approximations and why quadratic irrationals must be periodic.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "齿轮比、比例缩放要用简单整数比逼近无理比例，连分数给出最优选择。",
      "scene_en": "Gear ratios and scaling need simple integer approximations to irrational ratios; continued fractions give optimal choices.",
      "why_zh": "用最小齿数达到最准传动比。",
      "why_en": "Achieves the best ratio with the fewest teeth.",
      "lens": "engineering"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "有理数逼近用于定点数实现与网格采样，避免浮点误差累积。",
      "scene_en": "Rational approximation is used in fixed-point implementations and grid sampling to avoid drift.",
      "why_zh": "连分数在给定精度下给出最小分母。",
      "why_en": "It yields the smallest denominator for a given accuracy.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述连分数算法；3 天后手算 √3 的前几项；7 天后解释 355/113 为什么是好逼近。",
  "review_en": "Restate the algorithm tomorrow; compute √3's first terms in 3 days; explain why 355/113 is a good approximation in 7 days.",
  "lenses": [
    "engineering",
    "programming"
  ]
},
{
  "id": "pell_equation",
  "title_zh": "佩尔方程",
  "title_en": "Pell's Equation",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "佩尔方程 x²−Dy²=1（D 为非平方正整数）要求整数解。它看起来像一道刁钻的平方差题，答案却藏在 √D 的连分数里：循环节一展开，最小解就出来了。",
  "core_en": "Pell's equation x²−Dy²=1 (D a nonsquare positive integer) asks for integer solutions. It looks like a tricky difference-of-squares puzzle, but the answer hides in the continued fraction of √D.",
  "pro_zh": "定理：对非平方 D，佩尔方程有无穷多正整数解；最小解 (x₁,y₁) 来自 √D 连分数的某个渐近分数 p/q，满足 p²−Dq²=1。全部正解由 (xₙ+yₙ√D)=(x₁+y₁√D)ⁿ 给出。",
  "pro_en": "Theorem: for nonsquare D, Pell's equation has infinitely many positive solutions. The fundamental solution (x₁,y₁) comes from a convergent p/q of √D with p²−Dq²=1; all solutions satisfy (xₙ+yₙ√D)=(x₁+y₁√D)ⁿ.",
  "analogy_zh": "像在网格上找「双曲线经过的格点」：曲线 x²−Dy²=1 是一条双曲线，整数解就是它恰好穿过的格子交点；一旦找到一个，乘以 (x₁+y₁√D) 就像沿曲线「跳到下一个格点」。",
  "analogy_en": "Like finding lattice points on a hyperbola: x²−Dy²=1 is a hyperbola, integer solutions are grid crossings it happens to pass through. Find one, then multiply by (x₁+y₁√D) to 'jump' to the next.",
  "analogyLimit_zh": "类比失效点：格点图像不解释为什么解无穷多、为什么幂次能生成全部解；这要靠单位群 structure（Pell 解是 Z[√D] 中的单位），图像只提供直觉。",
  "analogyLimit_en": "The lattice picture doesn't explain why there are infinitely many or why powers generate all solutions — that needs the unit group of Z[√D]. The picture gives intuition only.",
  "derivation_zh": "把方程改写为 (x−y√D)(x+y√D)=1，即 x+y√D 是环 Z[√D] 中的单位。由狄利克雷单位定理，单位群是 ±εⁿ 的循环群，故所有正解为最小单位 ε=x₁+y₁√D 的幂。算法上：计算 √D 的连分数，在循环节末尾的渐近分数处检验 p²−Dq²=±1，取 +1 者（若循环节长为偶数取末尾，奇数取两倍末尾）。",
  "derivation_en": "Rewrite as (x−y√D)(x+y√D)=1, so x+y√D is a unit in Z[√D]. Dirichlet's unit theorem makes the unit group ±εⁿ, hence all positive solutions are powers of the fundamental unit ε. Algorithmically: expand √D's continued fraction and test convergents at period end for p²−Dq²=±1.",
  "examples": [
    {
      "q_zh": "求 x²−2y²=1 的最小正整数解。",
      "q_en": "Find the fundamental solution of x²−2y²=1.",
      "a_zh": "√2=[1;2,2,…]，渐近 3/2 给 9−8=1，故最小解 (3,2)；下一个 (17,12)=(3+2√2)²。",
      "a_en": "√2=[1;2,2,…]; convergent 3/2 gives 9−8=1, so (3,2); next is (17,12)=(3+2√2)²."
    },
    {
      "q_zh": "验证 (17,12) 满足 x²−2y²=1。",
      "q_en": "Verify (17,12) solves x²−2y²=1.",
      "a_zh": "17²−2·12²=289−288=1，成立。",
      "a_en": "17²−2·12²=289−288=1."
    }
  ],
  "boundary_zh": "反例：若 D 是完全平方数（如 D=4），方程变成 (x−2y)(x+2y)=1，只有平凡解 (±1,0)，不会有无穷多解。题目条件「D 非平方」不可省。",
  "boundary_en": "Counterexample: if D is a perfect square (e.g. D=4), (x−2y)(x+2y)=1 has only trivial solutions (±1,0). The 'nonsquare' condition is essential.",
  "feynman_zh": "讲清：为什么 x+y√D 是「单位」？为什么单位取幂就给出全部解？连分数在找最小解时起什么作用？",
  "feynman_en": "Explain why x+y√D is a unit, why powers give all solutions, and what the continued fraction contributes.",
  "realWorld": [
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "晶格中某些整数比例条件（如正方形格点上的整数距离）会化为佩尔型方程。",
      "scene_en": "Integer-ratio constraints in lattices (e.g. integer distances on square grids) reduce to Pell-type equations.",
      "why_zh": "它解释了为什么某些几何整数解会无穷多。",
      "why_en": "It explains why certain geometric integer configurations recur infinitely.",
      "lens": "physics"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "求解大规模佩尔方程是检验连分数与高精度整数算法的经典用例。",
      "scene_en": "Large Pell equations are a classic benchmark for continued-fraction and big-integer algorithms.",
      "why_zh": "解的增长速度极快，能压测实现。",
      "why_en": "Solutions grow extremely fast, stress-testing implementations.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述佩尔方程与连分数的关系；3 天后求 x²−3y²=1 的最小解；7 天后解释为什么解无穷多。",
  "review_en": "Restate the link to continued fractions tomorrow; solve x²−3y²=1 in 3 days; explain infinitude in 7 days.",
  "lenses": [
    "physics",
    "programming"
  ]
},
{
  "id": "carmichael_function",
  "title_zh": "卡迈克尔函数",
  "title_en": "Carmichael Function",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "modCircle",
  "core_zh": "欧拉函数 φ(n) 给出 a^φ(n)≡1(mod n)，但往往不是最小的那个指数。卡迈克尔函数 λ(n) 给出「最小的统一指数」：对所有与 n 互质的 a 都有 a^λ(n)≡1。它是 φ(n) 的「精简版」，RSA 的正确性用它表述最干净。",
  "core_en": "Euler's φ(n) gives a^φ(n)≡1(mod n), but often not the smallest such exponent. The Carmichael function λ(n) is the minimal universal exponent: a^λ(n)≡1 for all a coprime to n — the 'lean' version of φ(n), and the cleanest way to state RSA correctness.",
  "pro_zh": "λ(1)=1；对奇素数幂 pᵏ，λ(pᵏ)=φ(pᵏ)=p^{k−1}(p−1)；对 2ᵏ，λ(2)=1, λ(4)=2, λ(2ᵏ)=2^{k−2}(k≥3)；一般 n=∏pᵢ^{kᵢ} 时 λ(n)=lcm(λ(pᵢ^{kᵢ}))。λ(n) | φ(n)，且存在 a 使 ordₙ(a)=λ(n)。",
  "pro_en": "λ(1)=1; for odd prime powers λ(pᵏ)=φ(pᵏ)=p^{k−1}(p−1); λ(2)=1, λ(4)=2, λ(2ᵏ)=2^{k−2} for k≥3; in general λ(n)=lcm(λ(pᵢ^{kᵢ})). Always λ(n)|φ(n), and some a has order exactly λ(n).",
  "analogy_zh": "像「统一闹钟」：φ(n) 保证每个人都在闹钟响时醒来，但可能有人更早醒；λ(n) 找到那个刚好最晚的人的时刻——所有人都在那时或之前醒，且没人能更晚。",
  "analogy_en": "Like a shared alarm: φ(n) guarantees everyone is awake by then, but some woke earlier; λ(n) is the exact latest wake-up time — everyone is up by then, and nobody can be later.",
  "analogyLimit_zh": "类比失效点：闹钟比喻没解释为什么 λ 用 lcm 组合而不是 max；关键在于不同素数幂成分上的阶可以独立取到，要同时满足就得取最小公倍数。",
  "analogyLimit_en": "The alarm breaks: it doesn't explain why λ combines by lcm rather than max. Orders on different prime-power components are independent, so satisfying all requires a least common multiple.",
  "derivation_zh": "由中国剩余定理，Z/nZ ≅ ∏ Z/pᵢ^{kᵢ}Z，一个元素 a 的阶是各分量阶的最小公倍数。要让所有 a 的阶整除同一个数，这个数必须被每个分量的最大阶整除，故 λ(n)=lcm(λ(pᵢ^{kᵢ}))。对奇素数幂，原根存在，最大阶为 φ(pᵏ)；对 2ᵏ（k≥3）没有原根，最大阶为 2^{k−2}，可由归纳验证。",
  "derivation_en": "By CRT, Z/nZ≅∏Z/pᵢ^{kᵢ}Z, and ordₙ(a) is the lcm of component orders. A universal exponent must be divisible by each component's maximal order, hence λ(n)=lcm(λ(pᵢ^{kᵢ})). Odd prime powers have primitive roots (max order φ(pᵏ)); 2ᵏ (k≥3) does not, max order 2^{k−2}.",
  "examples": [
    {
      "q_zh": "求 λ(8) 与 λ(15)。",
      "q_en": "Compute λ(8) and λ(15).",
      "a_zh": "λ(8)=2^{3−2}=2；λ(15)=lcm(λ(3),λ(5))=lcm(2,4)=4（而 φ(15)=8）。",
      "a_en": "λ(8)=2^{3−2}=2; λ(15)=lcm(2,4)=4 (while φ(15)=8)."
    },
    {
      "q_zh": "验证 7^λ(15)≡1(mod 15)。",
      "q_en": "Verify 7^λ(15)≡1(mod 15).",
      "a_zh": "7⁴=2401≡1(mod 15)，成立；而 7²=49≡4≢1。",
      "a_en": "7⁴=2401≡1(mod 15); 7²≡4≢1."
    }
  ],
  "boundary_zh": "反例：λ(n) 不是任意 a 的最小指数——只对与 n 互质的 a 成立；若 gcd(a,n)>1，a^λ(n) 一般不≡1（如 a=2,n=4）。2 的幂情形要单独记公式。",
  "boundary_en": "Caveat: λ(n) is universal only for a coprime to n; if gcd(a,n)>1, a^λ(n) needn't be 1 (e.g. a=2,n=4). Powers of 2 need their own formula.",
  "feynman_zh": "讲清：λ(n) 为什么整除 φ(n)？为什么用 lcm 而不是乘积或最大值？2ᵏ 为什么特殊？",
  "feynman_en": "Explain why λ(n)|φ(n), why lcm not product or max, and why powers of 2 are special.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "RSA 中加密指数 e 与解密指数 d 满足 ed≡1(mod λ(n)) 即可，比用 φ(n) 更宽松。",
      "scene_en": "In RSA it suffices that ed≡1(mod λ(n)), weaker than requiring mod φ(n).",
      "why_zh": "更少限制意味着更多可用的密钥对。",
      "why_en": "Fewer constraints mean more valid key pairs.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "卡迈克尔数（合数但通过费马测试）是素数检测必须防范的陷阱。",
      "scene_en": "Carmichael numbers (composites passing Fermat's test) are a trap primality tests must avoid.",
      "why_zh": "理解 λ(n) 才能解释为什么米勒-拉宾测试要加额外条件。",
      "why_en": "Understanding λ(n) explains why Miller–Rabin needs extra conditions.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 λ(n) 定义与 2ᵏ 特例；3 天后算 λ(21)；7 天后解释 RSA 用 λ 与用 φ 的区别。",
  "review_en": "Restate λ(n) and the 2ᵏ case tomorrow; compute λ(21) in 3 days; explain λ vs φ in RSA in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "rsa_crypto",
  "title_zh": "RSA 公钥密码原理",
  "title_en": "RSA Public-Key Cryptography",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "modCircle",
  "core_zh": "RSA 把「大数分解很难」变成锁，「模幂运算很快」变成钥匙：公钥是公开的 (n,e)，私钥是秘密的 d；加密只要算 c=mᵉ mod n，解密算 m=cᵈ mod n。知道 n 的人很难倒推出 d，因为那等价于分解 n=pq。",
  "core_en": "RSA turns 'factoring is hard' into a lock and 'modular exponentiation is fast' into a key: public (n,e), private d. Encrypt c=mᵉ mod n, decrypt m=cᵈ mod n. Knowing n doesn't reveal d without factoring n=pq.",
  "pro_zh": "密钥生成：取大素数 p,q，n=pq，λ=lcm(p−1,q−1)，选 e 与 λ 互质，求 d≡e⁻¹(mod λ)。公钥 (n,e)，私钥 (n,d)。正确性：ed≡1(mod λ) ⇒ m^{ed}≡m(mod n)。安全性基于 RSA 问题（分解 n 与求 d 等价，虽未严格证明）。",
  "pro_en": "Keygen: pick large primes p,q, n=pq, λ=lcm(p−1,q−1), choose e coprime to λ, set d≡e⁻¹(mod λ). Public (n,e), private (n,d). Correctness: ed≡1(mod λ) ⇒ m^{ed}≡m(mod n). Security rests on the RSA problem (factoring n and finding d are equivalent, not proven).",
  "analogy_zh": "像「单向邮箱」：任何人都能把信投进去（用公钥加密），但只有邮箱主人有钥匙取出（私钥解密）。邮箱地址公开没关系，因为从外观拆开箱体（分解 n）极其困难。",
  "analogy_en": "Like a one-way mailbox: anyone can drop in a letter (encrypt with public key), only the owner has the key to open it (private key). Publishing the address is fine because taking the box apart (factoring n) is extremely hard.",
  "analogyLimit_zh": "类比失效点：真实 RSA 不能简单「大数分解就完事」——量子计算机上的 Shor 算法能多项式时间分解，所以 RSA 不是信息论安全，只是计算安全；邮箱比喻传达不了这种「暂时安全」。",
  "analogyLimit_en": "The mailbox breaks: RSA isn't information-theoretically secure — Shor's algorithm factors in polynomial time on a quantum computer. It's computationally secure, a nuance the analogy can't convey.",
  "derivation_zh": "正确性证明：ed=1+kλ，故 m^{ed}=m·(m^λ)^k。当 gcd(m,n)=1 时由卡迈克尔函数 m^λ≡1(mod n)，得 m^{ed}≡m。对 gcd(m,n)≠1 的少数 m，用中国剩余定理分别在 mod p 与 mod q 下验证仍成立。求 d 用扩展欧几里得解 ed+λt=1。分解 n ⇒ 得 p,q ⇒ 算 λ ⇒ 求 d，故分解即破译。",
  "derivation_en": "Correctness: ed=1+kλ so m^{ed}=m·(m^λ)^k; for gcd(m,n)=1, Carmichael gives m^λ≡1(mod n). The rare non-coprime case follows via CRT mod p and mod q. Compute d by extended Euclid on ed+λt=1. Factoring n gives p,q, hence λ and d, so factoring breaks RSA.",
  "examples": [
    {
      "q_zh": "取 p=61,q=53,e=17，求 n 与 d。",
      "q_en": "With p=61,q=53,e=17, find n and d.",
      "a_zh": "n=3233，λ=lcm(60,52)=780；解 17d≡1(mod 780) 得 d=413。",
      "a_en": "n=3233, λ=lcm(60,52)=780; 17d≡1(mod 780) gives d=413."
    },
    {
      "q_zh": "用上例公钥加密 m=65。",
      "q_en": "Encrypt m=65 with the public key above.",
      "a_zh": "c=65¹⁷ mod 3233=2790；解密 2790⁴¹³ mod 3233=65。",
      "a_en": "c=65¹⁷ mod 3233=2790; decrypt 2790⁴¹³ mod 3233=65."
    }
  ],
  "boundary_zh": "反例：若 p,q 选得太小或太接近，n 会被分解；若 e 与 λ 不互质则无 d。RSA 只对「计算能力有限」的攻击者安全，量子计算机出现后需换后量子方案。",
  "boundary_en": "Caveats: small or close p,q make n factorable; e must be coprime to λ. RSA is secure only against computationally bounded attackers — post-quantum schemes are needed once large quantum computers exist.",
  "feynman_zh": "讲清：公钥和私钥各是什么？为什么加密容易、破译难？ed≡1(mod λ) 为什么保证解密正确？",
  "feynman_en": "Explain the public/private keys, why encryption is easy and decryption hard, and why ed≡1(mod λ) guarantees correctness.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "HTTPS、SSH、代码签名都大量使用 RSA（或椭圆曲线）做密钥交换与身份认证。",
      "scene_en": "HTTPS, SSH and code signing use RSA (or ECC) for key exchange and authentication.",
      "why_zh": "它把「不安全的信道」变成可信任的通信。",
      "why_en": "It turns an insecure channel into a trusted one.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "网上银行与数字证书的信任链建立在公钥基础设施（PKI）之上。",
      "scene_en": "Online banking and digital certificates rest on public-key infrastructure.",
      "why_zh": "理解 RSA 才能判断密钥长度与证书策略是否够用。",
      "why_en": "Understanding RSA informs key-length and certificate-policy decisions.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述密钥生成三步；3 天后手算一组小 RSA；7 天后解释「计算安全」与「信息论安全」的区别。",
  "review_en": "Restate the three keygen steps tomorrow; do a small RSA by hand in 3 days; explain computational vs information-theoretic security in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "divisibility",
  "title_zh": "整除与最大公约数",
  "title_en": "Divisibility & GCD",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "整除研究整数间的“谁被谁整除”：a|b 表示 b=ak（k 整数）。最大公约数 gcd(a,b) 是能同时整除 a,b 的最大正整数；欧几里得算法用“辗转相除”高效求它。",
  "core_en": "Divisibility studies 'who divides whom' among integers: a|b means b=ak (k integer). The greatest common divisor gcd(a,b) is the largest integer dividing both; Euclid's algorithm finds it efficiently by repeated division.",
  "pro_zh": "gcd(a,b) 存在且可表为 gcd=ax+by（贝祖等式）。欧几里得算法：gcd(a,b)=gcd(b, a mod b)，直到余数为 0。lcm·gcd = |ab|。",
  "pro_en": "gcd(a,b) exists and equals ax+by for some x,y (Bézout). Euclid: gcd(a,b)=gcd(b, a mod b) until remainder 0. lcm·gcd=|ab|.",
  "analogy_zh": "像把两根绳子剪成“能同时量尽两者”的最长刻度：gcd 就是那把最长公尺；欧几里得算法像不断“用短尺量长尺剩多少、再用剩的量大短尺”。",
  "analogy_en": "Like cutting two ropes to the longest tick that measures both evenly: gcd is that longest ruler; Euclid's algorithm repeatedly 'measure the longer by the shorter, then the shorter by the remainder'.",
  "analogyLimit_zh": "尺子类比失效：gcd 是精确的整数概念，且贝祖等式说 gcd 还能写成两整数的线性组合（有算法/密码含义），类比难表达。",
  "analogyLimit_en": "The ruler analogy breaks: gcd is exact integer, and Bézout says it's a linear combination of the two — with algorithmic/crypto meaning beyond the analogy.",
  "derivation_zh": "欧几里得算法基于：gcd(a,b)=gcd(b,a−qb)=gcd(b,a mod b)（因能同时整除 a,b 的也整除 a−qb）。贝祖等式由算法回溯得到。",
  "derivation_en": "Euclid relies on gcd(a,b)=gcd(b,a mod b) (any divisor of a,b also divides a−qb). Bézout follows by back-tracking the algorithm.",
  "examples": [
    {
      "q_zh": "gcd(48,18)=？",
      "q_en": "gcd(48,18)=?",
      "a_zh": "gcd(48,18)=gcd(18,12)=gcd(12,6)=gcd(6,0)=6。",
      "a_en": "gcd(48,18)=gcd(18,12)=gcd(12,6)=gcd(6,0)=6."
    },
    {
      "q_zh": "贝祖等式对 48,18 给出什么？",
      "q_en": "Bézout for 48,18?",
      "a_zh": "6=48·(−1)+18·(3) 等（存在整数解）。",
      "a_en": "6=48·(−1)+18·3, etc. (integer solutions exist)."
    }
  ],
  "boundary_zh": "反例：gcd 至少 1（正整数）；0 与 a 的 gcd=|a|；互质 ⇔ gcd=1（虽都大但无公因子）。",
  "boundary_en": "Counterexample: gcd ≥1 for positives; gcd(0,a)=|a|; coprime ⇔ gcd=1 (both large yet no common factor).",
  "feynman_zh": "用自己的话说：欧几里得算法为什么能反复“模”下去？贝祖等式在说什么？",
  "feynman_en": "Why can Euclid's algorithm keep taking 'mod'? What does Bézout say?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "RSA 加密用扩展欧几里得求模逆元（基于贝祖）。",
      "scene_en": "RSA uses extended Euclid to find modular inverses (via Bézout).",
      "why_zh": "gcd 与模逆是公钥密码的算术核心。",
      "why_en": "gcd and modular inverse are the arithmetic core of public-key crypto.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "利率/期限的最简公因数、份额拆分用到 gcd。",
      "scene_en": "Simplest common factors and share splits use gcd.",
      "why_zh": "gcd 把“可公平分成整数份”的问题量化。",
      "why_en": "gcd quantifies 'fair integer division'.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 gcd 与欧几里得；3 天后手算 gcd(48,18)；7 天后讲贝祖等式与模逆。",
  "review_en": "Re-state gcd and Euclid tomorrow; hand-compute gcd(48,18) in 3 days; explain Bézout and modular inverse in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "fund_arith",
  "title_zh": "素数与唯一分解",
  "title_en": "Primes & Unique Factorization",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "素数（质数）是“大于 1、只有 1 和自身两个正因子”的整数——整数的“原子”。算术基本定理说：每个大于 1 的整数都能唯一分解成素数乘积（不计顺序），就像每个数都有唯一的“素因子配方”。",
  "core_en": "A prime is an integer >1 with exactly two positive divisors (1 and itself) — the 'atoms' of integers. The Fundamental Theorem of Arithmetic: every integer >1 factors uniquely into primes (up to order), like a unique 'prime recipe'.",
  "pro_zh": "算术基本定理：n>1 可写成 n=p₁^{a₁}…p_k^{a_k}（pᵢ 素数），且表示唯一。素数有无穷多个（欧几里得证明）。",
  "pro_en": "Fundamental Theorem: n>1 = p₁^{a₁}…p_k^{a_k} (primes), unique. There are infinitely many primes (Euclid).",
  "analogy_zh": "像化学元素：素数就是化学元素，合数则是化合物；每个化合物都能唯一拆成元素组合——素因子分解就是“数字的原子配方”。",
  "analogy_en": "Like chemical elements: primes are elements, composites are compounds; each compound uniquely decomposes into elements — prime factorization is the 'atomic recipe' of numbers.",
  "analogyLimit_zh": "元素类比失效：素数没有“更小素数合成”的递推式（分布不规则），且算术基本定理只在一整数环成立，类比难表达素数无穷与分布。",
  "analogyLimit_en": "The element analogy breaks: primes have no tidy 'built from smaller primes' recursion (irregular distribution), and unique factorization holds only in ℤ-like rings; analogy can't convey infinitude/distribution.",
  "derivation_zh": "存在性：若 n 非素数则必可拆，递归直到素数。唯一性：若有两套分解，取最小反例的素因子 p 整除左边必整除右边某素，由素数定义推得矛盾。",
  "derivation_en": "Existence: if n composite, split recursively to primes. Uniqueness: assume two factorizations; take a prime p from one, it divides the other's product hence some prime factor — contradiction by primality.",
  "examples": [
    {
      "q_zh": "60 的素因子分解？",
      "q_en": "Prime factorization of 60?",
      "a_zh": "2²·3·5。",
      "a_en": "2²·3·5."
    },
    {
      "q_zh": "为什么素数有无穷多个？",
      "q_en": "Why infinitely many primes?",
      "a_zh": "若有限，乘起来 +1 不被任一整除，得到新素数或新素因子，矛盾。",
      "a_en": "If finite, their product +1 is divisible by none of them, yielding a new prime/factor — contradiction."
    }
  ],
  "boundary_zh": "反例：1 不是素数（破坏唯一分解）；负整数要先取绝对值再分解；环中未必有唯一分解（如某些代数整数环）。",
  "boundary_en": "Counterexample: 1 is not prime (it breaks unique factorization); negate then factor; some rings lack unique factorization.",
  "feynman_zh": "用自己的话说：为什么 1 不算素数？算术基本定理凭什么说‘唯一’？",
  "feynman_en": "Why isn't 1 prime? What makes the Fundamental Theorem's 'unique' hold?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "大数分解成素因子是 RSA 安全性的根基（难分解）。",
      "scene_en": "Factoring big numbers into primes is RSA's security base (hard to factor).",
      "why_zh": "“乘法易、分解难”正是公钥密码的非对称来源。",
      "why_en": "'multiply easy, factor hard' is the asymmetry of public-key crypto.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "哈希、随机数、素数模数用于采样与分桶。",
      "scene_en": "Hashing, RNG, prime moduli aid sampling and bucketing.",
      "why_zh": "素数模数让分布更均匀、冲突更少。",
      "why_en": "Prime moduli make distributions more uniform, fewer collisions.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述算术基本定理；3 天后分解 60；7 天后讲“1 非素数”与 RSA 关联。",
  "review_en": "Re-state the Fundamental Theorem tomorrow; factor 60 in 3 days; explain '1 not prime' and RSA link in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "congruence",
  "title_zh": "同余",
  "title_en": "Congruence mod n",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "同余描述“除以 n 后余数相同”：a≡b (mod n) ⇔ n | (a−b)。它把整数按余数分成 n 个等价类（见集合论等价关系），是时钟算术与模运算的语言。",
  "core_en": "Congruence says 'same remainder after dividing by n': a≡b (mod n) ⇔ n divides (a−b). It splits integers into n equivalence classes (see equivalence relations) — the language of clock arithmetic and modular arithmetic.",
  "pro_zh": "a≡b (mod n) ⇔ n|(a−b)。同余保持加减乘：若 a≡b,c≡d，则 a±c≡b±d、ac≡bd。但除法不一般保持（需逆元）。",
  "pro_en": "a≡b (mod n) ⇔ n|(a−b). Congruence preserves +,−,× but not generally ÷ (needs inverses).",
  "analogy_zh": "像用 12 小时制的钟：13 点 ≡ 1 点（都指同一格）；同余就是“绕回后落同一格”。",
  "analogy_en": "Like a 12-hour clock: 13:00 ≡ 1:00 (same tick); congruence = 'land on the same tick after wrapping'.",
  "analogyLimit_zh": "时钟类比失效：模 n 可是任意正整数（不只 12），且同余是严格的等价关系（带代数结构），除法需逆元而非简单约分，类比易误导。",
  "analogyLimit_en": "The clock analogy breaks: modulus can be any n (not just 12); congruence is a strict algebraic equivalence; division needs an inverse, not simple canceling.",
  "derivation_zh": "由“余数相同”等价于“差为 n 的倍数”得到定义；加减乘保持来自 (a−b),(c−d) 被 n 整除 ⇒ 其线性组合也被整除。",
  "derivation_en": "'Same remainder' ⇔ 'difference is a multiple of n'. Add/subtract/multiply preserved because n dividing (a−b),(c−d) implies n divides their linear combinations.",
  "examples": [
    {
      "q_zh": "17 ≡ ? (mod 5)",
      "q_en": "17 ≡ ? (mod 5)",
      "a_zh": "≡ 2（17=3×5+2）。",
      "a_en": "≡ 2 (17=3·5+2)."
    },
    {
      "q_zh": "为什么 2x≡1 (mod 5) 有解而 2x≡1 (mod 4) 无解？",
      "q_en": "Why does 2x≡1 (mod 5) solve but 2x≡1 (mod 4) not?",
      "a_zh": "mod 5 时 2 有逆元 3（2·3≡1）；mod 4 时 gcd(2,4)=2 不互质，无解。",
      "a_en": "mod 5: 2 has inverse 3; mod 4: gcd(2,4)=2 not coprime, no solution."
    }
  ],
  "boundary_zh": "反例：同余下约分要除 gcd（如 2x≡4 (mod 6) 不能两边除2得 x≡2，会漏解）；负余数要化为正。",
  "boundary_en": "Counterexample: canceling in congruence divides the gcd too (2x≡4 mod 6 ≠ x≡2); negative remainders must be made positive.",
  "feynman_zh": "用自己的话说：同余在描述什么？为什么“模下除法”要小心？",
  "feynman_en": "What does congruence describe? Why be careful with 'division mod n'?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "哈希索引、循环缓冲区、校验和都用模运算。",
      "scene_en": "Hash indexing, circular buffers, checksums use mod arithmetic.",
      "why_zh": "模运算把“溢出”自动绕回，天然适合循环结构。",
      "why_en": "Mod wraps overflow, ideal for cyclic structures.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "数位校验（如 ISBN、IBAN）、定期扣款的模运算。",
      "scene_en": "Digit checks (ISBN, IBAN) and periodic billing use mod arithmetic.",
      "why_zh": "同余能在出错时快速检测数位错误。",
      "why_en": "Congruence quickly detects digit errors.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述同余定义；3 天后算 17 mod 5；7 天后讲“模下除法需逆元”。",
  "review_en": "Re-state congruence's definition tomorrow; compute 17 mod 5 in 3 days; explain 'division mod n needs inverse' in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "fermat_little",
  "title_zh": "费马小定理",
  "title_en": "Fermat's Little Theorem",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "费马小定理：若 p 是素数、a 不是 p 的倍数，则 a^{p−1}≡1 (mod p)。它是“素数检验”与“模幂运算”的理论支柱，也是 RSA 等公钥密码的底层定理。",
  "core_en": "Fermat's Little Theorem: if p is prime and a not divisible by p, then a^{p−1}≡1 (mod p). It underpins primality tests and modular exponentiation — a bedrock of RSA and public-key crypto.",
  "pro_zh": "FLT：p 素数、p∤a ⇒ a^{p−1}≡1 (mod p)；推论 a^p≡a (mod p) 对所有 a 成立。可用归纳或群论（乘法群阶）证明。",
  "pro_en": "FLT: prime p, p∤a ⇒ a^{p−1}≡1 (mod p); corollary a^p≡a (mod p) for all a. Proved by induction or group theory (order of multiplicative group).",
  "analogy_zh": "像在素数模的“循环时钟”上：绕 p−1 步必回到起点 1——无论你从哪格（a）以乘法走 p−1 步。",
  "analogy_en": "Like a 'cyclic clock' mod prime: after p−1 multiplicative steps you always return to 1 — from any tick a.",
  "analogyLimit_zh": "循环时钟类比失效：这是乘法阶的精确结论，且是“p 为素数”的必要条件（非充分，卡迈克尔数会骗过简单检验），类比难表达群论本质。",
  "analogyLimit_en": "The cyclic-clock analogy breaks: it's a precise statement about multiplicative order and is necessary (not sufficient) for primality (Carmichael numbers fool simple tests); analogy misses the group-theory essence.",
  "derivation_zh": "群论证法：模 p 非零剩余类乘法群阶为 p−1，由拉格朗日定理 a 的阶整除 p−1 ⇒ a^{p−1}=1。归纳法：由 (a+1)^p−(a+1)≡a^p−a (mod p) 递推。",
  "derivation_en": "Group proof: the nonzero residue group mod p has order p−1; by Lagrange, a's order divides p−1 ⇒ a^{p−1}=1. Induction: (a+1)^p−(a+1)≡a^p−a (mod p).",
  "examples": [
    {
      "q_zh": "用 FLT 算 2^10 mod 11。",
      "q_en": "Use FLT for 2^10 mod 11.",
      "a_zh": "11 素数、11∤2 ⇒ 2^10≡1 (mod 11)。",
      "a_en": "11 prime, 2^10≡1 (mod 11)."
    },
    {
      "q_zh": "FLT 能判定素数吗？",
      "q_en": "Can FLT decide primality?",
      "a_zh": "p 素数必满足，但满足未必是素数（卡迈克尔数伪装）。",
      "a_en": "Prime ⇒ holds, but holding ⇒ not necessarily prime (Carmichael impostors)."
    }
  ],
  "boundary_zh": "反例：要求 p∤a（否则 a^{p−1} mod p 可能为 0）；FLT 是必要非充分素性条件；模合数要用欧拉定理。",
  "boundary_en": "Counterexample: needs p∤a; FLT is necessary not sufficient for primality; for composite moduli use Euler's theorem.",
  "feynman_zh": "用自己的话说：费马小定理在说什么？为什么它和“素数检验”有关又不可靠？",
  "feynman_en": "What does Fermat's Little Theorem say? Why is it related to primality yet unreliable?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "模幂（快速幂）与素性概率测试（Miller–Rabin）基于 FLT。",
      "scene_en": "Modular exponentiation (fast pow) and probabilistic primality (Miller–Rabin) rest on FLT.",
      "why_zh": "公钥密码每步都要算 a^{大数} mod p。",
      "why_en": "Public-key crypto computes a^{huge} mod p at every step.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "数字签名的数学正确性由 FLT/欧拉定理保证。",
      "scene_en": "Digital signature correctness relies on FLT/Euler.",
      "why_zh": "签名验证本质是模 p 下的幂运算等式。",
      "why_en": "Signature verification is essentially a modular-power equality.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 FLT 结论；3 天后算 2^10 mod 11；7 天后讲卡迈克尔数与素性测试。",
  "review_en": "Re-state FLT tomorrow; compute 2^10 mod 11 in 3 days; explain Carmichael numbers and primality tests in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "euler_thm",
  "title_zh": "欧拉定理与欧拉函数",
  "title_en": "Euler's Theorem & φ",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "elem_nt",
  "level": [
    "undergrad"
  ],
  "diagram": "modCircle",
  "core_zh": "欧拉函数 φ(n) 统计“小于 n 且与 n 互质的正整数个数”。欧拉定理把费马小定理推广到合数：若 gcd(a,n)=1，则 a^{φ(n)}≡1 (mod n)。它是 RSA 算法的核心（解密指数由 φ(n) 决定）。",
  "core_en": "Euler's φ(n) counts positive integers <n coprime to n. Euler's theorem generalizes Fermat to composite moduli: if gcd(a,n)=1, then a^{φ(n)}≡1 (mod n). It's the core of RSA (the decryption exponent is built from φ(n)).",
  "pro_zh": "φ(n)=nΠ_{p|n}(1−1/p)。欧拉定理：gcd(a,n)=1 ⇒ a^{φ(n)}≡1 (mod n)。n 为素数 p 时 φ(p)=p−1，退化回费马小定理。",
  "pro_en": "φ(n)=nΠ_{p|n}(1−1/p). Euler's theorem: gcd(a,n)=1 ⇒ a^{φ(n)}≡1 (mod n). For prime p, φ(p)=p−1, recovering Fermat.",
  "analogy_zh": "像在一圈 n 格的时钟上，只数“与 n 互质、能当生成元/逆元”的格子数（φ(n)）；欧拉定理说从任一互质格走 φ(n) 步必回 1。",
  "analogy_en": "Like counting, on an n-tick clock, the ticks coprime to n that can serve as generators/inverses (φ(n)); Euler says from any coprime tick, φ(n) steps return to 1.",
  "analogyLimit_zh": "时钟类比失效：φ(n) 是精确的数论函数，且 RSA 正是靠“知道 φ(n) 就能算逆元、不知道就难”来保障安全——类比无法传达这种保密不对称性。",
  "analogyLimit_en": "The clock analogy breaks: φ(n) is an exact number-theoretic function, and RSA's security rests on 'knowing φ(n) lets you compute inverses, not knowing it is hard' — an asymmetry the analogy can't convey.",
  "derivation_zh": "由模 n 可逆元群（阶为 φ(n)）与拉格朗日定理：a 的阶整除 φ(n) ⇒ a^{φ(n)}=1。φ(n) 用容斥（n 减掉各素因子的倍数）得到乘积公式。",
  "derivation_en": "From the unit group mod n (order φ(n)) and Lagrange: a's order divides φ(n) ⇒ a^{φ(n)}=1. φ(n) via inclusion-exclusion (n minus multiples of its prime factors) gives the product formula.",
  "examples": [
    {
      "q_zh": "φ(12)=？",
      "q_en": "φ(12)=?",
      "a_zh": "12×(1−1/2)×(1−1/3)=4（1,5,7,11）。",
      "a_en": "12(1−1/2)(1−1/3)=4 (1,5,7,11)."
    },
    {
      "q_zh": "用欧拉定理算 3^4 mod 10。",
      "q_en": "Euler for 3^4 mod 10?",
      "a_zh": "φ(10)=4，gcd(3,10)=1 ⇒ 3^4≡1 (mod 10)。",
      "a_en": "φ(10)=4, gcd=1 ⇒ 3^4≡1 (mod 10)."
    }
  ],
  "boundary_zh": "反例：欧拉定理要求 gcd(a,n)=1（否则 a^{φ(n)} mod n 可能为 0 或不为 1）；p 为素数时退化为 FLT；φ(1)=1 约定。",
  "boundary_en": "Counterexample: needs gcd(a,n)=1 (else a^{φ(n)} mod n may be 0 or ≠1); reduces to FLT for prime p; φ(1)=1 by convention.",
  "feynman_zh": "用自己的话说：φ(n) 在数什么？欧拉定理怎么推广了费马小定理？",
  "feynman_en": "What does φ(n) count? How does Euler generalize Fermat?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "RSA 中解密指数 d 由 e·d≡1 mod φ(n) 决定（扩展欧几里得求解）。",
      "scene_en": "RSA's decryption exponent d solves e·d≡1 mod φ(n) (extended Euclid).",
      "why_zh": "φ(n) 的保密性（分解 n 才知 φ）保障 RSA。",
      "why_en": "φ(n)'s secrecy (needs factoring n) secures RSA.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "电子签名的“可验证不可伪造”由欧拉/费马定理保证。",
      "scene_en": "Digital signatures' 'verifiable but unforgeable' property rests on Euler/Fermat.",
      "why_zh": "签名验证是模幂等式，正确性来自这两条定理。",
      "why_en": "Signature verification is a modular-power equality whose correctness comes from these theorems.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 φ(n) 与欧拉定理；3 天后算 φ(12)；7 天后讲 φ(n) 与 RSA 的关系。",
  "review_en": "Re-state φ(n) and Euler's theorem tomorrow; compute φ(12) in 3 days; explain φ(n)'s link to RSA in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
}
  );
})();
