/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
window.MRMATH_APPROACH = {
  "version": 1,
  "note": "逼近引擎 Web 切片真相源（GDD §4.6 认知动作族：逼近·累积 → 分析域）。一个「精度轴」驱动三种玩法：缩放逼近 / 切片求和 / 切线追踪。用户亲手把精度推高，看着近似值收敛到真值，触发一次顿悟。零惩罚、不考试、纯惊艳。Godot 将来直接读同一份 JSON。",
  "config": {
    "minPrecision": 0,
    "maxPrecision": 100,
    "revealAt": 88,
    "maxN": 1024,
    "minH": 0.001
  },
  "modes": [
    {
      "id": "zoom",
      "name_zh": "缩放逼近",
      "name_en": "Zooming in",
      "desc_zh": "把镜头不断推近，看它究竟去往哪里",
      "desc_en": "Push the lens closer and see where it heads"
    },
    {
      "id": "slice",
      "name_zh": "切片求和",
      "name_en": "Slicing up",
      "desc_zh": "把整体切得越来越薄，看碎片如何收拢",
      "desc_en": "Slice thinner and watch the pieces converge"
    },
    {
      "id": "tangent",
      "name_zh": "切线追踪",
      "name_en": "Chasing the tangent",
      "desc_zh": "把两点拉近，看割线定格成切线",
      "desc_en": "Pull two points together until the secant becomes a tangent"
    }
  ],
  "challenges": [
    {
      "id": "zeno",
      "mode": "zoom",
      "kind": "zeno",
      "conceptId": "limit",
      "title_zh": "一半，再一半",
      "title_en": "Half, then half again",
      "formula": "Sₙ = 1/2 + 1/4 + … + 1/2ⁿ → 1",
      "target": 1,
      "targetLabel": "1",
      "color": "#e0a526",
      "hint_zh": "拖动精度，看剩下的那一小段",
      "hint_en": "Drag precision and watch what remains",
      "wonder_zh": "每次都只剩一半没走完。n 越大，剩余越接近 0，却永远不是 0——极限不是「到达」，是「无限靠近」。",
      "wonder_en": "Each step leaves half behind. The remainder nears zero but never is zero — a limit is not arrival, it is endless approach."
    },
    {
      "id": "inv_n",
      "mode": "zoom",
      "kind": "inv_n",
      "conceptId": "seq_limit",
      "title_zh": "趋近于零",
      "title_en": "Approaching zero",
      "formula": "aₙ = 1/n → 0",
      "target": 0,
      "targetLabel": "0",
      "color": "#5b7fc7",
      "hint_zh": "精度越高，点离 0 越近，却始终不重合",
      "hint_en": "Higher precision brings it nearer to 0, never onto it",
      "wonder_zh": "1/n 永远不会等于 0，但它和 0 的距离可以小到任何你想要的程度。数列极限说的不是终点，而是一种无可阻挡的趋势。",
      "wonder_en": "1/n never equals 0, yet its distance from 0 can become smaller than anything you name. A sequence limit is not a destination — it is an unstoppable tendency."
    },
    {
      "id": "sinc",
      "mode": "zoom",
      "kind": "sinc",
      "conceptId": "func_limit",
      "title_zh": "0/0 里的那个 1",
      "title_en": "The 1 hidden in 0/0",
      "formula": "lim(x→0) sin(x)/x = 1",
      "target": 1,
      "targetLabel": "1",
      "color": "#2f9e8f",
      "hint_zh": "把 x 推向 0，看曲线指向哪个高度",
      "hint_en": "Push x toward 0 and see which height the curve aims for",
      "wonder_zh": "直接代入是 0/0，什么也没说；可只要把镜头推近，曲线稳稳地指向 1。函数极限问的不是「在这一点是多少」，而是「靠近时去往哪里」。",
      "wonder_en": "Substituting gives 0/0, which says nothing; zoom in and the curve steadily aims at 1. A function limit asks not 'what is it here' but 'where is it heading'."
    },
    {
      "id": "parabola",
      "mode": "slice",
      "kind": "parabola",
      "conceptId": "integral_def",
      "title_zh": "把面积切薄",
      "title_en": "Slicing the area thin",
      "formula": "∫₀¹ x² dx = 1/3",
      "target": 0.3333333333,
      "targetLabel": "1/3",
      "color": "#c2527d",
      "hint_zh": "矩形越窄，锯齿越少，面积慢慢收拢",
      "hint_en": "Narrower rectangles, fewer gaps, area converges",
      "wonder_zh": "把曲线下的面积切成越来越薄的矩形，误差一点点被磨掉。当切片无限薄，所有矩形的和恰好收拢到 1/3——积分就是「无限多次微小相加」。",
      "wonder_en": "Cut the area under the curve into ever thinner rectangles and the error wears away. Infinitely thin slices sum to exactly 1/3 — integration is infinitely many tiny additions."
    },
    {
      "id": "sine_area",
      "mode": "slice",
      "kind": "sine_area",
      "conceptId": "integral",
      "title_zh": "正弦拱下的面积",
      "title_en": "Area under one sine arch",
      "formula": "∫₀^π sin(x) dx = 2",
      "target": 2,
      "targetLabel": "2",
      "color": "#8a5cc4",
      "hint_zh": "一条纯弯曲的拱，面积却收敛到一个整数",
      "hint_en": "A purely curved arch converges to a whole number",
      "wonder_zh": "正弦拱下那块看起来没有直线的面积，居然正好是 2。切片不需要你算得出每一片，只需要你愿意把它们切得足够薄。",
      "wonder_en": "The area under one sine arch, with no straight edges at all, is exactly 2. Slicing does not require solving each piece — only the willingness to cut thin enough."
    },
    {
      "id": "ftc",
      "mode": "slice",
      "kind": "ftc",
      "conceptId": "ftc",
      "title_zh": "面积的斜率",
      "title_en": "The slope of accumulated area",
      "formula": "S(x)=∫₀ˣ t² dt，S′(x)=x²",
      "target": 1,
      "targetLabel": "f(1) = 1",
      "color": "#c96a3f",
      "hint_zh": "薄条的高度，与累积曲线的斜率，始终相等",
      "hint_en": "The thin strip's height always equals the accumulated curve's slope",
      "wonder_zh": "看那条累积面积的曲线：它在 x=1 处的切线斜率，恰好等于此刻正在被加进去的高度 f(1)=1。「面积的变化率 = 曲线高度」——微分与积分，原来是同一个动作的两面。",
      "wonder_en": "The accumulated-area curve has slope exactly equal to the height being added, f(1)=1. The rate of area growth equals the curve's height — differentiation and integration are two faces of one act."
    },
    {
      "id": "secant",
      "mode": "tangent",
      "kind": "secant",
      "conceptId": "derivative",
      "title_zh": "割线变成切线",
      "title_en": "Secant becomes tangent",
      "formula": "f(x)=x²，x=1：(f(1+h)−f(1))/h → 2",
      "target": 2,
      "targetLabel": "2",
      "color": "#3d7fa8",
      "hint_zh": "把第二个点拉近，看割线缓缓旋转",
      "hint_en": "Pull the second point closer and watch the secant turn",
      "wonder_zh": "两点之间是一条割线；把第二点一点点拉近，割线旋转、定格成切线。导数不是「瞬时速度的神秘公式」，就是割线在极限位置的方向。",
      "wonder_en": "Two points make a secant; bring the second closer and it turns and settles into a tangent. A derivative is no mystery — it is the direction of the secant at its limit."
    },
    {
      "id": "sine_slope",
      "mode": "tangent",
      "kind": "sine_slope",
      "conceptId": "derivative_calc",
      "title_zh": "山顶是平的",
      "title_en": "The summit is flat",
      "formula": "f(x)=sin x，x=π/2 处斜率 → 0",
      "target": 0,
      "targetLabel": "0",
      "color": "#b0a03a",
      "hint_zh": "推近峰顶，割线越来越水平",
      "hint_en": "Zoom into the peak; the secant levels out",
      "wonder_zh": "山顶的切线是平的，所以 sin x 在 π/2 的斜率是 0。不必死背求导公式——只要把镜头推到足够近，任何光滑曲线看起来都像一条直线。",
      "wonder_en": "The tangent at the summit is flat, so sin x has slope 0 at π/2. You need not memorize rules — zoom close enough and every smooth curve looks like a straight line."
    },
    {
      "id": "mvt",
      "mode": "tangent",
      "kind": "mvt",
      "conceptId": "mean_value",
      "title_zh": "总有一处平行",
      "title_en": "Somewhere, a parallel",
      "formula": "f(x)=x² 于 [0,2]：割线斜率 2 = f′(1)",
      "target": 2,
      "targetLabel": "2",
      "color": "#4a9d8e",
      "hint_zh": "移动切线，找到与割线平行的那一刻",
      "hint_en": "Slide the tangent until it runs parallel to the secant",
      "wonder_zh": "两端连成的割线斜率是 2，曲线上一定找得到一点，它的切线与割线平行。中值定理保证：平均变化率，总会在某一刻变成真实变化率。",
      "wonder_en": "The secant across [0,2] has slope 2, and somewhere on the curve a tangent runs parallel to it. The mean value theorem guarantees: an average rate of change is always realized at some instant."
    }
  ],
  "ambient_zh": [
    "不用算，先看它慢慢靠近哪里。",
    "把精度再推高一点，误差就再小一点。",
    "无限不是很大，是「一直还不停止」。",
    "那个瞬间到了——原来它一直指向这里。"
  ],
  "ambient_en": [
    "No calculation needed — just watch where it drifts.",
    "Push precision a little further; the error shrinks a little more.",
    "Infinity is not huge, it is 'still not stopping'.",
    "There it is — it was pointing here all along."
  ]
};
