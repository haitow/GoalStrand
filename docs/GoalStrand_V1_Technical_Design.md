# GoalStrand V1 技术设计文档

- 文档状态：V1 技术方案初稿
- 文档日期：2026-08-06
- 适用范围：GoalStrand V1
- 冻结需求依据：`docs/GoalStrand_V1_Requirements.md`
- 补充上下文：`docs/temp/GOALSTRAND_REQUIREMENTS_DIALOG_CONTEXT.md`、`docs/temp/GoalStrand详细介绍.md`
- 当前前端依据：`goalstrand-web/`

## 1. 你对项目和约束的理解

### 1.1 项目定位

GoalStrand V1 是一个面向个人长期推进的系统，不是企业后台，不是通用项目管理 SaaS，也不是游戏化打卡产品。

V1 的正式范围只包含三个一级区域：

- `今日执行`
- `蓝图`
- `足迹`

当前前端原型已经把这三块壳层固定下来，见 `goalstrand-web/components/shell/app-shell.tsx`。后端设计必须围绕这三块来组织读模型和接口，而不是反向发明一个通用后台领域。

### 1.2 已确认的硬约束

- 后端必须使用 Java 生态。
- 基础框架必须走 Spring 体系。
- 数据库必须使用 MySQL。
- 缓存必须使用 Redis。
- 当前前端已经是 `Next.js 15 + React 19 + TypeScript 5`。
- 产品 V1 以 `今日执行 / 蓝图 / 足迹` 为核心。
- 需求文档已经冻结，本轮不再重新讨论产品需求。
- 本轮目标是技术选型与技术设计，不直接进入实现代码。

### 1.3 从现有前端确认到的事实

- 当前前端原型已经明确保留了“进度真相”和“展示/动效适配器”的分离，见 `goalstrand-web/lib/types.ts` 与 `goalstrand-web/lib/progress/contracts.ts`。
- `Today / Goals / History` 当前都还是 mock 数据驱动，见 `goalstrand-web/lib/mock-data.ts` 与三个 shell view。
- `Theater` 是前端沉浸式详情交互，不是后端一等领域对象；后端应返回可被剧场化展示的结构化读模型，而不是保存 `TheaterScene`。
- 当前原型里仍残留早期草案，例如 `dashboard_widget`、`kanban`、`deliverable_list`、`DashboardArchetype` 等，这些不应自动升级为 V1 后端正式范围。

### 1.4 V1 技术设计总原则

- 用模块化单体优先解决领域一致性问题，而不是优先拆分服务。
- 所有主真相以 MySQL 为准，Redis 只做会话、锁、限流和短缓存。
- 后端只承接“真相、规则、留痕、重算”，前端负责“交互、动效、剧场化呈现”。
- 不为了统一而把所有进度压成假百分比。
- 不为了“企业级架构完整性”把产品做成 Jira 风格系统。

## 2. 主推荐技术栈

### 2.1 主推荐组合

| 层级 | 主推荐方案 | 说明 |
| --- | --- | --- |
| 语言与运行时 | `Java 21 LTS` | 当前 Spring 生态下足够稳，长期维护成本低。 |
| 核心框架 | `Spring Boot 3.x` | 主体框架，承接 Web、安全、配置、调度、测试。 |
| 模块治理 | `Spring Modulith` | 用模块边界替代微服务拆分，适合 V1。 |
| Web 层 | `Spring Web MVC` | V1 以同步 JSON API 为主，不需要 WebFlux。 |
| 安全与认证 | `Spring Security + Spring Session Redis` | 第一方 Web 场景优先使用服务端 Session。 |
| 持久层 | `MyBatis` | 便于显式控制树结构、历史纠错、聚合重算 SQL。 |
| 数据库迁移 | `Flyway` | 管理表结构演进。 |
| 参数校验 | `Jakarta Validation` | 统一接口入参校验。 |
| API 文档 | `springdoc-openapi` | 输出 OpenAPI 文档。 |
| 数据库 | `MySQL 8.x` | 主真相存储。 |
| 缓存/锁/限流 | `Redis 7.x` | Session、分布式锁、限流、短读缓存。 |
| 对象存储 | `S3 兼容接口` | 开发环境优先 `MinIO`，生产可切 OSS/COS/S3。 |
| 邮件发送 | `异步邮件发送 + Outbox` | 注册验证、找回密码、改邮箱通知不阻塞主事务。 |
| 调度 | `Spring Scheduler + ShedLock` | 足够支撑 04:00 切日与日结。 |
| 构建 | `Maven` | 更直接，团队门槛更低。 |
| 测试 | `JUnit 5 + Spring Boot Test + MockMvc + Testcontainers` | 保证 MySQL/Redis/对象存储集成测试可跑。 |

### 2.2 不作为主推荐的方案

- 不主推 `JPA/Hibernate`：GoalStrand 的树结构、历史纠错、显式重算、页面读模型更适合 SQL 可控的方案。
- 不主推 `JWT`：V1 只有第一方 Web，没有开放 API、多端登录、第三方接入压力，Session 更简单稳妥。
- 不主推 `GraphQL`：当前页面边界明确，REST 更利于权限和事务动作建模。
- 不主推 `Quartz`：V1 调度场景很少，`Spring Scheduler + ShedLock` 足够。
- 不主推微服务：当前复杂度主要来自业务规则一致性，不来自吞吐与组织规模。

