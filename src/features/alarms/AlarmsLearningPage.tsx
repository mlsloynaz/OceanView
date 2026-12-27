import { AlarmsViewToggle } from "./AlarmsViewToggle";
import { LearningReport } from "./LearningReport";

export function AlarmsLearningPage() {
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-xl font-semibold text-ocean-foam sm:text-2xl">
          Alarms
        </h1>
        <AlarmsViewToggle />
      </div>
      <p className="text-sm text-ocean-sand">
        Mag Last on each ticker, the active alarm, and the SPX indicator. Suggestions stay unapplied.
      </p>
      <LearningReport />
    </div>
  );
}
