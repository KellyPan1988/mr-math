# Mr. Math 数学先生 · 空间主页

> 一款让"初中到博士"全人群系统学懂数学、且真正好玩的游戏化学习产品。
> 当前阶段：**内容优先 + 游戏层破冰**（核心内容 + 双语阅读器已成型，钓鱼与逼近两个 Web 切片可玩；情感基调研究待实测）。

[English](README.en.md)

## 目录结构

```
Mr. Math/
├── 游戏设计文档_GDD.md        # 完整设计文档（15 章）
├── 讨论记录与决策日志.md      # 一路讨论与决策固化（含未决问题清单）
├── 情绪轴问卷.md              # 研究工具：6 条双极情绪轴（待实测）
├── 用户访谈提纲.md            # 研究工具：两组半结构访谈（待实测）
├── 竞品情绪审计.md            # 竞品情绪配方矩阵 + 5 条待验证原则（已完成）
├── index.html                 # ★双语内容阅读器（双击即开，手机可用）
├── fishing.html               # ★钓鱼小游戏 Web 切片：休息时偶遇数学（双击即开，Canvas）
├── approach.html              # ★逼近引擎 Web 切片：一条精度轴驱动 3 模式 9 关卡（双击即开，Canvas）
├── add-concept.html           # 免代码加概念工具：表单 → 同时下载 JS + JSON 两份
├── data/                      # ★真相源（唯一需要手工编辑的内容目录）
│   ├── concepts.json          # 212 个概念（双语九步、例题、应用、配图引用）
│   ├── meta.json              # 7 科目域 / 24 课程 / 7 行业透镜 / 17 张双语配图 / 9 游戏节拍等
│   ├── fishing.json           # 钓鱼游戏 9 种鱼 + 数学偶遇卡（概率权重 / 关联概念 ID）
│   ├── approach.json          # 逼近引擎 3 模式 9 关卡（精度轴 / 目标真值 / 双语顿悟文案）
│   ├── seed-ids.json          # 16 个种子概念 ID（决定哪些进 concepts.js）
│   └── user-concepts.json     # 用户自建概念（工具生成）
├── content/                   # 生成物（由 npm run build 产出，勿手改）
│   ├── concepts.js            # 元数据 + 16 种子概念
│   ├── fishing.js             # 钓鱼游戏配置（由 fishing.json 生成）
│   ├── approach.js            # 逼近引擎配置（由 approach.json 生成）
│   ├── courses-*.js           # 24 个课程文件（共 196 概念，一课一文件）
│   └── user-concepts.js       # 用户自建概念（工具生成）
├── scripts/
│   ├── build.js               # JSON → JS 构建，并同步 index.html 脚本区
│   ├── validate.js            # 真相源 / 生成物 / 引用 / 页面脚本一致性校验
│   ├── export-json.js         # 应急回滚：从 JS 反向导出 JSON
│   └── seed-missing-courses.js# 一次性种子脚本（带去重，可重跑）
├── .github/workflows/validate.yml # CI：push / PR 自动跑校验
├── package.json               # 仅脚本配置，零运行时依赖
├── LICENSE                    # 代码许可：MIT
├── LICENSE-CONTENT.md         # 内容许可：CC BY-NC-SA 4.0（非商用）
├── README.en.md               # 英文版说明
├── .gitignore                 # 排除 OneDrive 临时文件、内部记忆与工具缓存
├── 推送到GitHub.bat           # 一键提交并推送到私有仓库（双击运行，含网络重试）
└── slice_derivative.html      # 旧 3D 探针（未来场景原型参考，非当前产品）
```

## 怎么用（现在）

1. 双击 `index.html`（或拖进浏览器），无需服务器、无需构建。
2. 右上角切换 **中文 / English**；可按学段、科目域、课程、行业透镜四维筛选。
3. 左侧选概念 → 右侧九步讲解（内核/专业/类比/推导/例题/边界/费曼/实际应用/间隔复习）+ 互动探索。
4. 点右上角 **🎣 休息** → 进入钓鱼切片：星河湖面抛竿，鱼群按概率出现，浮标正弦摆动，钓到鱼弹出一个数学偶遇卡（关联真实概念，可一键跳回阅读器九步讲解）。不考试、零惩罚、纯惊艳——验证 GDD「休息时偶遇数学」的核心体验。
5. 点右上角 **◈ 逼近** → 进入逼近引擎：一条精度轴驱动 3 种玩法（缩放逼近 / 切片求和 / 切线追踪）、9 个分析域关卡。亲手把精度推高，看着近似值收敛到真值，触发一次顿悟并可跳回阅读器——验证 GDD §4.6「按认知动作设计玩法」的机制族路线。

## 怎么改内容

**你要遵守的一条长期规则：只改 `data/`，永远不要直接改 `content/`。**

