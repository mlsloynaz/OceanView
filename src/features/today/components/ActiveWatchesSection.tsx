import { Link } from "react-router-dom";
import { useAlarms } from "@/features/alarms/AlarmsProvider";
import { alarmsPath } from "@/features/alarms/lib/alarm-routes";
import { TodaySection } from "./TodaySection";

export function ActiveWatchesSection() {
  const alarms = useAlarms();
  const running = alarms.runningCount;
  const met = alarms.metCount;

  return (
    <TodaySection
      id="today-active-watches"
      title="Alarms"
      subtitle="Open the Alarms page for the ticker grid and the alarms that fire on it"
      actions={
        <Link
          to={alarmsPath()}
          className="rounded-md bg-ocean-teal px-3 py-1.5 text-xs font-semibold text-ocean-deep hover:brightness-110"
        >
          Open Alarms
        </Link>
      }
    >
      <p className="text-sm text-ocean-sand">
        {running > 0
          ? `${running} watch${running === 1 ? "" : "es"} polling`
          : "No watches polling"}
        {met > 0 ? ` · ${met} in enter/exit cycle` : ""}
        {". "}
        <Link to={alarmsPath()} className="text-ocean-teal hover:underline">
          Alarm grid
        </Link>
      </p>
    </TodaySection>
  );
}
