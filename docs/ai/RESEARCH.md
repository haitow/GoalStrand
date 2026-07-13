# GoalStrand Frontend Research

## 0. 结论摘要

这轮调研的结论不是“选一个现成仓库照着做”，而是把近一年内的高星样本拆成能力切片，再收敛成 GoalStrand 自己的一套单一前端规则系统。

本文件中的 `吸收为主规则来源` 只表示：

- 该仓库的某些能力切片是 GoalStrand 规则系统的主要启发来源
- 不表示整体继承该仓库
- 不表示该仓库可以与 GoalStrand 并列共治

最终被归为 `吸收为主规则来源` 的 recent repos 是：

- `paperclipai/paperclip`: 主要吸收其运行时壳层秩序、任务/详情层次和 token 纪律。
- `santifer/career-ops`: 主要吸收其多视图信息架构和多阶段流转跟踪结构。
- `pbakaus/impeccable`: 主要吸收其反 slop、否定性规则和视觉 QA 方法。
- `google-labs-code/design.md`: 主要吸收其设计契约写法与 token + prose 双层规则结构。
- `a2ui-project/a2ui`: 主要吸收其 shell / renderer / surface / catalog 的稳定抽象边界。

被归为 `局部吸收` 的 recent repos 是：

- `cft0808/edict`
- `nexu-io/open-design`
- `alchaincyf/huashu-design`
- `koala73/worldmonitor`

被归为 `只借鉴` 的 recent repos 是：

- `Leonxlnx/taste-skill`
- `VoltAgent/awesome-design-md`
- `zarazhangrui/frontend-slides`
- `firecrawl/open-lovable`
- `MadsLorentzen/ai-job-search`

明确排除的 recent repos：

- `nextlevelbuilder/ui-ux-pro-max-skill`
- `iOfficeAI/AionUi`

被归为 `仅放实现层参考` 的 recent repo 是：

- `vercel-labs/json-render`

older high-star selective references 只用于局部实现能力，不允许进入 GoalStrand 的审美母体，且本轮统一按 `stars >= 10k` 处理：

- `radix-ui/primitives`
- `motiondivision/motion`
- `clauderic/dnd-kit`
- `airbnb/visx`
- `shadcn-ui/ui`

## 1. 研究方法

本次研究严格按你的执行指令推进：

- 先核验固定种子池，不跳过。
- 只把 `created_at` 落在 `2025-07-13` 到 `2026-07-13` 且 `stars >= 10k` 的仓库作为主研究样本候选。
- 不用 release、最近活跃、最近更新替代创建时间。
- 每个候选仓库都看四层证据：metadata、README、仓库结构、界面证据或设计文档证据。
- 对每个仓库都输出同一套判断问题：
  - 它对 GoalStrand 有什么用。
  - 它更适合落在规则层、实现层还是灵感层。
  - 该吸收什么。
  - 必须拒绝什么。
  - 它会不会污染 GoalStrand 的独立身份。
- older references 只按“局部能力吸收”处理，禁止整体继承。

## 2. 时间与筛选口径

- 基准日：`2026-07-13`
- 近一年定义：`2025-07-13` 到 `2026-07-13`，含边界
- 主研究样本：必须满足 `created_at` 在上述区间内，且 `stars >= 10k`
- older references：必须早于 `2025-07-13` 创建，且 `stars >= 10k`

## 3. 来源边界

正式结论的来源边界如下：

- 正式结论：全部来自 GitHub MCP
- 使用内容：repo metadata、README、根目录结构、关键目录、关键文档、截图目录、界面演示资产路径
- web：没有任何 web 页面被纳入正式判断依据。中途有过探索性尝试，但没有形成有效证据，因此最终丢弃。
- 本轮正式归类统一以 GitHub MCP 核验值为准；如存在初始参考值，最终判断仍以核验值为准。
- 本轮唯一需要特别澄清的路径问题是：`google-labs-code/design.md` 确认为真实仓库名，而不是仓库内单个文件路径。

这意味着本文档里的正式归类、吸收与拒绝判断，全部可以追溯到 GitHub 仓库本身。

## 3.1 判定术语说明

- `吸收为主规则来源`：该仓库的某些能力切片是 GoalStrand 规则系统的主要启发来源，但仓库整体不被继承。
- `局部吸收`：该仓库只贡献局部方法或证据，不进入 GoalStrand 的主规则骨架。
- `只借鉴`：该仓库可提供灵感或反向边界，但不足以沉淀成正式规则。
- `排除`：该仓库会明显拉偏 GoalStrand 身份，或对本轮目标帮助很低。
- `仅放实现层参考`：该仓库只提供底层实现能力，不提供 GoalStrand 的视觉、动态或产品语言。

