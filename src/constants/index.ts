export const NumberAllocationPrefixes = ["78", "79", "72", "73", "77"] as const;
export const TelcoLabels = ["MTN", "Airtel", "KTRN"] as const;

export type NumberAllocationPrefix = typeof NumberAllocationPrefixes[number];
export type TelcoLabel = typeof TelcoLabels[number];
export type CarrierDetection = "original-allocation";
export type NumberCategory = "mobile";

export interface NumberAllocationType {
  value: NumberAllocationPrefix;
  label: TelcoLabel | null;
  category: NumberCategory;
  carrierDetection: CarrierDetection;
}

export default {
  prefix: "250",
  shortLength: 9,
  fullLength: 12,
  format: "(+250) 7XX XXX XXX",
  short: "7XXXXXXXX",
  dashed: "07X-XXX-XXXX",
  allocations: [
    {
      value: "78",
      label: "MTN",
      category: "mobile",
      carrierDetection: "original-allocation",
    },
    {
      value: "79",
      label: "MTN",
      category: "mobile",
      carrierDetection: "original-allocation",
    },
    {
      value: "72",
      label: "Airtel",
      category: "mobile",
      carrierDetection: "original-allocation",
    },
    {
      value: "73",
      label: "Airtel",
      category: "mobile",
      carrierDetection: "original-allocation",
    },
    {
      value: "77",
      label: "KTRN",
      category: "mobile",
      carrierDetection: "original-allocation",
    },
  ] as NumberAllocationType[],
  errors: {
    short: "Phone number is too short",
    invalid: "Phone number is invalid",
  },
};

export const TelcoInitials = NumberAllocationPrefixes;
 
export type  formatTypes = "dashed" | "normalized" | "short" | "unformatted" |  "dashed-short" |  "dashed-normalized" | "dashed-unformatted" | "space"  |  "space-short" |  "space-normalized"  | "space-unformatted"

// TODO: add type for this object