## 3. 总体架构方案

### 3.1 系统形态

V1 主推荐为：`前后端分离 + 模块化单体后端`。

- 前端：现有 `goalstrand-web`
- 后端：建议新增 `goalstrand-server`
- 部署方式：`Nginx -> Next.js Web / Spring Boot API -> MySQL / Redis / Object Storage / Mail`

建议仓库结构：

```text
/goalstrand-web
/goalstrand-server
/docs
```

### 3.2 部署拓扑

```mermaid
flowchart LR
    A["Browser"] --> B["Nginx / Same-Domain Reverse Proxy"]
    B --> C["Next.js 15 Web"]
    B --> D["Spring Boot API"]
    D --> E["MySQL 8"]
    D --> F["Redis 7"]
    D --> G["Object Storage"]
    D --> H["Mail Provider"]
```

部署建议：

- 浏览器只面对一个主域名，前端页面与 `/api` 走同域，降低 Cookie 和 CSRF 复杂度。
- 开发环境使用 `Docker Compose` 拉起 MySQL、Redis、MinIO。
- 生产 V1 可以先用单机容器化，不强制 Kubernetes。

### 3.3 后端模块划分

| 模块 | 职责 | 不负责什么 |
| --- | --- | --- |
| `auth-account` | 注册、验证邮箱、登录、改密码、改邮箱、用户名冷却、会话管理 | 不负责页面样式与登录动效 |
| `blueprint-goal` | `Goal / GoalNode` 树、主进度配置、生命周期、节点移动/拆分/迁移、独立事项区 | 不负责今日任务执行现场 |
| `task-definition` | 模板定义、重复规则、加入今日执行、仅影响未来生成 | 不负责历史快照展示 |
| `today-execution` | 今日任务物化、分组、轻操作、每日备注、当日详情读模型 | 不负责蓝图结构管理 |
| `history-footprint` | 活跃墙、当天详情、时间轴、成就展示、历史纠错后的结果回放 | 不负责任务创建 |
| `evidence-media` | 文字/图片/外链证据、图片上传、证据校验 | 不负责对象存储供应商细节之外的业务规则 |
| `progress-engine` | 进度贡献、回滚、叶子重算、父子聚合、里程碑计算 | 不直接对外暴露页面 API |
| `infra-support` | Outbox、审计日志、幂等记录、调度、锁、缓存、对象存储适配 | 不承接业务语义 |

### 3.4 写模型与读模型边界

V1 推荐单库内分离“写模型”和“页面读模型”，但不引入独立读库。

写模型负责：

- 领域约束
- 生命周期迁移
- 进度计算
- 历史纠错
- 真删/退役/归档
- 事务与留痕

读模型负责：

- `GET /today` 返回按顶层主线分组的今日任务视图
- `GET /blueprint/home` 返回蓝图首页当前推进内容
- `GET /blueprint/nodes/{uid}/workbench` 返回节点工作台
- `GET /footprints/overview` 返回足迹首页概览
- `GET /footprints/days/{logicalDate}` 返回某天详情

这意味着后端应优先提供“页面语义化接口”，而不是一个大而泛的后台 CRUD API。

### 3.5 避免 Jira 化的技术边界

- 不做通用工作流引擎。
- 不做通用看板/列配置引擎。
- 不做任意页面组件后台配置系统。
- 不做动态字段平台。
- 不做事件溯源式全量重放架构。
- 不做复杂消息中心、通知编排、协作权限树。

## 4. 核心数据模型设计方向

### 4.1 核心关系总览

```mermaid
erDiagram
    USER ||--o{ GOAL : owns
    GOAL ||--|| GOAL_NODE : has_root
    GOAL_NODE ||--o{ GOAL_NODE : has_children
    GOAL_NODE ||--o{ TASK_DEFINITION : binds
    TASK_DEFINITION ||--o{ TASK_INSTANCE : generates
    GOAL_NODE ||--o{ PROGRESS_MILESTONE : has
    PROGRESS_MILESTONE ||--o{ PROGRESS_MILESTONE_ITEM : contains
    PROGRESS_MILESTONE_ITEM ||--o{ TASK_DEFINITION : can_bind
    TASK_INSTANCE ||--o{ EVIDENCE : has
    USER ||--o{ DAILY_SNAPSHOT : owns
    USER ||--o{ ACTIVITY_EVENT : receives
```

### 4.2 核心实体总表

