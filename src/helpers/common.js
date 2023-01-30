const localeString = (num, decimalPlaces = 2) => {
  if (!num) return;

  num = parseFloat(num);
  if (parseInt(num) === num) return num.toLocaleString("en-IN");
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });
};
const getPercentage = (n, d) => n && d && (n / d) * 100;

const abbreviateNumberWithoutSpace = num => abbreviateNumber(num, false, 2, false, false);

const abbreviateNumber = (
  value,
  showSymbol = false,
  decimalPlaces = 2,
  fullSuffix = false,
  separatedSuffix = true,
  numberSuffix = "",
  noProcessAboveTenThousand = false,
  numberLambda,
  abbreviateWithLakhCr
) => {
  const suffix = fullSuffix
    ? {
        Lakh: "Lakhs",
        Crore: "Crores",
        Thousand: " thousands",
        LakhCrore: "Lakh Crore",
      }
    : { Lakh: "L", Crore: "Cr", Thousand: "k", LakhCrore: "Lakh Cr" };
  let num = typeof numberLambda === "function" ? numberLambda(value) : Math.floor(value);
  const intlFormat = num => {
    num = num.toFixed(decimalPlaces);
    return localeString(parseFloat(num), decimalPlaces);
  };
  const spacer = separatedSuffix ? " " : "";

  if (noProcessAboveTenThousand && num <= 1e4) {
    return `${intlFormat(num)}`;
  }

  if (abbreviateWithLakhCr && num >= 1e12) return `${intlFormat(num / 1e12)}${spacer}${suffix.LakhCrore}`;
  if (num >= 1e7) return `${intlFormat(num / 1e7)}${spacer}${suffix.Crore}`;

  if (num >= 1e5) return `${intlFormat(num / 1e5)}${spacer}${suffix.Lakh}`;
  if (num >= 1e3) {
    return `${intlFormat(num / 1e3)}${spacer}${suffix.Thousand}`;
  }
  return intlFormat(num) || "0";
};

const isEmpty = value => {
  if (value !== 0 && !value) {
    return true;
  }

  return false;
};

const generateUUID = () => {
  var d = new Date().getTime();
  if (typeof performance !== "undefined" && typeof performance.now === "function") {
    d += performance.now(); //use high-precision timer if available
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (d + Math.random() * 16) % 16 | 0;
    d = Math.floor(d / 16);
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
};

export { localeString, abbreviateNumber, getPercentage, abbreviateNumberWithoutSpace, isEmpty, generateUUID };
