import constants, { formatTypes } from "./constants";
import format from "./format";
import checkPhoneValidity from "./helpers/checkPhoneValidity";

export type { formatTypes, TelcoType } from "./constants";

type formatType = string | null;

export interface ReturnValues {
  isValid: boolean;
  telco: string | null;
  short: formatType;
  normalized: formatType;
  error: string | null;
  dashed: formatType;
  formatted: formatType;
  unformatted: formatType;
  format: (shape?: formatTypes) => string;
}

export type PhoneNumberType = (phoneNumber: string) => ReturnValues;

const phoneUtils: PhoneNumberType = (phoneNumber) => {
  const phone = `${phoneNumber ?? ""}`.replace(/\D/g, "");
  const short = phone.substring(phone.length - constants.shortLength);
  const phoneTelco = constants.telcos.find((t) => short.startsWith(t.value));
  const { isValid, message } = checkPhoneValidity(phone, phoneTelco);

  if (!isValid) {
    return {
      isValid,
      error: message,
      normalized: null,
      formatted: null,
      unformatted: phoneNumber ?? null,
      telco: null,
      short: null,
      dashed: null,
      format: () => constants.errors.invalid,
    };
  }

  return {
    isValid,
    error: null,
    normalized: format(short, "normalized"),
    formatted: format(short, "space"),
    unformatted: format(short, "unformatted"),
    telco: phoneTelco ? phoneTelco.label : null,
    short,
    dashed: format(short, "dashed"),
    format: (shape) => format(short, shape),
  };
};

export default phoneUtils;