## 4. 固定种子池逐仓结论

### 4.1 `pbakaus/impeccable`

- 核验值：
  - `created_at`: `2025-11-16T01:52:04Z`
  - `stars`: `46,184`
- 仓库类型：设计/skill + 前端 QA 规则仓库
- 结论：`吸收为主规则来源`
- 吸收部分：
  - 强否定性规则写法。它对“哪些东西不能长成默认 AI SaaS 味”表达得非常直接。
  - “先有 kit，再有页面”的纪律。
  - 视觉 QA 和反 slop 检查意识。
  - 对嵌套卡片、无因果装饰、套路化字体/配色的强排斥。
- 拒绝部分：
  - 它自己的强品牌化视觉身份不能迁移到 GoalStrand。
  - 不能把其完整 DESIGN.md 当成 GoalStrand 的审美母体。
- 归属层：
  - 规则层主来源：反模式与 QA 纪律
  - 实现层参考：校验与检查思路

### 4.2 `Leonxlnx/taste-skill`

- 核验值：
  - `created_at`: `2026-02-19T21:44:05Z`
  - `stars`: `62,764`
- 仓库类型：设计/skill
- 结论：`只借鉴`
- 吸收部分：
  - 用“设计方差 / 动效强度 / 视觉密度”这种拨杆式思考去约束输出。
  - 明确要求 agent 在动手前先做审美预检。
- 拒绝部分：
  - 它本质上是高可变的 style engine，不适合成为单一产品长期身份源。
  - 容易把 GoalStrand 拉成“可变风格拼盘”。
- 归属层：
  - 灵感层

### 4.3 `nextlevelbuilder/ui-ux-pro-max-skill`

- 核验值：
  - `created_at`: `2025-11-30T11:36:31Z`
  - `stars`: `104,992`
- 仓库类型：设计/skill
- 结论：`排除`
- 排除原因：
  - 风格分类、字体对、配色盘过多，像一个“大型风格超市”。
  - 对独立产品身份的帮助很小，对风格漂移的风险很大。
  - 更像大而全的提示词资源，不像适合 GoalStrand 的单一规则来源。

### 4.4 `google-labs-code/design.md`

- 核验值：
  - `created_at`: `2026-04-10T17:54:59Z`
  - `stars`: `25,809`
- 特殊说明：
  - 该种子项不是“仓库里的某个 design.md 文件”，而是一个真实存在的仓库名。
  - 关键文档 `docs/spec.md` 真实存在。
- 仓库类型：设计契约/spec
- 结论：`吸收为主规则来源`
- 吸收部分：
  - 设计规则文档要同时写 token 级事实和 prose 级判断。
  - section 有顺序，未知内容有边界，不允许散乱堆砌。
  - 适合 GoalStrand 后续持续演化为“可被工程消费的规则文档”。
- 拒绝部分：
  - 它不提供视觉身份，不应被误用为审美来源。
- 归属层：
  - 规则层主来源：设计契约骨架
  - 实现层参考：规则文档结构

### 4.5 `VoltAgent/awesome-design-md`

- 核验值：
  - `created_at`: `2026-03-31T16:37:01Z`
  - `stars`: `101,480`
- 仓库类型：设计文档索引库
- 结论：`只借鉴`
- 吸收部分：
  - 可作为对比样本池，帮助判断哪些外部产品更接近 GoalStrand 的方向边界。
- 拒绝部分：
  - 不能把它当成“多品牌并行共治”的合法入口。
  - 其中任意品牌都不能直接上升为 GoalStrand 规则层。
- 归属层：
  - 灵感层

### 4.6 `nexu-io/open-design`

- 核验值：
  - `created_at`: `2026-04-28T04:25:20Z`
  - `stars`: `77,727`
- 仓库类型：设计工具 / 本地优先设计运行时
- 结论：`局部吸收`
- 吸收部分：
  - `design-systems/` 的可移植封装形态：`manifest.json + DESIGN.md + tokens.css + preview + source`
  - 预览资产、源文件、token、约束文档分层存放的思路
  - local-first 设计产物链路
- 拒绝部分：
  - 多风格生成平台身份
  - “什么都能生成”的宽泛设计工具气质
- 归属层：
  - 实现层与系统层

### 4.7 `zarazhangrui/frontend-slides`

