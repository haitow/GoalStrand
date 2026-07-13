# GoalStrand Component Rules

## 1. 系统目标

GoalStrand 的组件规则不是“做一套静态组件库”，而是：

- 让首页、每日任务、目标系统、历史回溯、配置面板共享同一壳层语言
- 让不同进度形态保留原生数据结构
- 让新模块、新 renderer、新进度形态能长进去，但不会把系统长歪
- 让后续生成与评审时，能够区分哪些是正式规则，哪些只是首版默认假设或已确认次级机制

## 2. 规则地位说明

本文件使用以下地位标签：

- `正式核心规则`：当前可直接指导设计、生成与验收的正式前端规则
- `已确认次级机制`：已经确认会存在，但不应压过核心规则的机制
- `首版默认假设`：当前为了推进 MVP 采用的默认方案，后续仍可被产品决策推翻
- `建议方案`：当前更合理的实现建议，但不等同于产品已拍板
- `待确认产品决策`：不能写死进系统，需要产品后续明确
- `明确暂缓`：本轮不是遗漏，而是刻意不纳入首发规则层

## 2.1 本阶段落地状态

本文件同时使用一条独立的阶段轴：

- `本阶段必做`：本阶段必须进入生成、实现与验收的规则与契约
- `本阶段可选同步落地`：规则已确认、契约可保留，但本阶段允许不进入页面与交互落地
- `本阶段暂不落地`：本阶段明确不做展示或交互接入

## 3. 分层原则

### 3.1 `正式核心规则` 语义层

核心业务对象至少包括：

- `DailyTask`
- `GoalNode`
- `GoalChain`
- `DashboardModule`

这一层不关心显示成进度条、环图、水波球还是看板列。

### 3.2 `已确认次级机制` 派生对象

其规则地位为 `已确认次级机制`，本阶段落地状态为 `本阶段可选同步落地`。若本阶段同步落地，可额外存在：

- `ActivityDay`
- `Badge`

这两个对象是**派生展示对象**，不是每日任务或目标进度的原始真相。

### 3.3 `正式核心规则` 适配层

适配层负责把语义对象变成可渲染输入：

- 聚合
- 映射
- 派生状态
- 统计摘要

这一层允许有计算，但不负责长相。

### 3.4 `正式核心规则` Renderer 层

Renderer 负责渲染具体进度形态或图表形态。

例子：

- `numeric-progress renderer`
- `checklist-progress renderer`
- `status-switch renderer`
- `kanban renderer`

Renderer 可以变，但不应决定整个页面壳层。

### 3.5 `正式核心规则` Shell 层

Shell 负责模块外壳、标题区、操作区、密度、边界、状态层次。

Shell 定义的是：

- 这个模块在系统里怎么站
- 占多大
- 和别的模块怎么拼
- 允许什么交互

### 3.6 `正式核心规则` Orchestration 层

Orchestration 负责首页模板、区域布局、拖拽重排、配置面板接入等系统级编排。

## 4. 组件配置模型

`正式核心规则`

至少应有以下前端配置模型：

```ts
type ModuleConfig = {
  id: string
  moduleType:
    | "dashboard_widget"
    | "daily_task_module"
    | "goal_module"
    | "history_module"
    | "config_module"
  shell: {
    variant: string
    size: "xs" | "sm" | "md" | "lg" | "xl"
    density: "calm" | "working" | "compact"
    emphasis: "quiet" | "normal" | "focus" | "ritual"
    chrome: "minimal" | "standard" | "elevated"
  }
  dataSource: {
    semanticType: string
    ref: string
    scope?: string
    aggregation?: string
  }
  renderer: {
    kind: string
    mode?: string
    options?: Record<string, unknown>
  }
  interactions: {
    editable: boolean
    reorderable: boolean
    expandable: boolean
    configurable: boolean
  }
  states?: Record<string, unknown>
}
```

规则重点：

- `moduleType` 决定语义边界
- `shell` 决定系统语言
- `renderer` 决定内容表现
- `dataSource` 决定数据语义来源

任何模块只要把这四块揉在一起写死，后续一定会失控。

## 5. 进度模式 schema

`正式核心规则`

不同进度模式不应该被后端或前端提前强压成同一种值。

正确方式是：

- 每种进度模式保留自己的原生 `raw` 数据
- 前端根据 `mode` 选择 renderer
- 只有在统计、摘要、已确认的活跃度机制等场景，才通过 adapter 派生出额外值

推荐抽象：

