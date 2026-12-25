/**
 * Whether the market of a symbol trades at `timestamp`, from its session window spec (`0930-1600`,
 * `1700-1600:23456`, `24x7`) in its exchange timezone. Null when the session gives no hours (`regular`,
 * `extended`, missing). Holidays are not known.
 *
 * Providers list exchange hours without trading days (`0930-1600`), which a Pine session string reads as
 * every day; a market trades on weekdays unless its session says otherwise (`24x7`, or a `:days` suffix).
 */
export declare function isMarketOpenAt(session: string | undefined, timezone: string | undefined, timestamp: number): boolean | null;
