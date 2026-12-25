/**
 * Key of the rows a Pine matrix object stores, for the built-ins of this namespace (`matrixStore`).
 *
 * A symbol rather than a named field on purpose: a script can only reach a property it can name,
 * and the closed-world verifier rejects computed member access, so no Pine source can read it.
 */
export declare const MATRIX_STORE: unique symbol;
/**
 * The plain rows of a Pine matrix object, for the built-ins of this namespace.
 *
 * The guard handed out by the object's public `matrix` property is a Proxy over the grid with a
 * `get` trap that returns a second Proxy per row, so a cell read in an inner loop costs two traps.
 * Reading cells, and writing a cell at a row and column the built-in has already validated, changes
 * no dimension: the guard has nothing to check or charge, and the plain rows give the same result.
 *
 * A built-in that changes the structure (adds, removes or reorders rows or columns) does what the
 * guard would have done for it, in this order: validate the new dimensions and preflight the
 * budget, `chargeMatrixGrowth` for the cells it adds, mutate the plain rows keeping every row the
 * same length, then `matrixRestructured`. Never write past a row's length otherwise.
 *
 * Never hand the result to code outside the namespace, and never store it on a Pine object under a
 * named property.
 */
export declare function matrixStore(id: any): any[][];
/**
 * Charge the cells a structural built-in is about to add to the plain rows, exactly as the guard's
 * traps would have (`matrix.row`). Call after the built-in's own dimension checks and preflight.
 */
export declare function chargeMatrixGrowth(context: any, addedCells: number): void;
/**
 * Tell an existing guard that a built-in changed the structure of its rows, so its cell count and
 * its set of live rows match the matrix again. Without a guard there is nothing to update: one
 * built later counts the rows as they are then.
 */
export declare function matrixRestructured(store: any[][]): void;
/**
 * Take the rows a Pine matrix object is about to hold: validate them, charge them when they come
 * from outside (`chargeInitial`), and return the plain rows the object stores. The guard for
 * outside access is built on demand by `guardGrid`: matrix arithmetic creates a result object per
 * operation, and two Proxies with their weak-map entries per object dominated its cost.
 */
export declare function adoptMatrix(matrix: any[][], context: any, chargeInitial: boolean): any[][];
/** Keep direct matrix/row property access under the same size and run budget as namespace methods. */
export declare function guardMatrix(matrix: any[][], context: any, chargeInitial: boolean): any[][];
/**
 * The guard over rows taken by `adoptMatrix`. Every cell in them was validated and charged, at
 * adoption or by the built-in that added it (see `matrixStore`), so counting the rows as they are
 * now gives the guard the same total it would have kept from the start.
 */
export declare function guardGrid(data: any[][], context: any): any[][];
