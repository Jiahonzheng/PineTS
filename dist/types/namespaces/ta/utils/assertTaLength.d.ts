/** Maximum public TA window/period. Matches the runtime's 5,000-bar default history lookback. */
export declare const MAX_TA_LENGTH = 5000;
/** Use at method entry when legacy invalid lengths should still produce `na`. */
export declare function validTaLength(length: number, method: string): boolean;
/** Use before every length-driven allocation, backfill, or native iteration. */
export declare function assertTaLength(length: number, method: string): void;
/** Predicted native work is charged to the shared per-run budget before it starts. */
export declare function chargeTaWork(context: any, units: number, method: string): void;
/** New buffers are charged before allocation, including changing-length replacements. */
export declare function chargeTaMemory(context: any, bytes: number, method: string): void;
