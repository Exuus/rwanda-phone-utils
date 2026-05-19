"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const constants_1 = __importDefault(require("./constants"));
const format_1 = __importDefault(require("./format"));
const splitByIndex_1 = __importDefault(require("./helpers/splitByIndex"));
const checkPhoneValidity_1 = __importDefault(require("./helpers/checkPhoneValidity"));
const phoneUtils = (phoneNumber) => {
    var _a, _b, _c;
    const hasValidCharacters = typeof phoneNumber === "string" && /^[\d\s()+-]+$/.test(phoneNumber);
    const phone = `${phoneNumber !== null && phoneNumber !== void 0 ? phoneNumber : ""}`.replace(/[^\d]/g, "");
    const unformatted = (_a = `${phone}`) === null || _a === void 0 ? void 0 : _a.substring(`${phone}`.length - constants_1.default.shortLength);
    const phoneAllocation = (_b = constants_1.default === null || constants_1.default === void 0 ? void 0 : constants_1.default.allocations) === null || _b === void 0 ? void 0 : _b.find((t) => unformatted.startsWith(`${t.value}`));
    const { isValid, message: errorMessage } = checkPhoneValidity_1.default(phone, phoneAllocation, hasValidCharacters);
    return {
        isValid,
        error: isValid ? null : errorMessage,
        normalized: isValid ? `250${unformatted}` : null,
        formatted: isValid
            ? `+(${constants_1.default.prefix}) ${splitByIndex_1.default(unformatted, 3)}`
            : null,
        unformatted: isValid ? `${constants_1.default.prefix}${unformatted}` : phoneNumber,
        telco: (_c = phoneAllocation === null || phoneAllocation === void 0 ? void 0 : phoneAllocation.label) !== null && _c !== void 0 ? _c : null,
        short: isValid ? unformatted : null,
        dashed: isValid
            ? `+(${constants_1.default.prefix})-${splitByIndex_1.default(unformatted, 3, "dash")}`
            : null,
        format(shape) {
            return this.isValid
                ? format_1.default(unformatted, shape)
                : constants_1.default.errors.invalid;
        },
    };
};
exports.default = phoneUtils;
// TODO
// - configure eslint and prettier
// - refactor format
// - add all possible format
//# sourceMappingURL=index.js.map