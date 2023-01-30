import axios from "axios";

import ApiPaths from "constants/apiPaths";
import Global from "constants/global";

import { DateUtils } from "./date-now.service";

const CancelToken = axios.CancelToken;
class HttpHelper {
  static baseApiUrl = ApiPaths.baseApiUrl; // "https://pulse-internal.phonepe.com/v1";
  // static baseApiUrl = "http://localhost:8082";

  constructor() {
    this.http = axios;
    this.http.interceptors.response.use(undefined, err => {
      let config = err.config;
      const response = err.response;
      // If config does not exist or the retry option is not set, reject
      if (!config || !config.retry || (response && response.status < 500))
        return Promise.reject(response ? response.data : err);

      // Set the variable for keeping track of the retry count
      config.__retryCount = config.__retryCount || 0;

      // Check if we've maxed out the total number of retries
      if (config.__retryCount >= config.retry) {
        // Reject with the error
        return Promise.reject(response ? response.data : err);
      }

      // Increase the retry count
      config.__retryCount += 1;

      // Create new promise to handle exponential backoff
      const backoff = new Promise(resolve => {
        setTimeout(() => {
          resolve();
        }, config.retryDelay || 1);
      });

      // Return the promise in which recalls axios to retry the request
      return backoff.then(() => axios(config));
    });
    this.http.defaults.timeout = 30000;
    this.http.defaults.headers.common[Global.REQUEST_HEADER_KEYS.CONTENT_TYPE] = "application/json";
  }

  /**
   * @desc  Performs a get API call to server
   * @param options Request options
   */
  request(options) {
    const apiEndpoint = options.url.startsWith("http") ? options.url : `${HttpHelper.baseApiUrl}/${options.url}`;
    options.url = apiEndpoint;
    options.params = { ...options.params };
    options.retry = options.retry || 2;
    options.retryDelay = options.retryDelay || 200;

    if (options.customHeaders) {
      options.headers = options.customHeaders || {};
      delete options.customHeaders;
    }

    if (options.cancelToken) {
      options.cancelToken = new CancelToken(options.cancelToken);
    }

    const hasError = data =>
      (data && data.error && (data.error.context || data.error.code)) || (data && data.success === false);

    return this.http(options).then(
      response => {
        const { data, headers } = response;
        if (hasError(data)) throw data;
        DateUtils.setTimeDiff(headers && headers["x-server-timestamp"]);
        return data;
      },
      err => {
        throw err;
      }
    );
  }
}

const helper = new HttpHelper();

const callApi = ({ url, method, params, headers = {}, encrypted = false, data, cancelToken, timeout = 3000 }) =>
  helper.request({
    url,
    method,
    data,
    params,
    headers,
    cancelToken,
    timeout,
  });
const HttpService = {
  get: (url, params = null, customHeaders = null) =>
    helper.request({
      url,
      method: "GET",
      params,
      customHeaders,
    }),
  post: (url, params = null, data = {}, encrypted = true, headers = {}, cancelToken, timeout = 30000) => {
    return callApi({
      url,
      params,
      method: "POST",
      headers,
      cancelToken,
      timeout,
      data,
    });
  },
  put: (url, params = null, data = {}, encrypted = true) => {
    return callApi({ url, params, method: "PUT", data });
  },
};

export default HttpService;
