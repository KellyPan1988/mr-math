/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */
window.MRMATH_FISHING = {
  "version": 1,
  "note": "钓鱼小游戏 Web 切片真相源。鱼群按 weight 概率出现；每条鱼偶遇一个数学概念（关联 concepts.json 的真实 ID）。延续 GDD §3 三引擎 / §4.5 游戏节拍 review「休息时漫游偶遇旧概念」。零惩罚、不考试、纯惊艳。",
  "config": {
    "bobAmplitude": 14,
    "bobFrequency": 1.1,
    "fishSpeed": 0.55,
    "maxCatchLog": 8
  },
  "fish": [
    {
      "id": "golden",
      "name_zh": "金尾鱼",
      "name_en": "Goldtail",
      "color": "#e0a526",
      "weight": 8,
      "size": 26,
      "conceptId": "function",
      "wonder_zh": "它每次都按同一条曲线游动——给定位置，轨迹唯一。这就是函数：确定性的映射。",
      "wonder_en": "It swims the same curve every time: given a position, the path is unique. That is a function — a deterministic map."
    },
    {
      "id": "sine",
      "name_zh": "摆尾鱼",
      "name_en": "Sinefish",
      "color": "#2f9e8f",
      "weight": 14,
      "size": 22,
      "conceptId": "trig",
      "wonder_zh": "看它的尾巴——上下往复、周而复始。这条起伏的曲线，就是正弦波，三角函数藏在每一次摆动里。",
      "wonder_en": "Watch its tail: up and down, again and again. That rolling curve is a sine wave — trigonometry hides in every sway."
    },
    {
      "id": "bell",
      "name_zh": "钟形鱼",
      "name_en": "Bellfish",
      "color": "#5b7fc7",
      "weight": 18,
      "size": 20,
      "conceptId": "statistics",
      "wonder_zh": "捞一百条，长度大多挤在中间，极长极短的很少——堆起来就是一座钟形曲线。统计学家叫它正态分布。",
      "wonder_en": "Catch a hundred: most cluster in the middle, few are huge or tiny. Stack them up and a bell appears — the normal distribution."
    },
    {
      "id": "lucky",
      "name_zh": "幸运鳞",
      "name_en": "Luckyscale",
      "color": "#c2527d",
      "weight": 12,
      "size": 18,
      "conceptId": "classical_prob",
      "wonder_zh": "每一次抛竿都像抛硬币：结果不确定，但所有可能加起来恰好是 1。概率，就是给「不确定」标上刻度。",
      "wonder_en": "Every cast is like a coin flip: the outcome is uncertain, but all possibilities add to exactly 1. Probability puts a scale on uncertainty."
    },
    {
      "id": "spiral",
      "name_zh": "旋纹鱼",
      "name_en": "Spiralfish",
      "color": "#8a5cc4",
      "weight": 9,
      "size": 24,
      "conceptId": "limit",
      "wonder_zh": "它的鳞片越绕越紧，无限接近中心却永远不撞上——这叫极限：无限靠近，却不等于。",
      "wonder_en": "Its scales coil tighter, approaching the center forever without touching — that is a limit: infinitely close, never equal."
    },
    {
      "id": "matrix",
      "name_zh": "棱光鱼",
      "name_en": "Prismfish",
      "color": "#3d7fa8",
      "weight": 10,
      "size": 23,
      "conceptId": "matrix",
      "wonder_zh": "转动它、拉伸它，鱼群的整幅画都跟着变——矩阵就是这种「一次性变换整片空间」的指令。",
      "wonder_en": "Rotate it, stretch it, and the whole school transforms at once — a matrix is an instruction that transforms an entire space in one move."
    },
    {
      "id": "chaos",
      "name_zh": "星点鱼",
      "name_en": "Starfish",
      "color": "#c96a3f",
      "weight": 6,
      "size": 21,
      "conceptId": "conditional",
      "wonder_zh": "夜里它爱聚在暖流旁——「已知水温，鱼群在哪」就是条件概率：世界给了你线索，你据此更新判断。",
      "wonder_en": "At night it gathers by the warm current. 'Given the temperature, where are the fish?' is conditional probability — the world gives a clue and you update your belief."
    },
    {
      "id": "ripple",
      "name_zh": "涟漪鱼",
      "name_en": "Ripplefish",
      "color": "#4a9d8e",
      "weight": 8,
      "size": 19,
      "conceptId": "wave_equation",
      "wonder_zh": "它一摆尾，水面荡开一圈圈波纹传向远方——波动方程描述的就是这种扰动如何穿过空间传播。",
      "wonder_en": "One flick of its tail sends ripples outward — the wave equation describes how such a disturbance travels through space."
    },
    {
      "id": "rare",
      "name_zh": "隐士鱼",
      "name_en": "Hermitfish",
      "color": "#b0a03a",
      "weight": 3,
      "size": 30,
      "conceptId": "probability",
      "wonder_zh": "传说中最难钓到的一条。稀有不等于神奇——它只是概率分布里那条又细又长的尾巴。",
      "wonder_en": "The rarest catch of all. Rare does not mean magical — it is just the long thin tail of a probability distribution."
    }
  ],
  "ambient_zh": [
    "水面很静，你听见自己的呼吸。",
    "远处星河倒映湖中，鱼群像流动的字母。",
    "不急着钓到什么，只是看浮标轻轻起伏。",
    "有一次偶遇，就够今天了。"
  ],
  "ambient_en": [
    "The water is still. You hear your own breathing.",
    "A galaxy mirrors in the lake; fish drift like moving letters.",
    "No rush to catch anything — just watch the bobber rise and fall.",
    "One encounter is enough for today."
  ]
};
