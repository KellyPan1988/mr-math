/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
(function(){
  const w = window;
  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(
{
  "id": "connectivity",
  "title_zh": "连通性与割点",
  "title_en": "Connectivity & Cut Vertices",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "连通性问「图是不是一整块」；割点问「删掉哪个点会把它分成两块」。这是网络鲁棒性的数学语言：有的节点是枢纽，一旦失效网络就断开。",
  "core_en": "Connectivity asks whether a graph is 'one piece'; cut vertices ask which node's removal splits it. This is the math of network robustness: some nodes are hubs whose failure disconnects everything.",
  "pro_zh": "连通：任意两点间有路径。割点：删除该顶点（及关联边）后连通分量数增加。桥：删除后增加连通分量的边。点连通度 κ(G) 是使图不连通需删的最少顶点数；边连通度 λ(G) 类似。Tarjan 算法用 dfn/low 数组在线性时间找割点与桥：u 是割点 ⇔ 存在子节点 v 使 low(v)≥dfn(u)。",
  "pro_en": "Connected: a path between every pair. Cut vertex: removing it increases component count; bridge: same for an edge. Vertex connectivity κ(G) is the fewest vertices whose removal disconnects G; edge connectivity λ(G) analogously. Tarjan's algorithm finds cut vertices/bridges in linear time via dfn/low: u is a cut vertex iff some child v has low(v)≥dfn(u).",
  "analogy_zh": "像一张公路网：有的城市只是普通路口，删了绕一下还能走；有的城市是唯一跨江大桥的桥头，一旦封掉南北就断联。割点就是那个「不可替代的桥头」。",
  "analogy_en": "Like a road network: some cities are ordinary junctions you can bypass; others are the only bridgehead across a river — close it and north/south disconnect. A cut vertex is that irreplaceable bridgehead.",
  "analogyLimit_zh": "类比失效点：现实路网有备用路线和容量限制，图论的割点只关心「是否存在路径」，不管多绕、多堵；双重连通也不是绝对安全，只是删一个点还连通。",
  "analogyLimit_en": "The analogy breaks: real roads have detours and capacity; graph cut vertices only ask 'does a path exist', ignoring length or congestion. Biconnectivity isn't absolute safety — only survival of a single removal.",
  "derivation_zh": "Tarjan 深度优先搜索中记录 dfn(u)（首次访问时刻）与 low(u)（u 子树能回溯到的最早祖先）。对根，子节点数≥2 即为割点；对非根 u，若某子节点 v 满足 low(v)≥dfn(u)，说明 v 子树无法通过回边绕到 u 之上，删 u 就把它隔离，故 u 是割点。桥的判定类似：low(v)>dfn(u) 则边 (u,v) 是桥。",
  "derivation_en": "In DFS, dfn(u) is discovery time, low(u) the earliest ancestor reachable from u's subtree. Root is a cut vertex iff it has ≥2 children; non-root u is a cut vertex iff some child v has low(v)≥dfn(u) — v's subtree can't bypass u via a back edge. A bridge satisfies low(v)>dfn(u).",
  "examples": [
    {
      "q_zh": "路径图 P₃（三点一线）的割点是哪个？",
      "q_en": "Which vertex is a cut vertex in path graph P₃?",
      "a_zh": "中间那个点；删掉它左右两点断开。两端点不是割点。",
      "a_en": "The middle vertex; removing it separates the two ends. Endpoints are not cut vertices."
    },
    {
      "q_zh": "环图 C₄ 有割点吗？",
      "q_en": "Does cycle graph C₄ have cut vertices?",
      "a_zh": "没有；删任一点后其余三点仍连成一条路径。环是 2-连通的。",
      "a_en": "None; removing any vertex leaves a path on the other three. A cycle is biconnected."
    }
  ],
  "boundary_zh": "反例：孤立点不算割点（删掉不增加分量数）；有向图的连通性分强连通与弱连通，割点定义要相应调整。割点只针对单点失效，抗多点攻击要看 κ(G) 整体。",
  "boundary_en": "Caveats: an isolated vertex isn't a cut vertex (removal doesn't increase components). Directed graphs distinguish strong/weak connectivity. Cut vertices handle single failures; resilience to multiple failures needs κ(G).",
  "feynman_zh": "讲清：为什么 low(v)≥dfn(u) 说明 u 是割点？环为什么没有割点？割点概念对网络设计意味着什么？",
  "feynman_en": "Explain why low(v)≥dfn(u) implies u is a cut vertex, why cycles have none, and what cut vertices mean for network design.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "社交网络、服务器拓扑、依赖图中找关键节点，用的就是割点与连通度。",
      "scene_en": "Finding critical nodes in social networks, server topologies and dependency graphs uses cut vertices.",
      "why_zh": "提前识别单点故障，做冗余设计。",
      "why_en": "Identifies single points of failure for redundancy planning.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电网与通信网的鲁棒性评估：删一个变电站会不会导致大面积停电。",
      "scene_en": "Power/telecom robustness: would losing one substation cause a blackout?",
      "why_zh": "割点分析把「抗毁性」变成可计算的图性质。",
      "why_en": "Turns 'robustness' into a computable graph property.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述割点与桥的定义；3 天后手找一张图的割点；7 天后解释 Tarjan 的 low 值含义。",
  "review_en": "Restate cut vertex/bridge tomorrow; find cut vertices in a graph in 3 days; explain Tarjan's low value in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "planar_graph",
  "title_zh": "平面图与欧拉公式",
  "title_en": "Planar Graphs & Euler's Formula",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "平面图是能画在纸上且边不相交的图。欧拉发现一个惊人的不变量：任何连通平面图都满足 V−E+F=2（顶点−边+面=2）——不管画成什么形状，这个数都不变。",
  "core_en": "A planar graph can be drawn without crossing edges. Euler found a stunning invariant: every connected planar graph satisfies V−E+F=2 (vertices−edges+faces), regardless of how it's drawn.",
  "analogy_zh": "像给一张地图数「国家、边界、区域」：不管地图怎么拉伸变形，只要不撕破，「顶点数−边数+区域数=2」永远成立，像隐藏在地图里的守恒律。",
  "analogy_en": "Like counting countries, borders and regions on a map: however you stretch it, V−E+F=2 always holds — a hidden conservation law of the map.",
  "analogyLimit_zh": "类比失效点：公式只对连通平面图成立；非连通图要改成 V−E+F=1+c（c 为连通分量数减一）。而且「面」包括外部无限区域，容易漏数。",
  "analogyLimit_en": "The analogy breaks: the formula needs connectivity; for c+1 components use V−E+F=2−c. And 'faces' includes the unbounded outer face, easy to forget.",
  "derivation_zh": "对连通平面图用归纳：从一棵生成树开始（V−E+F=V−(V−1)+1=2），每加一条边必把某个面一分为二，E 与 F 同时加 1，故 V−E+F 不变。由此可推出平面简单图 E≤3V−6（V≥3），从而 K₅ 非平面；若无非三角面则 E≤2V−4，推出 K₃,₃ 非平面。这两条是库拉托夫斯基定理的核心判据。",
  "derivation_en": "Induction: start from a spanning tree (V−E+F=2); adding an edge splits a face, increasing E and F by 1, so the invariant persists. This yields E≤3V−6 for simple planar graphs (so K₅ is nonplanar) and E≤2V−4 if no triangular faces (so K₃,₃ is nonplanar) — the core of Kuratowski's theorem.",
  "examples": [
    {
      "q_zh": "立方体图有 8 个顶点、12 条边，几个面？",
      "q_en": "A cube has 8 vertices, 12 edges — how many faces?",
      "a_zh": "由 V−E+F=2 得 F=2−8+12=6，正好是立方体的 6 个面。",
      "a_en": "F=2−8+12=6, matching the cube's six faces."
    },
    {
      "q_zh": "K₅（5 点完全图）能平面画吗？",
      "q_en": "Can K₅ be drawn planar?",
      "a_zh": "不能。V=5,E=10，但平面图需 E≤3V−6=9，10>9 矛盾。",
      "a_en": "No: V=5,E=10 but planarity requires E≤3V−6=9."
    }
  ],
  "boundary_zh": "反例：同一个图换一种画法可能看似有交叉，但「平面图」只要求「存在」一种无交叉画法；欧拉公式要求连通，非连通另算。多重边、自环会破坏 E≤3V−6 的推导条件。",
  "boundary_en": "Caveats: a planar graph need only have some crossing-free drawing — a bad drawing may show crossings. Euler needs connectivity. Multiedges/loops break the E≤3V−6 derivation.",
  "feynman_zh": "讲清：为什么加一条边 E 和 F 同时加 1？V−E+F=2 怎么推出 K₅ 非平面？「面」为什么包括外部区域？",
  "feynman_en": "Explain why adding an edge increments E and F together, how V−E+F=2 rules out K₅, and why the outer face counts.",
  "realWorld": [
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电路板布线与芯片布局本质上是平面图判定：导线不能交叉。",
      "scene_en": "PCB routing and chip layout are planarity problems: wires must not cross.",
      "why_zh": "欧拉公式给出边数上限，提前判断布局是否可能。",
      "why_en": "Euler's bound tells you early whether a layout is feasible.",
      "lens": "engineering"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "地图着色、分区规划依赖平面图结构（四色定理的前提）。",
      "scene_en": "Map coloring and zoning rely on planar structure (the premise of the four-color theorem).",
      "why_zh": "知道图是平面的，才能套用四色等结论。",
      "why_en": "Planarity is the precondition for applying results like four-color.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后默写欧拉公式与两个推论；3 天后验证一个多面体；7 天后用 E≤3V−6 证明某图非平面。",
  "review_en": "Write Euler's formula and corollaries tomorrow; verify a polyhedron in 3 days; prove nonplanarity in 7 days.",
  "lenses": [
    "engineering",
    "design"
  ]
},
{
  "id": "matching_hall",
  "title_zh": "匹配与霍尔定理",
  "title_en": "Matchings & Hall's Theorem",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "venn",
  "core_zh": "匹配是在图里挑若干条互不相邻的边（没有共用顶点）。霍尔定理给出一个优雅的存在条件：二分图里左侧任意 k 个点的邻居总数都不少于 k，就能把左侧全部匹配掉。",
  "core_en": "A matching picks edges with no shared vertices. Hall's theorem gives an elegant existence criterion: in a bipartite graph, if every k left vertices have at least k neighbours, all left vertices can be matched.",
  "pro_zh": "霍尔条件：对左部任意子集 S，|N(S)|≥|S| ⇔ 存在覆盖左部所有顶点的匹配。推论：正则二分图（左右度数都相同且非零）必有完美匹配。最大匹配可用增广路算法（匈牙利算法）在多项式时间求出；Kőnig 定理：二分图中最大匹配数=最小点覆盖数。",
  "pro_en": "Hall's condition: for every subset S of the left part, |N(S)|≥|S| iff a matching saturating the left part exists. Corollary: regular bipartite graphs have perfect matchings. Maximum matching is found by augmenting paths (Hungarian algorithm); Kőnig: max matching = min vertex cover in bipartite graphs.",
  "analogy_zh": "像给Workers分配任务：每个人有几个能做的任务，只要「任意 k 个人合起来能做的任务种类≥k」，就一定能给每人分到不同的任务。不会出现几个人抢同一个坑位。",
  "analogy_en": "Like assigning workers to tasks: if any k workers collectively can do at least k different tasks, everyone can get a distinct task. No unavoidable pile-up on one slot.",
  "analogyLimit_zh": "类比失效点：霍尔条件是存在性判据，不告诉你怎么分配（算法另说）；条件失败时只说明「必有某群人抢不够任务」，不直接指出是哪群。非二分图（如一般图）的匹配要用更复杂的 Edmonds 算法。",
  "analogyLimit_en": "The analogy breaks: Hall is an existence criterion, not a construction; when it fails you know some group is short of tasks but not which. Non-bipartite matching needs Edmonds' blossom algorithm.",
  "derivation_zh": "必要性显然：若 |N(S)|<|S|，S 中的点只能匹配到 N(S) 里的点，不够分。充分性用增广路反证：设最大匹配 M 未覆盖某左点 u，令 Z 为从 u 出发经「未匹配边→匹配边」交替可达的点集。由 M 最大性，Z 的左部邻居全在 Z 的右部，且 Z 右部都被匹配到 Z 左部（否则有增广路），故 |N(Z∩L)|=|Z∩R|<|Z∩L|，违反霍尔条件。",
  "derivation_en": "Necessity is clear. For sufficiency, suppose maximum matching M misses u; let Z be vertices reachable by alternating unmatched/matched edges from u. Maximality implies every neighbour of Z∩L lies in Z∩R, and Z∩R is matched into Z∩L, so |N(Z∩L)|<|Z∩L| — violating Hall. Contradiction.",
  "examples": [
    {
      "q_zh": "3 个工人：甲会 A,B；乙会 A；丙会 B,C。能各分一活吗？",
      "q_en": "Workers: A/B, A, B/C. Can all get distinct tasks?",
      "a_zh": "能。检查霍尔条件：乙只连 A（1≥1），甲乙共连 A,B（2≥2），三人共连 A,B,C（3≥3），成立。分配乙→A，甲→B，丙→C。",
      "a_en": "Yes — Hall holds; assign worker2→A, worker1→B, worker3→C."
    },
    {
      "q_zh": "上例中乙也只会 A、丙只会 A，还能全部分配吗？",
      "q_en": "If both second and third workers only know A, can all be assigned?",
      "a_zh": "不能。三人邻居只有 {A}，|N|=1<3，违反霍尔条件。",
      "a_en": "No: all three have neighbour set {A}, size 1<3, violating Hall."
    }
  ],
  "boundary_zh": "反例：霍尔条件只保证「覆盖左部」，左右数量不等时不可能完美匹配；条件检查要对所有 2^|L| 个子集，暴力验证指数级，实际用匈牙利算法更划算。",
  "boundary_en": "Caveats: Hall guarantees saturating the left side only; perfect matching needs equal parts. Checking all subsets is exponential; the Hungarian algorithm is more practical.",
  "feynman_zh": "讲清：霍尔条件为什么必要又充分？增广路反证的关键一步是什么？Kőnig 定理把匹配和什么量连起来了？",
  "feynman_en": "Explain why Hall's condition is necessary and sufficient, the key step in the augmenting-path proof, and what Kőnig relates matching to.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "任务调度、广告位分配、文件系统分配都建模为二分图匹配。",
      "scene_en": "Task scheduling, ad-slot assignment and resource allocation model as bipartite matching.",
      "why_zh": "霍尔定理帮你判断「是否存在可行方案」，匈牙利算法帮你算出来。",
      "why_en": "Hall tells you if a solution exists; Hungarian finds it.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "推荐系统中用户—物品的匹配、去重后的实体对齐借用了匹配思想。",
      "scene_en": "User–item matching in recommenders and entity alignment use matching ideas.",
      "why_zh": "一对一约束天然对应匹配结构。",
      "why_en": "One-to-one constraints map naturally to matchings.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述霍尔条件；3 天后判断一道分配题能否完成；7 天后解释增广路反证思路。",
  "review_en": "Restate Hall's condition tomorrow; check an assignment problem in 3 days; explain the augmenting-path proof in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "network_flow",
  "title_zh": "网络流与最大流最小割",
  "title_en": "Network Flows & Max-Flow Min-Cut",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "网络流问「从源头到终点最多能送多少东西」；最大流最小割定理给出一个惊人的对偶：能送的最大值，恰好等于卡住它的最小瓶颈容量。流与割，一攻一守，数值相等。",
  "core_en": "Network flow asks how much can be sent from source to sink; the max-flow min-cut theorem gives a stunning duality: the maximum achievable flow equals the capacity of the tightest bottleneck cut.",
  "pro_zh": "流 f 满足容量约束 0≤f(e)≤c(e) 与守恒（除源汇外流入=流出）。割 (S,T) 把点分成含源与含汇两部分，割容量 = 从 S 到 T 的边容量和。定理：最大流值 = 最小割容量。Ford–Fulkerson 方法找增广路；Edmonds–Karp 用 BFS 保证多项式时间 O(VE²)；Dinic 用分层图更快。",
  "pro_en": "A flow respects capacities and conservation (in=out except at source/sink). A cut (S,T) partitions vertices with source in S, sink in T; cut capacity is the sum of capacities from S to T. Theorem: max flow = min cut. Ford–Fulkerson uses augmenting paths; Edmonds–Karp (BFS) is polynomial; Dinic uses level graphs.",
  "analogy_zh": "像水管网络：从自来水厂到城市，各段管道有最大流量；总供水量由「最细的那几段」决定。你可以加大其他管道，但瓶颈不变，供水上限就不会提高。",
  "analogy_en": "Like a pipe network from a reservoir to a city: each pipe has a capacity; total delivery is capped by the narrowest bottleneck. Widening other pipes won't help until the bottleneck is widened.",
  "analogyLimit_zh": "类比失效点：真实水流有压力、湍流、非线性损耗，网络流模型假设线性容量与瞬时守恒；「最小割」是抽象瓶颈，可能由多条边共同构成，不一定是「一根最细的管子」。",
  "analogyLimit_en": "The analogy breaks: real water has pressure, turbulence and nonlinear losses; flow models assume linear capacities. A min cut can be several edges together, not one thin pipe.",
  "derivation_zh": "弱对偶：任意流 f 与任意割 (S,T)，净流量=穿过割的流量≤割容量，故 max flow ≤ min cut。强对偶（关键）：当找不到增广路时，令 S 为残量网络中从源可达的点集，T 为其余。因无增广路，汇不在 S；对每条 S→T 的边，残量容量必为 0（否则可增广），即该边已饱和；每条 T→S 的边流量必为 0。于是流值=割容量，等号成立。",
  "derivation_en": "Weak duality: any flow's value equals net flow across any cut ≤ cut capacity, so max ≤ min. Strong duality: when no augmenting path remains, let S be vertices reachable from source in the residual graph, T the rest. Sink ∉S; every S→T edge is saturated and every T→S edge carries zero flow, hence flow value = cut capacity.",
  "examples": [
    {
      "q_zh": "网络 S→A 容量 3，S→B 容量 2，A→T 容量 2，B→T 容量 3，最大流是多少？",
      "q_en": "S→A:3, S→B:2, A→T:2, B→T:3 — max flow?",
      "a_zh": "最大流 5：S→A 送 2、S→B 送 3？但 S→B 只有 2，故 S→A 送 3、S→B 送 2，A→T 只能 2，总 4。实际瓶颈在 A→T(2)+B→T(3)=5 与 S 出边 5，但 A→T 限 2，所以最大流=2+2=4。",
      "a_en": "Max flow = 4: S→A can send 3 but A→T caps at 2; S→B sends 2, so total 4."
    },
    {
      "q_zh": "上述网络的最小割是哪条？",
      "q_en": "What is the min cut in that network?",
      "a_zh": "割 {S,A} / {B,T} 容量 = S→B(2)+A→T(2)=4，等于最大流；这就是瓶颈。",
      "a_en": "Cut {S,A}/{B,T} has capacity 2+2=4, matching max flow."
    }
  ],
  "boundary_zh": "反例：若边容量不是整数，Ford–Fulkerson 的原始实现可能不收敛（无限逼近）；Edmonds–Karp 修正此问题。多源多汇要加超级源汇，不能直接套用单源单汇版本。",
  "boundary_en": "Caveats: with irrational capacities naive Ford–Fulkerson may fail to terminate; Edmonds–Karp fixes this. Multi-source/sink needs a super source/sink.",
  "feynman_zh": "讲清：为什么「最大流 = 最小割」？无增广路时为什么能构造出等容量的割？弱对偶与强对偶各说什么？",
  "feynman_en": "Explain why max flow equals min cut, how no augmenting path yields a matching cut, and the roles of weak/strong duality.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "带宽分配、任务调度、图像分割（图割）都归结为最大流最小割。",
      "scene_en": "Bandwidth allocation, scheduling and graph-cut image segmentation reduce to max-flow/min-cut.",
      "why_zh": "一个定理解决一大类「瓶颈」问题。",
      "why_en": "One theorem solves a whole class of bottleneck problems.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "供应链与交通网的吞吐量分析，找瓶颈环节做扩容决策。",
      "scene_en": "Throughput analysis of supply chains and traffic networks finds bottlenecks for capacity planning.",
      "why_zh": "最小割直接指出该投资在哪条边。",
      "why_en": "The min cut tells you exactly which edge to upgrade.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述流守恒与最大流最小割；3 天后手算一个小网络的最大流；7 天后解释无增广路时的割构造。",
  "review_en": "Restate conservation and max-flow min-cut tomorrow; compute a small network in 3 days; explain the cut construction in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "graph_coloring",
  "title_zh": "图着色",
  "title_en": "Graph Coloring",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "undergrad",
    "grad"
  ],
  "diagram": "set",
  "core_zh": "图着色给每个顶点涂颜色，要求相邻顶点不同色；最少颜色数叫色数 χ(G)。四色定理说平面图的色数不超过 4——一个起源于地图着色、困扰数学界百余年的猜想，最终靠计算机证明。",
  "core_en": "Graph coloring assigns colours so adjacent vertices differ; the fewest colours is χ(G). The Four Color Theorem says planar graphs need at most four — a map-coloring puzzle that haunted mathematics for a century and was finally proved by computer.",
  "pro_zh": "χ(G)≤Δ(G)+1（Δ 为最大度，贪心可证）；完备图 Kₙ 的 χ=n；偶环 χ=2，奇环 χ=3。布鲁克斯定理：连通图若非完全图也非奇环，则 χ≤Δ。四色定理：任意平面图 χ≤4（1976 年 Appel–Haken 用计算机证明）。判定 k-着色对 k≥3 是 NP 完全问题。",
  "pro_en": "χ(G)≤Δ(G)+1 by greedy; χ(Kₙ)=n; even cycles need 2, odd cycles 3. Brooks: connected graphs that aren't complete or odd cycles have χ≤Δ. Four Color Theorem: every planar graph has χ≤4 (Appel–Haken, 1976, computer-assisted). Deciding k-colourability is NP-complete for k≥3.",
  "analogy_zh": "像给地图上的国家涂色：相邻国家颜色不同，省颜料的同时还要好看。地图能抽象成平面图，四色定理说四种颜色永远够用。",
  "analogy_en": "Like colouring countries on a map: neighbours must differ, and you want as few paints as possible. The map is a planar graph; four colours always suffice.",
  "analogyLimit_zh": "类比失效点：地图涂色假设国家连通，现实中的飞地与海外领地会让「相邻」关系更复杂；而且四色定理只保证存在，不给出好看或均衡的涂法，实际设计还要考虑美学。",
  "analogyLimit_en": "The analogy breaks: real maps have enclaves and overseas territories complicating adjacency; and the theorem only guarantees existence, not an aesthetically pleasing colouring.",
  "derivation_zh": "χ≤Δ+1 由贪心：按任意顺序给顶点着色，每个顶点至多避开 Δ 个已用颜色，故 Δ+1 色够用。二分图 χ=2（按部涂色）；奇环需 3 色（2 色无法闭合）。四色定理的证明把平面图归约到有限个「不可约构形」，用计算机逐一验证它们都可约——这是首个大规模计算机辅助证明，曾引发关于证明本质的哲学争论。",
  "derivation_en": "Greedy gives χ≤Δ+1: each vertex avoids at most Δ used colours. Bipartite graphs have χ=2; odd cycles need 3. The Four Color Theorem reduces planar graphs to finitely many unavoidable configurations, each checked by computer — the first major computer-assisted proof, sparking philosophical debate.",
  "examples": [
    {
      "q_zh": "五边形（奇环 C₅）的色数是多少？",
      "q_en": "What is χ(C₅)?",
      "a_zh": "3。2 色交替到第五个顶点会与第一个同色相邻，必须第三色。",
      "a_en": "3 — alternating two colours fails at the closing edge of an odd cycle."
    },
    {
      "q_zh": "完全二分图 K₃,₃ 的色数？",
      "q_en": "What is χ(K₃,₃)?",
      "a_zh": "2。左部同色、右部另一色即可。注意它不是平面图，所以不受四色限制。",
      "a_en": "2 — colour each part. It isn't planar, so the four-colour bound doesn't apply."
    }
  ],
  "boundary_zh": "反例：四色定理只对平面图成立，K₅ 需要 5 色；求一般图的色数是 NP 难，别指望有多项式算法。贪心给出的 Δ+1 色通常不是最优。",
  "boundary_en": "Caveats: four colours apply only to planar graphs; K₅ needs five. General graph colouring is NP-hard; greedy's Δ+1 is usually not optimal.",
  "feynman_zh": "讲清：为什么贪心保证 Δ+1 色？奇环为什么至少要 3 色？四色定理为什么特别——它的证明方式有什么争议？",
  "feynman_en": "Explain the greedy Δ+1 bound, why odd cycles need three colours, and why the Four Color Theorem's computer proof was controversial.",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "寄存器分配、时间表安排、冲突图着色都用图着色模型。",
      "scene_en": "Register allocation, timetabling and conflict graphs all use colouring models.",
      "why_zh": "颜色数就是所需资源数（寄存器、时段、频道）。",
      "why_en": "Colours correspond to resources: registers, time slots, frequencies.",
      "lens": "programming"
    },
    {
      "industry_zh": "设计",
      "industry_en": "Design",
      "scene_zh": "地图着色、排班表、考试安排避免冲突，本质是给冲突图着色。",
      "scene_en": "Map colouring, rostering and exam scheduling avoid conflicts via graph colouring.",
      "why_zh": "把「不冲突」约束变成图结构，就可套用着色算法。",
      "why_en": "Turning 'no conflicts' into a graph lets you apply colouring algorithms.",
      "lens": "design"
    }
  ],
  "review_zh": "1 天后复述色数与四色定理；3 天后给一张小图着色；7 天后解释为什么求最小色数是 NP 难。",
  "review_en": "Restate χ(G) and the four-colour theorem tomorrow; colour a small graph in 3 days; explain NP-hardness in 7 days.",
  "lenses": [
    "programming",
    "design"
  ]
},
{
  "id": "setops",
  "title_zh": "集合运算",
  "title_en": "Set Operations",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "middle",
    "high"
  ],
  "diagram": "venn",
  "core_zh": "集合是“一群明确对象的整体”。基本运算：并（∪，两者皆取）、交（∩，公共部分）、补（ᶜ，不在子集里的）、差（，属于 A 不属于 B）、笛卡儿积（×，所有有序对）。它们是逻辑与数据库的基础语言。",
  "core_en": "A set is a well-defined collection of objects. Basic operations: union (∪, either), intersection (∩, common), complement (ᶜ, not in subset), difference (\\, in A not B), Cartesian product (×, all ordered pairs). They're the base language of logic and databases.",
  "pro_zh": "De Morgan 律： (A∪B)ᶜ=Aᶜ∩Bᶜ，(A∩B)ᶜ=Aᶜ∪Bᶜ。分配律 A∩(B∪C)=(A∩B)∪(A∩C)。|A×B|=|A|·|B|。",
  "pro_en": "De Morgan: (A∪B)ᶜ=Aᶜ∩Bᶜ, (A∩B)ᶜ=Aᶜ∪Bᶜ. Distributivity A∩(B∪C)=(A∩B)∪(A∩C). |A×B|=|A|·|B|.",
  "analogy_zh": "像两堆东西：并=倒一起，交=挑两堆都有的，补=这堆之外世界里的，笛卡儿积=两两配对所有可能的组合。",
  "analogy_en": "Like two piles: union = pour together, intersection = keep what's in both, complement = everything outside this pile, Cartesian = pair up every combination.",
  "analogyLimit_zh": "堆东西类比失效：集合元素“互异、无序、确定”（不能有重复、不能模糊），且补运算依赖“全集”的明确界定，类比易误导。",
  "analogyLimit_en": "The piles analogy breaks: set elements are distinct/unordered/well-defined (no duplicates, no vagueness), and complement needs a clear 'universe'; analogy misleads.",
  "derivation_zh": "由元素归属定义并/交/补；De Morgan 律用“双重否定”与“非（A且B）=非A或非B”直接推出，是布尔代数的基石。",
  "derivation_en": "Define union/intersection/complement by membership; De Morgan follows from 'not (A and B) = not A or not B', the bedrock of Boolean algebra.",
  "examples": [
    {
      "q_zh": "A={1,2}, B={2,3}，A∩B、A∪B、A\\B？",
      "q_en": "A={1,2}, B={2,3}: A∩B, A∪B, A\\B?",
      "a_zh": "{2}、{1,2,3}、{1}。",
      "a_en": "{2}, {1,2,3}, {1}."
    },
    {
      "q_zh": "De Morgan 律说什么？",
      "q_en": "What does De Morgan's law say?",
      "a_zh": "非（并）=交的补；非（交）=并的补。",
      "a_en": "Complement of union = intersection of complements; vice versa."
    }
  ],
  "boundary_zh": "反例：集合元素不重复（{1,1,2}={1,2}）；空集∅是一切集合的子集；注意区分∈（属于）与⊆（包含于）。",
  "boundary_en": "Counterexample: set elements don't repeat ({1,1,2}={1,2}); ∅ ⊆ every set; distinguish ∈ (member) from ⊆ (subset).",
  "feynman_zh": "用自己的话说：并/交/补/笛卡儿积分别在做什么？De Morgan 律为什么好用？",
  "feynman_en": "What do union/intersection/complement/Cartesian do? Why is De Morgan handy?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "SQL 的 JOIN/WHERE、集合类型（Set）都基于集合运算。",
      "scene_en": "SQL JOIN/WHERE and Set types are built on set operations.",
      "why_zh": "去重、交集、差集是数据处理日常。",
      "why_en": "Deduplication, intersection, difference are daily data tasks.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征分箱、用户分群、A/B 受众差集都用到集合。",
      "scene_en": "Feature binning, audience segmentation, A/B diffs use sets.",
      "why_zh": "集合语言让“谁在/不在某群”精确化。",
      "why_en": "Set language makes 'who is/ isn't in a group' precise.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述四种运算；3 天后用 De Morgan 化简；7 天后讲空集与 ∈/⊆ 区分。",
  "review_en": "Re-state the four operations tomorrow; simplify with De Morgan in 3 days; explain ∅ and ∈/⊆ in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "relation",
  "title_zh": "关系与等价关系",
  "title_en": "Relations & Equivalence",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "venn",
  "core_zh": "关系是“元素之间的某种联系”（常写成有序对的集合）。最重要的特殊关系是等价关系：它同时满足自反、对称、传递——能把集合分成互不相交的“等价类”，是分类的数学工具。",
  "core_en": "A relation is a 'connection between elements' (often a set of ordered pairs). The key special case is an equivalence relation: reflexive, symmetric, transitive — it partitions a set into disjoint 'equivalence classes', the math tool for classification.",
  "pro_zh": "等价关系 R：自反（aRa）、对称（aRb⇒bRa）、传递（aRb,bRc⇒aRc）。等价类 [a]={x:aRx}；所有等价类构成商集，互不相交且并成全集。",
  "pro_en": "Equivalence R: reflexive, symmetric, transitive. Class [a]={x:aRx}; all classes form a partition (disjoint, union = whole set).",
  "analogy_zh": "像“同班”关系：每个人和自己同班（自反）、同班相互（对称）、A 与 B 同班且 B 与 C 同班则 A 与 C 同班（传递）——于是全班被分成各班，互不重叠。",
  "analogy_en": "Like 'same class': each with self (reflexive), mutual (symmetric), transitive (A with B and B with C ⇒ A with C) — the school splits into non-overlapping classes.",
  "analogyLimit_zh": "同班类比失效：等价关系是任意满足三公理的联系（如“模 n 同余”），不必是日常关系；“等价类”在数学上严格互斥且穷尽，类比难穷尽。",
  "analogyLimit_en": "The class analogy breaks: an equivalence relation is any link satisfying the three axioms (e.g. congruence mod n), not necessarily everyday; classes are rigorously disjoint and exhaustive.",
  "derivation_zh": "由三公理得：任何元素必在某等价类中，且两等价类要么重合要么不交——故等价类自动构成对全集的划分（商集）。",
  "derivation_en": "The three axioms imply every element lies in exactly one class, and two classes either coincide or are disjoint — so classes automatically partition the set (quotient set).",
  "examples": [
    {
      "q_zh": "“模 3 同余”是等价关系吗？等价类？",
      "q_en": "'Congruence mod 3' an equivalence relation? classes?",
      "a_zh": "是（三公理满足）；分成 [0],[1],[2] 三类（按余数）。",
      "a_en": "Yes; splits into [0],[1],[2] by remainder."
    },
    {
      "q_zh": "“≤”是等价关系吗？",
      "q_en": "Is '≤' an equivalence relation?",
      "a_zh": "否（不对称：1≤2 但 2≰1）。",
      "a_en": "No (not symmetric: 1≤2 but 2≰1)."
    }
  ],
  "boundary_zh": "反例：关系不一定等价（偏序“≤”只自反传递反对称）；等价类必须互斥且穷尽；商集的元素是“类”而非“元素”。",
  "boundary_en": "Counterexample: relations needn't be equivalence (partial order '≤' is reflexive/transitive/antisymmetric); classes are disjoint and exhaustive; the quotient's elements are classes, not individuals.",
  "feynman_zh": "用自己的话说：等价关系的三条公理在防止什么？为什么它能“分类”？",
  "feynman_en": "What do the three equivalence axioms prevent? Why does it 'classify'?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "哈希分桶、等价类去重、编译器中的值等价都基于等价关系。",
      "scene_en": "Hash bucketing, dedup by equivalence, compiler value equivalence use equivalence relations.",
      "why_zh": "把“视为相同”的对象归一类，是高效计算的关键。",
      "why_en": "Grouping 'treated-equal' objects is key to efficient computation.",
      "lens": "programming"
    },
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "聚類、离散化就是把样本划入等价/相似类。",
      "scene_en": "Clustering and discretization assign samples to equivalence/similarity classes.",
      "why_zh": "分类是几乎所有监督/无监督任务的终点。",
      "why_en": "Classification is the endpoint of nearly all ML tasks.",
      "lens": "datascience"
    }
  ],
  "review_zh": "1 天后复述等价三公理；3 天后验证模3同余；7 天后讲“等价类构成划分”。",
  "review_en": "Re-state the three equivalence axioms tomorrow; verify congruence mod 3 in 3 days; explain 'classes form a partition' in 7 days.",
  "lenses": [
    "programming",
    "datascience"
  ]
},
{
  "id": "graph",
  "title_zh": "图",
  "title_en": "Graph",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "图由“点（顶点）和连接点的线（边）”组成，描述事物之间的两两关系。它是社交网络、路网、依赖关系、电路的共同数学模型。",
  "core_en": "A graph consists of points (vertices) joined by lines (edges), modeling pairwise relations among things. It's the shared model of social networks, road maps, dependencies, and circuits.",
  "pro_zh": "G=(V,E)；边可无向或有向、可带权（长度/容量）。度数=关联边数；连通图=任意两点有路径；树是无环连通图。",
  "pro_en": "G=(V,E); edges may be undirected/directed/weighted. Degree = incident edges; connected = path between any two; a tree is a connected acyclic graph.",
  "analogy_zh": "像一张关系网：人是点，朋友/航线/依赖是边；看这张网就能回答“谁和谁连通”“最短怎么走”“哪里是枢纽”。",
  "analogy_en": "Like a relation web: people are vertices, friendships/routes/dependencies are edges; the web answers 'who connects to whom', 'shortest path', 'where's the hub'.",
  "analogyLimit_zh": "关系网类比失效：图是离散数学对象，可带权/有向/多重边，且“连通”“环”有严格定义；类比难表达图的算法复杂度（如 NP 难问题）。",
  "analogyLimit_en": "The web analogy breaks: a graph is discrete with weighted/directed/multi-edges and strict 'connected/cycle' definitions; analogy can't convey algorithmic complexity (e.g. NP-hard problems).",
  "derivation_zh": "由顶点集与边集定义图；握手定理 Σ度数=2|E| 由每条边贡献两个端点得出；连通性/环等性质决定图的类型与可遍历性。",
  "derivation_en": "Define a graph by vertex and edge sets; the handshaking lemma Σdegree=2|E| since each edge contributes two endpoints; connectivity/cycles decide graph type and traversability.",
  "examples": [
    {
      "q_zh": "3 个点两两相连的无向图有几条边？",
      "q_en": "A complete undirected graph on 3 vertices: how many edges?",
      "a_zh": "C(3,2)=3 条。",
      "a_en": "C(3,2)=3 edges."
    },
    {
      "q_zh": "为什么“七桥问题”无解？",
      "q_en": "Why is the Seven Bridges problem unsolvable?",
      "a_zh": "因存在奇数度顶点，不满足一笔画（欧拉路径）条件。",
      "a_en": "Odd-degree vertices violate the Euler-path condition."
    }
  ],
  "boundary_zh": "反例：有向图与无向图不同；自环/重边要明确定义；图的同构（结构相同）难判定，是经典难题。",
  "boundary_en": "Counterexample: directed ≠ undirected; self-loops/multi-edges must be defined; graph isomorphism is a classic hard problem.",
  "feynman_zh": "用自己的话说：图在描述什么？握手定理为什么成立？",
  "feynman_en": "What does a graph describe? Why does the handshaking lemma hold?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "网页链接、依赖解析、推荐系统都用图算法（DFS/BFS/最短路）。",
      "scene_en": "Web links, dependency resolution, recommendations use graph algorithms (DFS/BFS/shortest path).",
      "why_zh": "图是表示“关联”最自然的数据结构。",
      "why_en": "Graphs are the most natural structure for 'connections'.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电网、路网、管网的规划与故障分析都建模成图。",
      "scene_en": "Power grids, road and pipe networks are modeled as graphs for planning/fault analysis.",
      "why_zh": "最短路径、最小生成树直接省成本。",
      "why_en": "Shortest path / MST directly cut costs.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述图的定义；3 天后写握手定理；7 天后讲七桥问题与欧拉路径。",
  "review_en": "Re-state the graph definition tomorrow; write the handshaking lemma in 3 days; explain the Seven Bridges and Euler path in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "tree",
  "title_zh": "树",
  "title_en": "Tree",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "set",
  "core_zh": "树是一种“无环且连通”的图——任意两点间恰有一条路径。它像族谱/目录结构/决策分支：没有回路、最省边却能连通所有点（n 个点的树恰好 n−1 条边）。",
  "core_en": "A tree is a connected graph with no cycles — exactly one path between any two vertices. Like a family tree / directory / decision branch: no loops, and it connects all points with the fewest edges (n vertices ⇒ exactly n−1 edges).",
  "pro_zh": "树的性质（等价）：连通无环；任意两点唯一路径；n 点 n−1 边；加任一边必成环；删任一边必不连通。有根树区分祖先/子孙；二叉树每节点至多两子。",
  "pro_en": "Tree equivalences: connected + acyclic; unique path between any two; n vertices, n−1 edges; adding any edge creates a cycle; removing any edge disconnects. Rooted trees have ancestor/descendant; binary trees have ≤2 children.",
  "analogy_zh": "像一棵真实的树：从根（主干）分叉到叶，没有绕回的圈；每条新枝只增加一条连接，绝不形成环。",
  "analogy_en": "Like a real tree: branches from the trunk to leaves, no looping back; each new branch adds one connection, never a cycle.",
  "analogyLimit_zh": "真实的树类比失效：图的“树”是任意无环连通结构，可任意重新定向，且“有根/二叉”是附加结构；类比难表达森林（多棵树）与生成树概念。",
  "analogyLimit_en": "The real-tree analogy breaks: a graph tree is any acyclic connected structure, reorientable; 'rooted/binary' is extra structure; analogy can't easily show forests or spanning trees.",
  "derivation_zh": "由“连通+无环”出发：若有环则可删一边仍连通，故最少边为 n−1；反之 n−1 边且连通必无环。生成树 = 在原连通图中选 n−1 边保持其连通——是最小连接方案。",
  "derivation_en": "From connected+acyclic: a cycle allows deleting an edge while staying connected, so the minimum is n−1 edges; conversely n−1 edges + connected ⇒ acyclic. A spanning tree = pick n−1 edges keeping connectivity — the minimal connection.",
  "examples": [
    {
      "q_zh": "5 个点的树有几条边？",
      "q_en": "A tree on 5 vertices: how many edges?",
      "a_zh": "5−1=4 条。",
      "a_en": "5−1=4 edges."
    },
    {
      "q_zh": "为什么“生成树”有用？",
      "q_en": "Why is a spanning tree useful?",
      "a_zh": "用最少的边连起所有点，避免环导致的冗余/广播风暴。",
      "a_en": "Connects all points with fewest edges, avoiding cycle redundancy/broadcast storms."
    }
  ],
  "boundary_zh": "反例：森林是若干树的并（可能不连通）；树要求“连通”且“无环”，缺一都不是树；有向树（如家族谱）与无向树不同。",
  "boundary_en": "Counterexample: a forest is several trees (possibly disconnected); a tree needs both 'connected' and 'acyclic'; directed trees (family trees) differ from undirected.",
  "feynman_zh": "用自己的话说：树为什么“恰好 n−1 条边”？生成树在解决什么问题？",
  "feynman_en": "Why does a tree have 'exactly n−1 edges'? What problem does a spanning tree solve?",
  "realWorld": [
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "目录结构、语法树、决策树、最小生成树（网络布线）都用树/森林。",
      "scene_en": "Directory structures, parse trees, decision trees, MST (network wiring) use trees/forests.",
      "why_zh": "树让层级/搜索/最简连接变得自然。",
      "why_en": "Trees make hierarchy/search/minimal-connectivity natural.",
      "lens": "programming"
    },
    {
      "industry_zh": "工程",
      "industry_en": "Engineering",
      "scene_zh": "电网/通信网的“最小生成树”用最少线路连通所有节点。",
      "scene_en": "Power/comms networks use MST to connect all nodes with minimal wire.",
      "why_zh": "避免环网损耗与广播风暴，省成本。",
      "why_en": "Avoids loop loss and broadcast storms, cuts cost.",
      "lens": "engineering"
    }
  ],
  "review_zh": "1 天后复述树的定义与性质；3 天后说明 n−1 边；7 天后讲生成树与最小生成树。",
  "review_en": "Re-state tree definition/properties tomorrow; show n−1 edges in 3 days; explain spanning/MST in 7 days.",
  "lenses": [
    "programming",
    "engineering"
  ]
},
{
  "id": "comb_count",
  "title_zh": "排列组合",
  "title_en": "Permutations & Combinations",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "venn",
  "core_zh": "排列组合是“计数”的两大工具：排列关心顺序（从 n 个取 k 个排，A(n,k)=n!/(n−k)!），组合不关心顺序（C(n,k)=A(n,k)/k!）。它们是概率与算法复杂度的计数基础。",
  "core_en": "Permutations and combinations are the two counting tools: permutations care about order (pick-and-arrange k of n: A(n,k)=n!/(n−k)!), combinations don't (C(n,k)=A(n,k)/k!). They undergird probability and algorithmic complexity.",
  "pro_zh": "排列 A(n,k)=n!/(n−k)!；组合 C(n,k)=n!/[k!(n−k)!]；容斥原理处理“至少/至多”重叠计数。",
  "pro_en": "Permutation A(n,k)=n!/(n−k)!; combination C(n,k)=n!/[k!(n−k)!]; inclusion-exclusion handles overlapping 'at least/at most' counts.",
  "analogy_zh": "像发奖牌：排列是“金/银/铜分给不同人”（顺序重要），组合是“选 3 人进决赛”（谁先谁后无所谓）。",
  "analogy_en": "Like awards: permutation = assign gold/silver/bronze to distinct people (order matters); combination = pick 3 finalists (order irrelevant).",
  "analogyLimit_zh": "奖牌类比失效：排列组合还处理“可重复”“环形”“分组分配”等复杂情形，且容斥要精确扣除重叠，类比覆盖不了。",
  "analogyLimit_en": "The award analogy breaks: permutations/combinations also handle 'with repetition', 'circular', 'group allocation'; inclusion-exclusion must precisely subtract overlaps.",
  "derivation_zh": "排列：第一个位置 n 选、第二个 n−1… 得 n(n−1)…(n−k+1)。组合：排列结果里每组 k 人内部有 k! 种顺序等价，故除以 k!。",
  "derivation_en": "Permutation: n choices for first, n−1 for second … = n(n−1)…(n−k+1). Combination: each k-group was counted k! times in permutations, so divide by k!.",
  "examples": [
    {
      "q_zh": "从 10 人里选 3 人组队（不分序）几种？",
      "q_en": "Choose 3 of 10 (order irrelevant)?",
      "a_zh": "C(10,3)=120。",
      "a_en": "C(10,3)=120."
    },
    {
      "q_zh": "10 人里选 3 人排冠亚季军几种？",
      "q_en": "10 people, pick top 3 in order?",
      "a_zh": "A(10,3)=720。",
      "a_en": "A(10,3)=720."
    }
  ],
  "boundary_zh": "反例：组合不区分顺序但排列区分；可重复选取用“星棒法”而非简单阶乘；容斥避免重复计。",
  "boundary_en": "Counterexample: combinations ignore order, permutations don't; selections with repetition use stars-and-bars, not plain factorials; inclusion-exclusion avoids double-counting.",
  "feynman_zh": "用自己的话说：为什么组合要比排列“除以 k!”？什么时候用容斥？",
  "feynman_en": "Why does combination divide permutation by k!? When do you use inclusion-exclusion?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "特征组合、子集抽样、A/B 分组的方案数都靠组合。",
      "scene_en": "Feature combinations, subset sampling, A/B grouping counts rely on combinations.",
      "why_zh": "计数决定“可能情况有多少”，是概率与搜索空间的基础。",
      "why_en": "Counts tell 'how many possibilities', the base of probability and search space.",
      "lens": "datascience"
    },
    {
      "industry_zh": "金融",
      "industry_en": "Finance",
      "scene_zh": "投资组合选择、风险情景枚举用组合/排列估算规模。",
      "scene_en": "Portfolio selection and scenario enumeration use combinations/permutations to size the space.",
      "why_zh": "估算“有多少种配置”才能定定价与对冲复杂度。",
      "why_en": "Estimating 'how many configurations' sets pricing/hedging complexity.",
      "lens": "finance"
    }
  ],
  "review_zh": "1 天后复述 A(n,k) 与 C(n,k)；3 天后算 C(10,3)；7 天后讲可重复选取的星棒法。",
  "review_en": "Re-state A(n,k) and C(n,k) tomorrow; compute C(10,3) in 3 days; explain stars-and-bars for repetition in 7 days.",
  "lenses": [
    "datascience",
    "finance"
  ]
},
{
  "id": "binom",
  "title_zh": "二项式定理",
  "title_en": "Binomial Theorem",
  "subjectId": "discrete",
  "subject_zh": "离散数学",
  "subject_en": "Discrete",
  "courseId": "set_graph",
  "level": [
    "high",
    "undergrad"
  ],
  "diagram": "venn",
  "core_zh": "二项式定理给出 (a+b)ⁿ 的展开：Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k。系数正是杨辉三角（帕斯卡三角）——第 n 行就是 C(n,0)…C(n,n)。它把“多项式展开”与“组合数”连起来。",
  "core_en": "The binomial theorem expands (a+b)ⁿ = Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k. The coefficients are Pascal's triangle — row n is C(n,0)…C(n,n). It links polynomial expansion with combinations.",
  "pro_zh": "(a+b)ⁿ=Σ_{k=0}ⁿ C(n,k)a^{n−k}b^k；帕斯卡递推 C(n,k)=C(n−1,k−1)+C(n−1,k)；取 a=b=1 得 ΣC(n,k)=2ⁿ。",
  "pro_en": "(a+b)ⁿ=Σ C(n,k)a^{n−k}b^k; Pascal recurrence C(n,k)=C(n−1,k−1)+C(n−1,k); set a=b=1 ⇒ ΣC(n,k)=2ⁿ.",
  "analogy_zh": "像从 n 个括号里每个选 a 或 b，最后得到“选 k 个 b”的所有方式数 = C(n,k)——展开系数就是“选法数”。",
  "analogy_en": "Like from n parentheses each choose a or b; the coefficient of a^{n−k}b^k counts 'choose b in k spots' = C(n,k).",
  "analogyLimit_zh": "括号类比失效：二项式定理对实数指数（牛顿广义二项式）也成立，且有余项；组合解释仅覆盖整数 n，类比有局限。",
  "analogyLimit_en": "The parenthesis analogy breaks: the theorem extends to real exponents (Newton's generalized binomial) with remainder; the combination view only covers integer n.",
  "derivation_zh": "整数 n 时，(a+b)ⁿ 是 n 个 (a+b) 相乘，每项从每个因子选 a 或 b；选 k 个 b 的方式有 C(n,k) 种，故系数为 C(n,k)。帕斯卡递推来自“是否含第 n 个因子”。",
  "derivation_en": "For integer n, (a+b)ⁿ is n copies of (a+b); each term picks a or b from every factor; choosing b in k spots happens C(n,k) ways, hence the coefficient. Pascal's recurrence comes from 'include the n-th factor or not'.",
  "examples": [
    {
      "q_zh": "(a+b)³ 展开？",
      "q_en": "Expand (a+b)³?",
      "a_zh": "a³+3a²b+3ab²+b³（系数1,3,3,1）。",
      "a_en": "a³+3a²b+3ab²+b³ (1,3,3,1)."
    },
    {
      "q_zh": "为什么 Σ_{k=0}ⁿ C(n,k)=2ⁿ？",
      "q_en": "Why Σ C(n,k)=2ⁿ?",
      "a_zh": "a=b=1 代入二项式定理；或“n 个二元选择共 2ⁿ 种”。",
      "a_en": "Set a=b=1; or 'n binary choices = 2ⁿ ways'."
    }
  ],
  "boundary_zh": "反例：n 非整数时不能用组合解释（用广义二项式+余项）；C(n,k)=C(n,n−k) 对称；系数为零当 k>n。",
  "boundary_en": "Counterexample: non-integer n needs the generalized binomial with remainder; C(n,k)=C(n,n−k); coefficient 0 when k>n.",
  "feynman_zh": "用自己的话说：二项式系数为什么是组合数？杨辉三角怎么来的？",
  "feynman_en": "Why is the binomial coefficient a combination count? Where does Pascal's triangle come from?",
  "realWorld": [
    {
      "industry_zh": "数据科学",
      "industry_en": "Data Science",
      "scene_zh": "伯努利分布、二项分布的概率质量函数由二项式系数给出。",
      "scene_en": "Bernoulli/binomial distributions' PMF uses binomial coefficients.",
      "why_zh": "“n 次中 k 次成功”的计数正是 C(n,k)。",
      "why_en": "'k successes in n trials' counts exactly C(n,k).",
      "lens": "datascience"
    },
    {
      "industry_zh": "编程",
      "industry_en": "Programming",
      "scene_zh": "组合算法、动态规划（背包）的状态数常出现二项式系数。",
      "scene_en": "Combinatorial algorithms and DP (knapsack) states often involve binomial coefficients.",
      "why_zh": "它是“选 k 个”的自然计数，处处出现。",
      "why_en": "It's the natural count of 'choose k', appearing everywhere.",
      "lens": "programming"
    }
  ],
  "review_zh": "1 天后复述二项式定理；3 天后用 a=b=1 推 2ⁿ；7 天后讲广义二项式与余项。",
  "review_en": "Re-state the binomial theorem tomorrow; derive 2ⁿ with a=b=1 in 3 days; explain the generalized binomial with remainder in 7 days.",
  "lenses": [
    "datascience",
    "programming"
  ]
}
  );
})();