| 实体 | 主真相 | 关键字段方向 | 关系与约束 |
| --- | --- | --- | --- |
| `User` | 账号主体 | `uid`、`username`、`signature`、`status`、`username_changed_at` | 用户名全局唯一，签名单行纯文本 |
| `Auth` | 认证真相 | `password_hash`、邮箱集合、验证状态、重置 token、改邮箱待确认信息 | 与用户资料分离 |
| `Goal` | 顶层主线容器 | `goal_type`、`status`、`title`、`description`、`root_node_id`、排序字段 | 一个 `Goal` 必须且只能有一个根节点 |
| `GoalNode` | 树中任意节点 | `parent_id`、`path`、`depth`、`sort_order`、`node_kind`、`progress_mode`、`status` | 只能是分支节点或叶子节点二选一 |
| `TaskDefinition` | 任务模板层 | `binding_target_type`、`binding_target_id`、`schedule_rule_type`、`schedule_rule_json`、`progress_mode`、`default_planned_value_json`、`state` | 只定义未来如何生成，不反写历史实例 |
| `TaskInstance` | 某逻辑日执行真相 | `logical_date`、`runtime_status`、`final_outcome`、`planned_value_json`、`actual_value_json`、`path_snapshot`、`top_goal_snapshot` | 代表某天那张任务卡的客观状态 |
| `ProgressMilestone` | 主进度中的里程碑集合 | `goal_node_id`、`title`、`status`、摘要字段 | 只属于叶子进度节点 |
| `ProgressMilestoneItem` | 可完成的里程碑项 | `weight`、`completion_mechanism`、`rule_config_json`、`status`、`confirmed_at` | 允许成为任务主绑定对象 |
| `AchievementMilestone` | 成就层节点 | `goal_id/goal_node_id`、`trigger_type`、`trigger_config_json`、`achieved_at` | 不参与主进度计算 |
| `ActivityEvent` | 高信号历史事件 | `event_type`、`occurred_at`、`logical_date`、`payload_json`、`visibility_level` | 只保留值得回看的事件 |
| `DailySnapshot` | 按天结算摘要 | `logical_date`、`final_daily_note`、`completed_count`、`skipped_count`、`incomplete_count`、`heat_level`、`revision` | 每用户每天最多一条当前版本 |
| `Evidence` | 任务证据 | `evidence_type`、`text_content`、`image_object_key`、`external_url`、`sort_order` | 图片二进制不落 MySQL |

### 4.3 Goal 与 GoalNode 建模方向

`Goal` 负责顶层主线的生命周期和对外身份，不承载树结构本身。

`GoalNode` 承担树结构与进度模式，建议字段方向如下：

- `uid`
- `goal_id`
- `parent_id`
- `path`
- `depth`
- `sort_order`
- `title`
- `description`
- `node_kind`
  - `branch`
  - `leaf`
- `progress_mode`
  - `numeric_counter`
  - `milestone`
  - `manual_mastery`
- `status`
  - `active`
  - `paused`
  - `completed`
  - `retired`
- `weight_in_parent`
- `progress_config_json`
- `current_completion_ratio_bp`
- `current_display_value_json`
- `aggregate_version`

树结构主推荐采用：`邻接表 + materialized path`。

原因：

- 邻接表便于维护单父树关系和外键约束。
- `path` 便于读某个子树、做排序、校验跨父移动。
- V1 规模不大，不需要闭包表这种更重的结构。

补充建议：

- `weight_in_parent` 直接放在子节点上，表示“该子节点在父节点下的直接孩子权重”。
- 当已有进度的叶子节点被继续拆分时，系统自动创建一个过渡子节点承接旧进度。建议在 `GoalNode` 上增加 `node_origin_type` 或 `is_carry_over_node`。

### 4.4 GoalNode 主进度真相设计

#### `numeric_counter`

主真相不建议只是 `current_value` 一列，而建议拆成：

- `baseline_value`
- `target_value`
- `unit`
- `allow_overflow`
- `current_value_cached`

当前值计算来源：

- 基线值
- 所有生效中的任务贡献
- 允许超额展示

父级聚合时：

- 该子节点参与父级聚合的完成度按 `min(current_value / target_value, 1.0)` 封顶
- 自身展示可保留 `105/100` 之类的超额值

#### `milestone`

主真相建议拆成：

- `progress_milestones`
- `progress_milestone_items`

里程碑项关键字段：

- `weight`
- `completion_mechanism`
  - `rule_based`
  - `manual_confirm`
- `rule_config_json`
- `status`
- `completed_at`
- `confirmed_by_evidence_required`

当前完成度：

- `sum(completed_weight) / sum(total_weight)`

#### `manual_mastery`

主真相建议采用“当前值 + 调整记录”：

- `current_mastery_score_bp`
- `mastery_scale`
- `last_adjust_reason`
- `manual_mastery_adjustments`

这里任务只负责提供证据，不自动改掌握度。

### 4.5 TaskDefinition 与 TaskInstance 建模方向

#### `TaskDefinition`

字段方向：

- `uid`
- `user_id`
- `title`
- `description`
- `binding_target_type`
  - `goal_node`
  - `progress_milestone_item`
  - `standalone`
- `binding_target_id`
- `progress_mode`
  - `numeric`
  - `percent`
  - `checklist`
  - `status`
  - `time_spent`
  - `weighted_milestone`
- `progress_schema_json`
- `default_planned_value_json`
- `schedule_rule_type`
  - `daily`
  - `workday`
  - `weekly_days`
  - `every_n_days`
  - `one_time_enqueue`
- `schedule_rule_json`
- `state`
  - `active`
  - `paused`
  - `retired`
- `last_enqueued_logical_date`

说明：

- 模板只定义“未来如何生成”。
- 模板的任何编辑默认只影响未来，不反写今日和历史已生成实例。

#### `TaskInstance`

字段方向：

- `uid`
- `task_definition_id`
- `user_id`
- `logical_date`
- `title_snapshot`
- `description_snapshot`
- `binding_target_type`
- `binding_target_id`
- `top_goal_snapshot`
- `path_snapshot`
- `progress_mode`
- `progress_schema_snapshot_json`
- `planned_value_json`
- `actual_value_json`
- `runtime_status`
  - `not_started`
  - `in_progress`
  - `completed`
  - `skipped`
