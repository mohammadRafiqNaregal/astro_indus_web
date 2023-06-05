import React from "react";

import PropTypes from "prop-types";

import Footer from "components/Footer";
import Header from "components/Header";

import "./index.css";
import SEO from "../SEO";

export default function Layout({ children, pageContext = {}, uri, pathPrefix }) {
  const { showFooter = true, navLikTheme, showMobileHeader = true, prefetch = true } = pageContext;
  return (
    <div className="layout">
      <Header navLikTheme={navLikTheme} showMobileHeader={showMobileHeader} prefetch={prefetch} />
      <SEO uri={uri} pathPrefix={pathPrefix} />

      <div className={`content ${showMobileHeader ? "" : "hideMobileHeader"}`}>{children}</div>

      {showFooter ? <Footer /> : null}
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.object,
  pathPrefix: PropTypes.string,
  pageContext: PropTypes.shape({
    showFooter: PropTypes.bool,
    navLikTheme: PropTypes.string,
    showMobileHeader: PropTypes.bool,
    prefetch: PropTypes.bool,
  }),
  uri: PropTypes.string,
};
