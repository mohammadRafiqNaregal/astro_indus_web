import HttpService from "helpers/http.service";

import { exploreConstants } from "./constants";

const getCurrentLevelSelection = ({ country, state, district, pincode }) => {
  if (country && state && district && pincode) return exploreConstants.FILTER_KEYS.PINCODE;
  if (country && state && district) return exploreConstants.FILTER_KEYS.DISTRICT;
  if (country && state) return exploreConstants.FILTER_KEYS.STATE;
  if (country) return exploreConstants.FILTER_KEYS.COUNTRY;
};

const getCurrentTabSelection = filters => {
  const currentLevelSelection = getCurrentLevelSelection(filters);
  const { COUNTRY, STATE, DISTRICT } = exploreConstants.FILTER_KEYS;

  let { currentTab = exploreConstants.TABS[STATE].value } = filters;

  if (currentLevelSelection === COUNTRY) {
    return (currentTab = exploreConstants.TABS[STATE].value);
  }

  if (currentLevelSelection !== COUNTRY) {
    return (currentTab =
      currentTab === exploreConstants.TABS[STATE].value ? exploreConstants.TABS[DISTRICT].value : currentTab);
  }
};

const getTabsToDisplay = (filters, topEntity) => {
  if (!topEntity) return;

  const { state, district, pincode } = topEntity;
  let { currentTab = exploreConstants.FILTER_KEYS.STATE } = filters;
  const tabs = {};

  if (!state) {
    currentTab = exploreConstants.FILTER_KEYS.DISTRICT;
  }

  state && (tabs[exploreConstants.FILTER_KEYS.STATE] = state);
  district && (tabs[exploreConstants.FILTER_KEYS.DISTRICT] = district);
  pincode && (tabs[exploreConstants.FILTER_KEYS.PINCODE] = pincode);

  const returnVal = { tabs, currentTab };
  return returnVal;
};

const sumPaymentInstruments = paymentInstruments => {
  let count = 0,
    amount = 0;
  paymentInstruments.forEach(curr => {
    count += curr.count;
    amount += curr.amount;
  });
  return { count, amount };
};

const processedTransactionData = (filters, transactionDetails) => {
  if (!transactionDetails) {
    return {};
  }
  const activeData = transactionDetails || {};
  const children = activeData.children || activeData.transactionData;

  activeData.ppTransactionCount = 0;
  activeData.upiTransactionCount = 0;
  activeData.totalTransactionValue = 0;
  activeData.averageTransactionValue = 0;

  children.forEach(category => {
    const { count, amount } = sumPaymentInstruments(category.paymentInstruments);
    activeData.ppTransactionCount += count;
    activeData.totalTransactionValue += amount;
    category.ppTransactionCount = count;
    category.upiTransactionCount = count;
    category.totalTransactionValue = amount;
    category.averageTransactionValue = amount / count;

    if (category.children && category.children.length > 0) {
      category.children.forEach(childCategory => {
        const { count, amount } = sumPaymentInstruments(childCategory.paymentInstruments);
        childCategory.ppTransactionCount = count;
        childCategory.upiTransactionCount = count;
        childCategory.totalTransactionValue = amount;
        childCategory.averageTransactionValue = amount / count;
      });
    }
  });

  const transactionData = children;

  activeData.children = [...transactionData];

  activeData.averageTransactionValue = activeData.totalTransactionValue / activeData.ppTransactionCount;
  return activeData;
};

const processedUsersData = (filters, data) => {
  if (!data) return data;
  if (!data.usersByDevice) return data;

  data.usersByDevice.forEach(item => {
    item.percentage = item.percentage * 100;
  });
  return data;
};

const getInsuranceData = data => {
  const obj = data?.transactionData?.[0]?.paymentInstruments?.[0] || {};
  obj.avg = obj.amount / obj.count;
  return obj;
};

const processRightPaneData = filters => response => {
  if (filters.viewType === exploreConstants.viewTypes.TRANSACTIONS) {
    return processedTransactionData(filters, response.data);
  }
  if (filters.viewType === exploreConstants.viewTypes.USERS) {
    return processedUsersData(filters, response.data);
  }
  if (filters.viewType === exploreConstants.viewTypes.INSURANCE) {
    return getInsuranceData(response.data);
  }
};

