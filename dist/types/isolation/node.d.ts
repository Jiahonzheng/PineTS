export type IsolatedPineErrorCode = 'INVALID_INPUT' | 'MESSAGE_TOO_LARGE' | 'RESULT_TOO_LARGE' | 'OUTPUT_TOO_LARGE' | 'TIMEOUT' | 'PROVIDER_DISABLED' | 'RUNTIME_ERROR' | 'PROTOCOL_ERROR' | 'CHILD_EXIT';
export declare class IsolatedPineError extends Error {
    readonly code: IsolatedPineErrorCode;
    constructor(code: IsolatedPineErrorCode, message: string);
}
/** Host-owned, plain OHLCV data. No provider object or callback crosses IPC. */
export interface IsolatedBar {
    openTime: number;
    closeTime: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
}
export interface IsolatedPineJob {
    source: string;
    bars: readonly IsolatedBar[];
    tickerId: string;
    timeframe: string;
    periods?: number;
    /** Total startup + compilation + execution deadline. Default: 5 seconds. */
    timeoutMs?: number;
    /** Node V8 old-space ceiling, not an OS RSS limit. Default: 256 MiB. */
    heapMb?: number;
    /** UTF-8 size of the serialized request. Default: 2 MiB. */
    maxMessageBytes?: number;
    /** UTF-8 size of the serialized response. Default: 2 MiB. */
    maxResultBytes?: number;
    /** Combined child stdout/stderr ceiling. Default: 32 KiB. */
    maxOutputBytes?: number;
}
export interface IsolatedPineResult {
    result: unknown;
    plots: Record<string, unknown>;
    alerts: unknown[];
    warnings: unknown[];
}
/**
 * Execute one native-Pine job in a fresh child process. The parent never sends
 * a provider, function, environment variable, or host object to the child.
 */
export declare function runIsolatedPine(job: IsolatedPineJob): Promise<IsolatedPineResult>;
