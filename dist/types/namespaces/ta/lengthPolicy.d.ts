/** Reject unsafe lengths before any TA method can create state or enter a native loop. */
export declare function wrapTaLengthPolicy<T extends (...args: any[]) => any>(name: string, method: T): T;
