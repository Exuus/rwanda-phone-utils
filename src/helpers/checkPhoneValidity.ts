import constants from "../constants";
import { TelcoType } from "interface";

// Accepted shapes once all non-digits are stripped:
//   7XXXXXXXX | 07XXXXXXXX | 2507XXXXXXXX | 002507XXXXXXXX
const VALID_SHAPE = new RegExp(`^(?:00${constants.prefix}|${constants.prefix}|0)?7\\d{8}$`);

export default (
  phone: string,
  phoneTelco?: TelcoType
): { isValid: boolean; message: string } => {
  if (phone.length < constants.shortLength)
    return { isValid: false, message: constants.errors.short };
  if (!VALID_SHAPE.test(phone))
    return { isValid: false, message: constants.errors.invalid };
  return {
    isValid: !!phoneTelco,
    message: constants.errors.invalid,
  };
};
