import type { ProgressMode } from "@/lib/types";

type ProgressContract = {
  summaryKind: string;
  activityKind: "builtin" | "custom";
  motionProfile: string;
  historySnapshotRule: string;
};

export const progressContracts: Record<ProgressMode, ProgressContract> = {
  numeric: {
    summaryKind: "numeric-ratio",
    activityKind: "builtin",
    motionProfile: "numeric-tween-fill",
    historySnapshotRule: "daily-numeric-delta"
  },
  percent: {
    summaryKind: "percent-label",
    activityKind: "builtin",
    motionProfile: "percent-fill-growth",
    historySnapshotRule: "daily-percent-delta"
  },
  checklist: {
    summaryKind: "checklist-rollup",
    activityKind: "builtin",
    motionProfile: "checklist-cascade",
    historySnapshotRule: "daily-item-completion"
  },
  status: {
    summaryKind: "status-chip",
    activityKind: "builtin",
    motionProfile: "status-shift",
    historySnapshotRule: "daily-status-transition"
  },
  time_elapsed: {
    summaryKind: "elapsed-window",
    activityKind: "builtin",
    motionProfile: "date-scale-update",
    historySnapshotRule: "daily-manual-checkpoint"
  },
  time_spent: {
    summaryKind: "time-spent-ratio",
    activityKind: "builtin",
    motionProfile: "time-counter-growth",
    historySnapshotRule: "daily-time-delta"
  },
  weighted_milestone: {
    summaryKind: "weighted-milestone-rollup",
    activityKind: "builtin",
    motionProfile: "milestone-node-propagation",
    historySnapshotRule: "daily-weighted-node-delta"
  },
  deliverable_list: {
    summaryKind: "deliverable-rollup",
    activityKind: "builtin",
    motionProfile: "deliverable-completion-cascade",
    historySnapshotRule: "daily-deliverable-delta"
  },
  kanban: {
    summaryKind: "kanban-stage-summary",
    activityKind: "builtin",
    motionProfile: "kanban-lane-transfer",
    historySnapshotRule: "daily-column-transition"
  },
  color_emoji_status: {
    summaryKind: "signal-label-summary",
    activityKind: "builtin",
    motionProfile: "signal-chip-transition",
    historySnapshotRule: "daily-signal-transition"
  }
};

export function createProgressRecord<
  TMode extends ProgressMode,
  TRaw extends Record<string, unknown>
>(
  mode: TMode,
  raw: TRaw,
  completionRule: {
    kind: string;
    target?: unknown;
  }
) {
  const contract = progressContracts[mode];

  return {
    mode,
    raw,
    completionRule,
    summaryAdapter: {
      kind: contract.summaryKind,
      version: "1.0.0"
    },
    activityAdapter: {
      kind: contract.activityKind,
      version: "1.0.0"
    },
    motionProfile: contract.motionProfile,
    historySnapshotRule: contract.historySnapshotRule
  };
}
