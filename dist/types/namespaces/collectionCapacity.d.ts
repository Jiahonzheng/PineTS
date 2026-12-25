/** One Pine collection entry is conservatively accounted as at least one JS slot. */
export declare const COLLECTION_SLOT_BYTES = 8;
export declare const MAP_ENTRY_BYTES = 32;
export declare function assertCollectionSize(size: number, method: string): void;
/** Check dimensions separately; a zero product must not conceal an invalid dimension. */
export declare function assertMatrixDimensions(rows: number, cols: number, method: string): number;
/** Preflight an entire bulk operation so a later capacity/budget error cannot leave a partial result. */
export declare function preflightCollectionGrowth(context: any, current: number, next: number, method: string, bytesPerElement?: number): void;
/** Charge before retaining or enlarging a collection. The run-wide budget is shared by secondary contexts. */
export declare function chargeCollectionAllocation(context: any, count: number, method: string, bytesPerElement?: number): void;
export declare function chargeCollectionWork(context: any, units: number, method: string): void;
