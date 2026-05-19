export declare const NumberAllocationPrefixes: readonly ["78", "79", "72", "73", "77"];
export declare const TelcoLabels: readonly ["MTN", "Airtel", "KTRN"];
export declare type NumberAllocationPrefix = typeof NumberAllocationPrefixes[number];
export declare type TelcoLabel = typeof TelcoLabels[number];
export declare type CarrierDetection = "original-allocation";
export declare type NumberCategory = "mobile";
export interface NumberAllocationType {
    value: NumberAllocationPrefix;
    label: TelcoLabel | null;
    category: NumberCategory;
    carrierDetection: CarrierDetection;
}
declare const _default: {
    prefix: string;
    shortLength: number;
    fullLength: number;
    format: string;
    short: string;
    dashed: string;
    allocations: NumberAllocationType[];
    errors: {
        short: string;
        invalid: string;
    };
};
export default _default;
export declare const TelcoInitials: readonly ["78", "79", "72", "73", "77"];
export declare type formatTypes = "dashed" | "normalized" | "short" | "unformatted" | "dashed-short" | "dashed-normalized" | "dashed-unformatted" | "space" | "space-short" | "space-normalized" | "space-unformatted";
//# sourceMappingURL=index.d.ts.map