- `final_outcome`
  - `completed`
  - `skipped`
  - `incomplete`
- `detail_note`
- `source_type`
  - `scheduled`
  - `manual_enqueue`
  - `rescheduled_from_history`
- `version`

关键约束：

- 同一重复模板在同一逻辑日最多生成一条实例，建议唯一约束 `unique(task_definition_id, logical_date)`。
- “昨天未完成的重复模板今天再生成一条新实例”是新增实例，不是覆盖旧实例。

### 4.6 ProgressMilestone / AchievementMilestone

主推荐拆成两层：

- `ProgressMilestone / ProgressMilestoneItem`
  - 属于主进度真相
  - 直接参与完成度计算
  - 允许成为任务主绑定对象
- `AchievementMilestone`
  - 属于成就层
  - 不参与主进度
  - 可用于足迹中的阶段成就展示

这两套对象不要混表，否则主进度与成就展示会相互污染。

### 4.7 ActivityEvent 与 DailySnapshot

#### `ActivityEvent`

推荐字段方向：

- `uid`
- `user_id`
- `event_type`
- `occurred_at`
- `logical_date`
- `actor_type`
- `subject_type`
- `subject_uid`
- `payload_json`
- `visibility_level`

示例事件类型：

- `goal_created`
- `goal_achieved`
- `goal_retired`
- `goal_deleted`
- `important_milestone_completed`
- `username_changed`
- `daily_summary_finalized`
- `baseline_imported`
- `history_corrected`

#### `DailySnapshot`

推荐字段方向：

- `uid`
- `user_id`
- `logical_date`
- `final_daily_note`
- `completed_task_count`
- `skipped_task_count`
- `incomplete_task_count`
- `heat_level`
- `revision`
- `settled_at`

设计建议：

- `DailySnapshot` 记录“某个逻辑日结算后的结果摘要”。
- 该天任务明细直接基于 `TaskInstance` 查询，不额外再造一套全量卡片快照表。
- 若后续发生历史纠错，则允许重建该天 `DailySnapshot`，并递增 `revision`。

### 4.8 Evidence/附件

推荐字段方向：

- `uid`
- `task_instance_id`
- `evidence_type`
  - `text`
  - `image`
  - `external_link`
- `text_content`
- `image_object_key`
- `image_original_name`
- `image_mime_type`
- `image_size`
- `external_url`
- `display_text`
- `created_at`
- `sort_order`

设计建议：

- 文字和外链元数据留在 MySQL。
- 图片二进制文件放对象存储。
- 真删时元数据同步删除，对象存储文件通过 outbox 异步物理清理。

### 4.9 建议补充的技术支撑表

除了需求文档列出的核心对象，建议增加以下技术支撑表：

- `daily_notes`
  - 保存当日可编辑中的每日总备注，日结时拷入 `DailySnapshot.final_daily_note`
- `progress_contributions`
  - 保存任务实例对绑定对象的贡献记录，便于重绑/纠错/删除时回滚与重算
- `manual_mastery_adjustments`
  - 保存手动掌握度调整记录
- `audit_logs`
  - 内部审计，不直接暴露给足迹
- `idempotency_records`
  - 记录关键命令接口的幂等键
- `outbox_events`
  - 可靠异步发送邮件、清理附件、发布内部事件

其中 `progress_contributions` 很关键，建议字段至少包含：

- `source_task_instance_id`
- `target_type`
- `target_id`
- `contribution_type`
- `delta_payload_json`
- `effective_flag`
- `recomputed_at`

## 5. MySQL 与 Redis 分工

### 5.1 MySQL 负责什么

MySQL 是全部主真相的唯一权威来源，负责存储：

- 用户与认证元数据
- 主线与节点树
- 主进度配置与当前缓存值
- 任务模板与任务实例
- 里程碑与成就
- 每日备注、日结快照
- 高信号事件
- 证据元数据
- 审计日志、幂等记录、outbox

当前状态的若干派生字段可以缓存回 MySQL，例如：

- `goal_nodes.current_completion_ratio_bp`
- `goal_nodes.current_display_value_json`
- `goals.current_status_summary_json`

这属于“持久化读优化字段”，不改变 MySQL 作为主真相的地位。

### 5.2 Redis 负责什么

Redis 只承担短生命周期与高频基础设施职责：

| 场景 | Redis 职责 | 说明 |
| --- | --- | --- |
| 登录会话 | `Spring Session` | 存储服务端 Session |
| 分布式锁 | 生成今日实例、日结、重建快照时加锁 | 防止重复生成与重复结算 |
| 限流 | 登录、重发验证、找回密码、上传图片 | 降低滥用风险 |
| 幂等保护 | 短期去重 | 与数据库幂等记录配合 |
| 页面短缓存 | `TodayReadModel`、活跃墙、足迹概览 | 只做短 TTL 加速 |

Redis 不负责：

- 不作为任务、目标、历史的最终存储
- 不存唯一一份当前进度
- 不存唯一一份日结结果

### 5.3 逻辑日与切日制度

产品逻辑时区固定为 `Asia/Shanghai`，逻辑日切点为每日 `04:00`。

建议规则：

- 服务器时间戳统一存 UTC。
- 业务层显式维护 `logical_date`。
- 逻辑日计算按 `Asia/Shanghai` 时区执行，与部署机器本地时区无关。

可实现为：

