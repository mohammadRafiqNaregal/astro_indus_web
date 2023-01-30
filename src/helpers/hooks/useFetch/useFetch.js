import { useEffect, useReducer } from "react";

import HttpService from "helpers/http.service";

const cache = {};
const initialState = {
  loading: true,
  error: false,
  result: undefined,
};

const stub = r => r;

const generateCacheKey = (url, params = {}) => `${JSON.stringify({ url, params })}`;

export const useFetch = (url, params, cached = false, formatter = stub) => {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    if (!url) {
      dispatch({
        type: actionTypes.ERROR,
        payload: { error: { message: "Url not provided" } },
      });
      return;
    }
    const success = (response, isFromCache = false) => {
      const result = typeof formatter === "function" && !isFromCache ? formatter(response) : response;
      dispatch({
        type: actionTypes.RESPONSE_COMPLETE,
        payload: {
          result,
          cacheKey: cached ? generateCacheKey(url, params) : undefined,
        },
      });
    };

    dispatch({ type: actionTypes.FETCHING });

    const cacheKey = cached && generateCacheKey(url, params);
    if (cacheKey && cache?.hasOwnProperty(cacheKey)) {
      success(cache[cacheKey], true);
    } else {
      HttpService.get(url, params)
        .then(success)
        .catch(error => {
          dispatch({ type: actionTypes.ERROR, payload: { error } });
        });
    }
  }, [url, params]);

  const { result, loading, error } = state;

  return [result, loading, error];
};

const actionTypes = {
  FETCHING: "FETCHING",
  RESPONSE_COMPLETE: "RESPONSE_COMPLETE",
  ERROR: "ERROR",
};

const fetchReducer = (state, action) => {
  if (action.type === actionTypes.FETCHING) {
    return {
      result: null,
      loading: true,
      error: null,
    };
  }

  if (action.type === actionTypes.RESPONSE_COMPLETE) {
    const { cacheKey, result } = action.payload;

    const returnValue = {
      result,
      loading: false,
      error: null,
    };

    if (cacheKey) {
      cache[cacheKey] = result;
    }

    return returnValue;
  }

  if (action.type === actionTypes.ERROR) {
    return {
      result: null,
      loading: false,
      error: action.payload.error,
    };
  }

  return state;
};
