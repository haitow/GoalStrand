import { createProgressRecord } from "@/lib/progress/contracts";
import type {
  DashboardArchetype,
  GoalBlueprint,
  HistoryProfile,
  ModuleConfig,
  ScaffoldAction,
  TheaterScene,
  TodayTask
} from "@/lib/types";

export const theaterSceneMap: Record<string, TheaterScene> = {
  "algo-hot100": {
    id: "algo-hot100",
    variant: "percentage",
    title: "算法 Hot100 训练",
    progressValue: 78,
    progressLabel: "78%",
    hint: "进度数据处于客观锁定状态，不随今日预期任务的完成与否进行动态演算。"
  },
  "mysql-milestones": {
    id: "mysql-milestones",
    variant: "milestone",
    title: "八股复习 // MySQL 八股复习",
    nodes: [
      {
        id: "mysql-foundation",
        title: "存储引擎与索引基础",
        description: "已通过 // 掌握 B+ 树分裂形态及覆盖索引原理。",
        status: "completed"
      },
      {
        id: "mysql-transaction",
        title: "事务与隔离级别",
        description: "已通过 // 锁闭 MVCC 快照读以及与隔离级别的底层映射。",
        status: "completed"
      },
      {
        id: "mysql-locking",
        title: "锁机制",
        description: "当前正在执行 // 聚焦解决间隙锁与死锁链路的图论检测。",
        status: "current"
      },
      {
        id: "mysql-logs",
        title: "日志体系",
        description: "未解锁 // 待攻克：Redo/Undo 与 Binlog 两阶段提交一致性。",
        status: "pending"
      },
      {
        id: "mysql-sql",
        title: "SQL 优化与执行计划",
        description: "未解锁 // 待攻克：基于 CBO 优化器的慢查询诊断实战。",
        status: "pending"
      },
      {
        id: "mysql-finale",
        title: "主从复制与高可用 ＆ 常见面试题通关",
        description: "未解锁 // 终局通关综合验收。",
        status: "pending"
      }
    ]
  }
};

export const todayTasks: TodayTask[] = [
  {
    id: "task-hot100-double-pointer",
    title: "完成 LeetCode 数组与双指针 5 题",
    description: "重点突破三数之和与接雨水问题，优化边界条件判断。",
    targetGoalId: "goal-hot100",
    theaterSceneId: "algo-hot100",
    progress: createProgressRecord(
      "numeric",
      {
        value: 78,
        target: 100,
        unit: "题",
        step: 1
      },
      {
        kind: "value-gte-target",
        target: 100
      }
    )
  },
  {
    id: "task-mysql-locking",
    title: "深入理解 MySQL 锁机制与 MVCC 核心实现",
    description: "理清快照读与当前读的区别，以及间隙锁如何解决幻读。",
    targetGoalId: "goal-mysql",
    theaterSceneId: "mysql-milestones",
    progress: createProgressRecord(
      "weighted_milestone",
      {
        milestones: [
          { id: "foundation", label: "存储引擎与索引基础", weight: 18, done: true },
          { id: "transaction", label: "事务与隔离级别", weight: 18, done: true },
          { id: "locking", label: "锁机制", weight: 20, done: false },
          { id: "logs", label: "日志体系", weight: 14, done: false },
          { id: "optimizer", label: "SQL 优化与执行计划", weight: 15, done: false },
          { id: "replication", label: "主从复制与高可用", weight: 15, done: false }
        ]
      },
      {
        kind: "weight-gte-threshold",
        target: 100
      }
    )
  }
];

