export type CatalogTicker = {
  symbol: string;
  name: string | null;
  isFavorite: boolean;
  active: boolean;
};

export type CatalogTickersResponse = {
  tickers: CatalogTicker[];
};

export type TickerCatalogFilter = "all" | "active" | "inactive";

export type TickerMovementProfileEntry = {
  symbol: string;
  outcome: string;
  message?: string | null;
  updatedAt?: string | null;
  historyBars?: number | null;
  profile: import("@/features/premarket/types").MovementProfile | null;
};

export type BestFitMetrics = {
  sampleSize?: number | null;
  moveCapPct?: number | null;
  stretchMoveCapPct?: number | null;
  expectedMaePct?: number | null;
  p75MaePct?: number | null;
  p90MaePct?: number | null;
  averageMaePct?: number | null;
  p75MfePct?: number | null;
  p90MfePct?: number | null;
  averageMfePct?: number | null;
  winRate?: number | null;
  atrPct?: number | null;
  suggestedStopPct?: number | null;
  pullbackPct?: number | null;
  timeToTargetBars?: number | null;
  reachProb5?: number | null;
  reachProb10?: number | null;
  reachProb12?: number | null;
  timeframe?: string | null;
  historyStart?: string | null;
  historyEnd?: string | null;
  /** Last close used to convert % → $ (from movement profile). */
  referencePrice?: number | null;
  moveCapDollars?: number | null;
  expectedMaeDollars?: number | null;
  p75MaeDollars?: number | null;
  p90MaeDollars?: number | null;
  suggestedStopDollars?: number | null;
  atrDollars?: number | null;
  expectedExitPrice?: number | null;
};

export type BestFitWatchlistRow = {
  rank: number;
  symbol: string;
  name?: string | null;
  currentlyActive?: boolean;
  score: number;
  tier: string;
  reasons: string[];
  metrics: BestFitMetrics;
};

export type BestFitSkippedRow = {
  symbol: string;
  name?: string | null;
  reason?: string | null;
};

export type BestFitWatchlistResponse = {
  kind?: string;
  resolvedAt: string | null;
  limit: number;
  universeSize: number;
  scoredCount: number;
  skippedCount: number;
  /** Suggested top N (for tradable sampling source). */
  watchlist: BestFitWatchlistRow[];
  /** All scored tickers, best first. Prefer this for display. */
  ranked?: BestFitWatchlistRow[];
  skipped: BestFitSkippedRow[];
  skipReasons?: Record<string, number>;
  activation?: {
    applied?: boolean;
    activated?: string[];
    deactivated?: string[];
    message?: string;
  } | null;
  message?: string | null;
};

export type BestFitOrb5mMetrics = {
  sampleSize?: number | null;
  eventCount?: number | null;
  followedPct?: number | null;
  earned20Pct?: number | null;
  earned35Pct?: number | null;
  succeedNextEq1hTrendCount?: number | null;
  succeedNextEq1hTrendPct?: number | null;
  succeedNextWithVolCount?: number | null;
  succeedNextWithVolPct?: number | null;
  withTrendPct?: number | null;
  againstTrendPct?: number | null;
  withVwapFollowCount?: number | null;
  withVwapPct?: number | null;
  againstVwapPct?: number | null;
  vwapMinusTrendPct?: number | null;
  withFrozenVwapFollowCount?: number | null;
  withFrozenVwapPct?: number | null;
  againstFrozenVwapPct?: number | null;
  frozenVwapMinusLivePct?: number | null;
  alarmStackCount?: number | null;
  alarmStackPct?: number | null;
  alarmStackVolCount?: number | null;
  alarmStackVolPct?: number | null;
  stayedBeyondOrPct?: number | null;
  signalRatePct?: number | null;
  sessionsInRange?: number | null;
  sessionsWithOpeningRange?: number | null;
  mostProbableHourEt?: string | null;
  avgReturnToSma10Pct?: number | null;
  sma10TurnCount?: number | null;
  sma10TurnPct?: number | null;
  medianSma10TurnGapPct?: number | null;
  mostFrequentSma10TurnGapPct?: number | null;
  avgSma10TurnGapPct?: number | null;
  referencePrice?: number | null;
  sma10TurnGapDollars?: number | null;
  avgMfePct?: number | null;
  avgMaePct?: number | null;
  callCount?: number | null;
  putCount?: number | null;
  timeframe?: string | null;
  historyStart?: string | null;
  historyEnd?: string | null;
};

export type BestFitOrb5mRow = {
  rank: number;
  symbol: string;
  name?: string | null;
  currentlyActive?: boolean;
  score: number;
  tier: string;
  reasons: string[];
  metrics: BestFitOrb5mMetrics;
};

