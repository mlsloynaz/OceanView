import { useEffect, useState } from "react";
import { apiFetch, errorMessageFromBody, readResponseBody } from "@/shared/api/api-fetch";

type Horizon = {
  measurable?: number;
  successful?: number;
  unsuccessful?: number;
};

type Comparison = {
  matched?: number;
  magEarlier?: number;
  alarmEarlier?: number;
  medianLeadMinutes?: number | null;
};

type TickerReport = {
  symbol: string;
  magSignals?: number;
  paths?: Record<string, number>;
  horizon15?: Horizon;
  alarms?: number;
  comparison?: Comparison;
};

type Suggestion = {
  target?: string;
  statement?: string;
  applied?: boolean;
  evidence?: Record<string, unknown>;
};

type LearningReportBody = {
  available?: boolean;
  message?: string;
  error?: string;
  tradeDate?: string;
  generatedAt?: string;
  alarmVersion?: string;
  ruleKeys?: string[];
  researchOnly?: boolean;
  productionModified?: boolean;
  tickers?: TickerReport[];
  spx?: {
    symbol?: string;
    note?: string;
    signals?: number;
    paths?: Record<string, number>;
  };
  suggestions?: Suggestion[];
};

export function LearningReport() {
  const [report, setReport] = useState<LearningReportBody | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await apiFetch("/market/agent/learning");
        const body = (await readResponseBody(response)) as LearningReportBody | null;
        if (!response.ok) {
          throw new Error(errorMessageFromBody(body, "The learning report could not be loaded."));
        }
        if (!cancelled) setReport(body ?? { available: false });
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "The learning report could not be loaded.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return <p className="text-sm text-rose-300">{error}</p>;
  }
  if (!report) {
    return <p className="text-sm text-ocean-sand">Loading the 7:00 PM report…</p>;
  }
  if (!report.available) {
    return (
      <p className="text-sm text-ocean-sand">
        {report.message || "No 7:00 PM report is stored yet. The job runs on weekdays after the close."}
      </p>
    );
  }

  const suggestions = report.suggestions ?? [];
  const tickers = report.tickers ?? [];

  return (
    <div className="space-y-4">
      <p className="text-sm text-ocean-sand">
        Session {report.tradeDate || "—"} · written {report.generatedAt || "—"} · alarm{" "}
        {report.alarmVersion || (report.ruleKeys || []).join(", ") || "—"}
        {report.productionModified ? "" : " · suggestions are not applied"}
      </p>

      <section className="space-y-2">
        <h2 className="text-sm font-medium text-ocean-foam">Suggestions</h2>
        {suggestions.length === 0 ? (
          <p className="text-sm text-ocean-sand">None for this session.</p>
        ) : (
          <ul className="space-y-2">
            {suggestions.map((item, index) => (
              <li
                key={`${item.target || "note"}-${index}`}
                className="rounded-md border border-ocean-mid/40 bg-ocean-deep/30 px-3 py-2 text-sm text-ocean-sand"
              >
                <span className="text-ocean-foam">{labelFor(item.target)}</span>
                {item.applied ? " · applied" : " · not applied"}
                <p className="mt-1">{item.statement}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-medium text-ocean-foam">Mag Last by ticker</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm text-ocean-sand">
            <thead className="text-[11px] uppercase tracking-wide text-ocean-foam/80">
              <tr>
                <th className="py-1 pr-3 font-medium">Ticker</th>
                <th className="py-1 pr-3 font-medium">Mag signals</th>
                <th className="py-1 pr-3 font-medium">15m success</th>
                <th className="py-1 pr-3 font-medium">Alarms</th>
                <th className="py-1 pr-3 font-medium">Mag first</th>
                <th className="py-1 font-medium">Alarm first</th>
              </tr>
            </thead>
            <tbody>
              {tickers.map((row) => (
                <tr key={row.symbol} className="border-t border-ocean-mid/30">
                  <td className="py-1.5 pr-3 text-ocean-foam">{row.symbol}</td>
                  <td className="py-1.5 pr-3">
                    {row.magSignals ?? 0}
                    {pathText(row.paths)}
                  </td>
                  <td className="py-1.5 pr-3">
                    {row.horizon15?.successful ?? 0}/{row.horizon15?.measurable ?? 0}
                  </td>
                  <td className="py-1.5 pr-3">{row.alarms ?? 0}</td>
                  <td className="py-1.5 pr-3">{row.comparison?.magEarlier ?? 0}</td>
                  <td className="py-1.5">{row.comparison?.alarmEarlier ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-1">
        <h2 className="text-sm font-medium text-ocean-foam">SPX indicator</h2>
        <p className="text-sm text-ocean-sand">
          {report.spx?.signals ?? 0} signals on {report.spx?.symbol || "SPY"}
          {pathText(report.spx?.paths)}. {report.spx?.note}
        </p>
      </section>
    </div>
  );
}

function labelFor(target: string | undefined): string {
  if (target === "mag_last") return "Mag Last";
  if (target === "active_alarm") return "Active alarm";
  if (target === "both") return "Both";
  return target || "Note";
}

function pathText(paths: Record<string, number> | undefined): string {
  if (!paths) return "";
  const parts = Object.entries(paths).map(([name, count]) => `${name} ${count}`);
  return parts.length ? ` (${parts.join(", ")})` : "";
}
