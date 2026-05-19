import constants from "../constants";
import { NumberAllocationType } from "../constants";

export default (
  phone: string,
  phoneAllocation?: NumberAllocationType,
  hasValidCharacters = true
): { isValid: boolean; message: string } => {
  if (phone.length < constants.shortLength)
    return { isValid: false, message: constants.errors.short };
  if (!hasValidCharacters)
    return { isValid: false, message: constants.errors.invalid };
  if (![constants.shortLength, constants.shortLength + 1, constants.fullLength].includes(phone.length))
    return { isValid: false, message: constants.errors.invalid };
  if (phone.length === constants.shortLength + 1 && !phone.startsWith("0"))
    return { isValid: false, message: constants.errors.invalid };
  if (phone.length >= constants.fullLength && !phone.startsWith(constants.prefix))
    return { isValid: false, message: constants.errors.invalid };
  return {
    isValid: !!phoneAllocation,
    message: constants.errors.invalid,
  };
};
