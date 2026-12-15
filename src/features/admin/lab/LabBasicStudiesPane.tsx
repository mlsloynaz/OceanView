import type { ReactNode } from "react";
import { AdminExpandedPane } from "@/features/admin/components/AdminExpandedPane";

type Props = {
  onBack: () => void;
};

function StudyCard({
  name,
  question,
  children,
}: {
  name: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-lg border border-ocean-mid/40 bg-ocean-deep/20 px-3 py-3">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ocean-sand">{name}</p>
      <h3 className="mt-1 text-sm font-semibold text-ocean-foam">{question}</h3>
      <div className="mt-2 space-y-2 text-[13px] leading-relaxed text-ocean-sand">{children}</div>
    </section>
  );
}

export function LabBasicStudiesPane({ onBack }: Props) {
  return (
    <AdminExpandedPane
      id="admin-lab-basic-studies"
      title={
        <span className="inline-flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="rounded border border-ocean-mid/50 px-2 py-0.5 text-xs font-medium text-ocean-sand hover:border-ocean-teal/50 hover:text-ocean-foam"
          >
            ← Lab
          </button>
          <span>Basic studies</span>
        </span>
      }
      subtitle="Measures are in the API. This pane waits until you ask to run them."
    >
      <div className="space-y-3">
        <StudyCard
          name="basic-candle pattern"
          question="On the 1-minute chart, what share of reversals follow a trend already marked by weakening candles?"
        >
          <p>
            A weakening pattern candle marks the trend that is still going. It is the fade before
            the turn. A candle counts when any of these is true:
          </p>
          <ul className="list-disc space-y-1 pl-4">
            <li>
              Rejection. The body is at most 35% of the high–low range, and the wick against the
              trend is at least twice the body. An uptrend prints a shooting star. A downtrend
              prints a hammer.
            </li>
            <li>
              Shrink. The body is at most half the previous candle’s body, and the candle does not
              make a new high in an uptrend or a new low in a downtrend.
            </li>
            <li>Stall. The close stays inside the previous candle’s high-to-low range.</li>
          </ul>
          <p>
            The trend is marked when at least two of the five completed bars before the reversal
            are one of those shapes. The reversal is a pullback that ends when EMA 10 crosses EMA
            21. The first five minutes of the session are left out. The result is that share, in
            percent.
          </p>
        </StudyCard>
        <StudyCard
          name="basic-sma200"
          question="For each ticker, how long on average until price touches SMA 200 on the timeframe you pick?"
        >
          <p>
            The timeframe is 1m, 5m, 15m, or 1h. SMA 200 is the average of the last 200 closes on
            that timeframe. A touch is a bar whose low–high range meets the average.
          </p>
          <p>
            The clock starts on the first bar away from SMA 200 and stops on the next touch. The
            wait is those away bars, also expressed in minutes (bars times the timeframe). A wait
            still open when the session ends is left out. Each ticker keeps its own average. The
            summary is the average of those ticker averages.
          </p>
        </StudyCard>
      </div>
    </AdminExpandedPane>
  );
}
