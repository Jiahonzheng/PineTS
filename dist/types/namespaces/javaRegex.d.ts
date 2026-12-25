export declare const MAX_REGEX_PATTERN_LENGTH = 256;
export declare const MAX_REGEX_SUBJECT_LENGTH = 4096;
type Pred = (c: number) => boolean;
type AssertKind = 'start' | 'end' | 'mStart' | 'mEnd' | 'inputStart' | 'inputEnd' | 'wordB' | 'notWordB';
declare const enum Op {
    Char = 0,
    Split = 1,
    Jmp = 2,
    Save = 3,
    Assert = 4,
    Backref = 5,
    Look = 6,
    Atomic = 7,
    Mark = 8,
    Progress = 9,
    Match = 10
}
type Instr = {
    op: Op.Char;
    pred: Pred;
} | {
    op: Op.Split;
    a: number;
    b: number;
} | {
    op: Op.Jmp;
    to: number;
} | {
    op: Op.Save;
    slot: number;
} | {
    op: Op.Assert;
    kind: AssertKind;
} | {
    op: Op.Backref;
    index: number;
    ci: boolean;
} | {
    op: Op.Look;
    sub: number;
    behind: boolean;
    negate: boolean;
    min: number;
    max: number;
} | {
    op: Op.Atomic;
    sub: number;
} | {
    op: Op.Mark;
    reg: number;
} | {
    op: Op.Progress;
    reg: number;
} | {
    op: Op.Match;
};
export interface CompiledRegex {
    programs: Instr[][];
    main: number;
    groups: number;
    registers: number;
    unixLines: boolean;
}
export declare function compileJavaRegex(pattern: string): CompiledRegex;
/**
 * Leftmost match of `pattern` in `subject`, as Java's Matcher.find() returns it, or null.
 * `charge(steps)` is called every few thousand steps and may throw to stop the search.
 */
export declare function javaRegexFind(pattern: string, subject: string, charge?: (steps: number) => void): string | null;
export {};
