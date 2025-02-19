const exploreConstants = {
  FILTER_KEYS: {
    VIEW_TYPE: "viewType",
    COUNTRY: "country",
    STATE: "state",
    DISTRICT: "district",
    PINCODE: "pincode",
    FROM: "from",
    TO: "to",
    METRIC: "metric",
  },
  TABS: {},

  INSTRUMENT_TYPES: {
    UPI: "ACCOUNT",

    WALLET: "WALLET",
    EXTERNAL_WALLET: "EXTERNAL_WALLET",
    EGV: "EGV",

    DEBIT_CARD: "DEBIT_CARD",
    CREDIT_CARD: "CREDIT_CARD",
  },

  eventTypes: {
    MONTH_CHANGE: "MONTH_CHANGE",
    MONTH_YEAR: "MONTH_YEAR",
    CATEGORY_CHANGE: "CATEGORY_CHANGE",
    REGION_CHANGE: "REGION_CHANGE",
    URL_CHANGE: "URL_CHANGE",
  },

  viewTypes: {
    TRANSACTIONS: "transaction",
    USERS: "user",
    INSURANCE: "insurance",
  },
  viewTypesTextMap: {
    transaction: "Transactions",
    user: "Users",
    insurance: "Policies",
  },

  colorRange: {
    user: [
      [80, 29, 94],
      [113, 53, 130],
      [146, 86, 163],

      [201, 139, 219],
      [250, 238, 190],
      [242, 216, 107],

      [255, 153, 82],
      [255, 112, 99],
      [255, 81, 66],
    ],
    transaction: [
      //     // [57,34,84],
      [0, 85, 97],
      [18, 156, 176],
      [5, 195, 222],

      [129, 232, 247],
      [250, 238, 190],
      [242, 216, 107],

      [255, 153, 82],
      [255, 112, 99],
      [255, 81, 66],
    ],
  },

  // URL_PATH_PARAMS_SEQUENCE: "/:viewType/:year/:month/:state/:district/:pincode",
  URL_PATH_PARAMS_SEQUENCE: "/:viewType/:year/:quarter/:state/:district/:pincode",
  // URL_PATH_PARAMS_SEQUENCE: '/:viewType/:year/:month',
  URL_PATH_PARAMS_SEQUENCE_MAP: {
    0: "viewType",
    1: "year",
    2: "quarter",
    3: "state",
    4: "district",
    5: "pincode",
  },
  NULL_VALUES_STRING: "Unavailable",
};

// from=1606780800000&to=1609372800000[&categoryPath=Cat1/Cat2/Cat3][&paymentInstrument=WALLET][&metric=count/amount]
exploreConstants.FILTER_KEYS_FOR_APIS = [
  exploreConstants.FILTER_KEYS.FROM,
  exploreConstants.FILTER_KEYS.TO,
  exploreConstants.FILTER_KEYS.CATEGORY_PATH,
  exploreConstants.FILTER_KEYS.METRIC,
];

const districtMapVersions = [
  {
    version: "v1",
    startYear: 2010,
    startQuarter: 1,
    endYear: 2024,
    endQuarter: 2,
  },
  {
    version: "v2",
    startYear: 2024,
    startQuarter: 3,
  },
  // Additional versions can be added here
];

export { exploreConstants, districtMapVersions };
