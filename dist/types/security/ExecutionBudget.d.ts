/** Mutable resource counters for one run, including all of its secondary contexts. */
export declare class ExecutionBudget {
    maxLoopIterations: number;
    readonly maxWorkUnits: number;
    readonly maxMemoryBytes: number;
    readonly maxProviderCalls: number;
    readonly maxProviderPages: number;
    readonly maxProviderRawBars: number;
    readonly maxProviderResponseBytes: number;
    loopIterations: number;
    workUnits: number;
    chargedMemoryBytes: number;
    bars: number;
    functionCalls: number;
    callDepth: number;
    providerCalls: number;
    providerPages: number;
    providerRawBars: number;
    providerResponseBytes: number;
    private reservedProviderRawBars;
    private deadline?;
    private signal?;
    private readonly providerAbortController;
    private signalListener?;
    constructor(maxLoopIterations?: number, options?: {
        deadline?: number;
        signal?: AbortSignal;
        maxWorkUnits?: number;
        maxMemoryBytes?: number;
        maxProviderCalls?: number;
        maxProviderPages?: number;
        maxProviderRawBars?: number;
        maxProviderResponseBytes?: number;
    });
    chargeLoopIteration(): void;
    chargeBar(): void;
    enterFunctionCall(): void;
    leaveFunctionCall(): void;
    /** Charge predicted native work before the built-in starts. */
    chargeWork(units: number, method?: string): void;
    /** Charge output and temporary bytes before allocation. Charges are cumulative per run. */
    chargeMemory(bytes: number, method?: string): void;
    /** Count a logical provider fetch, including cache hits. */
    chargeProviderCall(): void;
    /** Count a physical provider page / HTTP attempt, including retries and probes. */
    chargeProviderPage(): void;
    /** Reserve an explicit requested raw-bar ceiling before dispatching the provider. */
    reserveProviderRawBars(count?: number): () => void;
    chargeProviderRawBars(count: number): void;
    chargeProviderResponseBytes(count: number): void;
    /** Providers use the same cancellation/deadline as their calling run. */
    get providerSignal(): AbortSignal;
    get providerDeadline(): number | undefined;
    checkProviderInterruption(): void;
    /** Run settings may be supplied after PineTS's eager initial data load starts. */
    setLoopLimit(maxLoopIterations: number): void;
    setDeadline(deadline: number): void;
    setAbortSignal(signal: AbortSignal): void;
    private chargeAmount;
    private checkInterruption;
    private exhausted;
}
