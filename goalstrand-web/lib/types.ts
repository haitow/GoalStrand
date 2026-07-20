export type ModuleType =
  | "dashboard_widget"
  | "daily_task_module"
  | "goal_module"
  | "history_module"
  | "config_module";

export type ShellSize = "xs" | "sm" | "md" | "lg" | "xl";
export type DensityBand = "calm" | "working" | "compact";
export type ShellEmphasis = "quiet" | "normal" | "focus" | "ritual";
export type ShellChrome = "minimal" | "standard" | "elevated";

export type ModuleConfig = {
  id: string;
  moduleType: ModuleType;
  shell: {
    variant: string;
    size: ShellSize;
    density: DensityBand;
    emphasis: ShellEmphasis;
    chrome: ShellChrome;
  };
  dataSource: {
    semanticType: string;
    ref: string;
    scope?: string;
    aggregation?: string;
  };
  renderer: {
    kind: string;
    mode?: string;
    options?: Record<string, unknown>;
  };
  interactions: {
    editable: boolean;
    reorderable: boolean;
    expandable: boolean;
    configurable: boolean;
  };
  states?: Record<string, unknown>;
};

export type ProgressMode =
  | "numeric"
  | "percent"
  | "checklist"
  | "status"
  | "time_elapsed"
  | "time_spent"
  | "weighted_milestone"
  | "deliverable_list"
  | "kanban"
  | "color_emoji_status";

export type ProgressRecord = {
  mode: ProgressMode;
  raw: unknown;
  completionRule: {
    kind: string;
    target?: unknown;
  };
  summaryAdapter: {
    kind: string;
    version: string;
  };
  activityAdapter: {
    kind: "builtin" | "custom";
    version: string;
  };
  motionProfile: string;
  historySnapshotRule: string;
};

export type TheaterSceneId = "algo-hot100" | "mysql-milestones";

export type PercentageTheaterScene = {
  id: TheaterSceneId;
  variant: "percentage";
  title: string;
  progressValue: number;
  progressLabel: string;
  hint: string;
};

export type MilestoneNode = {
  id: string;
  title: string;
  description: string;
  status: "completed" | "current" | "pending";
};

export type MilestoneTheaterScene = {
  id: TheaterSceneId;
  variant: "milestone";
  title: string;
  nodes: MilestoneNode[];
};

export type TheaterScene = PercentageTheaterScene | MilestoneTheaterScene;

export type TodayTask = {
  id: string;
  title: string;
  description: string;
  targetGoalId: string;
  theaterSceneId: TheaterSceneId;
  progress: ProgressRecord;
};

export type GoalBlueprint = {
  id: string;
  title: string;
  description: string;
  theaterSceneId: TheaterSceneId;
  progress: ProgressRecord;
};

export type ScaffoldAction = {
  id: string;
  label: string;
  description: string;
};

export type ActivityDay = {
  id: string;
  level: 0 | 1 | 2 | 3 | 4;
};

export type Badge = {
  id: string;
  label: string;
  icon: string;
  unlocked: boolean;
};

export type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  description: string;
};

export type HistoryProfile = {
  name: string;
  tagline: string;
  badges: Badge[];
  activityColumns: ActivityDay[][];
  timeline: TimelineEntry[];
};

export type DashboardArchetype = {
  id: string;
  name: "Today Focus Desk" | "Goal Progress Desk" | "Multi-Track Progress Desk";
  description: string;
  defaultModuleIds: string[];
};
