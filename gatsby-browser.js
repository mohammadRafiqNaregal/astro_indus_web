import React from "react";

import "./src/styles/global.css";

import addPolyfills from "./polyfill-custom";
import Layout from "./src/components/Layout";
import { getPageID } from "./src/helpers/constants/appRoutes";
import { sendCustomEvent } from "./src/helpers/garfield";
import getUrlQueryParams from "./src/helpers/queryString";

const { PATH_PREFIX } = process.env;

const regexPathPrefix = new RegExp(`^${PATH_PREFIX}`);

const addGarfield = () => {
  let objectName = "ga";
  window["GaNamespaceId"] = process.env.GARFIELD_NAMESPACE_ID;
  window["GarfieldObjName"] = objectName;
  window[objectName] =
    window[objectName] ||
    function () {
      (window[objectName].q = window[objectName].q || []).push(arguments);
    };
  window[objectName].l = 1 * new Date();
  let a = document.createElement("script"),
    m = document.getElementsByTagName("script")[0];
  a.async = 1;
  a.src = process.env.GARFIELD_JS_FILE;
  m.parentNode.insertBefore(a, m);
};

const defineVhValue = () => {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty("--vh", `${vh}px`);
  window.addEventListener("resize", () => {
    vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty("--vh", `${vh}px`);
  });
};

export const onClientEntry = () => {
  addPolyfills();
  defineVhValue();
  addGarfield();

  if (!window.ga) return;

  window.ga("create", { id: process.env.GARFIELD_NAMESPACE_ID });
  window.ga("send", "pageview");

  const queryParams = getUrlQueryParams(window.location);
  const { utm_source } = queryParams;
  const entry_url = window.location.href;
  const referrer = document.referrer;

  utm_source && sendCustomEvent("utm_source", utm_source);

  sendCustomEvent("pageview", entry_url);
  sendCustomEvent("entry_url", entry_url);
  sendCustomEvent("user_agent", navigator.userAgent);

  referrer.length > 0 && sendCustomEvent("referrer", referrer);
};

// The locations are switched due to a bug in Gatsby
// PHONEPE_PAGE_ID needs to be updated before navigation
// https://github.com/gatsbyjs/gatsby/issues/34298
export const onPreRouteUpdate = ({ location, prevLocation: nextLocation }) => {
  if (!nextLocation) nextLocation = location;
  const pageId = getPageID(nextLocation?.pathname?.replace(regexPathPrefix, ""));
  window.PHONEPE_PAGE_ID = pageId;
};

export const onRouteUpdate = ({ location, prevLocation }) => {
  if (!window.ga || !prevLocation || prevLocation.href === location.href) return;

  window.ga("send", "pageview");

  sendCustomEvent("pageview", location.href);

  // prevLocation &&
  //   sendCustomEvent(
  //     "navigation",
  //     JSON.stringify({
  //       from: prevLocation.href,
  //       to: location.href,
  //     })
  //   );
};

export const wrapPageElement = ({ element, props }) => {
  return (
    <Layout {...props} pathPrefix={PATH_PREFIX}>
      {element}
    </Layout>
  );
};