- **非技术方式**：双击 `add-concept.html` 填表 → 下载两份文件 → `user-concepts.js` 放进 `content/`，`user-concepts.json` 放进 `data/`，刷新阅读器即可。
- **AI / 手动方式**：改 `data/concepts.json`（或 `meta.json`）→ 在项目根目录运行 `npm run build` → 再跑 `npm run validate`。构建会自动重生成 `content/*.js` 并同步 `index.html` 的脚本列表。
- 加配图 = 在 `data/meta.json` 的 `MRMATH_DIAGRAMS` 加键，再在概念里引用；改文案 = 改对应 `_zh` / `_en` 字段。
- 不要改 `index.html` 的引擎代码，也不要改 `content/` 下任何标着"生成文件"的文件。

## 技术栈与长期约定

- **运行时**：原生 HTML + JavaScript，零依赖、双击即开。数据层挂 `window.MRMATH_*`，旧 3D 探针用 Three.js。
- **真相源**：`data/*.json` 是唯一权威。浏览器读的是构建产物，Godot 将来直接读同一批 JSON——**内容只写一次，两端都不重写**。
- **常用命令**：`npm run build`（JSON→JS）、`npm run validate`（一致性校验）、`npm run export:json`（应急回滚）。
- **CI**：推送到 GitHub 后，`.github/workflows/validate.yml` 会在每次 push / PR 自动跑校验。
- **长期路线**：Godot 4 + GDScript 做游戏层；JSON 桥梁已落地，迁移时不需要重写 212 个概念。

## 关于 GitHub（一键推送）

**✅ 已推送成功（2026-12-21）**：私有仓库 `https://github.com/KellyPan1988/mr-math.git` 已建立，5 个提交、212 个概念全部同步，本地与远程 master 一致。推送后 CI（`.github/workflows/validate.yml`）自动生效。

remote 已指向该仓库。后续推送用 **`推送到GitHub.bat`**，无需 GitHub CLI、无需记命令。

**日常使用：** 双击 `推送到GitHub.bat` 即可——它会自动提交本地改动并推送，带网络自检与 3 次重试。无改动时会安全跳过提交。首次登录的凭证已存入 Windows 凭据管理器，bat 脚本里没有明文 token。

> 公司电脑提示：推送属于对外动作，请先确认公司是否允许个人代码托管。脚本本身不存任何凭证，登录态只在 Windows 凭据管理器里，随时可在「凭据管理器 → Windows 凭据」删除。

## 许可

- **代码**：MIT（见 `LICENSE`）。
- **内容**：概念数据、设计文档与研究材料采用 CC BY-NC-SA 4.0，仅限非商业使用；商业用途需另行取得书面授权（见 `LICENSE-CONTENT.md`）。
- **第三方素材**：OpenStax、GeoGebra、Penrose 等遵循各自原始许可，CC BY-NC 类不得用于 B2B 场景。

## 当前进度与下一步（2026-12-28 更新）

- **已落地**：双语阅读器（四维筛选）、**212 个概念**（ID 无重复；16 种子 + 196 课程扩展）、7 科目域 / 24 课程全覆盖 / 7 行业透镜 / 17 张双语配图（34 个 SVG 变体）/ 6 类互动组件、免代码加概念工具、JSON 真相源与构建链、Git 版本管理 + GitHub 私有仓库（已推送同步，CI 生效）。
- **游戏机制族（GDD §4.6）**：按认知动作分 7 族，三层覆盖（L1 引擎 → L2 参数复用 → L3 偶遇卡）。已落地两个 L1 引擎：
  - `fishing.html` 抽样引擎（概率鱼群 + 正弦浮标 + 9 偶遇卡），真相源 `data/fishing.json`。
  - `approach.html` 逼近引擎（一条精度轴 + 缩放逼近/切片求和/切线追踪 3 模式 9 关卡，关联分析域真实概念、实时数值与误差读数、达标弹出顿悟卡、双语图鉴与跳回阅读器），真相源 `data/approach.json`。
- **三页闭环**：阅读器 ↔ 钓鱼 ↔ 逼近 互相可达；游戏顿悟卡均可一键定位到阅读器九步讲解。
- **前几轮补齐**：数论 6→16、离散 7→17、逻辑 2→12（+30）；四门空白课程高等代数 / 常微分 / 偏微分 / 金融数学各补 7 个（+28）。24 门课程不再有空白。
- **已定方向**：双语、内容优先、受众初中→博士、游戏层与内容层解耦、行业透镜、变现红线、Godot + Web 切片；落盘位置留在当前 OneDrive 目录。
- **研究中**：情感基调——竞品审计已完成，尚未找真实用户实测，GDD §15 未定稿。
- **未启动**：行业透镜映射表细化、扩域评估、3D 场景与 Godot 迁移。

---
*作者/负责人：Kelly。文件位于 OneDrive 同步目录（2026-12-16 拍板保留）。*