```ts
type ProgressRecord = {
  mode:
    | "numeric"
    | "percent"
    | "checklist"
    | "status"
    | "time_elapsed"
    | "time_spent"
    | "weighted_milestone"
    | "deliverable_list"
    | "kanban"
    | "color_emoji_status"
  raw: unknown
  completionRule: {
    kind: string
    target?: unknown
  }
  summaryAdapter: {
    kind: string
    version: string
  }
  activityAdapter: {
    kind: "builtin" | "custom"
    version: string
  }
  motionProfile: string
  historySnapshotRule: string
}
```

## 6. 当前首发范围声明

### 6.1 `正式核心规则` 首发纳入

当前首发范围内真正需要接入契约的模式是：

- 数字进度 `numeric`
- 百分比进度 `percent`
- 任务清单进度 `checklist`
- 状态进度 `status`
- 时间进度 `time_elapsed`
- 工时进度 `time_spent`
- 权重里程碑进度 `weighted_milestone`
- 交付物清单进度 `deliverable_list`
- 看板列进度 `kanban`
- 颜色预警 / Emoji 进度 `color_emoji_status`

### 6.2 `明确暂缓`

以下模式当前不纳入首发核心规则层，这不是缺漏，而是明确的范围控制：

- 甘特图进度
- 燃尽 / 燃起图进度

## 7. 首发进度形态的完整接入契约

`activityAdapter` 在本文件中采用统一口径：  
它是 `正式核心规则` 下的**规则层必填契约**，用于保证每种首发进度模式都具备稳定的活跃度派生边界；  
活跃度系统本身的规则地位仍为 `已确认次级机制`，本阶段落地状态仍为 `本阶段可选同步落地`。

### 7.1 `numeric`

- `raw schema`：`{ value: number, target: number, unit?: string, step?: number }`
- `completionRule`：`value >= target` 或用户手动标记完成
- `summaryAdapter`：输出 `value/target + unit`，例如 `4/10 题`
- `activityAdapter`：按“当日增量 / target”映射到 `0..100`，上限封顶
- `renderer`：数字计数器、进度条、环形进度三选一或同壳切换
- `editor control`：步进器、直接输入、快速加减按钮
- `motionProfile`：数值补间 + 填充连续增长
- `historySnapshotRule`：按日记录 `{ date, value, target, delta, note? }`

### 7.2 `percent`

- `raw schema`：`{ percent: number, min?: 0, max?: 100, label?: string }`
- `completionRule`：`percent >= 100` 或命中用户定义阈值
- `summaryAdapter`：输出 `percent%` 与可选标签
- `activityAdapter`：按“当日百分比增量”映射到 `0..100`
- `renderer`：进度条、环图、紧凑百分比卡
- `editor control`：slider、数字输入、预设档位按钮
- `motionProfile`：填充过渡 + 百分比数字补间
- `historySnapshotRule`：按日记录 `{ date, percent, delta, note? }`

### 7.3 `checklist`

- `raw schema`：`{ items: Array<{ id: string, label: string, done: boolean, required?: boolean }> }`
- `completionRule`：所有 `required !== false` 的项都完成
- `summaryAdapter`：输出 `doneCount/requiredCount`
- `activityAdapter`：按“当日新增完成项 / requiredCount”映射到 `0..100`
- `renderer`：任务清单 + 顶部总览摘要
- `editor control`：新增、删除、重命名、重排、切换 `required`
- `motionProfile`：单项勾选先反馈，随后整体计数更新
- `historySnapshotRule`：按日记录 `{ date, itemsState, completedDelta, note? }`

### 7.4 `status`

- `raw schema`：`{ current: string, states: Array<{ id: string, label: string, terminal?: boolean, score?: number }> }`
- `completionRule`：进入 `terminal` 状态或用户手动确认完成
- `summaryAdapter`：输出当前状态标签与状态总数
- `activityAdapter`：按状态跃迁的正向分值差映射到 `0..100`
- `renderer`：segmented control、状态 chip 组、下拉状态切换器
- `editor control`：定义状态、排序状态、指定终态、配置状态分值
- `motionProfile`：标签、颜色、图标短程联动切换
- `historySnapshotRule`：按日记录 `{ date, previousState, currentState, note? }`

### 7.5 `time_elapsed`

- `raw schema`：`{ startDate: string, endDate: string, displayMode: "elapsed" | "remaining" }`
- `completionRule`：到达 `endDate` 或用户手动完成
- `summaryAdapter`：输出 `已过 x / 总 y 天` 或 `剩余 z 天`
- `activityAdapter`：**不按被动时间流逝计分**；仅在用户显式确认阶段推进、调整计划或完成节点时给分
- `renderer`：时间带、倒计时条、日期摘要卡
- `editor control`：起止日期选择、显示模式切换、阶段确认按钮
- `motionProfile`：轻量日期/刻度更新，不使用夸张液态动效
- `historySnapshotRule`：按日记录 `{ date, startDate, endDate, displayMode, manualCheckpoint? }`