- 核验值：
  - `created_at`: `2026-01-28T00:42:34Z`
  - `stars`: `25,449`
- 仓库类型：设计/preview-first 演示仓库
- 结论：`只借鉴`
- 吸收部分：
  - preview-first 验证流程
  - “动效先问意图，再决定手法”的表述方式
- 拒绝部分：
  - 幻灯片式节奏不能直接迁移为日常产品运行时节奏
- 归属层：
  - 灵感层

### 4.8 `alchaincyf/huashu-design`

- 核验值：
  - `created_at`: `2026-04-19T14:42:06Z`
  - `stars`: `21,349`
- 仓库类型：设计/skill
- 结论：`局部吸收`
- 吸收部分：
  - asset-first、事实核验优先、不要用假内容硬撑视觉。
  - 一次给出多个方向，再收敛，而不是一稿定终局。
  - honest placeholder 规则。
- 拒绝部分：
  - 其原型/展示导向不能替代 GoalStrand 的产品运行时规律。
- 归属层：
  - 过程层与灵感层

### 4.9 `vercel-labs/json-render`

- 核验值：
  - `created_at`: `2026-01-14T17:22:39Z`
  - `stars`: `15,683`
- 仓库类型：structured / generative UI runtime
- 结论：`仅放实现层参考`
- 吸收部分：
  - renderer registry、schema、action、state expression 的组织方式
  - “同一语义，不同渲染壳”这件事的工程可行性
- 拒绝部分：
  - 不从它推导 GoalStrand 的视觉语言
  - 不把 AI 生成式 UI 话语当成 GoalStrand 产品话语

### 4.10 `a2ui-project/a2ui`

- 核验值：
  - `created_at`: `2025-09-24T23:14:02Z`
  - `stars`: `15,725`
- 仓库类型：structured UI / renderer architecture
- 结论：`吸收为主规则来源`
- 吸收部分：
  - `processor / surface / catalog` 的边界非常适合 GoalStrand 未来的 shell / renderer / module 分层。
  - schema 与实现分离。
  - 多 surface 之间的一致性和 visual parity testing 思路。
- 拒绝部分：
  - 它不是视觉来源。
  - 不能把其抽象词汇整套照搬成 GoalStrand 的对外语言。
- 归属层：
  - 规则层主来源：组件抽象边界
  - 实现层参考：renderer 体系

### 4.11 `iOfficeAI/AionUi`

- 核验值：
  - `created_at`: `2025-08-07T10:29:51Z`
  - `stars`: `29,958`
- 仓库类型：多助手 cowork 桌面工作台
- 结论：`排除`
- 排除原因：
  - 功能面过宽，助手工作台味过重。
  - 容易把 GoalStrand 拉向多面板办公桌面工具，而不是个人推进系统。
  - 信息噪音和工作台气质都偏离你的边界。

## 5. 扩展样本逐仓结论

### 5.1 `paperclipai/paperclip`

- 核验值：
  - `created_at`: `2026-03-02T15:01:51Z`
  - `stars`: `73,517`
- 类型：运行时前端相关仓库
- 结论：`吸收为主规则来源`
- 价值：
  - 是真实运行时界面，不是纯文档仓库。
  - 自带截图目录、Storybook、`DESIGN.md`，可交叉验证。
- 吸收部分：
  - 任务/详情/状态分层的壳层逻辑
  - “密度来自信息，不来自视觉噪音”
  - 单一 token 源和设计约束写法
  - 控制台类产品如何保持专业感而不靠重边框/重卡片
- 拒绝部分：
  - 工单/预算/审批/组织图的企业操作台身份
  - 过强的“管理别人”语境
- 归属层：
  - 规则层主来源

### 5.2 `santifer/career-ops`

- 核验值：
  - `created_at`: `2026-04-04T18:21:18Z`
  - `stars`: `59,815`
- 类型：运行时前端相关仓库
- 结论：`吸收为主规则来源`
- 价值：
  - 与多阶段个人流程、状态流转、阶段推进这类真实使用场景高度贴近。
  - 仓库同时有 CLI、TUI、web alpha，能观察其多视图组织方式。
- 吸收部分：
  - pipeline / today / analytics / config 的信息架构分裂方式
  - 同一数据支持多种 view，但不复制业务语义
  - “本地优先 view over the same files”的展示层/数据层解耦思路
- 拒绝部分：
  - web alpha 还偏表格与 tracker 视角，不能直接成为 GoalStrand 首页母版
  - CV/求职工具链细节不应进入 GoalStrand 主规则
