export type CompiledArtifactKind = 'verifiedPine' | 'trustedJavaScript';
export declare function compiledArtifactKind(fn: unknown): CompiledArtifactKind | undefined;
/** The immutable, exact source that passed the final Pine verification pass. */
export declare class VerifiedArtifact {
    readonly code: string;
    private constructor();
    static fromFinalCode(code: string): VerifiedArtifact;
}
export declare function compileVerifiedArtifact(artifact: VerifiedArtifact): Function;
export declare function compilePineArtifact(code: string): Function;
/** Explicit compatibility path for first-party JavaScript input. */
export declare function compileTrustedJavaScript(code: string): Function;
