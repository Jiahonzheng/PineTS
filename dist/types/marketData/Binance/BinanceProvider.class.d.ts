import { ISymbolInfo, ProviderRequestOptions } from '@pinets/marketData/IProvider';
import { BaseProvider } from '@pinets/marketData/BaseProvider';
import { Kline } from '@pinets/marketData/types';
/** Config for BinanceProvider (no API key needed). */
export interface BinanceProviderConfig {
    /** Cancels in-flight requests and pagination when aborted. */
    signal?: AbortSignal;
}
export declare class BinanceProvider extends BaseProvider<BinanceProviderConfig> {
    private cacheManager;
    private activeApiUrl;
    private requestSignal?;
    constructor(config?: BinanceProviderConfig);
    configure(config: BinanceProviderConfig): void;
    private request;
    /**
     * Resolves the working Binance API endpoint.
     * Tries default first, then falls back to US endpoint.
     * Caches the working endpoint for future calls.
     */
    private getBaseUrl;
    /**
     * Fetch a single chunk of raw kline data from the Binance API (no closeTime normalization).
     * Used internally by pagination methods that assemble chunks before normalizing.
     */
    private _fetchRawChunk;
    getMarketDataInterval(tickerId: string, timeframe: string, sDate: number, eDate: number, options?: ProviderRequestOptions): Promise<Kline[]>;
    private getMarketDataBackwards;
    protected getSupportedTimeframes(): Set<string>;
    protected aggregatesOnCalendarGrid(): boolean;
    protected _getMarketDataNative(tickerId: string, timeframe: string, limit?: number, sDate?: number, eDate?: number, options?: ProviderRequestOptions): Promise<Kline[]>;
    /**
     * Determines if pagination is needed based on the parameters
     */
    private shouldPaginate;
    getSymbolInfo(tickerId: string, options?: ProviderRequestOptions): Promise<ISymbolInfo>;
}
