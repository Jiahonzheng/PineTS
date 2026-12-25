export declare const MAX_DRAWING_CREATIONS_PER_BAR = 5000;
declare const DECLARED_DRAWING_MAXIMA: {
    readonly max_lines_count: 500;
    readonly max_labels_count: 500;
    readonly max_boxes_count: 500;
    readonly max_polylines_count: 100;
};
type DrawingMaximumName = keyof typeof DECLARED_DRAWING_MAXIMA;
export declare function validateDrawingMaximum(name: DrawingMaximumName, value: unknown): number;
/** Runs on every bar (the `indicator()` / `strategy()` declaration is part of the script body). */
export declare function validateDrawingOptions(options: Record<string, unknown>): void;
export declare function consumeDrawingCreation(context: object, method: string): void;
/** Insertion-ordered active set: append, explicit deletion, and FIFO eviction are O(1). */
export declare class DrawingStore<T extends {
    _deleted: boolean;
    _createdAtBar: number;
}> {
    private readonly active;
    get size(): number;
    /** Preserve the previous helpers' array-like inspection contract. */
    get length(): number;
    add(item: T, maximum: number): T | undefined;
    delete(item: T): void;
    values(): T[];
    compactDeleted(): void;
    rollbackFromBar(barIdx: number): void;
}
export {};
