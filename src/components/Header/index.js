import React, { useCallback, useEffect, useState } from "react";

import { withAssetPrefix, withPrefix } from "gatsby";
import PropTypes from "prop-types";

import LinkComponent from "components/LinkComponent";
import appRoutes from "constants/appRoutes";
import insuranceLogo from "images/header/insuranceLogo.svg";
import Logo from "images/header/Logo.svg";
import paymentLogo from "images/header/paymentLogo.svg";
import Phonepe_Logo from "images/header/PhonePe.svg";

import "./index.css";

const links = [
  {
    id: "explore",
    text: "EXPLORE DATA",
    subNav: [
      {
        text: "PAYMENTS",
        url: appRoutes.EXPLORE_FULL,
        matchUrl: appRoutes.EXPLORE_BASE,
        color: "#F8CD47",
        logo: paymentLogo,
      },
      {
        text: "INSURANCE",
        url: appRoutes.EXPLORE_INSURANCE_FULL,
        matchUrl: appRoutes.EXPLORE_INSURANCE_BASE,
        color: "#60C47F",
        logo: insuranceLogo,
      },
    ],
  },
  {
    id: "reports",
    text: "REPORTS",
    url: appRoutes.REPORTS,
  },
  {
    id: "insights",
    text: "INSIGHTS",
    subNav: [
      { text: "CONVERSATIONS", url: appRoutes.CONVERSATIONS, color: "#F8CD47" },
      { text: "ARTICLES", url: appRoutes.ARTICLES, color: "#60C47F" },
      { text: "FUN FACTS", url: appRoutes.FUN_FACTS, color: "#55C0DA" },
    ],
  },
  {
    id: "data",
    text: "DATA APIs",
    url: appRoutes.DATA_APIS,
  },
];

function Dropdown({ items, prefetch }) {
  return (
    <div className="dropdown">
      {items.map(({ text, url, color, logo }, index) => (
        <div className={`dropdown-item ${logo ? "has-logo" : ""}`} key={index}>
          <LinkComponent key={url} style={{ color }} url={url} trackingPrefix="HEADER" prefetch={prefetch}>
            {logo && <img className="dropdown-item-img" src={logo} alt="" />}
            {text}
          </LinkComponent>
        </div>
      ))}
    </div>
  );
}

function Header({ navLikTheme, showMobileHeader, prefetch, uri }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeUrl, setActiveUrl] = useState("");
  const trackingPrefix = "HEADER";
  if (typeof document !== "undefined") {
    if (navLikTheme) {
      document.documentElement.style.setProperty("--nav-link-theme", navLikTheme);
    } else {
      document.documentElement.style.setProperty("--nav-link-theme", "initial");
    }
  }

  const isActive = useCallback((currentUrl, url, subNav) => {
    const temp = currentUrl + "/";
    if (typeof window === "undefined") return;
    if (subNav?.length) {
      const flag = subNav.some(obj => new RegExp(withPrefix(obj.matchUrl || obj.url)).test(temp));
      return flag;
    }
    const regex = new RegExp(withPrefix(url));
    return regex.test(temp);
  }, []);

  useEffect(() => {
    if (uri !== activeUrl) setActiveUrl(uri);
  }, [uri]);

  const handleHover = useCallback(() => {
    setShowDropdown(true);
  }, []);

  const handleSubnavClick = useCallback(() => {
    setShowDropdown(false);
  }, []);
  return (
    <nav className={`header ${showMobileHeader ? "" : "hideMobileHeader"}`}>
      <div className="left-pane">
        <LinkComponent className="home" url="/" trackingPrefix={trackingPrefix} prefetch={prefetch}>
          <img alt="PhonePe" className="logo_phonepe" height={30} width={110} src={Phonepe_Logo} />

          <img
            alt="Pulse"
            className="pulse_gif"
            height={30}
            width={57}
            src={withAssetPrefix("/pulse_header_logo.gif")}
          />

          <span className="divider-vert" />

          <span className="beat">THE BEAT OF PROGRESS</span>
        </LinkComponent>
      </div>
      <div className="right-pane">
        <LinkComponent className="home" url={appRoutes.HOME} trackingPrefix={trackingPrefix} prefetch={prefetch}>
          <img alt="PhonePe" className="logo" height={30} src={Logo} />
        </LinkComponent>

        {links.map(({ id, text, url, external = false, subNav }, index) => (
          <span
            className={`navLinks__item navLinks__${text.replace(/ /, "_")} ${
              isActive(activeUrl, url, subNav) ? "active" : ""
            } ${subNav?.length ? "navLinks__withsubnav" : ""}`}
            key={id}
            {...(subNav?.length ? { onMouseOver: handleHover } : {})}
          >
            <LinkComponent url={url} trackingPrefix={trackingPrefix} prefetch={prefetch}>
              {text}
            </LinkComponent>
            {subNav ? (
              <div className={`subnav-dropdown ${showDropdown ? "visible" : "hidden"}`} onClick={handleSubnavClick}>
                <Dropdown items={subNav} prefetch={prefetch} />
              </div>
            ) : null}
          </span>
        ))}
      </div>
    </nav>
  );
}

Dropdown.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
  prefetch: PropTypes.bool,
};

Header.propTypes = {
  navLikTheme: PropTypes.string,
  uri: PropTypes.string,
  showMobileHeader: PropTypes.bool,
  prefetch: PropTypes.bool,
};

export default Header;
