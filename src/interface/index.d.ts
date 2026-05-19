import { NumberAllocationPrefixes, TelcoLabels } from "../constants";

export interface TelcoType {
  label: typeof TelcoLabels[number] | null;
  value: typeof NumberAllocationPrefixes[number];
  category: "mobile";
  carrierDetection: "original-allocation";
}
