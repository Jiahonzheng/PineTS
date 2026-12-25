import { type ParsedTimeframe } from '../timeframe';
import type { ExecutionBudget } from '../security/ExecutionBudget';
/** Request parameters passed to a host {@link MarketTimeSource}. */
export interface MarketTimeRequest extends MarketTimeRange {
    tickerId: string;
    session?: string;
    timeframe: string;
    signal?: AbortSignal;
}
/** Half-open range `[from, to)` in the raw chart candle open-time key space. */
export interface MarketTimeRange {
    from: number;
    to: number;
}
/** Mapping from a raw chart key window `[from, to)` to a UTC-midnight exchange trading day. */
export interface MarketTradingDay extends MarketTimeRange {
    tradingDay: number;
}
/** Mapping from a raw chart key window `[from, to)` to a higher-timeframe period's true open/close times. */
export interface MarketTimePeriod extends MarketTimeRange {
    openTime: number;
    closeTime: number;
}
/** Authoritative half-open `coverage` ranges and non-overlapping `windows` in raw key space. */
export interface MarketTimeCoverage<T> {
    coverage: readonly MarketTimeRange[];
    windows: readonly T[];
}
/** Host-provided calendar snapshot for trading days and/or higher-timeframe periods. */
export interface MarketTimeSnapshot {
    tradingDays?: MarketTimeCoverage<MarketTradingDay>;
    periods?: Readonly<Record<string, MarketTimeCoverage<MarketTimePeriod>>>;
}
/** Async callback resolving host exchange calendars for a dataset and raw key range. */
export type MarketTimeSource = (request: MarketTimeRequest) => Promise<MarketTimeSnapshot | undefined>;
/** One dataset's host market-time data, shared by all of its time built-ins. */
export declare class MarketTimeCache {
    readonly source: MarketTimeSource;
    private _tradingDays?;
    private _periods;
    private _requested;
    private _pending?;
    constructor(source: MarketTimeSource);
    tradingDay(key: number): number | undefined;
    period(chart: ParsedTimeframe | null, target: ParsedTimeframe, key: number, barsBack?: number): MarketTimePeriod | null | undefined;
    load(identity: Omit<MarketTimeRequest, 'from' | 'to' | 'signal'>, keys: readonly number[], budget: ExecutionBudget): Promise<void>;
    private _fetch;
}
export declare function marketTimeCacheKey(tickerId: string, session: string | undefined, timeframe: string | undefined): string;
export declare function setContextMarketTime(context: object, cache: MarketTimeCache, shared: Map<string, MarketTimeCache>): void;
export declare function getContextMarketTime(context: object): MarketTimeCache | undefined;
export declare function resolveSecondaryMarketTime(parentContext: object, tickerId: string, session: string | undefined, timeframe: string | undefined): {
    cache: MarketTimeCache;
    shared: Map<string, MarketTimeCache>;
} | undefined;
