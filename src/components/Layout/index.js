import React from "react";

import PropTypes from "prop-types";

import Footer from "components/Footer";
import Header from "components/Header";

import "./index.css";
import SEO from "../SEO";

export default function Layout({ children, pageContext = {}, uri }) {
  const { showFooter = true, insightTheme, showMobileHeader = true, hideHeaderNavLink = false } = pageContext;
  return (
    <div className="layout">
      <Header insightTheme={insightTheme} showMobileHeader={showMobileHeader} hideHeaderNavLink={hideHeaderNavLink} />
      <SEO uri={uri} />

      <div className={`content ${showMobileHeader ? "" : "hideMobileHeader"}`}>{children}</div>

      {showFooter ? <Footer /> : null}
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.object,
  pageContext: PropTypes.shape({
    showFooter: PropTypes.bool,
    insightTheme: PropTypes.string,
    showMobileHeader: PropTypes.bool,
    hideHeaderNavLink: PropTypes.bool,
  }),
  uri: PropTypes.string,
};