- 归属层：
  - 规则层主来源

### 5.3 `cft0808/edict`

- 核验值：
  - `created_at`: `2026-02-23T14:35:04Z`
  - `stars`: `16,191`
- 类型：运行时前端相关仓库
- 结论：`局部吸收`
- 吸收部分：
  - dashboard 面板广度与 detail 面板的衔接
  - ceremony 作为有限场景强化层的思路
  - kanban / task detail / opening ceremony 在同一系统中的节奏差异
- 拒绝部分：
  - 帝国主题、深色仪式化外壳、角色扮演式命名
  - 任何会把 GoalStrand 变成“设定型产品”的主题包裹
- 归属层：
  - 规则层的局部能力

### 5.4 `koala73/worldmonitor`

- 核验值：
  - `created_at`: `2026-01-08T17:26:06Z`
  - `stars`: `61,795`
- 类型：运行时前端相关仓库
- 结论：`局部吸收`
- 吸收部分：
  - 真正复杂 dashboard 运行时的 panel shell 组织能力
  - 多 variant 共用一套 codebase 的壳层稳定性
  - perf 文档里关于 panel deferral、prehydration shell、composited animation 的工程意识
- 拒绝部分：
  - 高密度 war-room 观感
  - Palantir 式态势感知语气
  - 过多同时竞争注意力的视觉单元
- 归属层：
  - 局部吸收 + 反向边界样本

### 5.5 `firecrawl/open-lovable`

- 核验值：
  - `created_at`: `2025-08-08T13:04:02Z`
  - `stars`: `27,392`
- 类型：灵感/原型/生成式前端仓库
- 结论：`只借鉴`
- 吸收部分：
  - 组件、颜色、config、app 分层的最小原型形态
  - 作为 prototype-first 参考存在价值
- 拒绝部分：
  - 网站克隆和通用 SaaS 复刻逻辑
  - 生成式页面复用的“模板感”
- 归属层：
  - 灵感层

### 5.6 `MadsLorentzen/ai-job-search`

- 核验值：
  - `created_at`: `2026-03-18T14:33:04Z`
  - `stars`: `21,665`
- 类型：场景/流程型仓库
- 结论：`只借鉴`
- 吸收部分：
  - 多阶段个人流程与准备链路的真实业务切片
  - 对阶段漏斗与状态推进的真实信息组织
- 拒绝部分：
  - 它几乎不是一个视觉/运行时前端仓库
- 归属层：
  - 业务场景灵感层

## 6. older high-star selective references

这些项目都不满足“近一年创建”，所以绝不允许上升为 GoalStrand 的主规则来源。  
按本轮最终统一口径，它们只允许按“局部能力吸收”处理，并在正式分类中统一落到 `仅放实现层参考`。

### 6.1 `radix-ui/primitives`

- 核验值：
  - `created_at`: `2020-06-19T13:23:22Z`
  - `stars`: `19,061`
- 贡献：
  - accessibility-first primitives
  - 可组合的交互基础层
- 吸收部分：
  - dialog、popover、accordion、tabs、menu 这类状态与焦点管理
- 拒绝部分：
  - 不从它推导视觉风格
- 归属层：
  - 实现层参考

### 6.2 `motiondivision/motion`

- 核验值：
  - `created_at`: `2018-11-16T09:48:38Z`
  - `stars`: `32,780`
- 贡献：
  - spring、layout、presence、gesture 这类高质量动效基础能力
- 吸收部分：
  - 有因果的状态变化与 layout transition 能力
- 拒绝部分：
  - 官网示例式炫技动效不能变成 GoalStrand 默认动效
- 归属层：
  - 实现层参考

### 6.3 `clauderic/dnd-kit`

- 核验值：
  - `created_at`: `2020-11-26T00:46:52Z`
  - `stars`: `17,393`
- 贡献：
  - 排序、拖拽、键盘传感器、collision 系统
- 吸收部分：
  - 首页模板内的受控重排、配置面板排序
- 拒绝部分：
  - 不把高自由拖拽工作台当成首页默认形态
- 归属层：
  - 实现层参考

### 6.4 `airbnb/visx`

- 核验值：
  - `created_at`: `2017-03-15T16:25:41Z`
  - `stars`: `20,940`
- 贡献：
  - 低层图表 primitives，适合自建图表壳层
- 吸收部分：
  - “图表库不必自带品牌味，应该由产品自己包壳”这一思路
