/**
 * Bars Since
 *
 * Counts the number of bars since the last time the condition was true. The count is of this
 * call's own executions: called only on every other bar, it counts those calls (TV, 1W:
 * `if bar_index % 2 == 0` around ta.barssince gives 11 where 22 chart bars passed).
 */
export declare function barssince(context: any): (condition: any, _callId?: string) => number;