### 7.6 `time_spent`

- `raw schema`：`{ spentMinutes: number, targetMinutes?: number, unit?: "min" | "h" }`
- `completionRule`：`spentMinutes >= targetMinutes` 或用户手动完成
- `summaryAdapter`：输出 `已投入 x / 目标 y`
- `activityAdapter`：按“当日新增投入时长 / targetMinutes”映射到 `0..100`；无目标时采用项目内默认上限
- `renderer`：工时条、数字计时器、紧凑日志摘要
- `editor control`：timer、手动补录、步进加减、目标时长编辑
- `motionProfile`：计时数字平滑增长，累计条同步推进
- `historySnapshotRule`：按日记录 `{ date, spentMinutes, dailyDeltaMinutes, note? }`

### 7.7 `weighted_milestone`

- `raw schema`：`{ milestones: Array<{ id: string, label: string, weight: number, done: boolean }> }`
- `completionRule`：全部里程碑完成，或已完成权重达到 `100`
- `summaryAdapter`：输出 `completedWeight%` 与下一里程碑标签
- `activityAdapter`：按“当日新完成里程碑的权重总和”映射到 `0..100`
- `renderer`：分段进度条、里程碑轨道、权重节点列表
- `editor control`：新增、删除、重排、改权重、勾选完成
- `motionProfile`：先点亮节点，再累计总权重
- `historySnapshotRule`：按日记录 `{ date, milestoneStates, completedWeight, deltaWeight, note? }`

### 7.8 `deliverable_list`

- `raw schema`：`{ items: Array<{ id: string, label: string, done: boolean, required?: boolean }> }`
- `completionRule`：全部必需交付物完成
- `summaryAdapter`：输出 `completedDeliverables/requiredDeliverables`
- `activityAdapter`：按“当日新增完成交付物 / requiredDeliverables”映射到 `0..100`
- `renderer`：交付物列表、交付物 chip 网格、交付摘要卡
- `editor control`：新增、删除、重命名、重排、标记必需项
- `motionProfile`：交付物单项完成反馈 + 整体摘要同步更新
- `historySnapshotRule`：按日记录 `{ date, deliverableStates, completedDelta, note? }`

### 7.9 `kanban`

- `raw schema`：`{ columns: Array<{ id: string, label: string, terminal?: boolean, score?: number }>, currentColumnId: string }`
- `completionRule`：进入 `terminal` 列或用户手动完成
- `summaryAdapter`：输出当前列标签与总列数
- `activityAdapter`：按“列迁移的正向分值差”映射到 `0..100`
- `renderer`：完整看板列视图或紧凑列状态视图，取决于 shell
- `editor control`：定义列、排序列、指定完成列、拖拽或菜单迁移卡片
- `motionProfile`：卡片移动路径清晰，落位后计数轻量更新
- `historySnapshotRule`：按日记录 `{ date, previousColumnId, currentColumnId, note? }`

### 7.10 `color_emoji_status`

- `raw schema`：`{ current: string, states: Array<{ id: string, label: string, colorToken: string, emoji?: string, terminal?: boolean, score?: number }> }`
- `completionRule`：进入带 `terminal` 的状态，或用户手动完成
- `summaryAdapter`：输出 `emoji + label`
- `activityAdapter`：按“状态改善或完成”的分值差映射到 `0..100`
- `renderer`：状态 pill、颜色信号灯、紧凑 emoji 标签
- `editor control`：定义状态、排序状态、选择颜色 token、配置 emoji、标记终态
- `motionProfile`：颜色、emoji、文案短程联动切换
- `historySnapshotRule`：按日记录 `{ date, previousSignal, currentSignal, note? }`

## 8. `已确认次级机制` + `本阶段可选同步落地`：活跃度系统

活跃度系统已被确认纳入产品，但它是**派生机制**，不是原始进度真相。

必须明确：

- 每条任务保留原生进度数据
- 活跃度分只为历史墙、徽章触发、日级统计等派生视图服务
- `activityAdapter` 是模式级派生器，不是原始 schema 的替代品
- 不允许把活跃度分反写为任务本体完成度

当前确认的规则边界是：

