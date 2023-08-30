import React, { useState, useEffect } from "react";

import PropTypes from "prop-types";

import Footer from "components/Footer";
import Header from "components/Header";

import "./index.css";
import SEO from "../SEO";

export default function Layout({ children, pageContext = {}, uri, pathPrefix, location }) {
  const {
    showFooter = true,
    navLikTheme,
    showMobileHeader = true,
    prefetch = true,
    renderOnMount = false,
  } = pageContext;
  const [mobileHeaderFlag, setMobileHeaderFlag] = useState(true);
  const [footerFlag, setFooterFlag] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setMobileHeaderFlag(showMobileHeader);
    setFooterFlag(showFooter);
    setIsMounted(true);
  }, [uri]);
  return (
    <main className="layout">
      <Header navLikTheme={navLikTheme} showMobileHeader={mobileHeaderFlag} prefetch={prefetch} uri={uri} />
      <SEO uri={location?.pathname || "/"} pathPrefix={pathPrefix} />
      <section className={`content ${mobileHeaderFlag ? "" : "hideMobileHeader"}`}>
        {!renderOnMount || (renderOnMount && isMounted) ? children : null}
      </section>

      {footerFlag ? <Footer /> : null}
    </main>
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
    renderOnMount: PropTypes.bool,
  }),
  location: PropTypes.shape({
    pathname: PropTypes.string,
  }),
  uri: PropTypes.string,
};
