/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "compound_interest",
  "title_zh": "复利",
  "title_en": "Compound Interest",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "middle",
    "high",
    "undergrad"
  ],
  "diagram": "functionMachine",
  "courseId": "finmath",
  "core_zh": "复利是\"利滚利\"：每一期的利息加入本金，下一期按更大的本金计息，增长因此是指数型。",
  "core_en": "Compound interest means interest earns interest: each period’s gain joins the principal, producing exponential growth.",
  "pro_zh": "离散复利 A=P(1+r/n)^{nt}；连续复利 A=Pe^{rt}；年化收益率相同时，计息越频繁终值越大。",
  "pro_en": "Discrete: A=P(1+r/n)^{nt}; continuous: A=Pe^{rt}; with the same quoted rate, more frequent compounding raises the final value.",
  "analogy_zh": "像滚雪球：雪球越大，每滚一圈粘上的雪越多。",
  "analogy_en": "Like a snowball: the bigger it gets, the more snow each roll picks up.",
  "analogyLimit_zh": "指数增长假设收益率恒定且无风险；真实投资有波动、税费与回撤。",
  "analogyLimit_en": "Exponential growth assumes constant, risk-free returns; real investing has volatility, taxes and drawdowns.",
  "derivation_zh": "把每期本金记为 Pₖ=Pₖ₋₁(1+r/n)，递推 nt 次得闭式；令 n→∞ 并用 (1+1/m)^m→e 得连续形式。",
  "derivation_en": "Set Pₖ=Pₖ₋₁(1+r/n), iterate nt times, then let n→∞ using (1+1/m)^m→e.",
  "examples": [
    {
      "q_zh": "本金 10000 元年利率 6% 连续复利 10 年，终值约多少？",
      "q_en": "Principal 10000 at 6% continuous compounding for 10 years — approximate final value?",
      "a_zh": "A=10000e^{0.6}≈18221 元。",
      "a_en": "A=10000e^{0.6}≈18221."
    }
  ],
  "boundary_zh": "名义利率与实际利率不同；比较产品必须统一计息频率与年化口径。",
  "boundary_en": "Nominal and effective rates differ; compare products only after aligning compounding frequency and annualization.",
  "feynman_zh": "为什么它是最重要的一课？因为\"时间×增长率\"的复利思维适用于知识、人脉与资本。",
  "feynman_en": "Why the most important lesson? Because time × growth rate applies to knowledge, networks and capital alike.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "养老金与长期储蓄规划依赖复利估算未来资产。",
      "scene_en": "Pension and long-term savings planning rely on compound-interest projections.",
      "why_zh": "理解连续复利，才能看懂衍生品定价中的无风险利率贴现。",
      "why_en": "Understanding continuous compounding is prerequisite for risk-free discounting in derivatives.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：72 法则为什么成立？",
  "review_en": "Ask: why does the rule of 72 work?",
  "lenses": [
    "finance"
  ]
},
{
  "id": "present_value",
  "title_zh": "现值与贴现",
  "title_en": "Present Value and Discounting",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "undergrad"
  ],
  "diagram": "functionMachine",
  "courseId": "finmath",
  "core_zh": "现值把未来的一笔钱按利率折回今天：因为今天的钱能投资生息，所以未来的钱\"不值面值\"。",
  "core_en": "Present value discounts a future cash flow to today: money now can earn interest, so a future amount is worth less than its face value.",
  "pro_zh": "PV=CF/(1+r)ᵗ；连续贴现 PV=CFe^{−rt}；多期现金流现值相加，净现值 NPV=ΣPV−初始投入。",
  "pro_en": "PV=CF/(1+r)ᵗ, continuous PV=CFe^{−rt}; sum cash flows for NPV=ΣPV−initial cost.",
  "analogy_zh": "像把未来的果子按\"等待成本\"打折：等得越久、利率越高，折得越狠。",
  "analogy_en": "Like discounting future fruit by waiting cost: longer waits and higher rates cut more.",
  "analogyLimit_zh": "贴现率选择极敏感；高风险现金流必须用风险调整后的折现率，不能套无风险利率。",
  "analogyLimit_en": "Results are sensitive to the discount rate; risky cash flows need risk-adjusted rates, not the risk-free one.",
  "derivation_zh": "由\"今天投入 PV，按 r 增长 t 期后等于 CF\"反解 PV=CF/(1+r)ᵗ。",
  "derivation_en": "Solve PV(1+r)ᵗ=CF for PV, giving CF/(1+r)ᵗ.",
  "examples": [
    {
      "q_zh": "2 年后收到 1210 元，年利率 10%，现值是多少？",
      "q_en": "Receive 1210 in two years at 10% annual rate — what is the present value?",
      "a_zh": "PV=1210/1.1²=1000 元。",
      "a_en": "PV=1210/1.1²=1000."
    }
  ],
  "boundary_zh": "NPV 为正只说明价值创造，不保证 liquidity 与执行可行性。",
  "boundary_en": "Positive NPV signals value creation but says nothing about liquidity or feasibility.",
  "feynman_zh": "为什么是金融的\"第一性原理\"？因为所有资产定价本质上都是未来现金流的现值。",
  "feynman_en": "Why the first principle of finance? Every asset price is a present value of future cash flows.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "企业投资决策用 NPV 判断项目是否值得投，债券定价即票息与本金现值之和。",
      "scene_en": "Firms use NPV for capital budgeting; a bond price is the present value of coupons plus principal.",
      "why_zh": "掌握贴现，才能理解为什么加息压低债券价格。",
      "why_en": "Discounting explains why rate hikes push bond prices down.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：折现率上升，现值上升还是下降？",
  "review_en": "Ask: when the discount rate rises, does present value rise or fall?",
  "lenses": [
    "finance"
  ]
},
{
  "id": "black_scholes",
  "title_zh": "布莱克—斯科尔斯模型",
  "title_en": "Black–Scholes Model",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "grad"
  ],
  "diagram": "probability",
  "courseId": "finmath",
  "core_zh": "在假设标的对数正态且市场无套利时，欧式期权有唯一公允价格，由偏微分方程闭式解给出。",
  "core_en": "Under lognormal dynamics and no arbitrage, a European option has a unique fair price given by a closed-form PDE solution.",
  "pro_zh": "C=S·N(d₁)−Ke^{−rT}N(d₂)，其中 d₁=[ln(S/K)+(r+σ²/2)T]/(σ√T)；依赖波动率 σ 而非预期收益。",
  "pro_en": "C=S·N(d₁)−Ke^{−rT}N(d₂) with d₁=[ln(S/K)+(r+σ²/2)T]/(σ√T); it depends on volatility, not expected return.",
  "analogy_zh": "像给\"未来不确定性\"定价：波动越大，期权越值钱，因为上行空间被保留而下行被截断。",
  "analogy_en": "Like pricing uncertainty: more volatility raises option value because upside is kept while downside is capped.",
  "analogyLimit_zh": "假设波动率恒定、无交易成本、可连续对冲；真实市场有偏斜、跳跃与流动性约束。",
  "analogyLimit_en": "Assumes constant volatility, no costs, continuous hedging; real markets have skew, jumps and liquidity limits.",
  "derivation_zh": "用伊藤引理与无套利构造对冲组合，令其瞬时无风险得 PDE，再经变量代换化为热方程求解。",
  "derivation_en": "Use Itô’s lemma to build a hedging portfolio, impose zero arbitrage to get the PDE, then transform to the heat equation.",
  "examples": [
    {
      "q_zh": "什么因素会提高欧式看涨期权价格？",
      "q_en": "Which factors raise a European call price?",
      "a_zh": "标的价格上升、期限变长、波动率上升、无风险利率上升（分红除外）都会提高看涨价格。",
      "a_en": "Higher spot, longer maturity, higher volatility and higher rate (absent dividends) all raise a call price."
    }
  ],
  "boundary_zh": "美式期权可提前行权，不能直接用此闭式；高股息情形需调整。",
  "boundary_en": "American options allow early exercise and need other methods; high dividends require adjustments.",
  "feynman_zh": "为什么著名？因为它第一次给出\"不确定性本身\"的可交易价格，并催生了整个衍生品行业。",
  "feynman_en": "Why famous? It first priced uncertainty itself and created the derivatives industry.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "期权做市商用该模型报价，并用隐含波动率反向读出市场预期。",
      "scene_en": "Option market makers quote with this model and infer market expectations from implied volatility.",
      "why_zh": "理解模型假设，才知道波动率微笑出现时该修正什么。",
      "why_en": "Knowing the assumptions tells you what to fix when a volatility smile appears.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：为什么公式里不出现预期收益率 μ？",
  "review_en": "Ask: why does the expected return μ not appear in the formula?",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "risk_neutral_pricing",
  "title_zh": "风险中性定价",
  "title_en": "Risk-Neutral Pricing",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "grad"
  ],
  "diagram": "probability",
  "courseId": "finmath",
  "core_zh": "在无套利世界里可以换一个\"风险中性\"概率测度，使所有资产期望收益率都等于无风险利率，定价变成单纯求期望再贴现。",
  "core_en": "In an arbitrage-free world one can switch to a risk-neutral measure where every asset drifts at the risk-free rate, turning pricing into expectation plus discounting.",
  "pro_zh": "价格 V=e^{−rT}E^Q[ payoff ]；Q 由 Girsanov 定理从真实测度变换得到；风险偏好被吸收进测度。",
  "pro_en": "V=e^{−rT}E^Q[payoff]; Q comes from the real measure via Girsanov; risk preferences are absorbed into the measure.",
  "analogy_zh": "像换一副\"风险中性的眼镜\"：戴上后所有人看起来都不怕风险，世界只剩概率与利率。",
  "analogy_en": "Like putting on risk-neutral glasses: everyone appears indifferent to risk, leaving only probabilities and rates.",
  "analogyLimit_zh": "这是定价技巧而非真实偏好；对风险管理与真实概率预测仍须用真实测度。",
  "analogyLimit_en": "It is a pricing device, not reality; risk management and forecasting need the real-world measure.",
  "derivation_zh": "构造自融资对冲组合使随机项消失，其收益率必须等于 r；由 Radon–Nikodym 导数定义 Q 使漂移变为 r。",
  "derivation_en": "Build a self-financing hedge killing the stochastic term; its return must be r, then define Q by a Radon–Nikodym derivative.",
  "examples": [
    {
      "q_zh": "在风险中性世界，一个确定支付 100 元、一年到期的合约价格是多少（r=5%）？",
      "q_en": "In a risk-neutral world, what is the price of a certain 100 payment in one year at r=5%?",
      "a_zh": "V=100e^{−0.05}≈95.12 元；确定现金流的期望就是它本身。",
      "a_en": "V=100e^{−0.05}≈95.12; the expectation of a deterministic payoff is itself."
    }
  ],
  "boundary_zh": "市场不完全时风险中性测度不唯一，定价给出区间而非单点。",
  "boundary_en": "In incomplete markets the measure is not unique and pricing yields an interval.",
  "feynman_zh": "为什么深刻？因为它说明\"风险价格\"可以藏进概率里，而不是藏在收益率里。",
  "feynman_en": "Why profound? The price of risk can hide in probabilities rather than returns.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "结构化产品定价先在风险中性测度下算期望，再根据风险偏好调整报价。",
      "scene_en": "Structured products are priced by taking expectations under Q, then adjusted for client risk appetite.",
      "why_zh": "混淆两个测度会同时高估价格与低估真实风险。",
      "why_en": "Mixing the measures overprices products and understates real risk.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：E^Q 与真实期望 E^P 差在哪里？",
  "review_en": "Ask: how does E^Q differ from the real-world expectation E^P?",
  "lenses": [
    "finance"
  ]
},
{
  "id": "portfolio_variance",
  "title_zh": "组合方差与分散化",
  "title_en": "Portfolio Variance and Diversification",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "undergrad"
  ],
  "diagram": "statistics",
  "courseId": "finmath",
  "core_zh": "组合的波动不是各资产波动的简单平均：协方差决定它们是否一起涨跌，低相关性能显著降低总风险。",
  "core_en": "Portfolio risk is not the average of asset risks: covariance determines co-movement, and low correlation cuts total volatility.",
  "pro_zh": "σ²_p=ΣᵢΣⱼ wᵢwⱼσᵢⱼ；两资产时 σ²=w₁²σ₁²+w₂²σ₂²+2w₁w₂ρσ₁σ₂。",
  "pro_en": "σ²_p=ΣᵢΣⱼ wᵢwⱼσᵢⱼ; for two assets σ²=w₁²σ₁²+w₂²σ₂²+2w₁w₂ρσ₁σ₂.",
  "analogy_zh": "像同时划两支桨：如果节奏错开，船反而更稳；同步用力则会放大摇晃。",
  "analogy_en": "Like rowing with two oars: offset rhythm steadies the boat while synchronized strokes amplify sway.",
  "analogyLimit_zh": "相关性在危机时往往同时上升，历史协方差会低估尾部风险。",
  "analogyLimit_en": "Correlations tend to rise together in crises; historical covariance underestimates tail risk.",
  "derivation_zh": "令组合收益 R=ΣwᵢRᵢ，对 Var(R) 展开并利用协方差双线性即得矩阵形式。",
  "derivation_en": "Let R=ΣwᵢRᵢ and expand Var(R) using bilinearity of covariance to get the matrix form.",
  "examples": [
    {
      "q_zh": "两资产各占一半，σ₁=20%、σ₂=20%、ρ=−1，组合波动是多少？",
      "q_en": "Two assets at 50/50 with σ=20% each and ρ=−1 — what is portfolio volatility?",
      "a_zh": "σ²=0.25·0.04+0.25·0.04+2·0.25·(−1)·0.04=0，完全对冲。",
      "a_en": "σ²=0.25·0.04+0.25·0.04+2·0.25·(−1)·0.04=0 — a perfect hedge."
    }
  ],
  "boundary_zh": "方差把上行与下行同等惩罚；只关心亏损时应改用下行风险指标。",
  "boundary_en": "Variance penalizes upside as much as downside; use downside-risk measures if only losses matter.",
  "feynman_zh": "为什么是现代投资理论基石？因为它第一次用数学证明\"分散化免费\"。",
  "feynman_en": "Why foundational? It was the first mathematical proof that diversification is free.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "资产配置通过协方差矩阵求解最小方差组合，是基金风控的日常工具。",
      "scene_en": "Asset allocation solves for minimum-variance portfolios from covariance matrices in daily fund risk control.",
      "why_zh": "理解协方差，才能识别\"看似分散、实则同向\"的伪分散组合。",
      "why_en": "Understanding covariance exposes fake diversification that moves in the same direction.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：相关系数从 1 降到 0，组合风险下降多少？",
  "review_en": "Ask: how much does risk drop when correlation falls from 1 to 0?",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "value_at_risk",
  "title_zh": "风险价值 VaR",
  "title_en": "Value at Risk",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "statistics",
  "courseId": "finmath",
  "core_zh": "VaR 回答\"在给定置信水平与持有期内，最多会亏多少\"。它是分位数，不是最坏情况。",
  "core_en": "VaR answers \"how much can I lose over a horizon at a given confidence level\" — it is a quantile, not the worst case.",
  "pro_zh": "VaR_α=F⁻¹(α)；历史模拟法用经验分位数，方差—协方差法假设正态得 VaR=μ+z_ασ；期望损失 ES 补充尾部信息。",
  "pro_en": "VaR_α=F⁻¹(α); historical simulation uses empirical quantiles, variance-covariance assumes normality giving μ+z_ασ; ES complements tail information.",
  "analogy_zh": "像看天气预报说\"100 天里有 5 天降雨超过 50 毫米\"：它不告诉你第 101 天会不会更糟。",
  "analogy_en": "Like a forecast saying \"5 days in 100 exceed 50mm\": it says nothing about whether day 101 is worse.",
  "analogyLimit_zh": "VaR 不满足次可加性且看不到尾部；极端风险须配合 ES 与压力测试。",
  "analogyLimit_en": "VaR is not subadditive and hides the tail; combine with ES and stress tests.",
  "derivation_zh": "从损失分布定义分位数；正态假设下由 z 分位数与波动率缩放得到解析式。",
  "derivation_en": "Define the quantile of the loss distribution; under normality use z-score and volatility scaling.",
  "examples": [
    {
      "q_zh": "日收益正态，σ=2%、μ=0，99% 单侧 VaR 约为多少？",
      "q_en": "Daily returns normal with σ=2%, μ=0 — approximate one-sided 99% VaR?",
      "a_zh": "z≈2.33，VaR≈4.66%（相对损失）。",
      "a_en": "z≈2.33, VaR≈4.66% relative loss."
    }
  ],
  "boundary_zh": "置信水平越高，样本尾部越稀疏，历史模拟估计越不稳定。",
  "boundary_en": "Higher confidence leaves fewer tail samples, making historical estimates unstable.",
  "feynman_zh": "为什么重要？因为它把\"风险 appetite\"翻译成一个可报告的数字，是监管与风控的共同语言。",
  "feynman_en": "Why important? It translates risk appetite into a reportable number — the shared language of regulation and risk.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "银行用 VaR 设定交易限额，监管机构据此计算资本要求。",
      "scene_en": "Banks set trading limits with VaR and regulators compute capital requirements from it.",
      "why_zh": "理解它的盲区，才知道为什么 2008 年后 ES 被引入巴塞尔框架。",
      "why_en": "Knowing its blind spots explains why ES entered Basel after 2008.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：VaR 和 ES 对尾部损失的敏感度差在哪？",
  "review_en": "Ask: how do VaR and ES differ in sensitivity to tail losses?",
  "lenses": [
    "finance",
    "datascience"
  ]
},
{
  "id": "martingale",
  "title_zh": "鞅",
  "title_en": "Martingales",
  "subjectId": "applied",
  "subject_zh": "应用与计算",
  "subject_en": "Applied & Computational",
  "level": [
    "grad",
    "phd"
  ],
  "diagram": "probability",
  "courseId": "finmath",
  "core_zh": "鞅是\"公平游戏\"的数学化：已知历史后，下一步的期望就等于当前值，没有可预测的系统性漂移。",
  "core_en": "A martingale formalizes a fair game: given the past, the expected next value equals the current one, with no predictable drift.",
  "pro_zh": "E[X_{t+1} | F_t]=X_t；在风险中性测度下，折现资产价格是鞅；Doob 分解把任意适应过程拆成鞅+可预测趋势。",
  "pro_en": "E[X_{t+1}|F_t]=X_t; under Q, discounted asset prices are martingales; Doob decomposition splits processes into martingale plus drift.",
  "analogy_zh": "像一场公平赌局：不管你过去赢了多少，下一局的期望收益始终是零。",
  "analogy_en": "Like a fair gamble: no matter what you won before, the expected next gain is zero.",
  "analogyLimit_zh": "鞅不等于\"路径平滑\"：它可以剧烈波动，只是条件期望不变。",
  "analogyLimit_en": "Martingale does not mean smooth — paths can be wild while the conditional expectation stays put.",
  "derivation_zh": "由条件期望的塔性质出发，验证折现价格在风险中性测度下满足鞅等式，再用停时定理处理行权时点。",
  "derivation_en": "Use the tower property of conditional expectation to verify discounted prices, then apply optional stopping for exercise times.",
  "examples": [
    {
      "q_zh": "公平硬币赌博中，财富过程是不是鞅？",
      "q_en": "In a fair coin gamble, is the wealth process a martingale?",
      "a_zh": "是。每步期望收益为 0，故 E[W_{t+1}|F_t]=W_t；但若存在庄家优势则变成超鞅。",
      "a_en": "Yes: expected gain is zero so E[W_{t+1}|F_t]=W_t; with a house edge it becomes a supermartingale."
    }
  ],
  "boundary_zh": "停时定理需要可积性与一致可积条件，否则可能出现\"必胜策略\"悖论。",
  "boundary_en": "Optional stopping needs integrability conditions; otherwise \"sure winning\" paradoxes appear.",
  "feynman_zh": "为什么核心？因为它把\"没有免费午餐\"写成精确等式，是套利定价与最优 stopping 的语言。",
  "feynman_en": "Why central? It writes \"no free lunch\" as an exact equation — the language of arbitrage and optimal stopping.",
  "realWorld": [
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "美式期权定价归结为对折现价格鞅取最优停时的上确界。",
      "scene_en": "American option pricing reduces to taking a supremum over stopping times of discounted martingales.",
      "why_zh": "掌握鞅，才能理解为什么最优行权边界不是简单规则。",
      "why_en": "Martingales explain why optimal exercise boundaries are not simple rules.",
      "lens": "finance"
    }
  ],
  "review_zh": "自问：鞅、超鞅、次鞅分别对应什么直观？",
  "review_en": "Ask: what do martingale, supermartingale and submartingale mean intuitively?",
  "lenses": [
    "finance",
    "datascience"
  ]
}
  );
})();
