// ============================================================
// FEA Dashboard — Data Models
// ============================================================

export type Trend = 'up' | 'down' | 'flat' | 'none';
export type Accent = 'blue' | 'red' | 'green' | 'amber';

export interface Kpi {
  label: string;
  value: string;
  caption: string;
  accent: Accent;
  /** optional small note shown beneath caption */
  note?: string;
}

/** A single bar in a vertical bar chart */
export interface BarPoint {
  label: string;
  value: number | null; // null = n/a
}

/** A single point in a line chart */
export interface LinePoint {
  label: string;
  value: number;        // running staff count
  delta: number;        // net change vs previous
}

/** Watch-list / ranked-list row */
export interface RankRow {
  rank: number;
  title: string;
  subtitle: string;
  value: string;        // e.g. "64%"
  emphasis?: 'red' | 'green' | 'amber';
}

/** Horizontal AM-ranking bar */
export interface AmBar {
  name: string;
  hierarchy: string;    // "Deepak Verma / Sudeep Bajpai"
  value: number;        // percentage
}

/** RM branch-growth row (expandable) */
export interface RmGrowth {
  rm: string;
  activeBranches: number;
  growth: string;       // "12.7%"
  pipeline: number;
  milestone: number;
  status: string;       // "On track: +16 / month needed"
  onTrack: boolean;
  areaManagers: { name: string; branches: string; growth: string }[];
}

/** Area-manager performance table row */
export interface AmPerformance {
  rank: number;
  am: string;
  state: string;
  rm: string;
  latest: string;
  avg4w: string;
}

/** Reason category for dropouts */
export interface ReasonCategory {
  id: number;
  label: string;
}
