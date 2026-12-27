import { useEffect, useState } from "react";
import { cn } from "@/shared/lib/cn";
import type { CatalogTicker } from "@/features/admin/tickers/types";
import {
  setMovementWatchLive,
  type MovementWatchJobStatus,
} from "./alarm-client";
import { ActiveTickerBoard } from "./ActiveTickerBoard";
import { AlarmSignalStrip, alarmStripTags } from "./AlarmSignalStrip";
import { useAlarms } from "@/features/alarms/AlarmsProvider";

function regularHoursNow(now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = value("weekday");
  if (weekday === "Sat" || weekday === "Sun") return false;
  const minutes = Number(value("hour")) * 60 + Number(value("minute"));
  return minutes >= 9 * 60 + 30 && minutes < 16 * 60;
}

const BTN =
  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export function MovementWatchNotices({ job }: { job: MovementWatchJobStatus | null }) {
  if (!job?.schwabAuthError && !job?.cycleMissed) return null;
  return (
    <div className="space-y-1">
      {job.schwabAuthError ? (
        <p
          role="alert"
          className="rounded-md border border-ocean-danger/50 bg-ocean-danger/10 px-2 py-1 text-[11px] font-semibold text-ocean-danger"
        >
          {job.schwabAuthError}
        </p>
      ) : null}
      {job.cycleMissed ? (
        <p
          role="alert"
          className="rounded-md border border-amber-400/50 bg-amber-500/10 px-2 py-1 text-[11px] font-semibold text-amber-200"
        >
          {job.cycleMissedNote || "A cycle was missed. The next check has started."}
        </p>
      ) : null}
    </div>
  );
}

type Props = {
  job: MovementWatchJobStatus | null;
  tickers: CatalogTicker[];
  tickersLoading?: boolean;
  /** After live starts or the catalog changes — parent refreshes watches. */
  onJobChange: (job: MovementWatchJobStatus) => void;
};

export function MovementWatchPanel({
  job,
  tickers,
  tickersLoading,
  onJobChange,
}: Props) {
  const jobStatus = job?.status ?? "idle";
  const sessionOpen = typeof job?.marketOpen === "boolean" ? job.marketOpen : regularHoursNow();
  const premarket = job?.premarket === true;
  const live = (sessionOpen || premarket) && (Boolean(job?.live) || jobStatus === "running");

  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [windowBlocked, setWindowBlocked] = useState(false);
  const alarms = useAlarms();

  useEffect(() => {
    if (!job) return;
    if (!(sessionOpen || premarket) || live) return;
    let cancel = false;
    void setMovementWatchLive(true)
      .then((next) => {
        if (!cancel) onJobChange(next);
      })
      .catch((err: unknown) => {
        if (!cancel) {
          setError(err instanceof Error ? err.message : "Failed to start live grid checks.");
        }
      });
    return () => {
      cancel = true;
    };
  }, [job, live, onJobChange, premarket, sessionOpen]);

  useEffect(() => {
    if (!live) return;
    setRefreshKey((value) => value + 1);
    const timer = window.setInterval(() => setRefreshKey((value) => value + 1), 60_000);
    return () => window.clearInterval(timer);
  }, [live]);

  const boardTickers = tickers
    .filter((ticker) => ticker.active !== false)
    .map((ticker) => ({
      symbol: ticker.symbol.trim().toUpperCase(),
      name: ticker.name ?? undefined,
    }))
    .filter((ticker) => ticker.symbol);

  return (
    <section className="space-y-3" aria-label="Alarm grid">
      <MovementWatchNotices job={job} />

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-medium text-ocean-foam">
            Active tickers ({boardTickers.length})
            {live ? " · 1m updates every 30s" : ""}
          </p>
          <button
            type="button"
            className={cn(BTN, "border border-ocean-mid/40 text-ocean-foam")}
            onClick={() => {
              const opened = window.open(
                `${window.location.origin}/alarms/thumbnails`,
                "oceanview-thumbnail-grid",
                "popup=yes,width=1600,height=1000",
              );
              if (!opened || opened.closed) {
                setWindowBlocked(true);
                return;
              }
              setWindowBlocked(false);
              opened.focus();
            }}
          >
            Open full screen
          </button>
        </div>
        {windowBlocked ? (
          <p className="text-[11px] text-ocean-sand">Allow pop-ups for OceanView to open the thumbnail window.</p>
        ) : null}
        <AlarmSignalStrip tags={alarmStripTags(alarms.alarmPopup)} onClose={alarms.dismissAlarmPopup} />
        {tickersLoading ? (
          <p className="text-[11px] text-ocean-sand">Loading tickers…</p>
        ) : (
          <ActiveTickerBoard
            tickers={boardTickers}
            refreshKey={refreshKey}
            live={live}
            alertTags={alarmStripTags(alarms.alarmPopup)}
          />
        )}
      </div>

      {error ? (
        <p className="text-xs text-ocean-danger" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}