export type BestFitOrb5mResponse = {
  kind?: string;
  status?: string;
  runId?: string | null;
  resolvedAt: string | null;
  startedAt?: string | null;
  finishedAt?: string | null;
  limit: number;
  lookbackDays?: number;
  startDate?: string | null;
  endDate?: string | null;
  universeSize: number;
  scoredCount: number;
  skippedCount: number;
  scannedCount?: number;
  watchlist: BestFitOrb5mRow[];
  ranked?: BestFitOrb5mRow[];
  skipped: BestFitSkippedRow[];
  skipReasons?: Record<string, number>;
  progress?: { done?: number; total?: number };
  currentSymbol?: string | null;
  currentName?: string | null;
  lastScoredSymbol?: string | null;
  lastScoredName?: string | null;
  trigger?: string;
  batchSize?: number;
  batchIntervalSeconds?: number;
  pollIntervalSeconds?: number;
  nextBatchAt?: string | null;
  errors?: Array<{ symbol?: string; error?: string }>;
  message?: string | null;
};

export type BestFitAngleStats = {
  sampleSize?: number;
  mean?: number | null;
  p25?: number | null;
  p50?: number | null;
  p75?: number | null;
};

export type BestFitAngleBucket = {
  label: string;
  sampleSize: number;
  achievedCount: number;
  achievedPct: number;
  medianMfePct?: number | null;
  meanMfePct?: number | null;
};

export type BestFitViaRow = {
  label: string;
  sampleSize: number;
  achievedCount: number;
  achievedPct: number;
};

export type BestFitTrendChangeProfileResponse = {
  kind?: string;
  evaluatedAt?: string | null;
  scoredThisRun?: number;
  pendingCount?: number;
  sampleSize?: number;
  achievedCount?: number;
  achievedPct?: number | null;
  angle?: {
    all?: BestFitAngleStats;
    achieved?: BestFitAngleStats;
    missed?: BestFitAngleStats;
  };
  buckets?: BestFitAngleBucket[];
  bestBucket?: BestFitAngleBucket | null;
  via?: BestFitViaRow[];
  /** 5m only. Average degrees of the entry angle given back on a continuation. */
  retroceso?: {
    sampleSize?: number;
    meanAngleDeg?: number | null;
    meanPctOfTrend?: number | null;
  };
  /** Older 5m jobs: same floor, when the study field was still the 1h angle. */
  suggestedMinHourAngleDeg?: number | null;
  /** p25 of winning trade-side angles (5m EMA 10, or 15m). */
  suggestedMinAngleDeg?: number | null;
  message?: string | null;
};

export type TrendProfileMetric = {
  angleDeg?: number | null;
  separationPct?: number | null;
  pct?: number | null;
  trades?: number | null;
  hits?: number | null;
  earning?: number | null;
  /** Median dollars against the trade, on the trades that still reached the target in 30 minutes. */
  reverse?: number | null;
  /** Share of those trades that also reach the target within 2 hours. Not used to rank. */
  pct2h?: number | null;
  /** Median dollars against the trade, on the trades that still reached the target in 2 hours. */
  reverse2h?: number | null;
};

export type TrendProfileHistory = {
  start?: string | null;
  end?: string | null;
  bars?: number | null;
};

export type TrendPredictThreshold = {
  angleDeg: number;
  signals?: number | null;
  cross5?: number | null;
  cross10?: number | null;
  cross15?: number | null;
  cross20?: number | null;
  cross30?: number | null;
  pct5?: number | null;
  pct10?: number | null;
  pct15?: number | null;
  pct20?: number | null;
  pct30?: number | null;
  earlyPct35?: number | null;
  latePct35?: number | null;
  lateSignals?: number | null;
  medianLead?: number | null;
  medianAngle?: number | null;
  medianAccel?: number | null;
  medianAtrSlope?: number | null;
  medianSep1m?: number | null;
  medianSep5m?: number | null;
  gapNarrowingPct?: number | null;
  medianPriceVsEma10?: number | null;
  medianPriceVsEma21?: number | null;
  medianMinute?: number | null;
};

export type EmaCrossBucket = {
  label: string;
  value?: number | null;
  count: number;
  hits: number;
  pct?: number | null;
};

export type EmaCrossFrame = {
  ang?: number | null;
  sep?: number | null;
  angLabel?: string | null;
  sepLabel?: string | null;
  angPct?: number | null;
  sepPct?: number | null;
  angCount?: number | null;
  sepCount?: number | null;
  ang2?: number | null;
  sep2?: number | null;
  ang2Label?: string | null;
  sep2Label?: string | null;
  ang2Pct?: number | null;
  sep2Pct?: number | null;
  followed2Pct?: number | null;
  time1?: number | null;
  time1Label?: string | null;
  time1Pct?: number | null;
  time1Count?: number | null;
  time2?: number | null;
  time2Label?: string | null;
  time2Pct?: number | null;
  time2Count?: number | null;
  crosses?: number | null;
  followed?: number | null;
  followedPct?: number | null;
  separation?: EmaCrossBucket[] | null;
  angle?: EmaCrossBucket[] | null;
};