export const goalBlueprints: GoalBlueprint[] = [
  {
    id: "goal-hot100",
    title: "🎯 算法 Hot100 训练 ── 78%",
    description: "主干进度保持客观录入，不设临时预测线。",
    theaterSceneId: "algo-hot100",
    progress: createProgressRecord(
      "percent",
      {
        percent: 78,
        min: 0,
        max: 100,
        label: "Hot100 训练"
      },
      {
        kind: "percent-gte-threshold",
        target: 100
      }
    )
  },
  {
    id: "goal-mysql",
    title: "🗺️ MySQL 八股复习 ── 演进中",
    description: "当前核心目标正锁死在 [锁机制] 节点中。",
    theaterSceneId: "mysql-milestones",
    progress: createProgressRecord(
      "weighted_milestone",
      {
        milestones: [
          { id: "foundation", label: "存储引擎与索引基础", weight: 18, done: true },
          { id: "transaction", label: "事务与隔离级别", weight: 18, done: true },
          { id: "locking", label: "锁机制", weight: 20, done: false },
          { id: "logs", label: "日志体系", weight: 14, done: false },
          { id: "optimizer", label: "SQL 优化与执行计划", weight: 15, done: false },
          { id: "replication", label: "主从复制与高可用", weight: 15, done: false }
        ]
      },
      {
        kind: "weight-gte-threshold",
        target: 100
      }
    )
  }
];

export const scaffoldActions: ScaffoldAction[] = [
  {
    id: "new-goal",
    label: "+ 设定新蓝图大项",
    description: "预留为配置面板和目标创建流程的入口。"
  },
  {
    id: "new-task",
    label: "+ 编排每日任务",
    description: "预留为每日任务编排与绑定关系设置入口。"
  }
];

export const dashboardArchetypes: DashboardArchetype[] = [
  {
    id: "today-focus-desk",
    name: "Today Focus Desk",
    description: "主打今日执行、当前目标和连续推进证据。",
    defaultModuleIds: ["today-stream", "goal-focus", "history-signal"]
  },
  {
    id: "goal-progress-desk",
    name: "Goal Progress Desk",
    description: "主打蓝图节点、百分比尺度和阶段推进。",
    defaultModuleIds: ["goal-focus", "goal-kpi", "history-signal"]
  },
  {
    id: "multi-track-progress-desk",
    name: "Multi-Track Progress Desk",
    description: "主打多蓝图并行推进与历史强证据回看。",
    defaultModuleIds: ["today-stream", "goal-board", "history-signal"]
  }
];

export const dashboardModuleConfigs: ModuleConfig[] = [
  {
    id: "today-stream",
    moduleType: "daily_task_module",
    shell: {
      variant: "stream",
      size: "lg",
      density: "working",
      emphasis: "focus",
      chrome: "standard"
    },
    dataSource: {
      semanticType: "DailyTask",
      ref: "todayTasks"
    },
    renderer: {
      kind: "task-stream",
      mode: "checklist"
    },
    interactions: {
      editable: true,
      reorderable: false,
      expandable: true,
      configurable: true
    }
  },
  {
    id: "goal-focus",
    moduleType: "goal_module",
    shell: {
      variant: "focus",
      size: "lg",
      density: "working",
      emphasis: "focus",
      chrome: "minimal"
    },
    dataSource: {
      semanticType: "GoalNode",
      ref: "goalBlueprints",
      scope: "current"
    },
    renderer: {
      kind: "goal-spotlight",
      mode: "percent"
    },
    interactions: {
      editable: true,
      reorderable: true,
      expandable: true,
      configurable: true
    }
  },
  {
    id: "history-signal",
    moduleType: "history_module",
    shell: {
      variant: "matrix",
      size: "md",
      density: "calm",
      emphasis: "quiet",
      chrome: "minimal"
    },
    dataSource: {
      semanticType: "ActivityDay",
      ref: "historyProfile.activityColumns"
    },
    renderer: {
      kind: "contribution-grid",
      mode: "color_emoji_status"
    },
    interactions: {
      editable: false,
      reorderable: true,
      expandable: false,
      configurable: true
    }
  }
];