- 每种首发模式都需要提供 `activityAdapter`
- 当日总积分由各任务当日贡献分累加
- 色阶映射与勋章触发属于次级机制，不反向定义主页面壳层
- 即便本阶段暂不展示活跃度墙或勋章，`activityAdapter` 契约仍然保留

## 9. 目标类型抽象边界

`正式核心规则`

GoalStrand 至少需要三类稳定目标模型：

### 9.1 Quantitative Accumulator

适用于：

- Hot 100
- SQL 题
- 背单词数量

特征：

- 有明确数值增量
- 可直接累计

### 9.2 Subjective Module Average

适用于：

- 八股体系
- 知识面型复习目标

特征：

- 子模块手动百分比可调
- 顶层进度由子模块平均得到

### 9.3 Milestone Completion

适用于：

- 面试流程
- 项目阶段
- 节点式推进目标

特征：

- 完成度来自节点勾选
- 总进度由完成节点比率派生

## 10. 任务与目标的绑定规则

`首版默认假设` + `待确认产品决策`

当前建议的首版默认假设是：

**一条任务默认只显式绑定一个目标节点，同时允许沿祖先链路隐式传播。**

这意味着：

- 用户显式选择的是一个目标节点，通常是叶子或阶段节点
- 该任务完成后先作用到这个显式节点
- 若该节点有祖先，则沿祖先链路继续派生影响

这不是不可更改的产品制度，只是当前更稳妥的首版默认方案。  
在你未再次明确拍板前，不应把它写死为“GoalStrand 永久规则”。

若未来要支持“同一任务显式绑定多个互不相关目标”，至少还需补齐：

- 归因可视化
- 完成反馈拆分
- 历史回溯证据
- 编辑冲突规则

## 11. Dashboard 组装规则

`正式核心规则`

### 11.1 模板优先

首版至少应内置 3 个 archetype。以下名称是 GoalStrand 内部中性命名，不继承任何样本仓库的话语：

- `Today Focus Desk`
- `Goal Progress Desk`
- `Multi-Track Progress Desk`

### 11.2 受控自由

允许：

- 替换模块
- 改顺序
- 改离散尺寸
- 切换图表表现
- 绑定不同目标或任务数据

不允许：

- 空白画布起手
- 任意像素级自由布局
- 任意新增区域容器
- 首页变成 Power BI / Retool 式工作台

## 12. 合法 shell variants

`正式核心规则`

GoalStrand 不应该只有一种 card。

推荐至少存在以下合法壳层：

### 12.1 Tile Shell

用于：

- KPI
- 小型统计
- 环图
- 单值进度

### 12.2 Stream Shell

用于：

- 每日任务流
- 清单型内容

### 12.3 Focus Shell

用于：

- 当前目标详情
- 任务详情
- 当前子模块

### 12.4 Matrix Shell

用于：

- 历史活跃度墙（规则地位为 `已确认次级机制`，本阶段落地状态为 `本阶段可选同步落地`）
- 里程碑矩阵
- 多状态总览

### 12.5 Board Shell

用于：

- 看板列
- 多阶段流转

### 12.6 Inspector Shell

用于：

- 配置面板
- 编辑面板
- 绑定关系设置

规则：

- Renderer 不能跳过 shell 直接长成一个自由形态
- Shell 可以换 renderer，但必须保留统一标题带、状态带、操作语法

## 13. Exemption Conditions

`建议方案`

少数模块可以申请突破默认壳层语法，但必须满足以下条件之一：

- 它是全屏仪式层
- 它是历史强矩阵证据视图，例如活跃度墙
- 它是大型图表或时间轴，默认 card 壳会损伤信息可读性

即便豁免，也不能破坏：

- 标题与数据语义的清晰关系
- 系统的状态色词汇
- 进入与退出的统一动效规则

## 14. 新组件接入规则

`正式核心规则`

新增组件时，必须补齐以下内容：

1. 它属于哪个 `moduleType`
2. 它使用哪个 `shell variant`
3. 它的 `dataSource` 语义是什么
4. 它的 `renderer` 输入契约是什么
5. 它的状态集合与变体是什么
6. 它的 motion contract 是什么
7. 它的 empty / loading / error 语义是什么
8. 它如何在 dashboard archetype 中被放置

只要有任一项说不清，这个组件就不应进入系统。

## 15. 新进度形态接入规则

`正式核心规则`

新增一种进度形态时，至少要新增：

- `mode` 标识
- `raw schema`
- `completionRule`
- `summaryAdapter`
- `activityAdapter`
- `renderer`
- `editor control`
- `motionProfile`
- `historySnapshotRule`

然后再判断：

- 它是否需要新的 shell
- 还是只是在已有 shell 中新增 renderer

