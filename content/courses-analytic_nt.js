/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "prime_number_theorem",
  "title_zh": "素数定理",
  "title_en": "Prime Number Theorem",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "analytic_nt",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "素数看起来毫无规律，但素数定理说：不超过 x 的素数个数 π(x) 约等于 x/ln x。也就是说，素数的密度大约是 1/ln x——越往后越稀，但稀得非常有规律。这是「从混沌中读出秩序」的典范。",
  "core_en": "Primes look random, but the Prime Number Theorem says π(x)~x/ln x: the density of primes is about 1/ln x — thinning out, but in a remarkably regular way. It is a classic case of order emerging from chaos.",
  "pro_zh": "π(x) ~ Li(x) ~ x/ln x（x→∞），即 lim π(x)ln x/x=1。更强的形式用对数积分 Li(x)=∫₂ˣ dt/ln t。等价表述：第 n 个素数 pₙ ~ n ln n。误差项与黎曼 ζ 函数的零点分布密切相关。",
  "pro_en": "π(x)~Li(x)~x/ln x as x→∞, i.e. lim π(x)ln x/x=1. A sharper form uses Li(x)=∫₂ˣdt/ln t. Equivalently the nth prime pₙ~n ln n. The error term is tied to zeros of the Riemann zeta function.",
  "analogy_zh": "像人口普查：逐个登记素数太慢，但定理告诉你「某个规模的城市里大约有多少人」——不用数清每个人，也能预测整体密度，而且规模越大预测越准。",
  "analogy_en": "Like a census: counting primes one by one is slow, but the theorem tells you roughly how many 'people' live in a city of a given size — no need to count each one, and the estimate improves with scale.",
  "analogyLimit_zh": "类比失效点：「越大越准」是极限意义，不是任意有限 x 都误差小；而且 π(x) 是阶梯函数，定理只描述平滑趋势，局部涨落（素数间隙）完全可能很大。",
  "analogyLimit_en": "The census breaks: 'more accurate at scale' is an asymptotic statement, not a guarantee for every finite x. π(x) is a step function; the theorem describes smooth trend, while local fluctuations (prime gaps) can be huge.",
  "derivation_zh": "经典路线（Hadamard–de la Vallée Poussin）用 ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹（欧拉乘积）。在 s=1 附近 ζ(s) 无零点，通过显式公式把 π(x) 写成 ζ 零点的求和，主项来自 s=1 的极点，给出 Li(x)，零点项成为误差。另一种初等证明（Selberg–Erdős）不用复分析，但更难。",
  "derivation_en": "Classical proof (Hadamard–de la Vallée Poussin) uses ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹ (Euler product) and the fact that ζ has no zeros at s=1. An explicit formula expresses π(x) as a sum over zeros; the pole at s=1 gives Li(x), zeros give the error. An elementary proof (Selberg–Erdős) avoids complex analysis but is harder.",
  "examples": [
    {
      "q_zh": "用 x/ln x 估计 π(1000) 并与实际比较。",
      "q_en": "Estimate π(1000) by x/ln x and compare.",
      "a_zh": "1000/ln1000≈1000/6.908≈145；实际 π(1000)=168，Li(1000)≈178 更接近。",
      "a_en": "1000/ln1000≈145; actual π(1000)=168; Li(1000)≈178 is closer."
    },
    {
      "q_zh": "估计第 1000 个素数大致位置。",
      "q_en": "Estimate the 1000th prime.",
      "a_zh": "p₁₀₀₀≈1000·ln1000≈6908；实际为 7919，量级正确。",
      "a_en": "p₁₀₀₀≈1000·ln1000≈6908; actual 7919 — right order of magnitude."
    }
  ],
  "boundary_zh": "反例：对小的 x，x/ln x 可能严重低估（x=100 时估 22，实际 25）；不要用极限公式断言某个具体小区间的素数个数。素数间隙可以任意大，定理不禁止长空白。",
  "boundary_en": "Caveats: for small x, x/ln x can be noticeably off (x=100 gives ~22 vs 25). Don't use the asymptotic to assert exact counts in small ranges. Prime gaps can be arbitrarily large; the theorem doesn't forbid long deserts.",
  "feynman_zh": "讲清：π(x)~x/ln x 中的「~」是什么意思？为什么 ζ 函数的零点会影响素数分布？",
  "feynman_en": "Explain what '~' means in π(x)~x/ln x and why zeta zeros affect prime distribution.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "哈希表的容量常取素数、随机抽样需要估计素数供给，素数定理给规模估计。",
      "scene_en": "Hash tables pick prime capacities; sampling needs prime supply estimates — PNT gives the scale.",
      "why_zh": "知道大致密度才能估算搜索成本。",
      "why_en": "Density estimates determine search cost.",
      "lens": "programming"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "蒙特卡洛与随机数生成器涉及大素数选择，密度估计帮助定参数。",
      "scene_en": "Monte Carlo and RNGs need large primes; density estimates guide parameter choice.",
      "why_zh": "把「找素数多难」变成可计算的成本。",
      "why_en": "Turns 'how hard to find a prime' into a computable cost.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述素数定理三种形式；3 天后估算 π(10⁶)；7 天后解释 ζ 零点与误差项的关系。",
  "review_en": "Restate three forms tomorrow; estimate π(10⁶) in 3 days; explain zeta zeros and error term in 7 days.",
  "lenses": [
    "programming",
    "finance"
  ]
},
{
  "id": "dirichlet_arithmetic",
  "title_zh": "狄利克雷算术级数定理",
  "title_en": "Dirichlet's Theorem on Arithmetic Progressions",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "analytic_nt",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "如果首项 a 与公差 q 互质，那么数列 a, a+q, a+2q, … 里有无穷多个素数。比如 4k+1 型、4k+3 型素数都无穷多——素数不只是「整体有规律」，在每个合法的余数类里也均匀分布。",
  "core_en": "If gcd(a,q)=1, the progression a, a+q, a+2q,… contains infinitely many primes. There are infinitely many primes of form 4k+1 and 4k+3 — primes are not just globally regular, they are evenly spread across admissible residue classes.",
  "pro_zh": "定理：gcd(a,q)=1 ⇒ 存在无穷多素数 p≡a(mod q)。更强形式：对每个余数类 a，π(x;q,a) ~ Li(x)/φ(q)，即素数在 φ(q) 个可逆余数类中渐近均分。证明用狄利克雷 L 函数 L(s,χ)=∑χ(n)n⁻ˢ 与非零性 L(1,χ)≠0。",
  "pro_en": "Theorem: gcd(a,q)=1 ⇒ infinitely many primes p≡a(mod q). Stronger: π(x;q,a)~Li(x)/φ(q), so primes are asymptotically equidistributed among the φ(q) invertible classes. Proof uses Dirichlet L-functions L(s,χ)=∑χ(n)n⁻ˢ and non-vanishing L(1,χ)≠0.",
  "analogy_zh": "像把人群按血型分组：定理说只要这组没被规则排除（a 与 q 互质），每组里都会不断出现「名人」（素数），而且长期看各组名人比例差不多。互质条件就是「别把整组人都排除掉」。",
  "analogy_en": "Like grouping people by blood type: as long as a group isn't ruled out (gcd(a,q)=1), 'celebrities' (primes) keep appearing in it, and in the long run each group gets a fair share. Coprimality means 'don't exclude the whole group'.",
  "analogyLimit_zh": "类比失效点：「比例差不多」是渐近结论，有限范围内偏差可以很大（如 3 mod 4 型素数常领先，称素数竞赛）；而且类比不解释为什么 L(1,χ)≠0 是关键。",
  "analogyLimit_en": "The analogy breaks: 'fair share' is asymptotic — finite ranges can show big bias (prime number race, e.g. 3 mod 4 often leads). And it doesn't explain why L(1,χ)≠0 is the crux.",
  "derivation_zh": "用特征 χ 把「p≡a(mod q)」指示出来：1_{n≡a}= (1/φ(q))Σ_χ χ̄(a)χ(n)。于是 π(x;q,a) 化为各 L 函数的对数导数之和。关键难点是证明 L(1,χ)≠0（对实特征尤其难）；一旦非零，主项 Li(x)/φ(q) 就浮现。对 χ=1 的主特征，L(s,χ) 在 s=1 有极点，贡献主项；非主特征有界，贡献误差。",
  "derivation_en": "Use characters to detect the class: 1_{n≡a}=(1/φ(q))Σ_χ χ̄(a)χ(n). Then π(x;q,a) becomes a sum of logarithmic derivatives of L-functions. The crux is proving L(1,χ)≠0 (hardest for real characters); the principal character's pole at s=1 yields Li(x)/φ(q), others contribute error.",
  "examples": [
    {
      "q_zh": "说明为什么 4k+3 型素数无穷多。",
      "q_en": "Why are there infinitely many primes 4k+3?",
      "a_zh": "gcd(3,4)=1，由定理直接得无穷多；也可初等证明：假设只有有限个 pᵢ≡3(mod4)，则 N=4p₁…pₙ−1 必有 4k+3 型素因子且不在列表中，矛盾。",
      "a_en": "gcd(3,4)=1, so the theorem applies. Elementary proof: if only finitely many pᵢ≡3(mod4), then N=4p₁…pₙ−1 has a 4k+3 prime factor not on the list."
    },
    {
      "q_zh": "2k+1 型（奇数）里有素数吗？",
      "q_en": "Does the progression 2k+1 contain primes?",
      "a_zh": "有且无穷多，gcd(1,2)=1；这就是「除 2 外素数都是奇数」的强化版。",
      "a_en": "Yes, infinitely many — gcd(1,2)=1; this strengthens 'all primes but 2 are odd'."
    }
  ],
  "boundary_zh": "反例：若 gcd(a,q)>1 则定理不成立，例如 2k+2 型除 2 外全是偶数合数，只有有限素数；a=0,q=4 同理。互质条件是必要的。",
  "boundary_en": "Counterexample: if gcd(a,q)>1 the theorem fails — 2k+2 contains only the prime 2 then composites; similarly 4k. Coprimality is necessary.",
  "feynman_zh": "讲清：为什么互质是必要条件？L 函数在证明里扮演什么角色？「渐近均分」是什么意思？",
  "feynman_en": "Explain why coprimality is necessary, the role of L-functions, and what 'asymptotic equidistribution' means.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "生成安全素数或特定余数类素数（用于密码协议）时，定理保证搜索不会落空。",
      "scene_en": "Generating primes in specific residue classes for crypto protocols is guaranteed to succeed by the theorem.",
      "why_zh": "知道「一定能找到」才能设计终止条件。",
      "why_en": "Knowing a prime exists lets you design termination criteria.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子混沌中能级间距的统计模型（Berry–Tabor）借用了算术级数中素数的分布类比。",
      "scene_en": "Quantum chaos energy-level statistics (Berry–Tabor) borrows analogies from primes in progressions.",
      "why_zh": "数论的「均匀中有结构」启发了物理统计模型。",
      "why_en": "Number theory's 'structure within uniformity' inspired physical models.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后复述定理与互质条件；3 天后证明 4k+3 型素数无穷多；7 天后解释 L 函数证明思路。",
  "review_en": "Restate the theorem tomorrow; prove infinitely many 4k+3 primes in 3 days; sketch the L-function proof in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
},
{
  "id": "riemann_zeta",
  "title_zh": "黎曼 ζ 函数与假设",
  "title_en": "Riemann Zeta Function & Hypothesis",
  "subjectId": "number",
  "subject_zh": "数论",
  "subject_en": "Number Theory",
  "courseId": "analytic_nt",
  "level": [
    "grad"
  ],
  "diagram": "functionMachine",
  "core_zh": "ζ(s)=1+1/2ˢ+1/3ˢ+… 把「所有整数」编码成一个函数；欧拉发现它等于所有素数火的乘积，于是素数问题变成分析问题。黎曼猜想说：它的非平凡零点全部落在 Re(s)=1/2 这条线上——这是数学最著名的未解问题。",
  "core_en": "ζ(s)=1+1/2ˢ+1/3ˢ+… encodes all integers in one function; Euler's product rewrites it as a product over primes, turning prime questions into analysis. The Riemann Hypothesis says all nontrivial zeros lie on Re(s)=1/2 — the most famous open problem in mathematics.",
  "pro_zh": "对 Re(s)>1，ζ(s)=∑_{n≥1}n⁻ˢ=∏_{p prime}(1−p⁻ˢ)⁻¹（欧拉乘积，唯一分解的解析表达）。ζ 可解析延拓到全平面（s=1 为单极点，留数 1）。函数方程：ζ(s)=2ˢπ^{s−1}sin(πs/2)Γ(1−s)ζ(1−s)。平凡零点为负偶数 −2,−4,…；黎曼猜想：非平凡零点 ρ 满足 Re(ρ)=1/2。已验证前数十亿个零点满足，但一般证明未果。",
  "pro_en": "For Re(s)>1, ζ(s)=∑n⁻ˢ=∏(1−p⁻ˢ)⁻¹ (Euler product, the analytic form of unique factorization). It extends meromorphically to C with a simple pole at s=1, residue 1, and satisfies ζ(s)=2ˢπ^{s−1}sin(πs/2)Γ(1−s)ζ(1−s). Trivial zeros at −2,−4,…; RH: every nontrivial zero has Re(ρ)=1/2. Billions verified, no proof.",
  "analogy_zh": "像用一面「魔镜」看素数：ζ(s) 把所有整数加总，欧拉乘积却让它显出素数的骨架；零点就像镜子上的刻度线，位置决定素数分布的误差有多大。黎曼猜想说这些刻度整整齐齐排在中线上。",
  "analogy_en": "Like a magic mirror for primes: ζ(s) sums all integers, yet Euler's product reveals the prime skeleton. Its zeros are like marks on the mirror whose positions control the error in prime distribution. RH says all marks sit neatly on the center line.",
  "analogyLimit_zh": "类比失效点：镜子比喻无法表达零点「位置→误差项」的定量关系，也无法解释为什么 Re(s)>1 之外还要解析延拓；真正的联系靠显式公式，不是图像。",
  "analogyLimit_en": "The mirror can't express the quantitative link between zero positions and error terms, nor why analytic continuation beyond Re(s)>1 is needed. The real connection is the explicit formula, not a picture.",
  "derivation_zh": "欧拉乘积来自唯一分解：每个 n 可唯一写成素数幂之积，把 ∏(1+p⁻ˢ+p⁻²ˢ+…) 展开即得 ∑n⁻ˢ。解析延拓可用函数方程或积分表示。显式公式把 π(x) 与 ζ 零点联系：π(x)=Li(x)−Σ_ρ Li(x^ρ)−ln2+∫…；主项来自 s=1 的极点，零点 ρ 给出震荡误差。若 RH 成立，则 |π(x)−Li(x)|=O(√x ln x)，素数分布误差达到最优量级。",
  "derivation_en": "Euler's product follows from unique factorization: expand ∏(1+p⁻ˢ+p⁻²ˢ+…) to get ∑n⁻ˢ. Analytic continuation via the functional equation. The explicit formula links π(x) to zeros: π(x)=Li(x)−Σ_ρLi(x^ρ)−ln2+…; the pole at s=1 gives the main term, zeros give oscillation. RH would imply |π(x)−Li(x)|=O(√x ln x), the optimal error.",
  "examples": [
    {
      "q_zh": "求 ζ(2) 的值。",
      "q_en": "Evaluate ζ(2).",
      "a_zh": "ζ(2)=1+1/4+1/9+…=π²/6（欧拉），这是巴塞尔问题的答案。",
      "a_en": "ζ(2)=1+1/4+1/9+…=π²/6 (Euler), the Basel problem."
    },
    {
      "q_zh": "ζ(s) 在 s=1 处的值？",
      "q_en": "What is ζ(1)?",
      "a_zh": "发散（调和级数），ζ 在 s=1 有单极点，留数 1；这也解释了素数定理主项为何出现。",
      "a_en": "It diverges (harmonic series); ζ has a simple pole at s=1 with residue 1, which explains the main term in PNT."
    }
  ],
  "boundary_zh": "反例：ζ(s) 在 Re(s)>1 的欧拉乘积才绝对收敛，不能随意外推到临界带；平凡零点与非平凡零点要分清，猜想只针对后者。RH 至今未被证明，不能当定理用。",
  "boundary_en": "Caveats: Euler's product converges absolutely only for Re(s)>1; don't extrapolate it into the critical strip. Distinguish trivial from nontrivial zeros — RH concerns only the latter. RH remains unproven; don't use it as a theorem.",
  "feynman_zh": "讲清：欧拉乘积为什么把素数编码进 ζ？零点位置为什么影响素数分布误差？黎曼猜想到底在猜什么？",
  "feynman_en": "Explain how Euler's product encodes primes, why zero positions control the error term, and precisely what RH conjectures.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "素数计数与生成算法的性能估计依赖 PNT 误差项；RH 若成立会给出更强的界。",
      "scene_en": "Prime counting/generation performance estimates depend on PNT error bounds; RH would sharpen them.",
      "why_zh": "知道误差界才能给出可靠复杂度分析。",
      "why_en": "Error bounds underpin reliable complexity guarantees.",
      "lens": "programming"
    },
    {
      "industry_zh": "物理",
      "industry_en": "Physics",
      "scene_zh": "量子混沌的谱统计与 ζ 零点统计有深刻对应（Montgomery–Odlyzko 关联函数）。",
      "scene_en": "Quantum chaos spectral statistics correspond deeply to zeta-zero statistics (Montgomery–Odlyzko).",
      "why_zh": "数论猜想与物理谱之间出现意外统一。",
      "why_en": "An unexpected unity between number theory and physical spectra.",
      "lens": "physics"
    }
  ],
  "review_zh": "1 天后默写 ζ 的级数与欧拉乘积；3 天后解释平凡/非平凡零点；7 天后用显式公式讲零点如何影响素数误差。",
  "review_en": "Write ζ's series and Euler product tomorrow; distinguish trivial/nontrivial zeros in 3 days; explain the explicit formula in 7 days.",
  "lenses": [
    "programming",
    "physics"
  ]
}
  );
})();
