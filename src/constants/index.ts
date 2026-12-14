export const TelcoInitials = ["78", "79", "72", "73"] as const;

export interface TelcoType {
  label: "MTN" | "Airtel";
  value: (typeof TelcoInitials)[number];
}

export type formatTypes =
  | "dashed"
  | "normalized"
  | "short"
  | "unformatted"
  | "dashed-short"
  | "dashed-normalized"
  | "dashed-unformatted"
  | "space"
  | "space-short"
  | "space-normalized"
  | "space-unformatted";

const telcos: TelcoType[] = [
  { value: "78", label: "MTN" },
  { value: "79", label: "MTN" },
  { value: "72", label: "Airtel" },
  { value: "73", label: "Airtel" },
];

export default {
  prefix: "250",
  shortLength: 9,
  telcos,
  errors: {
    short: "Phone number is too short",
    invalid: "Phone number is invalid",
  },
} as const;
