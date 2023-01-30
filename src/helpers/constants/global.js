const Global = {
  REQUEST_HEADER_KEYS: {
    ID_MERCURY: "id-mercury",
    ENCRYPTED: "x-encrypted",
    TOKEN: "x-auth-token",
    CONTENT_TYPE: "Content-Type",
    DEVICE_INFO: "x-device-info",
    FINGERPRINT: "x-browser-fingerprint",
  },
  DEVICE_TYPES: {
    MOBILE: "mobile",
    DESKTOP: "desktop",
  },
  ERROR_MESSAGES: {
    TRY_AGAIN: "We're sorry but something went wrong. Please try again.",
  },
  RUPEE_SYMBOL: "₹",
  popupTypes: {
    CONFIRM: "CONFIRM",
    ALERT: "ALERT",
    INFORMATION: "INFORMATION",
  },
  httpMethods: {
    POST: "post",
    GET: "get",
    PUT: "put",
  },
  QUERY_PARAM_KEYS: {},

  MONTHS: [
    "",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  QUARTER_TEXTS: {
    1: "Jan - Mar",
    2: "Apr - Jun",
    3: "Jul - Sep",
    4: "Oct - Dec",
  },
  pageDescription:
    "A Payments App built for India, by Indians! Our Vision is to build India's largest transaction platform anchored on payments. A scalable ecosystem that creates maximum positive impact for all stakeholders.",
  checkboxFieldsToClearAll: ["None of these", "Did not like any section"],
  CAPTCHA_POLICIES_URLS: {
    privacy: "https://www.google.com/intl/en/policies/privacy/",
    terms: "https://www.google.com/intl/en/policies/terms/",
  },
  GRAPH_LABEL_POSITIONS: {
    insideLeft: "insideLeft",
    insideBottom: "insideBottom",
  },
};

export default Global;