- 若上海时间在 `00:00` 到 `03:59:59`，则逻辑日属于前一天。
- 若上海时间在 `04:00` 及之后，则逻辑日属于当天。

### 5.4 今日任务生成策略

主推荐为：`读时物化 + 定时结算` 混合策略。

读时物化：

1. 用户首次读取 `GET /today`。
2. 后端计算当前 `logical_date`。
3. 获取 Redis 锁：`today-materialize:{userId}:{logicalDate}`。
4. 按重复模板与“加入今日执行”的待生成队列，幂等生成 `TaskInstance`。
5. 返回按顶层主线分组后的读模型。

定时结算：

1. 使用 `Spring Scheduler` 在上海时间 `04:05` 扫描上一逻辑日。
2. 将仍为 `not_started / in_progress` 的实例结算为 `incomplete`。
3. 写入或重建 `DailySnapshot`。
4. 计算活跃墙热度与必要的高信号事件。

补充建议：

- 若定时任务漏跑，则在用户首次访问新逻辑日相关接口时做懒结算补偿。
- 这样可以避免完全依赖单一 cron。

### 5.5 活跃墙与当天状态读取

活跃墙：

- 数据来源以 `DailySnapshot` 为准。
- 热度只根据“当天完成任务数量”计算。
- 基线导入、系统修正、真删重算等不会直接增加热度。

当天状态读取：

- `GET /today` 返回今日任务、分组、每日总备注、逻辑日信息。
- 推荐缓存 `TodayReadModel:{userId}:{logicalDate}`，TTL 可设置为 `30-120` 秒。
- 任一今日任务状态变化、实际值变化、当日备注变化、重绑、加入今天后，立即失效该缓存。

### 5.6 对象存储分工

对象存储只负责：

- 证据图片二进制

不负责：

- 主业务元数据
- 任务详情
- 历史结构化数据

推荐对象 key 结构：

```text
user/{userUid}/evidence/{yyyy}/{MM}/{dd}/{evidenceUid}.{ext}
```

## 6. API 设计草案

统一约定：

- 接口前缀：`/api/v1`
- 返回格式：统一 JSON envelope
- 关键写接口支持 `Idempotency-Key`
- 关键可变对象带 `version` 做乐观锁
- 动作型接口使用显式命令端点，而不是一个泛化的“大 PATCH”

### 6.1 认证与账号

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `POST` | `/auth/register` | 注册账号 | 邮箱、用户名、密码 | 事务；防重复注册 |
| `POST` | `/auth/verify-email` | 验证邮箱 | token | 幂等消费 |
| `POST` | `/auth/resend-verification` | 重发验证邮件 | 邮箱 | 幂等 + 限流 |
| `POST` | `/auth/login` | 用户名/邮箱登录 | `account`、`password` | 限流；创建 Session |
| `POST` | `/auth/logout` | 登出 | Session | 幂等 |
| `POST` | `/auth/password/forgot` | 发起找回密码 | 邮箱 | 幂等 + 限流 |
| `POST` | `/auth/password/reset` | 重置密码 | token、新密码 | 事务 |
| `GET` | `/me/profile` | 获取个人档案 | 无 | 只读 |
| `PATCH` | `/me/profile` | 修改用户名/签名 | 用户名、签名、version | 事务；用户名唯一；用户名冷却 |
| `POST` | `/me/email/change-request` | 发起改邮箱 | 当前密码、新邮箱 | 事务；发送验证 |
| `POST` | `/me/email/confirm` | 确认新邮箱 | token | 幂等 |
| `POST` | `/me/password/change` | 修改密码 | 当前密码、新密码 | 事务 |

### 6.2 今日执行

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `GET` | `/today` | 获取今日执行页读模型 | 返回 `logicalDate`、分组任务、每日总备注、切日信息 | 读时物化；短缓存 |
| `PATCH` | `/today/note` | 修改每日总备注 | 文本内容、version | 事务；自动保存 |
| `GET` | `/today/tasks/{taskUid}` | 获取任务详情 | 返回绑定对象、进度、证据、可操作项 | 只读 |
| `POST` | `/today/tasks/{taskUid}/complete` | 标记完成 | 可选实际值 | 事务；幂等 |
| `POST` | `/today/tasks/{taskUid}/skip` | 标记跳过 | 可选原因 | 事务；幂等 |
| `POST` | `/today/tasks/{taskUid}/undo-skip` | 撤销跳过 | version | 事务 |
| `POST` | `/today/tasks/{taskUid}/adjust-actual` | 调整实际值 | delta 或 absolute value | 事务；乐观锁 |
| `PATCH` | `/today/tasks/{taskUid}/detail-note` | 任务长备注/补充记录 | 文本 | 事务 |
| `POST` | `/today/tasks/{taskUid}/rebind` | 当天重绑任务 | 新 target | 事务；触发重算 |
| `POST` | `/today/tasks/{taskUid}/enqueue-tomorrow-like-today` | 手动加入今天/重新安排到今天 | 来源历史实例 UID | 事务；新建实例 |

