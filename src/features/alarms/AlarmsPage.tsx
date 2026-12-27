import { useEffect } from "react";
import { MovementWatchPanel } from "@/features/market/alarm/MovementWatchPanel";
import { AlarmsViewToggle } from "./AlarmsViewToggle";
import { useAlarms } from "./AlarmsProvider";

export function AlarmsPage() {
  const alarms = useAlarms();

  useEffect(() => {
    if (alarms.timeMode !== "live") alarms.setTimeMode("live");
  }, [alarms.timeMode, alarms.setTimeMode]);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-xl font-semibold text-ocean-foam sm:text-2xl">
          Alarms
        </h1>
        <AlarmsViewToggle />
      </div>
      <MovementWatchPanel
        job={alarms.orb5mAutoJob}
        tickers={alarms.tickers}
        tickersLoading={alarms.tickersLoading}
        onJobChange={alarms.applyMovementWatchJob}
      />
    </div>
  );
}
