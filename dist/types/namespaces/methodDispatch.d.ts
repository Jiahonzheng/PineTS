/**
 * Whether a user `method` declared on `fn.__pineReceiverType__` applies to `recv`, judged from the
 * runtime value. `udtName` is set when the declared receiver is a user type (the transpiler passes
 * it), which is how two user types with the same method name are told apart. An array tells
 * `array<int>` from `array<float>` by the element type it was created with (when it has one).
 */
export declare function receiverMatchesMethod(fn: any, udtName: string | null, recv: any): boolean;
