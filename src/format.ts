import constants, { formatTypes } from "./constants";
import splitByIndex from "./helpers/splitByIndex";

export default (digits: string, formatShape?: formatTypes): string => {
  if (!formatShape) return digits;

  switch (formatShape) {
    case "dashed":
      return `+(${constants.prefix})-${splitByIndex(digits, 3, "dash")}`;

    case "dashed-short":
      return `${splitByIndex(digits, 3, "dash")}`;

    case "dashed-normalized":
      return `0${splitByIndex(digits, 3, "dash")}`;

    case "dashed-unformatted":
      return `${constants.prefix}-${splitByIndex(digits, 3, "dash")}`;

    case "space":
      return `+(${constants.prefix}) ${splitByIndex(digits, 3, "space")}`;

    case "space-short":
      return `${splitByIndex(digits, 3, "space")}`;

    case "space-normalized":
      return `0${splitByIndex(digits, 3, "space")}`;

    case "space-unformatted":
      return `${constants.prefix} ${splitByIndex(digits, 3, "space")}`;

    case "normalized":
      return `0${digits}`;

    case "unformatted":
      return `${constants.prefix}${digits}`;

    case "short":
      return digits;

    default:
      return "";
  }
};
