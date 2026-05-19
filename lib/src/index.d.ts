import { formatTypes } from "./constants";
type formatType = string | null;
interface ReturnValues {
    isValid: boolean;
    telco: string | null;
    short: formatType;
    normalized: formatType;
    error?: string | null;
    dashed: formatType;
    formatted: formatType;
    unformatted: formatType;
    format: (shape?: formatTypes) => string;
}
export type PhoneNumberType = (phoneNumber: string) => ReturnValues;
declare const phoneUtils: PhoneNumberType;
export default phoneUtils;
//# sourceMappingURL=index.d.ts.map