### 6.3 蓝图

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `GET` | `/blueprint/home` | 蓝图首页读模型 | 当前推进主线与第一层节点摘要 | 只读 |
| `POST` | `/blueprint/goals` | 创建主线 | 主线类型、标题、初始配置 | 事务 |
| `GET` | `/blueprint/goals/{goalUid}` | 读取主线详情 | 根节点、状态、摘要 | 只读 |
| `POST` | `/blueprint/goals/{goalUid}/activate` | 激活主线 | version | 事务 |
| `POST` | `/blueprint/goals/{goalUid}/pause` | 暂停主线 | version | 事务 |
| `POST` | `/blueprint/goals/{goalUid}/achieve` | 标记达成 | version | 事务 |
| `POST` | `/blueprint/goals/{goalUid}/archive` | 归档主线 | version | 事务 |
| `POST` | `/blueprint/goals/{goalUid}/retire` | 退役主线 | version | 事务 |
| `GET` | `/blueprint/nodes/{nodeUid}/workbench` | 节点工作台读模型 | 概览、进度配置、直接子节点、模板区、变更留痕 | 只读 |
| `POST` | `/blueprint/nodes/{nodeUid}/children` | 新增直接子节点 | 标题、节点类型、排序位置 | 事务 |
| `PATCH` | `/blueprint/nodes/{nodeUid}` | 修改节点元信息 | 标题、描述、状态 | 事务 |
| `PATCH` | `/blueprint/nodes/{nodeUid}/child-weights` | 修改直系孩子权重 | 子节点权重列表 | 事务；触发聚合 |
| `POST` | `/blueprint/nodes/{nodeUid}/move` | 跨父移动子树 | 新父节点、排序位置 | 事务；显式操作 |
| `POST` | `/blueprint/nodes/{nodeUid}/split` | 把叶子节点继续拆分 | 新子节点列表 | 事务；自动建立承接节点 |
| `POST` | `/blueprint/nodes/{nodeUid}/migrate-progress-mode` | 迁移进度模式 | 新模式、新配置 | 事务；保留操作痕迹 |
| `POST` | `/blueprint/nodes/{nodeUid}/baseline-import` | 录入或修正当前基线 | 值、说明 | 事务；写轻量系统事件 |

### 6.4 模板与独立事项

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `GET` | `/blueprint/task-definitions` | 读取模板列表 | 支持按节点或独立事项过滤 | 只读 |
| `POST` | `/blueprint/task-definitions` | 创建重复模板 | 标题、绑定对象、重复规则、默认计划值 | 事务 |
| `PATCH` | `/blueprint/task-definitions/{uid}` | 编辑模板 | 未来生成配置 | 事务 |
| `POST` | `/blueprint/task-definitions/{uid}/pause` | 暂停模板 | version | 事务 |
| `POST` | `/blueprint/task-definitions/{uid}/resume` | 恢复模板 | version | 事务 |
| `POST` | `/blueprint/task-definitions/{uid}/retire` | 退役模板 | version | 事务 |
| `POST` | `/blueprint/task-definitions/{uid}/enqueue-today` | 从模板加入今日执行 | 可选覆盖计划值 | 事务；幂等 |
| `POST` | `/blueprint/standalone-task-definitions` | 创建独立重复模板 | 标题、重复规则、进度模式 | 事务 |
| `POST` | `/blueprint/standalone-tasks/enqueue-today` | 创建仅加入今天的一次性独立任务 | 标题、模式、计划值 | 事务 |

### 6.5 足迹

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `GET` | `/footprints/overview` | 足迹首页概览 | 用户名、签名、成就、活跃墙摘要、时间轴前 20 条 | 只读；可缓存 |
| `GET` | `/footprints/activity-wall` | 最近 12 个月活跃墙 | 月份范围 | 只读；可缓存 |
| `GET` | `/footprints/days/{logicalDate}` | 当天详情 | 按主线分组的日终结果 | 只读 |
| `GET` | `/footprints/timeline` | 活动时间轴 | 分页、查看更多 | 只读 |
| `GET` | `/footprints/achievements` | 已获得成就 | 只返回已获得项 | 只读 |

### 6.6 证据提交

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `POST` | `/task-instances/{taskUid}/evidences/text` | 添加文字证据 | 文本内容 | 事务 |
| `POST` | `/task-instances/{taskUid}/evidences/image` | 上传图片证据 | multipart file | 事务；大小/MIME 校验 |
| `POST` | `/task-instances/{taskUid}/evidences/link` | 添加外链证据 | URL、显示文本 | 事务 |
| `DELETE` | `/evidences/{evidenceUid}` | 删除证据 | version | 事务 |

### 6.7 历史修正 / 留痕

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `POST` | `/task-instances/{taskUid}/rebind` | 历史任务重绑 | 新 target、原因 | 事务；回滚旧贡献并重算 |
| `POST` | `/task-instances/{taskUid}/convert-to-standalone` | 已绑定任务转独立任务 | 原因 | 事务 |
| `POST` | `/task-instances/{taskUid}/convert-to-bound` | 独立任务转绑定任务 | 新 target、原因 | 事务 |
| `PATCH` | `/footprints/days/{logicalDate}/note` | 修正历史当日总结 | 文本、原因 | 事务；更新 `DailySnapshot` revision |
| `GET` | `/blueprint/nodes/{nodeUid}/events` | 节点高信号留痕 | 分页 | 只读 |

### 6.8 真删 / 退役 / 归档

