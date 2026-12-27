/** Playbooks retired from Strategy, SemiFinal, Premarket, and Market. Rules stay. */

export const RETIRED_STRATEGY_IDS = new Set([
  "estrategia-03",
  "estrategia-04",
  "estrategia-05",
  "orb-5m",
]);

export function isRetiredStrategy(strategyId: string | null | undefined): boolean {
  return RETIRED_STRATEGY_IDS.has(String(strategyId || "").trim());
}

export function dropRetiredStrategies<T extends { id?: string; strategyId?: string }>(
  rows: T[] | null | undefined,
): T[] {
  return (rows ?? []).filter((row) => !isRetiredStrategy(row.id || row.strategyId));
}
