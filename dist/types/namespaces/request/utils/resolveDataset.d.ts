import type { Context } from '../../../Context.class';
export declare function resolveDataset(context: Context, rawSymbol: unknown): {
    tickerId: string;
    session?: string;
    sameDataset: boolean;
};
