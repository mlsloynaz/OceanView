import { describe, expect, it } from "vitest";
import { cardsFromJobs, hiddenJobStatusType } from "./display";
import type { JobStatusEntry } from "./types";

function job(jobType: string): JobStatusEntry {
  return {
    jobType,
    lastRun: {
      runId: "",
      kind: null,
      status: "idle",
      trigger: null,
      message: null,
      startedAt: null,
      finishedAt: null,
    },
  };
}

describe("job status cards", () => {
  it("hides cache rows and the retired job cards", () => {
    expect(hiddenJobStatusType("gap_forecast")).toBe(true);
    expect(hiddenJobStatusType("hour_regime_blocked")).toBe(true);
    expect(hiddenJobStatusType("lab_orb_breakout")).toBe(true);
    expect(hiddenJobStatusType("lab1_monitor")).toBe(true);
    expect(hiddenJobStatusType("learning_outcomes")).toBe(true);
    expect(hiddenJobStatusType("orb_auto_monitor")).toBe(true);
    expect(hiddenJobStatusType("orb5m_auto_monitor")).toBe(true);
    expect(hiddenJobStatusType("board_prior_spy_20261104")).toBe(true);
    expect(hiddenJobStatusType("board_prior_nflx")).toBe(true);
    expect(hiddenJobStatusType("board_snap_nvda")).toBe(true);
    expect(hiddenJobStatusType("board_snapshot")).toBe(true);
    expect(hiddenJobStatusType("board_etf_5m")).toBe(true);
    expect(hiddenJobStatusType("board_premarket")).toBe(true);
    expect(hiddenJobStatusType("movement_watch")).toBe(false);
  });

  it("keeps the operational jobs on the status page", () => {
    const cards = cardsFromJobs([
      job("gap_forecast"),
      job("hour_regime_blocked"),
      job("lab_orb_breakout"),
      job("lab1_monitor"),
      job("learning_outcomes"),
      job("orb_auto_monitor"),
      job("orb5m_auto_monitor"),
      job("board_prior_tsla"),
      job("board_prior_nflx_20261103"),
      job("board_prior_nvda"),
      job("board_snap_orcl"),
      job("board_etf_5m"),
      job("board_premarket"),
      job("board_prior_v_20261104"),
      job("trend_profile"),
      job("movement_watch"),
      job("candles"),
    ]);
    expect(cards.map((card) => card.jobType)).toEqual([
      "trend_profile",
      "movement_watch",
      "candles",
    ]);
  });
});
