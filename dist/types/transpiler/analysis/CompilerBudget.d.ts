export declare const MAX_COMPILER_SOURCE_CODE_UNITS = 262144;
export declare const MAX_COMPILER_SOURCE_BYTES = 524288;
export declare const MAX_COMPILER_LINES = 10000;
export declare const MAX_COMPILER_LINE_CODE_UNITS = 16384;
export declare const MAX_COMPILER_NESTING = 256;
export declare const MAX_COMPILER_TOKENS = 50000;
export declare const MAX_COMPILER_LITERAL_CODE_UNITS = 65536;
export declare const MAX_COMPILER_AST_NODES = 100000;
export declare const MAX_GENERATED_CODE_UNITS = 2000000;
export declare const MAX_COMPILER_IMPORT_COUNT = 64;
export declare const MAX_COMPILER_IMPORT_DEPTH = 16;
export declare const MAX_COMPILER_IMPORT_TOTAL_CODE_UNITS = 1048576;
export declare const MAX_COMPILER_IMPORT_TOTAL_BYTES = 2097152;
/** Cheap bounded preflight, before the Pine lexer or Acorn can recurse. */
export declare function assertCompilerSourceBudget(source: string): void;
/** Bound linked libraries before the Pine parser sees any of their source. */
export declare function assertCompilerLibrariesBudget(libraries?: Record<string, string>): void;
export declare function assertCompilerImportGraphBudget(count: number, depth: number): void;
export declare function assertGeneratedCodeBudget(code: string): void;
/**
 * Iterative traversal avoids adding recursion to the budget check itself.
 *
 * This runs several times per compilation (after parsing, after the transformation, on the final
 * code and on every request slice), over trees of up to MAX_COMPILER_AST_NODES nodes. It therefore
 * keeps two parallel stacks instead of an object per entry, a `Set` instead of a `WeakSet` (the set
 * does not outlive the call, and weak insertion is several times slower), and reads keys without
 * building `[key, value]` pairs.
 */
export declare function assertCompilerAstBudget(ast: unknown): void;
export declare function assertCompilerElapsed(startedAt: number): void;
