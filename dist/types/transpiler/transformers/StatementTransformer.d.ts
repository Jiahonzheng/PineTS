import ScopeManager from '../analysis/ScopeManager';
/**
 * Creates the AST nodes for a loop guard:
 * 1. A counter declaration: `let __lgN = 0;` (to be hoisted before the loop)
 * 2. A guard check: `if (++__lgN > __maxLoops) $.loopError("Loop exceeded maximum iterations (__lgN)");`
 *    (to be prepended to the loop body). `$.loopError` throws a PineRuntimeError
 *    so a host can tell a loop-limit kill from a general engine error.
 */
export declare function createLoopGuardNodes(guardName: string): {
    counterDecl: any;
    guardCheck: any;
};
/**
 * Charge every emitted loop after statement lowering. In particular, native
 * for/while expressions live inside initializer IIFEs, whose expression walker
 * does not dispatch to the normal loop visitors. One final traversal avoids
 * depending on each expression walker knowing every loop shape.
 */
export declare function instrumentLoopBudget(ast: any): void;
export declare function transformAssignmentExpression(node: any, scopeManager: ScopeManager): void;
/**
 * Transform the identifiers, calls and IIFEs (switch / multi-line `if` expressions) of an initializer
 * expression in place. Also used for the right side of `:=` when it holds an IIFE.
 */
export declare function walkInitExpression(expr: any, scopeManager: ScopeManager): void;
export declare function transformVariableDeclaration(varNode: any, scopeManager: ScopeManager): void;
export declare function transformForStatement(node: any, scopeManager: ScopeManager, c: any): void;
export declare function transformWhileStatement(node: any, scopeManager: ScopeManager, c: any): void;
export declare function transformExpression(node: any, scopeManager: ScopeManager): void;
/**
 * Lowers a `switch` statement's discriminant like an `if` test: a built-in series in it
 * (`switch bar_index % 5`) is read at the current bar; walked as a plain expression it stayed a
 * Series object and no case ever matched.
 */
export declare function transformSwitchDiscriminant(node: any, scopeManager: ScopeManager): void;
export declare function transformIfStatement(node: any, scopeManager: ScopeManager, c: any): void;
export declare function transformReturnStatement(node: any, scopeManager: ScopeManager): void;
export declare function transformFunctionDeclaration(node: any, scopeManager: ScopeManager, c: any): void;
