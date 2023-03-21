import { exploreConstants } from "../explore/constants";

const baseUrl = process.env.GATSBY_BASE_API_URL;
const insuranceBaseUrl = process.env.GATSBY_BASE_INSURANCE_API_URL;

const getPathFromFilter = (filters, path) => {
  const { country, state, district, pincode } = filters;
  const { COUNTRY, STATE, DISTRICT, PINCODE } = exploreConstants.FILTER_KEYS;

  if (country) path += `/${COUNTRY}/${country}`;
  if (state) path += `/${STATE}/${state.replace(/ /g, "-")}`;
  if (district) path += `/${DISTRICT}/${district}`;
  if (pincode) path += `/${PINCODE}/${pincode}`;
  return path;
};

const type = ({ viewType }) => viewType || defaultViewType;

const sanitiseStateName = stateName => {
  return stateName.replace(/ /g, "-");
};

const defaultViewType = exploreConstants.viewTypes.TRANSACTIONS;

const ApiPaths = {
  baseApiUrl: baseUrl,
  init: "init.json",
  transactCount: filters =>
    `${getPathFromFilter(filters, `aggregated/${type(filters)}`)}/${filters.year}/${filters.quarter}.json`,
  topEntity: filters => `${getPathFromFilter(filters, `top/${type(filters)}`)}/${filters.year}/${filters.quarter}.json`,
  mapTransactCount: filters =>
    `${baseUrl}/${getPathFromFilter(filters, `map/${type(filters)}`)}/${filters.year}/${filters.quarter}.json`,

  allStatesCount: ({ viewType, quarter, year }) =>
    `map/${type({ viewType })}/hover/country/india/${year}/${quarter}.json`,

  allDistrictsCount: ({ state, viewType, quarter, year }) =>
    `map/${type({
      viewType,
    })}/hover/country/india/state/${sanitiseStateName(state)}/${year}/${quarter}.json`,

  geoJsonIndia: `${baseUrl}/map/geojson?layerType=states`,

  trendDetails: id => (id ? `widgets/trend/${id}.json` : ""),

  postFeedbackForm: `v2/feedback/anonymoususer`,
  fetchFormData: "v1/feedback/getForm",

  insurenceTransactCount: filters =>
    `${insuranceBaseUrl}/${getPathFromFilter(filters, `aggregated/insurance`)}/${filters.year}/${filters.quarter}.json`,
  insurenceTopEntity: filters =>
    `${insuranceBaseUrl}/${getPathFromFilter(filters, `top/insurance`)}/${filters.year}/${filters.quarter}.json`,
  insurenceMapTransactCount: filters =>
    `${insuranceBaseUrl}/${getPathFromFilter(filters, `map/insurance`)}/${filters.year}/${filters.quarter}.json`,

  insurenceAllStatesCount: ({ viewType, quarter, year }) =>
    `${insuranceBaseUrl}/map/insurance/hover/country/india/${year}/${quarter}.json`,

  insurenceAllDistrictsCount: ({ state, viewType, quarter, year }) =>
    `${insuranceBaseUrl}/map/insurance/hover/country/india/state/${sanitiseStateName(state)}/${year}/${quarter}.json`,
};

export default ApiPaths;