| 方法 | 路径 | 职责 | 关键入参/出参 | 事务/幂等 |
| --- | --- | --- | --- | --- |
| `POST` | `/goals/{goalUid}/retire` | 退役主线 | version | 事务 |
| `POST` | `/goals/{goalUid}/archive` | 归档主线 | version | 事务 |
| `DELETE` | `/goals/{goalUid}` | 真删主线 | 确认语、version | 事务；高危确认 |
| `DELETE` | `/goal-nodes/{nodeUid}` | 真删节点/子树 | 确认语、version | 事务；级联重算 |
| `DELETE` | `/task-definitions/{uid}` | 真删模板 | 确认语、version | 事务 |
| `DELETE` | `/task-instances/{uid}` | 真删实例 | 确认语、version | 事务 |

## 7. 安全与认证方案

### 7.1 认证主方案

V1 主推荐：`Spring Security + Server-side Session`。

原因：

- 当前是第一方 Web 产品。
- 没有开放第三方 API。
- 没有明确的移动端或多端接入诉求。
- 服务端 Session 更利于撤销会话、简化前后端集成、降低 JWT 误用风险。

Cookie 建议：

- `HttpOnly`
- `Secure`
- `SameSite=Lax`

### 7.2 注册、邮箱验证、登录、找回密码

建议规则：

- 注册后不可直接进入系统，必须完成邮箱验证。
- 登录支持“用户名/邮箱 + 密码”。
- 登录页提供明显的“重新发送验证邮件”入口。
- 找回密码通过邮箱 token 完成，token 一次性消费。
- 改邮箱时必须输入当前密码，新邮箱验证通过前旧邮箱继续可用。

### 7.3 密码与敏感信息处理

- 密码哈希主推荐 `Argon2id`。
- 邮箱验证 token、密码重置 token 只存哈希值，不存明文 token。
- 所有关键安全动作写审计日志。
- 上传图片时校验 MIME、后缀、大小，必要时清理 EXIF。

### 7.4 权限边界

V1 权限边界很简单但必须强制执行：

- 所有业务数据严格按 `user_id` 隔离。
- 读取、修改、重绑、删除时同时校验源对象与目标对象归属同一用户。
- 不允许通过任意 UID 访问他人主线、任务、证据、历史数据。

### 7.5 防滥用与防越权

建议至少实现：

- 登录限流
- 注册限流
- 重发验证邮件限流
- 找回密码限流
- 图片上传限流
- CSRF 防护
- 敏感接口审计

## 8. V1 开发顺序建议

### 8.1 最小可落地路径

建议按下面顺序推进：

1. 先搭 `goalstrand-server` 骨架。
2. 完成认证与账号体系。
3. 完成 `Goal / GoalNode / ProgressEngine`。
4. 完成 `TaskDefinition / TaskInstance / 今日物化`。
5. 完成 `今日执行` 的轻操作与每日总备注。
6. 完成日结、`DailySnapshot`、`ActivityEvent`。
7. 完成 `足迹` 读模型。
8. 最后补历史纠错、真删、退役、归档。

### 8.2 详细阶段建议

#### 阶段 1：工程骨架

- 新建 `goalstrand-server`
- 接入 Spring Boot、MyBatis、Flyway、Redis、OpenAPI
- 建立统一错误码、统一响应体、统一异常处理
- 实现逻辑日工具与时区基座

#### 阶段 2：认证与账号

- 注册/验证/登录/登出
- 找回密码
- 用户名/签名修改
- 改邮箱、改密码

#### 阶段 3：蓝图核心

- `Goal`
- `GoalNode`
- 主线创建向导
- 节点新增、排序、移动、拆分
- 三种主进度模式
- 父子聚合规则

#### 阶段 4：任务系统

- `TaskDefinition`
- 重复规则
- `TaskInstance`
- 读时物化
- 独立事项

#### 阶段 5：今日执行

- `GET /today`
- 每日总备注
- 完成、跳过、撤销、调值
- 任务详情与证据提交

#### 阶段 6：足迹与结算

- 04:00 逻辑日切换
- `DailySnapshot`
- `ActivityEvent`
- 活跃墙
- 当天详情
- 时间轴

#### 阶段 7：纠错与高危动作

- 重绑
- 历史修正
- 真删
- 退役
- 归档

### 8.3 可并行部分

可并行工作：

- 前端整理真实 API 契约
- 后端写模型开发
- 足迹只读接口开发
- Flyway 表结构初稿
- OpenAPI 草案同步维护

不建议过早并行的部分：

- 真删与历史纠错
- 对象存储生产化细节
- 成就规则引擎化

## 9. 技术风险与待确认项

### 9.1 `AchievementMilestone` 与系统成就区的边界

问题：

- 需求里既有 `AchievementMilestone`，足迹里又有系统“获得成就”区。
- 如果直接混成一套，会导致“目标内奖励节点”和“系统 badge”概念混乱。

可选方案：

- 方案 A：统一成一套成就对象
- 方案 B：拆成目标内成就与系统级成就两层

主推荐：

- 采用方案 B
- `AchievementMilestone` 归属于主线/节点上下文
- 足迹顶部 badge 使用单独的系统级 `achievement_badge_grants`

### 9.2 真删与留痕的天然冲突

问题：

- 需求要求真删是物理删除
- 同时又要求足迹里保留一条轻量“已删除”系统事件

可选方案：

- 方案 A：保留完整审计副本
- 方案 B：只保留最小删除事件，不保留原始内容

主推荐：

- 采用方案 B
- 删除事件只保留对象类型、删除时间、操作者、非常轻的展示信息

