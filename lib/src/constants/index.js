"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelcoInitials = exports.TelcoLabels = exports.NumberAllocationPrefixes = void 0;
exports.NumberAllocationPrefixes = ["78", "79", "72", "73", "77"];
exports.TelcoLabels = ["MTN", "Airtel", "KTRN"];
exports.default = {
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
    ],
    errors: {
        short: "Phone number is too short",
        invalid: "Phone number is invalid",
    },
};
exports.TelcoInitials = exports.NumberAllocationPrefixes;
// TODO: add type for this object
//# sourceMappingURL=index.js.map