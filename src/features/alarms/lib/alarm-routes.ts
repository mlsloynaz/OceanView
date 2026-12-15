export type AlarmsTab = "strategy" | "movement" | "learning";

export const ALARMS_TABS: AlarmsTab[] = ["movement", "strategy", "learning"];

export const ALARMS_TAB_LABELS: Record<AlarmsTab, string> = {
  strategy: "Strategy confirms",
  movement: "Movement / Breakout",
  learning: "Learning",
};

export function isAlarmsTab(value: string | undefined): value is AlarmsTab {
  return ALARMS_TABS.includes(value as AlarmsTab);
}

export function alarmsPath(tab: AlarmsTab = "movement"): string {
  return `/alarms/${tab}`;
}

export function defaultAlarmsTab(): AlarmsTab {
  return "movement";
}