export type AlarmFollow = {
  count?: number | null;
  hits?: number | null;
  pct?: number | null;
  ang?: number | null;
  sep?: number | null;
  crosses?: number | null;
  touches?: number | null;
};

export type AlarmStudy = {
  optionA?: AlarmFollow | null;
  optionCurrent?: AlarmFollow | null;
  optionB?: AlarmFollow | null;
  optionC?: AlarmFollow | null;
  optionD?: AlarmFollow | null;
};

export type TrendProfileRow = {
  symbol: string;
  calculatedAt?: string | null;
  note?: string | null;
  m1?: EmaCrossFrame | null;
  m5?: EmaCrossFrame | null;
  alarmStudy?: AlarmStudy | null;
  profile?: {
    "1m"?: EmaCrossFrame;
    "5m"?: EmaCrossFrame;
    alarmStudy?: AlarmStudy;
    "1m-reversal-angl"?: number | null;
    "1m-reversal-cross"?: number | null;
    "1m-reversal-distance"?: number | null;
  } | null;
};

export type TrendProfileResponse = {
  kind: "trendprofile";
  name?: string | null;
  status?: "idle" | "running" | "complete" | "error" | string;
  ranked: TrendProfileRow[];
  missing: string[];
  errors?: { symbol: string; error: string }[];
  progress?: { done?: number; total?: number };
  pollIntervalSeconds?: number;
  calculatedAt?: string | null;
  followDollars?: number;
  windowMinutes?: number;
  lookbackDays?: { "1m"?: number; "5m"?: number };
  message?: string | null;
};

export type TradableSideMetrics = {
  contractCount?: number | null;
  liquidRate?: number | null;
  medianSpreadPct?: number | null;
  medianSpreadDollars?: number | null;
  pctSpreadUnder5Pct?: number | null;
  medianVolume?: number | null;
  medianOpenInterest?: number | null;
  medianMark?: number | null;
};

export type TradableWatchlistRow = {
  rank: number;
  symbol: string;
  name?: string | null;
  stockRank?: number | null;
  stockScore?: number | null;
  score: number;
  tier: string;
  reasons: string[];
  call?: { metrics?: TradableSideMetrics; eligible?: boolean; score?: number } | null;
  put?: { metrics?: TradableSideMetrics; eligible?: boolean; score?: number } | null;
  zoneContractCount?: number | null;
  spot?: number | null;
};

export type TradableProgressRow = {
  symbol: string;
  name?: string | null;
  stockRank?: number | null;
  stockScore?: number | null;
  sampleCount: number;
  minSamplesReady: number;
  ready: boolean;
  lastSampleAt?: string | null;
  typicalBidAskDollars?: number | null;
  typicalBidAskPct?: number | null;
  underlyingMoveDollarsForOption12Pct?: number | null;
  underlyingMovePctForOption12Pct?: number | null;
  /** Soft flag: one day's bid–ask differed from the majority over ~2 weeks. */
  hasSpreadDayWarning?: boolean;
  warnings?: string[];
  spreadDayWarning?: {
    lookbackDays?: number;
    sampleDays?: number;
    majorityMedianDollars?: number | null;
    outlierDays?: Array<{
      day: string;
      dayMedianDollars: number;
      majorityMedianDollars: number;
      gapDollars: number;
      gapPct: number;
      direction: string;
    }>;
    warnings?: string[];
    hasSpreadDayWarning?: boolean;
  } | null;
};

export type TradableWatchlistResponse = {
  kind?: string;
  runId?: string | null;
  status?: string;
  resolvedAt: string | null;
  collectedAt?: string | null;
  startedAt?: string | null;
  finishedAt?: string | null;
  limit: number;
  sourceLimit?: number;
  sourceCount: number;
  minSamplesReady?: number;
  maxSamplesPerRun?: number;
  batchSize?: number;
  batchIntervalSeconds?: number;
  pollIntervalSeconds?: number;
  batchesCompleted?: number;
  minResampleGapMinutes?: number;
  readyCount?: number;
  scoredCount: number;
  skippedCount: number;
  sourceSymbols?: string[];
  bestFitResolvedAt?: string | null;
  progress?: TradableProgressRow[];
  sampledThisRun?: Array<{
    symbol: string;
    sampleCount?: number;
    ready?: boolean;
    typicalBidAskDollars?: number | null;
    underlyingMoveDollarsForOption12Pct?: number | null;
  }>;
  errors?: Array<{ symbol: string; error?: string }>;
  watchlist: TradableWatchlistRow[];
  skipped: BestFitSkippedRow[];
  activation?: {
    applied?: boolean;
    activated?: string[];
    deactivated?: string[];
    message?: string;
  } | null;
  stopRequested?: boolean;
  message?: string | null;
};