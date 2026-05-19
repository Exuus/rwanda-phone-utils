"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const constants_1 = __importDefault(require("../constants"));
exports.default = (phone, phoneAllocation, hasValidCharacters = true) => {
    if (phone.length < constants_1.default.shortLength)
        return { isValid: false, message: constants_1.default.errors.short };
    if (!hasValidCharacters)
        return { isValid: false, message: constants_1.default.errors.invalid };
    if (![constants_1.default.shortLength, constants_1.default.shortLength + 1, constants_1.default.fullLength].includes(phone.length))
        return { isValid: false, message: constants_1.default.errors.invalid };
    if (phone.length === constants_1.default.shortLength + 1 && !phone.startsWith("0"))
        return { isValid: false, message: constants_1.default.errors.invalid };
    if (phone.length >= constants_1.default.fullLength && !phone.startsWith(constants_1.default.prefix))
        return { isValid: false, message: constants_1.default.errors.invalid };
    return {
        isValid: !!phoneAllocation,
        message: constants_1.default.errors.invalid,
    };
};
//# sourceMappingURL=checkPhoneValidity.js.map