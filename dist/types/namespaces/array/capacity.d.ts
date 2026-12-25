/**
 * Key of the array a Pine array object stores, for the built-ins of this namespace (`arrayStore`).
 *
 * A symbol rather than a named field on purpose: a script can only reach a property it can name,
 * and the closed-world verifier rejects computed member access, so no Pine source can read it.
 */
export declare const ARRAY_STORE: unique symbol;
/**
 * The array a Pine array object's built-ins operate on.
 *
 * For an ordinary array this is the plain JS array. The guard handed out by the object's public
 * `array` property is a Proxy: every element a native `shift` / `unshift` / `splice` moves goes
 * through its `set` trap, and every read misses the engine's array fast path. A built-in that
 * cannot grow the array (reads, in-bounds writes, removals, reordering), or that has run
 * `preflightArrayGrowth` and `chargeArrayGrowth` itself, loses nothing by working on the plain
 * array: there is no growth left for the guard to check or charge.
 *
 * For a slice view this is the guarded view. Its Proxy is the view: it maps reads and writes onto
 * the backing array, whose own guard charges any growth.
 *
 * Never hand the result to code outside the namespace, and never store it on a Pine object under a
 * named property.
 */
export declare function arrayStore(id: any): any[];
/**
 * Charge the growth a built-in is about to apply to its store, exactly as the guard's `set` trap
 * would have. Call after `preflightArrayGrowth`, before mutating. A slice view is not charged
 * here: the built-in mutates it through its Proxy, and the backing array's guard charges.
 */
export declare function chargeArrayGrowth(store: any[], added: number, context: any): void;
/** Check both the visible slice and its backing collection before any mutating operation. */
export declare function preflightArrayGrowth(array: any[], added: number, context: any, method: string): void;
/**
 * Take the array a Pine array object is about to hold: check and charge it now, and return the
 * store its built-ins will use (see `arrayStore`). The guard Proxy for outside access is built on
 * demand by `guardArray`: a script that declares `var a = array.new_float()` builds an array object
 * on every bar, and a Proxy with its weak-map entries per object was the largest cost of this
 * namespace.
 */
export declare function adoptArray(array: any[], context: any): any[];
/** Guard direct array-property writes as well as the Pine array mutator methods. */
export declare function guardArray(array: any[], context: any): any[];
