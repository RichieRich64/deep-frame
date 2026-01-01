export type FocusType = "DEEP" | "SHALLOW" | "LEARNING" | "REVIEW";

export type FocusSessionStatus =
  | "ACTIVE"
  | "PAUSED"
  | "COMPLETED"
  | "ABANDONED";

export type DistractionType =
  | "SLACK"
  | "EMAIL"
  | "CONTEXT_SWITCH"
  | "EXTERNAL"
  | "FATIGUE"
  | "OTHER";

export interface FocusIntent {
  title: string;
  description?: string;
  focusType: FocusType;
  expectedDuration?: number;
}

export interface PauseInterval {
  startedAt: Date;
  endedAt?: Date;
}

export interface Distraction {
  id: string;
  type: DistractionType;
  occurredAt: Date;
  note?: string;
}

export interface FocusReflection {
  outcome: "SUCCESS" | "PARTIAL" | "FAILED";
  energyAfter: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface FocusSessionMeta {
  mode: "TIMED" | "OPEN_ENDED";
  plannedDuration?: number;
  timezone: string;
  client: "WEB" | "MOBILE";
}