GoalStrand 的默认答案应该是：

**优先新增 renderer，不优先新增 shell。**

## 16. MVP 必须先稳定的组件底座

### 16.1 `正式核心规则`

首版必须先稳定：

- Dashboard archetype 编排
- DailyTask 的 shell + progress renderer 机制
- GoalNode 的三类目标抽象
- 配置面板的受控重排与绑定逻辑
- 十种首发模式的 `activityAdapter` / `summaryAdapter` / `historySnapshotRule` 契约完整

### 16.2 `已确认次级机制` + `本阶段可选同步落地`

若本阶段同步落地活跃度系统 / 勋章系统及其派生对象 `ActivityDay` / `Badge`，还应稳定：

- ActivityDay 的前端积分与色阶映射
- Badge 的休眠 / 解锁状态

## 17. Review Checklist

以下清单用于审页面、审组件、审 AI 生成结果。任一项命中 `FAIL`，本轮输出不得直接通过。

### 17.1 视觉

- `[PASS]` 页面外层留白明显大于模块内留白；`[FAIL]` 页面像压满的后台工作台
- `[PASS]` 模块壳层可辨识但不全是同一种 card；`[FAIL]` 退化成单一卡片墙
- `[PASS]` 信息层次主要靠位置、字号、间距、分组建立；`[FAIL]` 主要靠重边框、重阴影、重底色堆层级
- `[PASS]` 首页默认骨架像日常推进界面；`[FAIL]` 首页第一眼像 BI 平台或企业管理后台

### 17.2 动效

- `[PASS]` 勾选、切换、展开、重排都有连续反馈；`[FAIL]` 关键状态变化硬切
- `[PASS]` 动效先说明因果，再制造气氛；`[FAIL]` 动效比信息本身更抢眼
- `[PASS]` 仪式层稀缺；`[FAIL]` 每个小操作都像成就解锁
- `[PASS]` 模块重排是受控 settle；`[FAIL]` 像自由画布抛掷或大型弹跳

### 17.3 组件契约

- `[PASS]` 每个模块都能说清 `moduleType / shell / dataSource / renderer`；`[FAIL]` 四者混写在一个特判组件里
- `[PASS]` 每个首发进度模式都有完整 8 项契约；`[FAIL]` 只有 renderer，没有 schema、summary 或 history 规则
- `[PASS]` 每个首发进度模式都提供 `activityAdapter`，且不因本阶段是否展示活跃度机制而缺席；`[FAIL]` 以“本阶段暂不展示”为由跳过 `activityAdapter` 契约
- `[PASS]` 新组件接入时有 empty / loading / error 语义；`[FAIL]` 只画正常态

### 17.4 数据语义

- `[PASS]` 原生进度数据与派生展示数据分层；`[FAIL]` 活跃度、摘要值、展示值被当成原始真相写回
- `[PASS]` 不同进度模式保留自己的 `raw schema`；`[FAIL]` 被强行压成统一百分比
- `[PASS]` 活跃度只由 `activityAdapter` 派生；`[FAIL]` 直接按“完成任务个数”计分

### 17.5 反模式

- `[PASS]` 页面不依赖重表格治理日常推进；`[FAIL]` 每日任务主界面被表格统治
- `[PASS]` 页面不呈现 Jira / AntD Pro / ClickUp 气质；`[FAIL]` 一眼像企业内部系统
- `[PASS]` 新模块沿用既有壳层和状态词汇；`[FAIL]` 新模块自带另一套方言

### 17.6 样本污染

- `[PASS]` archetype、模块名、状态名使用 GoalStrand 自有或中性命名；`[FAIL]` 直接复用外部样本的场景命名
- `[PASS]` 文案不出现“像某某产品一样”的默认身份；`[FAIL]` 生成结果把样本品牌语气写进产品本体
- `[PASS]` 外部样本只被吸收到方法层；`[FAIL]` 某个仓库整体成为成品模板

### 17.7 产品决策越权

- `[PASS]` 待确认问题被标记为 `首版默认假设 / 建议方案 / 待确认产品决策`；`[FAIL]` 未拍板问题被写成铁律
- `[PASS]` 已确认次级机制与核心规则分层；`[FAIL]` 勋章、活跃度、历史墙反客为主定义全局系统
- `[PASS]` 规则地位与本阶段落地状态被分别标注；`[FAIL]` 用“已确认”直接替代“本阶段必做”
- `[PASS]` 明确暂缓项被保持暂缓；`[FAIL]` 把甘特图、燃尽/燃起图未首发当成规则缺漏硬补回