const processedTransactionEntity = (filters, topEntity) => {
  const processed = {};

  for (let entityKey in topEntity) {
    const list = topEntity[entityKey];
    if (!list) continue;

    let sumCount = 0,
      sumAmount = 0,
      maxCount = 0;

    if (list) {
      for (let item of list) {
        const { count, amount } = item.metric;
        maxCount = maxCount < count ? count : maxCount;
        sumAmount += amount;
        sumCount += count;
      }
    }

    processed[entityKey] = {
      list,
      sumAmount,
      sumCount,
      maxCount,
    };
  }
  return processed;
};

const processedUsersEntity = (filters, topEntity) => {
  const processed = {};
  for (let entityKey in topEntity) {
    let list = topEntity[entityKey];
    if (!list) continue;

    list = list.map(item => {
      return {
        entityName: item.name,
        metric: {
          count: item.registeredUsers,
        },
      };
    });

    processed[entityKey] = {
      list,
    };
  }

  return processed;
};
const processedTopEntity = filters => topEntity => {
  const { viewType } = filters;
  const { data } = topEntity;

  if (
    viewType === exploreConstants.viewTypes.TRANSACTIONS ||
    filters.viewType === exploreConstants.viewTypes.INSURANCE
  ) {
    return processedTransactionEntity(filters, data);
  }
  if (viewType === exploreConstants.viewTypes.USERS) {
    return processedUsersEntity(filters, data);
  }
};

const processedAllRegionsForTransaction = regionsData => {
  let { hoverDataList, hoverData } = regionsData || {};

  if (hoverData) return hoverData;

  if (!hoverDataList) return regionsData;

  let processed = {};
  hoverDataList.forEach(el => {
    const { count, amount } = sumPaymentInstruments(el.metric);
    el.count = count;
    el.amount = amount;
    processed[el.name] = el;
  });
  return processed;
};

const getParamsForApi = filters => {
  const { FILTER_KEYS_FOR_APIS } = exploreConstants;
  let filteredParams = {};
  FILTER_KEYS_FOR_APIS.forEach(key => {
    if (typeof filters[key] !== "undefined") {
      filteredParams[key] = filters[key]?.replace(/ /g, "-");
    }
  });
  return filteredParams;
};

const processedMapData = (mapData = {}) => {
  if (!mapData) return mapData;
  if (!mapData.data) return mapData;

  const states = {};
  mapData.data.data.forEach(el => {
    const name = el[3];

    states[name] = states[name] || 0;
    states[name] += el[2];
  });
  mapData.meta.states = states;

  const { percentiles } = mapData.meta;
  mapData.meta.percentiles = Object.keys(percentiles)
    .map(percentile => ({ percentile, value: percentiles[percentile] }))
    .sort((a, b) => (a.value > b.value ? -1 : 1));

  const columnsMap = {};
  mapData.data.columns.forEach((col, index) => {
    columnsMap[col] = index;
  });
  mapData.data.columnsMap = columnsMap;

  return mapData;
};

let statesCache = {};
const fetchRegionsHover = (filters, endpoint, success, failure, isCallForStates = false) => {
  if (!endpoint) return;
  const handleSuccess = (response, cached = false) => {
    const processed = !cached ? processedAllRegionsForTransaction(response?.data) : response;

    if (isCallForStates && !cached) {
      statesCache[endpoint] = processed;
    }
    success(processed);
  };

  // Only for all India caching is needed.
  if (isCallForStates) {
    Object.keys(statesCache).forEach(key => {
      if (endpoint !== key) {
        // Delete old one if new filters apart from state comes.
        delete statesCache[key];
      }
    });
    if (statesCache[endpoint]) {
      return handleSuccess(statesCache[endpoint], true);
    }
  }

  HttpService.get(endpoint).then(handleSuccess).catch(failure);
};

export {
  getCurrentLevelSelection,
  processRightPaneData,
  processedTopEntity,
  processedMapData,
  fetchRegionsHover,
  getCurrentTabSelection,
  getTabsToDisplay,
  sumPaymentInstruments,
  getParamsForApi,
};
