/* =====================================================================
 * Mr. Math — 课程扩展内容：数论（Number Theory）
 * 自动并入 window.MRMATH_CONCEPTS，阅读器按「课程 = 初等数论 / 解析数论」筛选。
 * 字段与 concepts.js 完全一致；courseId / lenses 显式给出。
 * ===================================================================== */
(function(){
  const SZ="数论", SE="Number Theory", SID="number";
  const add=[
    /* 1. 中国剩余定理 */
    {
      id:"crt", title_zh:"中国剩余定理", title_en:"Chinese Remainder Theorem",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad"], diagram:"modCircle",
      core_zh:"中国剩余定理说：如果模数两两互质，那么一组同余方程 x≡a₁(mod m₁), …, x≡aₖ(mod mₖ) 在模 M=m₁m₂…mₖ 下有唯一解。它把「一个大模数的问题」拆成「几个小模数的问题」，再拼回来。",
      core_en:"CRT says: if moduli are pairwise coprime, the system x≡a₁(mod m₁), …, x≡aₖ(mod mₖ) has a unique solution modulo M=m₁…mₖ. It splits a big-modulus problem into small ones, then glues them back.",
      pro_zh:"设 m₁,…,mₖ 两两互质，M=∏mᵢ，Mᵢ=M/mᵢ，令 tᵢ=Mᵢ⁻¹ mod mᵢ。则解为 x≡Σ aᵢMᵢtᵢ (mod M)，且唯一。推广：同余方程组有解当且仅当 aᵢ≡aⱼ (mod gcd(mᵢ,mⱼ)) 对所有 i,j 成立。",
      pro_en:"With pairwise coprime mᵢ, M=∏mᵢ, Mᵢ=M/mᵢ, tᵢ=Mᵢ⁻¹ mod mᵢ, the unique solution is x≡ΣaᵢMᵢtᵢ (mod M). General version: solvable iff aᵢ≡aⱼ (mod gcd(mᵢ,mⱼ)) for all i,j.",
      analogy_zh:"像「韩信点兵」：把士兵按 3 人一排、5 人一排、7 人一排报数，各得余数；不用逐个数，用定理就能算出总人数的模 105 唯一余数。每个小除法是一条线索，线索拼起来锁定答案。",
      analogy_en:"Like Han Xin counting troops: line them up in rows of 3, 5, 7 and record remainders; CRT recovers the count mod 105 without counting one by one. Each small division is a clue; clues combine to pin the answer.",
      analogyLimit_zh:"类比失效点：故事里的总人数是具体整数，而 CRT 只唯一确定到模 M；差一个 M 的倍数都算同一解。另外若模数不互质，故事直觉会失灵，必须先检验相容条件。",
      analogyLimit_en:"The story breaks: a real troop count is a specific integer, while CRT determines it only mod M — adding any multiple of M gives the same solution. And when moduli aren't coprime, intuition fails; a compatibility check is required.",
      derivation_zh:"构造法：对每个 i，令 Mᵢ=M/mᵢ。因 gcd(Mᵢ,mᵢ)=1，可取 tᵢ 使 Mᵢtᵢ≡1 (mod mᵢ)。于是 eᵢ=Mᵢtᵢ 满足 eᵢ≡1 (mod mᵢ) 且 eᵢ≡0 (mod mⱼ)（j≠i），像一组「开关」。把它们按余数加权求和 x=Σaᵢeᵢ，逐模检验即得 x≡aᵢ (mod mᵢ)。唯一性：若 x,y 都是解，则 mᵢ | (x−y) 对所有 i，因两两互质有 M | (x−y)。",
      derivation_en:"Constructively: let Mᵢ=M/mᵢ. Since gcd(Mᵢ,mᵢ)=1, choose tᵢ with Mᵢtᵢ≡1 (mod mᵢ). Then eᵢ=Mᵢtᵢ is 1 mod mᵢ and 0 mod mⱼ (j≠i) — a set of switches. Sum x=Σaᵢeᵢ and check each modulus. Uniqueness: if x,y both solve, every mᵢ divides x−y, hence their coprime product M divides it.",
      examples:[
        { q_zh:"求 x≡2(mod 3), x≡3(mod 5), x≡2(mod 7) 的最小正整数解。", q_en:"Solve x≡2(mod 3), x≡3(mod 5), x≡2(mod 7).",
          a_zh:"M=105，M₁=35,t₁=2；M₂=21,t₂=1；M₃=15,t₃=1。x=2·70+3·21+2·15=233≡23(mod 105)，最小正解 23。", a_en:"M=105; e₁=70, e₂=21, e₃=15; x=2·70+3·21+2·15=233≡23 (mod 105)." },
        { q_zh:"x≡1(mod 4), x≡3(mod 6) 有解吗？", q_en:"Does x≡1(mod 4), x≡3(mod 6) have a solution?",
          a_zh:"无解。因 gcd(4,6)=2，但 1≢3(mod 2)（奇偶不同），不满足相容条件。", a_en:"No. gcd(4,6)=2 but 1≢3 (mod 2), so the compatibility condition fails." }
      ],
      boundary_zh:"反例：模数不互质时不能直接用标准公式；例如 x≡1(mod 4), x≡3(mod 6) 无解。两解相差 M 的整数倍，所谓「唯一」是模 M 意义下的唯一。",
      boundary_en:"Counterexample: the standard formula fails for non-coprime moduli — x≡1(mod 4), x≡3(mod 6) is unsolvable. Solutions differ by multiples of M; 'unique' means unique mod M.",
      feynman_zh:"用自己的话讲：为什么 eᵢ 像「开关」？两两互质在证明里用在哪一步？不互质时为什么会无解？",
      feynman_en:"Explain in your own words: why is eᵢ a 'switch'? Where is pairwise coprimality used? Why can the system be unsolvable otherwise?",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"大整数运算把模大数拆成模几个小素数，用 CRT 并行计算再合并（RSA 加速）。", scene_en:"Big-integer arithmetic splits a large modulus into small primes, computes in parallel, then recombines via CRT (RSA speedup).", why_zh:"这是密码库里最实用的加速手段之一。", why_en:"It is one of the most practical speedups in crypto libraries.", lens:"programming" },
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"多传感器按不同周期采样，用 CRT 找共同对齐的时刻。", scene_en:"Sensors sampling at different periods use CRT to find a common alignment time.", why_zh:"把「周期错配」变成可解的同步问题。", why_en:"It turns period mismatch into a solvable synchronization problem.", lens:"engineering" }
      ],
      review_zh:"1 天后复述 CRT 的构造步骤；3 天后手算一道三模数题；7 天后解释不互质时为何要先检验相容性。",
      review_en:"Reconstruct CRT tomorrow; solve a three-modulus system in 3 days; explain the compatibility check in 7 days.",
      lenses:["programming","engineering"]
    },

    /* 2. 二次互反律 */
    {
      id:"quadratic_reciprocity", title_zh:"二次互反律", title_en:"Quadratic Reciprocity",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"modCircle",
      core_zh:"二次互反律回答：奇素数 p、q 之间，『q 是不是 p 的平方剩余』与『p 是不是 q 的平方剩余』有什么关系？它用一个漂亮的符号公式把两个看似无关的问题绑在一起，是数论最深刻的初等定理之一。",
      core_en:"Quadratic reciprocity links two seemingly unrelated questions for odd primes p,q: 'is q a square mod p?' and 'is p a square mod q?' It binds them in one elegant formula — one of the deepest elementary theorems in number theory.",
      pro_zh:"用勒让德符号 (a/p)∈{−1,0,1}：对奇素数 p,q，(p/q)(q/p)=(−1)^((p−1)(q−1)/4)。等价写法：若 p≡q≡3(mod 4) 则 (p/q)=−(q/p)，否则 (p/q)=(q/p)。补充律：(−1/p)=(−1)^((p−1)/2)，(2/p)=(−1)^((p²−1)/8)。",
      pro_en:"With the Legendre symbol (a/p)∈{−1,0,1}, for odd primes p,q: (p/q)(q/p)=(−1)^((p−1)(q−1)/4). Equivalently, (p/q)=−(q/p) iff both p,q≡3(mod 4). Supplements: (−1/p)=(−1)^((p−1)/2), (2/p)=(−1)^((p²−1)/8).",
      analogy_zh:"像两面互相照的镜子：你问「甲国是否认乙国的通行证」，答案与反过来的问题只差一个符号——而这个符号只看两国是否都属于「3 型」。看似两个独立问题，其实由一条对称律统一。",
      analogy_en:"Like two facing mirrors: asking 'does country A accept B's passport' differs from the reverse only by a sign, determined by whether both are 'type 3'. Two questions, one symmetry law.",
      analogyLimit_zh:"类比失效点：镜子比喻不解释为什么符号由 (p−1)(q−1)/4 的奇偶决定；真正的证明要靠高斯引理或二次域中的范数，类比只记住形式不够。",
      analogyLimit_en:"The mirror breaks: it doesn't explain why the sign depends on the parity of (p−1)(q−1)/4. Real proofs need Gauss's lemma or norms in quadratic fields; remembering the form isn't enough.",
      derivation_zh:"高斯引理路线：令 (a/p)=(−1)^n，n 是集合 {a,2a,…,(p−1)/2·a} 模 p 后落在 (p/2,p) 的元素个数。把 a=q 与 a=p 分别代入并计数格点，Eisenstein 用格点三角形的面积比把两次计数相乘，得到 (−1)^((p−1)(q−1)/4)。这是「格点计数 → 符号」的经典形式。",
      derivation_en:"Via Gauss's lemma: (a/p)=(−1)^n where n counts elements of {a,2a,…,((p−1)/2)a} whose residues mod p lie in (p/2,p). Substituting a=q and a=p, Eisenstein's lattice-point argument multiplies the two counts via triangle areas, yielding (−1)^((p−1)(q−1)/4).",
      examples:[
        { q_zh:"判断 3 是否是模 7 的平方剩余。", q_en:"Is 3 a quadratic residue mod 7?",
          a_zh:"(3/7)=−(7/3)=−(1/3)=−1，所以 3 不是模 7 的平方剩余（平方剩余为 1,2,4）。", a_en:"(3/7)=−(7/3)=−(1/3)=−1; residues mod 7 are 1,2,4, so 3 is not one." },
        { q_zh:"判断 5 是否是模 13 的平方剩余。", q_en:"Is 5 a quadratic residue mod 13?",
          a_zh:"(5/13)=(13/5)=(3/5)=−1，故 5 不是模 13 的平方剩余。", a_en:"(5/13)=(13/5)=(3/5)=−1, so 5 is not a residue mod 13." }
      ],
      boundary_zh:"反例：只适用于奇素数；p=2 要另用补充律 (2/p)。勒让德符号为 0 表示整除（a≡0 mod p），与「剩余/非剩余」不同，别混淆。",
      boundary_en:"Caveats: only for odd primes; p=2 needs the supplement (2/p). Legendre symbol 0 means p|a — distinct from residue/non-residue; don't confuse them.",
      feynman_zh:"用勒让德符号讲清：(p/q)(q/p) 的符号什么时候是 −1？补充律各管什么？为什么不能用于 p=2？",
      feynman_en:"Explain with Legendre symbols: when is (p/q)(q/p) negative? What do the supplements cover? Why not p=2?",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"素数判定与二次剩余测试是密码学基础；互反律让判定不用枚举平方根。", scene_en:"Primality and quadratic-residue tests underpin cryptography; reciprocity avoids enumerating square roots.", why_zh:"把指数级搜索变成对数级符号计算。", why_en:"Turns exponential search into logarithmic symbol manipulation.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"某些伪随机数发生器与加密协议依赖二次剩余结构。", scene_en:"Some PRNGs and cryptographic protocols rely on quadratic-residue structure.", why_zh:"理解剩余分布才能评估可预测性风险。", why_en:"Understanding residue distribution is needed to assess predictability risk.", lens:"finance" }
      ],
      review_zh:"1 天后默写互反律公式与两个补充律；3 天后算两道勒让德符号；7 天后用自己的话解释高斯引理的计数思路。",
      review_en:"Write the reciprocity formula and supplements tomorrow; compute two Legendre symbols in 3 days; explain Gauss's lemma counting in 7 days.",
      lenses:["programming","finance"]
    },

    /* 3. 原根与离散对数 */
    {
      id:"primitive_root", title_zh:"原根与离散对数", title_en:"Primitive Roots & Discrete Logs",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"modCircle",
      core_zh:"模 p 的乘法群里，若某个元素 g 的幂能跑遍所有非零剩余类，就叫原根。有了原根，任意 a 都可写成 gᵏ，这个 k 就是离散对数——把乘法问题变成加法问题，也正是 Diffie–Hellman 密钥交换的数学地基。",
      core_en:"In the multiplicative group mod p, a primitive root g is one whose powers run through every nonzero residue. Then any a=gᵏ, and k is the discrete log — turning multiplication into addition, the bedrock of Diffie–Hellman key exchange.",
      pro_zh:"定义：g 是模 p 的原根 ⇔ g 的阶 ordₚ(g)=p−1。定理：模奇素数 p 必有 φ(p−1) 个原根；模 m 有原根当且仅当 m=1,2,4,pᵏ,2pᵏ（p 奇素数）。离散对数 log_g(a)=k 满足 gᵏ≡a(mod p)，0≤k<p−1。",
      pro_en:"Definition: g is a primitive root mod p iff its order ordₚ(g)=p−1. Theorem: mod an odd prime p there are φ(p−1) primitive roots; mod m one exists iff m=1,2,4,pᵏ,2pᵏ (p odd prime). The discrete log log_g(a)=k satisfies gᵏ≡a(mod p), 0≤k<p−1.",
      analogy_zh:"像时钟上的「 generator」：从 0 点开始每次跳 g 格，若跳满 12 次才回到起点且中间经过每一个刻度，g 就是原根。离散对数就是问「要跳几次才到某个刻度」。",
      analogy_en:"Like a clock generator: starting at 0, jump g ticks each time; if you visit every tick before returning, g is a primitive root. The discrete log asks 'how many jumps to reach a given tick?'.",
      analogyLimit_zh:"类比失效点：钟面加法是显式可算的，离散对数在真实大素数下被认为很难（正向快、反向难），这正是密码学需要的单向性——类比不能传达这种计算不对称。",
      analogyLimit_en:"The clock analogy breaks: clock addition is easy to invert, but discrete logs are believed hard for large primes (easy forward, hard backward) — the one-wayness crypto needs, which the analogy cannot convey.",
      derivation_zh:"由费马小定理，任意 a 的阶整除 p−1。若存在阶恰为 p−1 的元素，其幂 g⁰,…,g^{p−2} 互不相同（否则阶会变小），正好覆盖全部 p−1 个非零类，故为原根。原根存在性可用群论证明：有限循环群生成元个数为 φ(|G|)。离散对数把群运算映到指数上的加法：log_g(ab)≡log_g(a)+log_g(b) (mod p−1)。",
      derivation_en:"By Fermat, every order divides p−1. If an element has order exactly p−1, its powers g⁰,…,g^{p−2} are distinct (else order drops), covering all nonzero classes. Existence follows from group theory: a finite cyclic group has φ(|G|) generators. Discrete logs turn group multiplication into addition mod p−1.",
      examples:[
        { q_zh:"2 是模 11 的原根吗？", q_en:"Is 2 a primitive root mod 11?",
          a_zh:"2¹=2,2²=4,2³=8,2⁴=5,2⁵=10,2⁶=9,2⁷=7,2⁸=3,2⁹=6,2¹⁰=1，跑遍 1–10，故 2 是原根。", a_en:"Powers of 2 mod 11 hit 2,4,8,5,10,9,7,3,6,1 — all nonzero classes, so yes." },
        { q_zh:"求 log₂(6) 在模 11 下的值。", q_en:"Find log₂(6) mod 11.",
          a_zh:"由上表 2⁹≡6，故 log₂(6)=9。", a_en:"From the table 2⁹≡6, so log₂(6)=9." }
      ],
      boundary_zh:"反例：不是所有模数都有原根，例如模 8 的非零类 {1,3,5,7} 每个平方都是 1，没有阶为 4 的元素。离散对数解不唯一，只在模 p−1 意义下确定。",
      boundary_en:"Counterexample: not every modulus has a primitive root — mod 8 every nonzero class squares to 1, so no element has order 4. Discrete logs are determined only mod p−1.",
      feynman_zh:"讲清：原根的「阶等于 p−1」为什么能保证跑遍所有剩余类？为什么正向幂运算快、离散对数难？",
      feynman_en:"Explain why order p−1 guarantees covering all residues, and why computing powers is fast while discrete logs are hard.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"Diffie–Hellman 密钥交换：双方公开 g 和 p，各自选秘密指数，用离散对数难解性保护私钥。", scene_en:"Diffie–Hellman: parties publish g and p, keep secret exponents; hardness of discrete logs protects keys.", why_zh:"这是理解现代公钥密码的第一块砖。", why_en:"It is the first building block of modern public-key crypto.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"区块链与数字签名中的群运算依赖循环群结构。", scene_en:"Blockchain and digital signatures rely on cyclic group structure.", why_zh:"明白单向性来源，才能判断哪些方案有长期安全性。", why_en:"Knowing the source of one-wayness helps judge long-term security.", lens:"finance" }
      ],
      review_zh:"1 天后复述原根定义与存在条件；3 天后找模 7 的原根；7 天后用离散对数解释 DH 交换为什么安全。",
      review_en:"Restate the definition tomorrow; find a primitive root mod 7 in 3 days; explain DH security via discrete logs in 7 days.",
      lenses:["programming","finance"]
    },

    /* 4. 连分数 */
    {
      id:"continued_fraction", title_zh:"连分数", title_en:"Continued Fractions",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"functionMachine",
      core_zh:"连分数把一个数写成 a₀+1/(a₁+1/(a₂+…)) 的嵌套形式。它给无理数提供「最佳有理逼近」：截断到哪一层，就得到在给定分母下最接近的分数——圆周率的分母 113 近似 355/113 就是这么来的。",
      core_en:"A continued fraction writes a number as a₀+1/(a₁+1/(a₂+…)). It gives best rational approximations: truncate at any depth for the closest fraction with that denominator size — 355/113 for π is a classic example.",
      pro_zh:"简单连分数 [a₀;a₁,a₂,…]，aᵢ 为正整数（i≥1）。有限连分数必为有理数，无限连分数必为无理数；二次无理数的连分数最终循环（拉格朗日定理）。渐近分数 pₙ/qₙ 满足 pₙ=qₙ₋₁ 的递推，且 |x−pₙ/qₙ|<1/(qₙqₙ₊₁)。",
      pro_en:"A simple continued fraction [a₀;a₁,a₂,…] has positive integers aᵢ for i≥1. Finite ones are exactly rationals; infinite ones are irrationals; quadratic irrationals have eventually periodic expansions (Lagrange). Convergents pₙ/qₙ obey recurrences and satisfy |x−pₙ/qₙ|<1/(qₙqₙ₊₁).",
      analogy_zh:"像「不断取整数、再对余数取倒数」的剥洋葱：先拿走整数部分，剩下的倒数再拿走整数部分……每剥一层，近似就更准一层。",
      analogy_en:"Like peeling an onion: take the integer part, invert the remainder, take its integer part, and so on. Each layer peeled gives a sharper approximation.",
      analogyLimit_zh:"类比失效点：「剥洋葱」暗示有限层能剥完，但无理数会永远剥下去；而且「最佳逼近」有严格含义（分母不超过 qₙ 时误差最小），不是「看起来更接近」。",
      analogyLimit_en:"The onion breaks: it suggests peeling ends, but irrationals never terminate. 'Best approximation' is precise — minimal error among denominators ≤qₙ — not just 'looks closer'.",
      derivation_zh:"算法：x₀=x，aₙ=⌊xₙ⌋，xₙ₊₁=1/(xₙ−aₙ)。渐近分数由递推 p₋₂=0,p₋₁=1,pₙ=aₙpₙ₋₁+pₙ₋₂ 与 q 同理给出。最佳性证明：任意分母 0<q<qₙ₊₁ 的分数 p/q 都有 |qₙx−pₙ|≤|qx−p|，故 pₙ/qₙ 是最优逼近。循环性：二次无理数满足二次方程，变换 x↦1/(x−a) 只取有限个值，故终归循环。",
      derivation_en:"Algorithm: x₀=x, aₙ=⌊xₙ⌋, xₙ₊₁=1/(xₙ−aₙ). Convergents via pₙ=aₙpₙ₋₁+pₙ₋₂ (same for q). Best-approximation proof: any p/q with 0<q<qₙ₊₁ satisfies |qₙx−pₙ|≤|qx−p|. Periodicity: a quadratic irrational satisfies a quadratic equation, and x↦1/(x−a) takes finitely many values, so it cycles.",
      examples:[
        { q_zh:"求 √2 的连分数前几项。", q_en:"Find the first terms of √2's continued fraction.",
          a_zh:"√2=1+0.414…；1/0.414…=2.414…，反复得 [1;2,2,2,…]，循环节为 2。", a_en:"√2=[1;2,2,2,…], an eventually periodic expansion with period 2." },
        { q_zh:"[3;7,15,1] 的渐近分数是多少？", q_en:"Compute the convergent of [3;7,15,1].",
          a_zh:"[3;7]=22/7，[3;7,15]=333/106，[3;7,15,1]=355/113≈3.1415929。", a_en:"Convergents: 22/7, 333/106, 355/113≈3.1415929." }
      ],
      boundary_zh:"反例：并非所有无理数连分数都循环——只有二次无理数才循环；π、e 的连分数不循环（e 有规律但不循环）。有限连分数表示不唯一：末项 aₙ 可拆为 aₙ−1,1。",
      boundary_en:"Counterexample: not all irrationals have periodic expansions — only quadratic irrationals do; π and e do not (e is patterned but not periodic). Finite expansions aren't unique: [..,aₙ]=[..,aₙ−1,1].",
      feynman_zh:"讲清：为什么截断连分数给出「最佳」有理逼近？为什么二次无理数必然循环？",
      feynman_en:"Explain why truncating gives best rational approximations and why quadratic irrationals must be periodic.",
      realWorld:[
        { industry_zh:"工程", industry_en:"Engineering", scene_zh:"齿轮比、比例缩放要用简单整数比逼近无理比例，连分数给出最优选择。", scene_en:"Gear ratios and scaling need simple integer approximations to irrational ratios; continued fractions give optimal choices.", why_zh:"用最小齿数达到最准传动比。", why_en:"Achieves the best ratio with the fewest teeth.", lens:"engineering" },
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"有理数逼近用于定点数实现与网格采样，避免浮点误差累积。", scene_en:"Rational approximation is used in fixed-point implementations and grid sampling to avoid drift.", why_zh:"连分数在给定精度下给出最小分母。", why_en:"It yields the smallest denominator for a given accuracy.", lens:"programming" }
      ],
      review_zh:"1 天后复述连分数算法；3 天后手算 √3 的前几项；7 天后解释 355/113 为什么是好逼近。",
      review_en:"Restate the algorithm tomorrow; compute √3's first terms in 3 days; explain why 355/113 is a good approximation in 7 days.",
      lenses:["engineering","programming"]
    },

    /* 5. 佩尔方程 */
    {
      id:"pell_equation", title_zh:"佩尔方程", title_en:"Pell's Equation",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"functionMachine",
      core_zh:"佩尔方程 x²−Dy²=1（D 为非平方正整数）要求整数解。它看起来像一道刁钻的平方差题，答案却藏在 √D 的连分数里：循环节一展开，最小解就出来了。",
      core_en:"Pell's equation x²−Dy²=1 (D a nonsquare positive integer) asks for integer solutions. It looks like a tricky difference-of-squares puzzle, but the answer hides in the continued fraction of √D.",
      pro_zh:"定理：对非平方 D，佩尔方程有无穷多正整数解；最小解 (x₁,y₁) 来自 √D 连分数的某个渐近分数 p/q，满足 p²−Dq²=1。全部正解由 (xₙ+yₙ√D)=(x₁+y₁√D)ⁿ 给出。",
      pro_en:"Theorem: for nonsquare D, Pell's equation has infinitely many positive solutions. The fundamental solution (x₁,y₁) comes from a convergent p/q of √D with p²−Dq²=1; all solutions satisfy (xₙ+yₙ√D)=(x₁+y₁√D)ⁿ.",
      analogy_zh:"像在网格上找「双曲线经过的格点」：曲线 x²−Dy²=1 是一条双曲线，整数解就是它恰好穿过的格子交点；一旦找到一个，乘以 (x₁+y₁√D) 就像沿曲线「跳到下一个格点」。",
      analogy_en:"Like finding lattice points on a hyperbola: x²−Dy²=1 is a hyperbola, integer solutions are grid crossings it happens to pass through. Find one, then multiply by (x₁+y₁√D) to 'jump' to the next.",
      analogyLimit_zh:"类比失效点：格点图像不解释为什么解无穷多、为什么幂次能生成全部解；这要靠单位群 structure（Pell 解是 Z[√D] 中的单位），图像只提供直觉。",
      analogyLimit_en:"The lattice picture doesn't explain why there are infinitely many or why powers generate all solutions — that needs the unit group of Z[√D]. The picture gives intuition only.",
      derivation_zh:"把方程改写为 (x−y√D)(x+y√D)=1，即 x+y√D 是环 Z[√D] 中的单位。由狄利克雷单位定理，单位群是 ±εⁿ 的循环群，故所有正解为最小单位 ε=x₁+y₁√D 的幂。算法上：计算 √D 的连分数，在循环节末尾的渐近分数处检验 p²−Dq²=±1，取 +1 者（若循环节长为偶数取末尾，奇数取两倍末尾）。",
      derivation_en:"Rewrite as (x−y√D)(x+y√D)=1, so x+y√D is a unit in Z[√D]. Dirichlet's unit theorem makes the unit group ±εⁿ, hence all positive solutions are powers of the fundamental unit ε. Algorithmically: expand √D's continued fraction and test convergents at period end for p²−Dq²=±1.",
      examples:[
        { q_zh:"求 x²−2y²=1 的最小正整数解。", q_en:"Find the fundamental solution of x²−2y²=1.",
          a_zh:"√2=[1;2,2,…]，渐近 3/2 给 9−8=1，故最小解 (3,2)；下一个 (17,12)=(3+2√2)²。", a_en:"√2=[1;2,2,…]; convergent 3/2 gives 9−8=1, so (3,2); next is (17,12)=(3+2√2)²." },
        { q_zh:"验证 (17,12) 满足 x²−2y²=1。", q_en:"Verify (17,12) solves x²−2y²=1.",
          a_zh:"17²−2·12²=289−288=1，成立。", a_en:"17²−2·12²=289−288=1." }
      ],
      boundary_zh:"反例：若 D 是完全平方数（如 D=4），方程变成 (x−2y)(x+2y)=1，只有平凡解 (±1,0)，不会有无穷多解。题目条件「D 非平方」不可省。",
      boundary_en:"Counterexample: if D is a perfect square (e.g. D=4), (x−2y)(x+2y)=1 has only trivial solutions (±1,0). The 'nonsquare' condition is essential.",
      feynman_zh:"讲清：为什么 x+y√D 是「单位」？为什么单位取幂就给出全部解？连分数在找最小解时起什么作用？",
      feynman_en:"Explain why x+y√D is a unit, why powers give all solutions, and what the continued fraction contributes.",
      realWorld:[
        { industry_zh:"物理", industry_en:"Physics", scene_zh:"晶格中某些整数比例条件（如正方形格点上的整数距离）会化为佩尔型方程。", scene_en:"Integer-ratio constraints in lattices (e.g. integer distances on square grids) reduce to Pell-type equations.", why_zh:"它解释了为什么某些几何整数解会无穷多。", why_en:"It explains why certain geometric integer configurations recur infinitely.", lens:"physics" },
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"求解大规模佩尔方程是检验连分数与高精度整数算法的经典用例。", scene_en:"Large Pell equations are a classic benchmark for continued-fraction and big-integer algorithms.", why_zh:"解的增长速度极快，能压测实现。", why_en:"Solutions grow extremely fast, stress-testing implementations.", lens:"programming" }
      ],
      review_zh:"1 天后复述佩尔方程与连分数的关系；3 天后求 x²−3y²=1 的最小解；7 天后解释为什么解无穷多。",
      review_en:"Restate the link to continued fractions tomorrow; solve x²−3y²=1 in 3 days; explain infinitude in 7 days.",
      lenses:["physics","programming"]
    },

    /* 6. 卡迈克尔函数 */
    {
      id:"carmichael_function", title_zh:"卡迈克尔函数", title_en:"Carmichael Function",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"modCircle",
      core_zh:"欧拉函数 φ(n) 给出 a^φ(n)≡1(mod n)，但往往不是最小的那个指数。卡迈克尔函数 λ(n) 给出「最小的统一指数」：对所有与 n 互质的 a 都有 a^λ(n)≡1。它是 φ(n) 的「精简版」，RSA 的正确性用它表述最干净。",
      core_en:"Euler's φ(n) gives a^φ(n)≡1(mod n), but often not the smallest such exponent. The Carmichael function λ(n) is the minimal universal exponent: a^λ(n)≡1 for all a coprime to n — the 'lean' version of φ(n), and the cleanest way to state RSA correctness.",
      pro_zh:"λ(1)=1；对奇素数幂 pᵏ，λ(pᵏ)=φ(pᵏ)=p^{k−1}(p−1)；对 2ᵏ，λ(2)=1, λ(4)=2, λ(2ᵏ)=2^{k−2}(k≥3)；一般 n=∏pᵢ^{kᵢ} 时 λ(n)=lcm(λ(pᵢ^{kᵢ}))。λ(n) | φ(n)，且存在 a 使 ordₙ(a)=λ(n)。",
      pro_en:"λ(1)=1; for odd prime powers λ(pᵏ)=φ(pᵏ)=p^{k−1}(p−1); λ(2)=1, λ(4)=2, λ(2ᵏ)=2^{k−2} for k≥3; in general λ(n)=lcm(λ(pᵢ^{kᵢ})). Always λ(n)|φ(n), and some a has order exactly λ(n).",
      analogy_zh:"像「统一闹钟」：φ(n) 保证每个人都在闹钟响时醒来，但可能有人更早醒；λ(n) 找到那个刚好最晚的人的时刻——所有人都在那时或之前醒，且没人能更晚。",
      analogy_en:"Like a shared alarm: φ(n) guarantees everyone is awake by then, but some woke earlier; λ(n) is the exact latest wake-up time — everyone is up by then, and nobody can be later.",
      analogyLimit_zh:"类比失效点：闹钟比喻没解释为什么 λ 用 lcm 组合而不是 max；关键在于不同素数幂成分上的阶可以独立取到，要同时满足就得取最小公倍数。",
      analogyLimit_en:"The alarm breaks: it doesn't explain why λ combines by lcm rather than max. Orders on different prime-power components are independent, so satisfying all requires a least common multiple.",
      derivation_zh:"由中国剩余定理，Z/nZ ≅ ∏ Z/pᵢ^{kᵢ}Z，一个元素 a 的阶是各分量阶的最小公倍数。要让所有 a 的阶整除同一个数，这个数必须被每个分量的最大阶整除，故 λ(n)=lcm(λ(pᵢ^{kᵢ}))。对奇素数幂，原根存在，最大阶为 φ(pᵏ)；对 2ᵏ（k≥3）没有原根，最大阶为 2^{k−2}，可由归纳验证。",
      derivation_en:"By CRT, Z/nZ≅∏Z/pᵢ^{kᵢ}Z, and ordₙ(a) is the lcm of component orders. A universal exponent must be divisible by each component's maximal order, hence λ(n)=lcm(λ(pᵢ^{kᵢ})). Odd prime powers have primitive roots (max order φ(pᵏ)); 2ᵏ (k≥3) does not, max order 2^{k−2}.",
      examples:[
        { q_zh:"求 λ(8) 与 λ(15)。", q_en:"Compute λ(8) and λ(15).",
          a_zh:"λ(8)=2^{3−2}=2；λ(15)=lcm(λ(3),λ(5))=lcm(2,4)=4（而 φ(15)=8）。", a_en:"λ(8)=2^{3−2}=2; λ(15)=lcm(2,4)=4 (while φ(15)=8)." },
        { q_zh:"验证 7^λ(15)≡1(mod 15)。", q_en:"Verify 7^λ(15)≡1(mod 15).",
          a_zh:"7⁴=2401≡1(mod 15)，成立；而 7²=49≡4≢1。", a_en:"7⁴=2401≡1(mod 15); 7²≡4≢1." }
      ],
      boundary_zh:"反例：λ(n) 不是任意 a 的最小指数——只对与 n 互质的 a 成立；若 gcd(a,n)>1，a^λ(n) 一般不≡1（如 a=2,n=4）。2 的幂情形要单独记公式。",
      boundary_en:"Caveat: λ(n) is universal only for a coprime to n; if gcd(a,n)>1, a^λ(n) needn't be 1 (e.g. a=2,n=4). Powers of 2 need their own formula.",
      feynman_zh:"讲清：λ(n) 为什么整除 φ(n)？为什么用 lcm 而不是乘积或最大值？2ᵏ 为什么特殊？",
      feynman_en:"Explain why λ(n)|φ(n), why lcm not product or max, and why powers of 2 are special.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"RSA 中加密指数 e 与解密指数 d 满足 ed≡1(mod λ(n)) 即可，比用 φ(n) 更宽松。", scene_en:"In RSA it suffices that ed≡1(mod λ(n)), weaker than requiring mod φ(n).", why_zh:"更少限制意味着更多可用的密钥对。", why_en:"Fewer constraints mean more valid key pairs.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"卡迈克尔数（合数但通过费马测试）是素数检测必须防范的陷阱。", scene_en:"Carmichael numbers (composites passing Fermat's test) are a trap primality tests must avoid.", why_zh:"理解 λ(n) 才能解释为什么米勒-拉宾测试要加额外条件。", why_en:"Understanding λ(n) explains why Miller–Rabin needs extra conditions.", lens:"finance" }
      ],
      review_zh:"1 天后复述 λ(n) 定义与 2ᵏ 特例；3 天后算 λ(21)；7 天后解释 RSA 用 λ 与用 φ 的区别。",
      review_en:"Restate λ(n) and the 2ᵏ case tomorrow; compute λ(21) in 3 days; explain λ vs φ in RSA in 7 days.",
      lenses:["programming","finance"]
    },

    /* 7. RSA 公钥密码原理 */
    {
      id:"rsa_crypto", title_zh:"RSA 公钥密码原理", title_en:"RSA Public-Key Cryptography",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"elem_nt",
      level:["undergrad","grad"], diagram:"modCircle",
      core_zh:"RSA 把「大数分解很难」变成锁，「模幂运算很快」变成钥匙：公钥是公开的 (n,e)，私钥是秘密的 d；加密只要算 c=mᵉ mod n，解密算 m=cᵈ mod n。知道 n 的人很难倒推出 d，因为那等价于分解 n=pq。",
      core_en:"RSA turns 'factoring is hard' into a lock and 'modular exponentiation is fast' into a key: public (n,e), private d. Encrypt c=mᵉ mod n, decrypt m=cᵈ mod n. Knowing n doesn't reveal d without factoring n=pq.",
      pro_zh:"密钥生成：取大素数 p,q，n=pq，λ=lcm(p−1,q−1)，选 e 与 λ 互质，求 d≡e⁻¹(mod λ)。公钥 (n,e)，私钥 (n,d)。正确性：ed≡1(mod λ) ⇒ m^{ed}≡m(mod n)。安全性基于 RSA 问题（分解 n 与求 d 等价，虽未严格证明）。",
      pro_en:"Keygen: pick large primes p,q, n=pq, λ=lcm(p−1,q−1), choose e coprime to λ, set d≡e⁻¹(mod λ). Public (n,e), private (n,d). Correctness: ed≡1(mod λ) ⇒ m^{ed}≡m(mod n). Security rests on the RSA problem (factoring n and finding d are equivalent, not proven).",
      analogy_zh:"像「单向邮箱」：任何人都能把信投进去（用公钥加密），但只有邮箱主人有钥匙取出（私钥解密）。邮箱地址公开没关系，因为从外观拆开箱体（分解 n）极其困难。",
      analogy_en:"Like a one-way mailbox: anyone can drop in a letter (encrypt with public key), only the owner has the key to open it (private key). Publishing the address is fine because taking the box apart (factoring n) is extremely hard.",
      analogyLimit_zh:"类比失效点：真实 RSA 不能简单「大数分解就完事」——量子计算机上的 Shor 算法能多项式时间分解，所以 RSA 不是信息论安全，只是计算安全；邮箱比喻传达不了这种「暂时安全」。",
      analogyLimit_en:"The mailbox breaks: RSA isn't information-theoretically secure — Shor's algorithm factors in polynomial time on a quantum computer. It's computationally secure, a nuance the analogy can't convey.",
      derivation_zh:"正确性证明：ed=1+kλ，故 m^{ed}=m·(m^λ)^k。当 gcd(m,n)=1 时由卡迈克尔函数 m^λ≡1(mod n)，得 m^{ed}≡m。对 gcd(m,n)≠1 的少数 m，用中国剩余定理分别在 mod p 与 mod q 下验证仍成立。求 d 用扩展欧几里得解 ed+λt=1。分解 n ⇒ 得 p,q ⇒ 算 λ ⇒ 求 d，故分解即破译。",
      derivation_en:"Correctness: ed=1+kλ so m^{ed}=m·(m^λ)^k; for gcd(m,n)=1, Carmichael gives m^λ≡1(mod n). The rare non-coprime case follows via CRT mod p and mod q. Compute d by extended Euclid on ed+λt=1. Factoring n gives p,q, hence λ and d, so factoring breaks RSA.",
      examples:[
        { q_zh:"取 p=61,q=53,e=17，求 n 与 d。", q_en:"With p=61,q=53,e=17, find n and d.",
          a_zh:"n=3233，λ=lcm(60,52)=780；解 17d≡1(mod 780) 得 d=413。", a_en:"n=3233, λ=lcm(60,52)=780; 17d≡1(mod 780) gives d=413." },
        { q_zh:"用上例公钥加密 m=65。", q_en:"Encrypt m=65 with the public key above.",
          a_zh:"c=65¹⁷ mod 3233=2790；解密 2790⁴¹³ mod 3233=65。", a_en:"c=65¹⁷ mod 3233=2790; decrypt 2790⁴¹³ mod 3233=65." }
      ],
      boundary_zh:"反例：若 p,q 选得太小或太接近，n 会被分解；若 e 与 λ 不互质则无 d。RSA 只对「计算能力有限」的攻击者安全，量子计算机出现后需换后量子方案。",
      boundary_en:"Caveats: small or close p,q make n factorable; e must be coprime to λ. RSA is secure only against computationally bounded attackers — post-quantum schemes are needed once large quantum computers exist.",
      feynman_zh:"讲清：公钥和私钥各是什么？为什么加密容易、破译难？ed≡1(mod λ) 为什么保证解密正确？",
      feynman_en:"Explain the public/private keys, why encryption is easy and decryption hard, and why ed≡1(mod λ) guarantees correctness.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"HTTPS、SSH、代码签名都大量使用 RSA（或椭圆曲线）做密钥交换与身份认证。", scene_en:"HTTPS, SSH and code signing use RSA (or ECC) for key exchange and authentication.", why_zh:"它把「不安全的信道」变成可信任的通信。", why_en:"It turns an insecure channel into a trusted one.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"网上银行与数字证书的信任链建立在公钥基础设施（PKI）之上。", scene_en:"Online banking and digital certificates rest on public-key infrastructure.", why_zh:"理解 RSA 才能判断密钥长度与证书策略是否够用。", why_en:"Understanding RSA informs key-length and certificate-policy decisions.", lens:"finance" }
      ],
      review_zh:"1 天后复述密钥生成三步；3 天后手算一组小 RSA；7 天后解释「计算安全」与「信息论安全」的区别。",
      review_en:"Restate the three keygen steps tomorrow; do a small RSA by hand in 3 days; explain computational vs information-theoretic security in 7 days.",
      lenses:["programming","finance"]
    },

    /* 8. 素数定理 */
    {
      id:"prime_number_theorem", title_zh:"素数定理", title_en:"Prime Number Theorem",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"analytic_nt",
      level:["grad"], diagram:"functionMachine",
      core_zh:"素数看起来毫无规律，但素数定理说：不超过 x 的素数个数 π(x) 约等于 x/ln x。也就是说，素数的密度大约是 1/ln x——越往后越稀，但稀得非常有规律。这是「从混沌中读出秩序」的典范。",
      core_en:"Primes look random, but the Prime Number Theorem says π(x)~x/ln x: the density of primes is about 1/ln x — thinning out, but in a remarkably regular way. It is a classic case of order emerging from chaos.",
      pro_zh:"π(x) ~ Li(x) ~ x/ln x（x→∞），即 lim π(x)ln x/x=1。更强的形式用对数积分 Li(x)=∫₂ˣ dt/ln t。等价表述：第 n 个素数 pₙ ~ n ln n。误差项与黎曼 ζ 函数的零点分布密切相关。",
      pro_en:"π(x)~Li(x)~x/ln x as x→∞, i.e. lim π(x)ln x/x=1. A sharper form uses Li(x)=∫₂ˣdt/ln t. Equivalently the nth prime pₙ~n ln n. The error term is tied to zeros of the Riemann zeta function.",
      analogy_zh:"像人口普查：逐个登记素数太慢，但定理告诉你「某个规模的城市里大约有多少人」——不用数清每个人，也能预测整体密度，而且规模越大预测越准。",
      analogy_en:"Like a census: counting primes one by one is slow, but the theorem tells you roughly how many 'people' live in a city of a given size — no need to count each one, and the estimate improves with scale.",
      analogyLimit_zh:"类比失效点：「越大越准」是极限意义，不是任意有限 x 都误差小；而且 π(x) 是阶梯函数，定理只描述平滑趋势，局部涨落（素数间隙）完全可能很大。",
      analogyLimit_en:"The census breaks: 'more accurate at scale' is an asymptotic statement, not a guarantee for every finite x. π(x) is a step function; the theorem describes smooth trend, while local fluctuations (prime gaps) can be huge.",
      derivation_zh:"经典路线（Hadamard–de la Vallée Poussin）用 ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹（欧拉乘积）。在 s=1 附近 ζ(s) 无零点，通过显式公式把 π(x) 写成 ζ 零点的求和，主项来自 s=1 的极点，给出 Li(x)，零点项成为误差。另一种初等证明（Selberg–Erdős）不用复分析，但更难。",
      derivation_en:"Classical proof (Hadamard–de la Vallée Poussin) uses ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹ (Euler product) and the fact that ζ has no zeros at s=1. An explicit formula expresses π(x) as a sum over zeros; the pole at s=1 gives Li(x), zeros give the error. An elementary proof (Selberg–Erdős) avoids complex analysis but is harder.",
      examples:[
        { q_zh:"用 x/ln x 估计 π(1000) 并与实际比较。", q_en:"Estimate π(1000) by x/ln x and compare.",
          a_zh:"1000/ln1000≈1000/6.908≈145；实际 π(1000)=168，Li(1000)≈178 更接近。", a_en:"1000/ln1000≈145; actual π(1000)=168; Li(1000)≈178 is closer." },
        { q_zh:"估计第 1000 个素数大致位置。", q_en:"Estimate the 1000th prime.",
          a_zh:"p₁₀₀₀≈1000·ln1000≈6908；实际为 7919，量级正确。", a_en:"p₁₀₀₀≈1000·ln1000≈6908; actual 7919 — right order of magnitude." }
      ],
      boundary_zh:"反例：对小的 x，x/ln x 可能严重低估（x=100 时估 22，实际 25）；不要用极限公式断言某个具体小区间的素数个数。素数间隙可以任意大，定理不禁止长空白。",
      boundary_en:"Caveats: for small x, x/ln x can be noticeably off (x=100 gives ~22 vs 25). Don't use the asymptotic to assert exact counts in small ranges. Prime gaps can be arbitrarily large; the theorem doesn't forbid long deserts.",
      feynman_zh:"讲清：π(x)~x/ln x 中的「~」是什么意思？为什么 ζ 函数的零点会影响素数分布？",
      feynman_en:"Explain what '~' means in π(x)~x/ln x and why zeta zeros affect prime distribution.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"哈希表的容量常取素数、随机抽样需要估计素数供给，素数定理给规模估计。", scene_en:"Hash tables pick prime capacities; sampling needs prime supply estimates — PNT gives the scale.", why_zh:"知道大致密度才能估算搜索成本。", why_en:"Density estimates determine search cost.", lens:"programming" },
        { industry_zh:"金融", industry_en:"Finance", scene_zh:"蒙特卡洛与随机数生成器涉及大素数选择，密度估计帮助定参数。", scene_en:"Monte Carlo and RNGs need large primes; density estimates guide parameter choice.", why_zh:"把「找素数多难」变成可计算的成本。", why_en:"Turns 'how hard to find a prime' into a computable cost.", lens:"finance" }
      ],
      review_zh:"1 天后复述素数定理三种形式；3 天后估算 π(10⁶)；7 天后解释 ζ 零点与误差项的关系。",
      review_en:"Restate three forms tomorrow; estimate π(10⁶) in 3 days; explain zeta zeros and error term in 7 days.",
      lenses:["programming","finance"]
    },

    /* 9. 狄利克雷算术级数定理 */
    {
      id:"dirichlet_arithmetic", title_zh:"狄利克雷算术级数定理", title_en:"Dirichlet's Theorem on Arithmetic Progressions",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"analytic_nt",
      level:["grad"], diagram:"functionMachine",
      core_zh:"如果首项 a 与公差 q 互质，那么数列 a, a+q, a+2q, … 里有无穷多个素数。比如 4k+1 型、4k+3 型素数都无穷多——素数不只是「整体有规律」，在每个合法的余数类里也均匀分布。",
      core_en:"If gcd(a,q)=1, the progression a, a+q, a+2q,… contains infinitely many primes. There are infinitely many primes of form 4k+1 and 4k+3 — primes are not just globally regular, they are evenly spread across admissible residue classes.",
      pro_zh:"定理：gcd(a,q)=1 ⇒ 存在无穷多素数 p≡a(mod q)。更强形式：对每个余数类 a，π(x;q,a) ~ Li(x)/φ(q)，即素数在 φ(q) 个可逆余数类中渐近均分。证明用狄利克雷 L 函数 L(s,χ)=∑χ(n)n⁻ˢ 与非零性 L(1,χ)≠0。",
      pro_en:"Theorem: gcd(a,q)=1 ⇒ infinitely many primes p≡a(mod q). Stronger: π(x;q,a)~Li(x)/φ(q), so primes are asymptotically equidistributed among the φ(q) invertible classes. Proof uses Dirichlet L-functions L(s,χ)=∑χ(n)n⁻ˢ and non-vanishing L(1,χ)≠0.",
      analogy_zh:"像把人群按血型分组：定理说只要这组没被规则排除（a 与 q 互质），每组里都会不断出现「名人」（素数），而且长期看各组名人比例差不多。互质条件就是「别把整组人都排除掉」。",
      analogy_en:"Like grouping people by blood type: as long as a group isn't ruled out (gcd(a,q)=1), 'celebrities' (primes) keep appearing in it, and in the long run each group gets a fair share. Coprimality means 'don't exclude the whole group'.",
      analogyLimit_zh:"类比失效点：「比例差不多」是渐近结论，有限范围内偏差可以很大（如 3 mod 4 型素数常领先，称素数竞赛）；而且类比不解释为什么 L(1,χ)≠0 是关键。",
      analogyLimit_en:"The analogy breaks: 'fair share' is asymptotic — finite ranges can show big bias (prime number race, e.g. 3 mod 4 often leads). And it doesn't explain why L(1,χ)≠0 is the crux.",
      derivation_zh:"用特征 χ 把「p≡a(mod q)」指示出来：1_{n≡a}= (1/φ(q))Σ_χ χ̄(a)χ(n)。于是 π(x;q,a) 化为各 L 函数的对数导数之和。关键难点是证明 L(1,χ)≠0（对实特征尤其难）；一旦非零，主项 Li(x)/φ(q) 就浮现。对 χ=1 的主特征，L(s,χ) 在 s=1 有极点，贡献主项；非主特征有界，贡献误差。",
      derivation_en:"Use characters to detect the class: 1_{n≡a}=(1/φ(q))Σ_χ χ̄(a)χ(n). Then π(x;q,a) becomes a sum of logarithmic derivatives of L-functions. The crux is proving L(1,χ)≠0 (hardest for real characters); the principal character's pole at s=1 yields Li(x)/φ(q), others contribute error.",
      examples:[
        { q_zh:"说明为什么 4k+3 型素数无穷多。", q_en:"Why are there infinitely many primes 4k+3?",
          a_zh:"gcd(3,4)=1，由定理直接得无穷多；也可初等证明：假设只有有限个 pᵢ≡3(mod4)，则 N=4p₁…pₙ−1 必有 4k+3 型素因子且不在列表中，矛盾。", a_en:"gcd(3,4)=1, so the theorem applies. Elementary proof: if only finitely many pᵢ≡3(mod4), then N=4p₁…pₙ−1 has a 4k+3 prime factor not on the list." },
        { q_zh:"2k+1 型（奇数）里有素数吗？", q_en:"Does the progression 2k+1 contain primes?",
          a_zh:"有且无穷多，gcd(1,2)=1；这就是「除 2 外素数都是奇数」的强化版。", a_en:"Yes, infinitely many — gcd(1,2)=1; this strengthens 'all primes but 2 are odd'." }
      ],
      boundary_zh:"反例：若 gcd(a,q)>1 则定理不成立，例如 2k+2 型除 2 外全是偶数合数，只有有限素数；a=0,q=4 同理。互质条件是必要的。",
      boundary_en:"Counterexample: if gcd(a,q)>1 the theorem fails — 2k+2 contains only the prime 2 then composites; similarly 4k. Coprimality is necessary.",
      feynman_zh:"讲清：为什么互质是必要条件？L 函数在证明里扮演什么角色？「渐近均分」是什么意思？",
      feynman_en:"Explain why coprimality is necessary, the role of L-functions, and what 'asymptotic equidistribution' means.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"生成安全素数或特定余数类素数（用于密码协议）时，定理保证搜索不会落空。", scene_en:"Generating primes in specific residue classes for crypto protocols is guaranteed to succeed by the theorem.", why_zh:"知道「一定能找到」才能设计终止条件。", why_en:"Knowing a prime exists lets you design termination criteria.", lens:"programming" },
        { industry_zh:"物理", industry_en:"Physics", scene_zh:"量子混沌中能级间距的统计模型（Berry–Tabor）借用了算术级数中素数的分布类比。", scene_en:"Quantum chaos energy-level statistics (Berry–Tabor) borrows analogies from primes in progressions.", why_zh:"数论的「均匀中有结构」启发了物理统计模型。", why_en:"Number theory's 'structure within uniformity' inspired physical models.", lens:"physics" }
      ],
      review_zh:"1 天后复述定理与互质条件；3 天后证明 4k+3 型素数无穷多；7 天后解释 L 函数证明思路。",
      review_en:"Restate the theorem tomorrow; prove infinitely many 4k+3 primes in 3 days; sketch the L-function proof in 7 days.",
      lenses:["programming","physics"]
    },

    /* 10. 黎曼 ζ 函数与假设 */
    {
      id:"riemann_zeta", title_zh:"黎曼 ζ 函数与假设", title_en:"Riemann Zeta Function & Hypothesis",
      subjectId:SID, subject_zh:SZ, subject_en:SE, courseId:"analytic_nt",
      level:["grad"], diagram:"functionMachine",
      core_zh:"ζ(s)=1+1/2ˢ+1/3ˢ+… 把「所有整数」编码成一个函数；欧拉发现它等于所有素数火的乘积，于是素数问题变成分析问题。黎曼猜想说：它的非平凡零点全部落在 Re(s)=1/2 这条线上——这是数学最著名的未解问题。",
      core_en:"ζ(s)=1+1/2ˢ+1/3ˢ+… encodes all integers in one function; Euler's product rewrites it as a product over primes, turning prime questions into analysis. The Riemann Hypothesis says all nontrivial zeros lie on Re(s)=1/2 — the most famous open problem in mathematics.",
      pro_zh:"对 Re(s)>1，ζ(s)=∑_{n≥1}n⁻ˢ=∏_{p prime}(1−p⁻ˢ)⁻¹（欧拉乘积，唯一分解的解析表达）。ζ 可解析延拓到全平面（s=1 为单极点，留数 1）。函数方程：ζ(s)=2ˢπ^{s−1}sin(πs/2)Γ(1−s)ζ(1−s)。平凡零点为负偶数 −2,−4,…；黎曼猜想：非平凡零点 ρ 满足 Re(ρ)=1/2。已验证前数十亿个零点满足，但一般证明未果。",
      pro_en:"For Re(s)>1, ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹ (Euler product, the analytic form of unique factorization). It extends meromorphically to C with a simple pole at s=1, residue 1, and satisfies ζ(s)=2ˢπ^{s−1}sin(πs/2)Γ(1−s)ζ(1−s). Trivial zeros at −2,−4,…; RH: every nontrivial zero has Re(ρ)=1/2. Billions verified, no proof.",
      analogy_zh:"像用一面「魔镜」看素数：ζ(s) 把所有整数加总，欧拉乘积却让它显出素数的骨架；零点就像镜子上的刻度线，位置决定素数分布的误差有多大。黎曼猜想说这些刻度整整齐齐排在中线上。",
      analogy_en:"Like a magic mirror for primes: ζ(s) sums all integers, yet Euler's product reveals the prime skeleton. Its zeros are like marks on the mirror whose positions control the error in prime distribution. RH says all marks sit neatly on the center line.",
      analogyLimit_zh:"类比失效点：镜子比喻无法表达零点「位置→误差项」的定量关系，也无法解释为什么 Re(s)>1 之外还要解析延拓；真正的联系靠显式公式，不是图像。",
      analogyLimit_en:"The mirror can't express the quantitative link between zero positions and error terms, nor why analytic continuation beyond Re(s)>1 is needed. The real connection is the explicit formula, not a picture.",
      derivation_zh:"欧拉乘积来自唯一分解：每个 n 可唯一写成素数幂之积，把 ∏(1+p⁻ˢ+p⁻²ˢ+…) 展开即得 ∑n⁻ˢ。解析延拓可用函数方程或积分表示。显式公式把 π(x) 与 ζ 零点联系：π(x)=Li(x)−Σ_ρ Li(x^ρ)−ln2+∫…；主项来自 s=1 的极点，零点 ρ 给出震荡误差。若 RH 成立，则 |π(x)−Li(x)|=O(√x ln x)，素数分布误差达到最优量级。",
      derivation_en:"Euler's product follows from unique factorization: expand ∏(1+p⁻ˢ+p⁻²ˢ+…) to get ∑n⁻ˢ. Analytic continuation via the functional equation. The explicit formula links π(x) to zeros: π(x)=Li(x)−Σ_ρLi(x^ρ)−ln2+…; the pole at s=1 gives the main term, zeros give oscillation. RH would imply |π(x)−Li(x)|=O(√x ln x), the optimal error.",
      examples:[
        { q_zh:"求 ζ(2) 的值。", q_en:"Evaluate ζ(2).",
          a_zh:"ζ(2)=1+1/4+1/9+…=π²/6（欧拉），这是巴塞尔问题的答案。", a_en:"ζ(2)=1+1/4+1/9+…=π²/6 (Euler), the Basel problem." },
        { q_zh:"ζ(s) 在 s=1 处的值？", q_en:"What is ζ(1)?",
          a_zh:"发散（调和级数），ζ 在 s=1 有单极点，留数 1；这也解释了素数定理主项为何出现。", a_en:"It diverges (harmonic series); ζ has a simple pole at s=1 with residue 1, which explains the main term in PNT." }
      ],
      boundary_zh:"反例：ζ(s) 在 Re(s)>1 的欧拉乘积才绝对收敛，不能随意外推到临界带；平凡零点与非平凡零点要分清，猜想只针对后者。RH 至今未被证明，不能当定理用。",
      boundary_en:"Caveats: Euler's product converges absolutely only for Re(s)>1; don't extrapolate it into the critical strip. Distinguish trivial from nontrivial zeros — RH concerns only the latter. RH remains unproven; don't use it as a theorem.",
      feynman_zh:"讲清：欧拉乘积为什么把素数编码进 ζ？零点位置为什么影响素数分布误差？黎曼猜想到底在猜什么？",
      feynman_en:"Explain how Euler's product encodes primes, why zero positions control the error term, and precisely what RH conjectures.",
      realWorld:[
        { industry_zh:"编程", industry_en:"Programming", scene_zh:"素数计数与生成算法的性能估计依赖 PNT 误差项；RH 若成立会给出更强的界。", scene_en:"Prime counting/generation performance estimates depend on PNT error bounds; RH would sharpen them.", why_zh:"知道误差界才能给出可靠复杂度分析。", why_en:"Error bounds underpin reliable complexity guarantees.", lens:"programming" },
        { industry_zh:"物理", industry_en:"Physics", scene_zh:"量子混沌的谱统计与 ζ 零点统计有深刻对应（Montgomery–Odlyzko 关联函数）。", scene_en:"Quantum chaos spectral statistics correspond deeply to zeta-zero statistics (Montgomery–Odlyzko).", why_zh:"数论猜想与物理谱之间出现意外统一。", why_en:"An unexpected unity between number theory and physical spectra.", lens:"physics" }
      ],
      review_zh:"1 天后默写 ζ 的级数与欧拉乘积；3 天后解释平凡/非平凡零点；7 天后用显式公式讲零点如何影响素数误差。",
      review_en:"Write ζ's series and Euler product tomorrow; distinguish trivial/nontrivial zeros in 3 days; explain the explicit formula in 7 days.",
      lenses:["programming","physics"]
    }
  ];
  window.MRMATH_CONCEPTS.push.apply(window.MRMATH_CONCEPTS, add);
})();
