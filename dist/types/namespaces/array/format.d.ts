import { PineArrayObject } from './PineArrayObject';
/**
 * Render a Pine array without creating an unbounded intermediate element list or joined string.
 * `join` uses Java-style float text; `tostring` uses Pine's ordinary array text. Nested arrays
 * retain the latter style, just as their existing `toString()` implementation does.
 */
export declare function boundedArrayText(arr: PineArrayObject, style: 'join' | 'tostring', maxLength: number, method: string, charge?: (work: number, bytes: number) => void, ancestors?: Set<PineArrayObject>): string;
/** The same bounded conversion for `array.join`, with its caller-supplied separator. */
export declare function boundedArrayJoin(arr: PineArrayObject, separator: string, maxLength: number, method: string, charge?: (work: number, bytes: number) => void): string;
