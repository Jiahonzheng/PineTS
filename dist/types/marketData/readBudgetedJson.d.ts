import type { ExecutionBudget } from '../security/ExecutionBudget';
/** Bound bytes while streaming a real HTTP response, before parsing. */
export declare function readBudgetedText(response: Response, budget?: ExecutionBudget): Promise<string>;
/** Parse JSON only after a streamed byte budget check. */
export declare function readBudgetedJson<T = unknown>(response: Response, budget?: ExecutionBudget): Promise<T>;
