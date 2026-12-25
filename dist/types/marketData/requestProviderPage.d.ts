import type { ProviderRequestOptions } from './IProvider';
/** One bounded HTTP attempt, including response consumption inside the timeout. */
export declare function requestProviderPage<T>(url: string, init: RequestInit, options: ProviderRequestOptions | undefined, consume: (response: Response) => Promise<T>): Promise<T>;