### 9.3 `DailySnapshot` 与历史纠错的关系

问题：

- `DailySnapshot` 看似是结算后的最终结果
- 但需求又允许历史纠错，且纠错要更新当前真实进度与历史回看

可选方案：

- 方案 A：快照不可变，只额外附 correction overlay
- 方案 B：快照允许重建并带版本号

主推荐：

- 采用方案 B
- `DailySnapshot` 允许重算并递增 `revision`
- 足迹默认展示最新修正结果
- 时间轴写入 `history_corrected` 事件

### 9.4 任务直绑里程碑模式叶子节点的语义

问题：

- 需求允许任务主绑定到叶子进度节点，也允许绑定到 `ProgressMilestoneItem`
- 但当叶子节点本身是里程碑模式时，任务直绑到节点与直绑到 item 的含义需要技术上区分

主推荐解释：

- 绑定到 `ProgressMilestoneItem`：任务直接作用于某个具体里程碑项
- 绑定到里程碑模式叶子节点：任务只作为节点级证据/辅助任务，不自动映射到某个 item

这条建议应在后续 API 与交互稿里进一步写死。

### 9.5 当前前端原型与冻结需求的收口差异

当前前端里还存在这些超出冻结 V1 的信号：

- `dashboard_widget`
- `DashboardArchetype`
- `kanban`
- `deliverable_list`
- 偏仪表盘化的数据抽象

主推荐处理：

- 后端 V1 只支持冻结需求明确包含的能力
- 前端保留超范围的 renderer 或类型占位即可，不进入首发 API

## 10. 关键流程补充

### 10.1 注册、验证、登录流程

1. 用户提交注册信息。
2. 后端创建 `User`、`Credential`、主邮箱记录，状态为待验证。
3. 写入验证 token 哈希和 outbox 邮件事件。
4. 用户点击邮件链接完成验证。
5. 验证成功后才允许登录。
6. 登录成功后创建 Session，并按是否存在主线决定默认进入 `今日执行` 或 `蓝图`。

### 10.2 今日执行首次读取流程

1. 后端按上海时区计算当前 `logical_date`。
2. 获取 `today-materialize:{userId}:{logicalDate}` 锁。
3. 幂等生成当天实例：
   - 活跃重复模板
   - 仅加入今日执行的排队任务
4. 读取今日实例并按顶层主线分组。
5. 读取当日备注。
6. 返回 `TodayPageReadModel`，包含 `logicalDate` 与 `nextCutoffAt`。

### 10.3 完成/跳过/调值流程

1. 锁定 `TaskInstance`。
2. 校验用户归属、逻辑日、状态切换合法性。
3. 更新 `runtime_status` 与 `actual_value_json`。
4. 重建该任务实例的 `progress_contributions`。
5. 重算受影响的叶子节点与祖先聚合链。
6. 失效今日页缓存与相关蓝图读缓存。
7. 必要时补写高信号事件。

### 10.4 每日结算流程

1. 上海时间 `04:05` 扫描上一逻辑日。
2. 将仍未完成且未跳过的任务统一结算为 `incomplete`。
3. 写入 `DailySnapshot` 当前版本。
4. 计算活跃墙 `heat_level`。
5. 写入必要的高信号事件，例如当日总结形成、重要里程碑达成。
6. 当前日重复模板按新逻辑日重新生成新实例。

### 10.5 历史纠错 / 重绑流程

1. 用户发起历史纠错或重绑。
2. 记录原因与操作痕迹。
3. 回滚旧贡献。
4. 计算新贡献。
5. 重算旧目标链与新目标链。
6. 重建受影响日期的 `DailySnapshot`。
7. 写入 `history_corrected` 事件。

### 10.6 真删流程

1. 前端二次确认并提交确认语。
2. 后端再次校验对象归属与确认语。
3. 事务内删除业务元数据、级联关系与贡献记录。
4. 重算受影响节点、主线、快照、活跃墙结果。
5. 写入一条轻量删除事件。
6. 通过 outbox 异步清理对象存储中的图片文件。

## 11. 工程与交付建议

### 11.1 推荐的后续交付物

- `数据库表设计初稿`
- `OpenAPI 草案`
- `后端模块/package 结构草案`
- `关键流程时序图`
- `任务拆分与里程碑排期`

### 11.2 推荐的工程基线

- 统一日志 trace id
- Spring Boot Actuator 健康检查
- 关键写接口审计日志
- Flyway 迁移脚本评审
- Testcontainers 集成测试
- MySQL 定时备份

### 11.3 推荐的后续文档顺序

1. 先基于本文写数据库表设计初稿
2. 再写 OpenAPI 草案
3. 再拆后端开发任务
4. 最后落测试策略与部署清单

## 12. 结论

GoalStrand V1 的主推荐技术路线是：

- `Next.js 15 Web + Spring Boot 模块化单体 + MyBatis + MySQL + Redis + S3 兼容对象存储`

这条路线的核心优点是：

- 符合你给定的全部硬约束
- 能稳妥承接“目标树 + 今日执行 + 历史快照 + 纠错重算”这类规则密集型领域
- 不会为了过度抽象而把产品做成企业后台
- 能为后续 V2 扩展保留足够空间，但不把 V1 架构做得过重

本文档可以直接作为后续数据库设计、OpenAPI 草案和后端开发拆分的基线文档。