- 拒绝部分：
  - 不把底层 dataviz 库误认成视觉来源
- 归属层：
  - 实现层参考

### 6.5 `shadcn-ui/ui`

- 核验值：
  - `created_at`: `2023-01-04T12:43:27Z`
  - `stars`: `118,980`
- 贡献：
  - code ownership、组件拷贝持有、按需定制
- 吸收部分：
  - “拿到代码自己持有”而不是强依赖黑盒组件库
- 拒绝部分：
  - 默认 SaaS 审美
  - 卡片墙、按钮、输入框的既定气质
  - 把它当成 GoalStrand 风格母体
- 归属层：
  - 实现层参考

## 7. 最终四类整理

### 7.1 运行时前端相关仓库

- `paperclipai/paperclip` -> `吸收为主规则来源`
- `santifer/career-ops` -> `吸收为主规则来源`
- `a2ui-project/a2ui` -> `吸收为主规则来源`
- `vercel-labs/json-render` -> `仅放实现层参考`
- `cft0808/edict` -> `局部吸收`
- `koala73/worldmonitor` -> `局部吸收`
- `iOfficeAI/AionUi` -> `排除`

### 7.2 设计 / skill 类仓库

- `pbakaus/impeccable` -> `吸收为主规则来源`
- `Leonxlnx/taste-skill` -> `只借鉴`
- `nextlevelbuilder/ui-ux-pro-max-skill` -> `排除`
- `google-labs-code/design.md` -> `吸收为主规则来源`
- `VoltAgent/awesome-design-md` -> `只借鉴`
- `nexu-io/open-design` -> `局部吸收`
- `zarazhangrui/frontend-slides` -> `只借鉴`
- `alchaincyf/huashu-design` -> `局部吸收`

### 7.3 灵感 / 原型 / showcase 类仓库

- `firecrawl/open-lovable` -> `只借鉴`
- `MadsLorentzen/ai-job-search` -> `只借鉴`

### 7.4 older high-star selective references

- `radix-ui/primitives` -> `仅放实现层参考`
- `motiondivision/motion` -> `仅放实现层参考`
- `clauderic/dnd-kit` -> `仅放实现层参考`
- `airbnb/visx` -> `仅放实现层参考`
- `shadcn-ui/ui` -> `仅放实现层参考`

这五个 older references 都只允许按“吸收部分 / 拒绝部分”处理，不进入主规则来源。

## 8. 最终吸收矩阵

### 主规则来源

以下条目均只表示“能力切片级主启发来源”，不表示整体继承：

- `paperclipai/paperclip`
- `santifer/career-ops`
- `pbakaus/impeccable`
- `google-labs-code/design.md`
- `a2ui-project/a2ui`

### 局部吸收

- `cft0808/edict`
- `nexu-io/open-design`
- `alchaincyf/huashu-design`
- `koala73/worldmonitor`

### 只借鉴

- `Leonxlnx/taste-skill`
- `VoltAgent/awesome-design-md`
- `zarazhangrui/frontend-slides`
- `firecrawl/open-lovable`
- `MadsLorentzen/ai-job-search`

### 排除

- `nextlevelbuilder/ui-ux-pro-max-skill`
- `iOfficeAI/AionUi`

### 仅放实现层参考

- `vercel-labs/json-render`
- `radix-ui/primitives`
- `motiondivision/motion`
- `clauderic/dnd-kit`
- `airbnb/visx`
- `shadcn-ui/ui`

## 9. 对 GoalStrand 的直接收敛结论

本轮研究最终把 GoalStrand 收敛到了以下判断：

1. 它不能走企业后台或任务治理工具路线。Jira、AntD Pro、ClickUp、Monday 这条线都必须明确拒绝。
2. 它也不能走“可变风格 skill 拼盘”路线。GoalStrand 必须只有一套自己的视觉和动态语言。
3. 真正高价值的主线不是“多炫”，而是“壳层秩序 + 状态反馈 + 稀缺仪式感”。
4. GoalStrand 最适合的结构不是单一卡片墙，而是“可重排的统一壳层系统 + 多 renderer 接入”。
5. 首页必须是 `模板优先 + 受控自由`，不能是空白画布。
6. 每日任务与目标系统的扩展性关键，不在于把所有进度形态硬换成一个数值，而在于：
   - 保留原生 schema
   - 用 renderer 渲染
   - 只在特定场景做适配和归一化
7. 动效应当服务因果，而不是服务炫技。仪式感应该集中出现在完成、升级、解锁、跨层推进这些时刻。
