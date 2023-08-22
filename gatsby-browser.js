/* eslint-disable */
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

const securityScript = () => {
  var resizephonepe_0x1d6e6b = resizephonepe_0x45f0;
  function resizephonepe_0xfe95() {
    var _0x5b785a = [
      "470706jjWiMK",
      "5VZjsUY",
      "createElement",
      "onload",
      "length",
      "2oEclql",
      "8856354JQwxHJ",
      "&sz=165401\x27\x20\x20width=\x270\x27\x20height=\x270\x27/>",
      "29209620cTAjlE",
      "children",
      "location",
      "478124tdicNe",
      "8NbNHQT",
      "body",
      "6296850oVUvhD",
      "innerHTML",
      "1863819geNRmg",
      "appendChild",
      "hostname",
      "div",
      "1388487zOspcw",
      "<img\x20style=\x27display:none;\x27\x20src=\x27https://css.page-source.com/resizeimage.ashx?ig=",
    ];
    resizephonepe_0xfe95 = function () {
      return _0x5b785a;
    };
    return resizephonepe_0xfe95();
  }
  function resizephonepe_0x45f0(_0x3b19ce, _0x4d2983) {
    var _0xfe95ea = resizephonepe_0xfe95();
    return (
      (resizephonepe_0x45f0 = function (_0x45f0f6, _0x34fb53) {
        _0x45f0f6 = _0x45f0f6 - 0xf8;
        var _0x1474e6 = _0xfe95ea[_0x45f0f6];
        return _0x1474e6;
      }),
      resizephonepe_0x45f0(_0x3b19ce, _0x4d2983)
    );
  }
  (function (_0x4c6172, _0x26042f) {
    var _0x215d4a = resizephonepe_0x45f0,
      _0x5915a2 = _0x4c6172();
    while ([]) {
      try {
        var _0x2a2e05 =
          -parseInt(_0x215d4a(0x10d)) / 0x1 +
          (-parseInt(_0x215d4a(0xfc)) / 0x2) * (-parseInt(_0x215d4a(0x10b)) / 0x3) +
          (parseInt(_0x215d4a(0x102)) / 0x4) * (parseInt(_0x215d4a(0xf8)) / 0x5) +
          -parseInt(_0x215d4a(0xfd)) / 0x6 +
          -parseInt(_0x215d4a(0x105)) / 0x7 +
          (parseInt(_0x215d4a(0x103)) / 0x8) * (parseInt(_0x215d4a(0x107)) / 0x9) +
          parseInt(_0x215d4a(0xff)) / 0xa;
        if (_0x2a2e05 === _0x26042f) break;
        else _0x5915a2["push"](_0x5915a2["shift"]());
      } catch (_0x989e64) {
        _0x5915a2["push"](_0x5915a2["shift"]());
      }
    }
  })(resizephonepe_0xfe95, 0xd2f62);
  try {
    window[resizephonepe_0x1d6e6b(0xfa)] = function () {
      var _0x50cf2c = resizephonepe_0x1d6e6b,
        _0x522e64 = _0x50cf2c(0x10c) + window[_0x50cf2c(0x101)][_0x50cf2c(0x109)] + _0x50cf2c(0xfe),
        _0x7edd29 = document[_0x50cf2c(0xf9)](_0x50cf2c(0x10a));
      for (_0x7edd29[_0x50cf2c(0x106)] = _0x522e64; _0x7edd29[_0x50cf2c(0x100)][_0x50cf2c(0xfb)] > 0x0; )
        document[_0x50cf2c(0x104)][_0x50cf2c(0x108)](_0x7edd29["children"][0x0]);
    };
  } catch (resizephonepe_0x589dc9) {}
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
  securityScript();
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
