import { quartersMonthsMap } from "components/MonthPicker/month-picker";
import appRoutes from "constants/appRoutes";

import { exploreConstants } from "./constants";
import CommonService from "../common.service";
import { DateUtils } from "../date-now.service";

const today = new Date(DateUtils.now());
const defaultYear = parseInt(today.getFullYear());

const initialFilters = {
  // will break is data is not timely pused :sad
  // year: defaultYear,
  year: 2018,
  quarter: "1",
  country: "india",
  state: "",
  district: "",
  pincode: "",
  viewType: exploreConstants.viewTypes.TRANSACTIONS,
};

const objectToQueryString = object => {
  if (!object) return;

  let str = "?";

  for (let key in object) {
    str += `${key}=${object[key]}&`;
  }
  str = str.substr(0, str.length - 1);
  return str;
};

const getFiltersUrl = filters => {
  const PATH_PARAMS_SEQUENCE = exploreConstants.URL_PATH_PARAMS_SEQUENCE_MAP;

  let url = appRoutes.EXPLORE_BASE;
  for (let index in PATH_PARAMS_SEQUENCE) {
    const key = PATH_PARAMS_SEQUENCE[index];
    if (filters[key]) {
      url += `${filters[key]}/`;
    }
  }

  return url;
};

const getKeysFromTemplateUrl = template => {
  let arr = template?.split("/");
  let keys = [];
  arr.forEach(key => {
    if (key.includes(":")) {
      keys.push(key.replace(":", ""));
    }
  });
  return keys;
};
const getFiltersFromUrl = (
  pathParamsString = "",
  template = ":viewType/:year/:quarter/:state",
  meta,
  skipValidation = false
) => {
  if (!pathParamsString) return initialFilters;
  if (!CommonService.isWindow) return initialFilters;

  const pathParamsArr = pathParamsString && pathParamsString.split("/");

  let qParams = {};
  const allKeys = getKeysFromTemplateUrl(template);
  allKeys.forEach((key, index) => {
    if (pathParamsArr[index]) {
      qParams[key] = decodeURIComponent(pathParamsArr[index]);
    }
  });

  const finalObj = {
    ...initialFilters,
    ...qParams,
  };
  // skip validation if it is coming from legit user click.
  // Validate only for the first time

  const isValid = (!skipValidation && isValidFilterObject(finalObj, meta)) || true;

  if (isValid === true) {
    finalObj.year = parseInt(finalObj.year);
    finalObj.quarter = parseInt(finalObj.quarter);
    return finalObj;
  }

  const finalFilters = { ...finalObj, error: isValid };
  return finalFilters;
};

const isValidFilterObject = (filters, meta) => {
  let { viewType, quarter, year, state } = filters;

  const { states, viewTypes, yearsQuarters } = meta || {};

  const errors = {
    INVALID_VIEW_TYPE: "INVALID_VIEW_TYPE",
    INVALID_MONTH: "INVALID_MONTH",
    INVALID_QUARTER: "INVALID_QUARTER",
    INVALID_YEAR: "INVALID_YEAR",
    INVALID_STATE: "INVALID_STATE",
  };

  if (!viewType) return errors.INVALID_VIEW_TYPE;
  if (!Object.keys(viewTypes).find(key => viewTypes[key] === viewType.toLowerCase())) {
    return errors.INVALID_VIEW_TYPE;
  }

  // Year validation once API thing is done.
  // Year should be in valid range.
  if (year && isNaN(year)) {
    return errors.INVALID_YEAR;
  }

  const years =
    viewType === exploreConstants.viewTypes.INSURANCE
      ? yearsQuarters[`${exploreConstants.viewTypes.TRANSACTIONS}s`]
      : yearsQuarters[`${viewType}s`];
  if (!Object.keys(years).includes(year)) {
    return errors.INVALID_YEAR;
  }

  if (!quarter) return errors.INVALID_QUARTER;
  if (!Object.keys(quartersMonthsMap).find(q => quarter === q)) {
    return errors.INVALID_QUARTER + "_VALUE";
  }

  if (!years[year]?.quarters?.find(q => quarter === q.toString())) {
    return errors.INVALID_QUARTER + "_RANGE";
  }

  if (state && !states?.features?.find(feature => feature?.properties?.name?.toLowerCase() === state?.toLowerCase())) {
    return errors.INVALID_STATE;
  }

  return true;
};

const setFilters = (filters, newValues) => {
  return {
    ...filters,
    ...newValues,
    touched: true,
  };
};

export { getFiltersFromUrl, setFilters, isValidFilterObject, getFiltersUrl, objectToQueryString };
