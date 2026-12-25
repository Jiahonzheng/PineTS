/** Reject non-numeric keys before any matrix array property is accessed. */
export declare function assertMatrixIndex(index: unknown, size: number, axis: 'row' | 'column', method: string, allowEnd?: boolean): asserts index is number;
