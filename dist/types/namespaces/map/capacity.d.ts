/** All map writes, including calls through the exposed map property, share the same cap. */
export declare class BoundedPineMap extends Map<any, any> {
    private readonly context;
    constructor(context: any);
    set(key: any, value: any): this;
}
