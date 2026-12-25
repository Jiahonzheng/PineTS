export declare class PineMapObject {
    context: any;
    private _map;
    valueType?: string;
    private _clear;
    private _contains;
    private _copy;
    private _get;
    private _keys;
    private _put;
    private _put_all;
    private _remove;
    private _size;
    private _values;
    constructor(context: any);
    get map(): Map<any, any>;
    set map(value: Map<any, any>);
    toString(): string;
    clear(...args: any[]): any;
    contains(...args: any[]): any;
    copy(...args: any[]): any;
    get(...args: any[]): any;
    keys(...args: any[]): any;
    put(...args: any[]): any;
    put_all(...args: any[]): any;
    remove(...args: any[]): any;
    size(...args: any[]): any;
    values(...args: any[]): any;
}