export const historyProfile: HistoryProfile = {
  name: "Jilin Agri-Dev",
  tagline: "后端探索者 · 自律主义",
  badges: [
    { id: "night-watcher", label: "守夜人", icon: "✦", unlocked: true },
    { id: "quick-draw", label: "快枪手", icon: "✦", unlocked: true },
    { id: "breaker", label: "破局者", icon: "✦", unlocked: true },
    { id: "summit", label: "远峰", icon: "✦", unlocked: false }
  ],
  activityColumns: [
    [{ id: "a1", level: 0 }, { id: "a2", level: 1 }, { id: "a3", level: 0 }, { id: "a4", level: 2 }],
    [{ id: "b1", level: 1 }, { id: "b2", level: 2 }, { id: "b3", level: 0 }, { id: "b4", level: 3 }],
    [{ id: "c1", level: 0 }, { id: "c2", level: 0 }, { id: "c3", level: 1 }, { id: "c4", level: 2 }],
    [{ id: "d1", level: 2 }, { id: "d2", level: 1 }, { id: "d3", level: 3 }, { id: "d4", level: 1 }],
    [{ id: "e1", level: 1 }, { id: "e2", level: 0 }, { id: "e3", level: 2 }, { id: "e4", level: 4 }],
    [{ id: "f1", level: 0 }, { id: "f2", level: 1 }, { id: "f3", level: 2 }, { id: "f4", level: 2 }],
    [{ id: "g1", level: 0 }, { id: "g2", level: 0 }, { id: "g3", level: 1 }, { id: "g4", level: 1 }],
    [{ id: "h1", level: 2 }, { id: "h2", level: 3 }, { id: "h3", level: 1 }, { id: "h4", level: 0 }],
    [{ id: "i1", level: 1 }, { id: "i2", level: 2 }, { id: "i3", level: 2 }, { id: "i4", level: 3 }],
    [{ id: "j1", level: 0 }, { id: "j2", level: 0 }, { id: "j3", level: 1 }, { id: "j4", level: 4 }],
    [{ id: "k1", level: 1 }, { id: "k2", level: 2 }, { id: "k3", level: 3 }, { id: "k4", level: 1 }],
    [{ id: "l1", level: 2 }, { id: "l2", level: 1 }, { id: "l3", level: 4 }, { id: "l4", level: 2 }],
    [{ id: "m1", level: 0 }, { id: "m2", level: 1 }, { id: "m3", level: 2 }, { id: "m4", level: 1 }],
    [{ id: "n1", level: 0 }, { id: "n2", level: 2 }, { id: "n3", level: 1 }, { id: "n4", level: 2 }],
    [{ id: "o1", level: 1 }, { id: "o2", level: 3 }, { id: "o3", level: 2 }, { id: "o4", level: 1 }],
    [{ id: "p1", level: 0 }, { id: "p2", level: 1 }, { id: "p3", level: 0 }, { id: "p4", level: 2 }],
    [{ id: "q1", level: 2 }, { id: "q2", level: 2 }, { id: "q3", level: 1 }, { id: "q4", level: 3 }],
    [{ id: "r1", level: 1 }, { id: "r2", level: 4 }, { id: "r3", level: 2 }, { id: "r4", level: 1 }],
    [{ id: "s1", level: 0 }, { id: "s2", level: 0 }, { id: "s3", level: 1 }, { id: "s4", level: 0 }],
    [{ id: "t1", level: 1 }, { id: "t2", level: 2 }, { id: "t3", level: 2 }, { id: "t4", level: 4 }],
    [{ id: "u1", level: 0 }, { id: "u2", level: 1 }, { id: "u3", level: 2 }, { id: "u4", level: 2 }],
    [{ id: "v1", level: 1 }, { id: "v2", level: 3 }, { id: "v3", level: 1 }, { id: "v4", level: 0 }],
    [{ id: "w1", level: 0 }, { id: "w2", level: 2 }, { id: "w3", level: 3 }, { id: "w4", level: 1 }],
    [{ id: "x1", level: 1 }, { id: "x2", level: 2 }, { id: "x3", level: 4 }, { id: "x4", level: 2 }]
  ],
  timeline: [
    {
      id: "timeline-1",
      date: "2026.07.19",
      title: "完成 MySQL 选型分析报告设计",
      description: "整理了关于 Explain 中 index 降级为 ALL 的核心场景与排查手账。"
    },
    {
      id: "timeline-2",
      date: "2026.07.18",
      title: "设计畜牧信息化数据字典模型",
      description: "利用 Minor 阶段积累的数据库知识，优化并隔离了特定实体的多对多映射流转。"
    }
  ]
};
