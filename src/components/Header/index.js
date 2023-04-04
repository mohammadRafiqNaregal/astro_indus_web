import React, { useCallback, useState } from "react";

import { withAssetPrefix, withPrefix } from "gatsby";
import PropTypes from "prop-types";

import LinkComponent from "components/LinkComponent";
import appRoutes from "constants/appRoutes";
import Logo from "images/header/Logo.svg";
import Phonepe_Logo from "images/header/PhonePe.svg";

import "./index.css";

const links = [
  {
    id: "explore",
    text: "EXPLORE DATA",
    subNav: [
      { text: "PAYMENTS", url: appRoutes.EXPLORE_FULL, color: "#F8CD47" },
      { text: "INSURANCE", url: appRoutes.EXPLORE_INSURANCE_FULL, color: "#60C47F" },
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
      {items.map(({ text, url, color }, index) => (
        <div className="dropdown-item" key={index}>
          <LinkComponent key={url} style={{ color }} url={url} trackingPrefix="HEADER" prefetch={prefetch}>
            {text}
          </LinkComponent>
        </div>
      ))}
    </div>
  );
}

function Header({ navLikTheme, showMobileHeader, prefetch }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const trackingPrefix = "HEADER";
  if (typeof document !== "undefined") {
    if (navLikTheme) {
      document.documentElement.style.setProperty("--nav-link-theme", navLikTheme);
    } else {
      document.documentElement.style.setProperty("--nav-link-theme", "initial");
    }
  }

  const isActive = useCallback((id, url, subNav) => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    const regex = new RegExp(withPrefix(url));
    if (subNav?.length) {
      const flag = subNav.some(obj => new RegExp(withPrefix(obj.url)).test(path));
      return flag;
    }
    return regex.test(path);
  }, []);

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
              isActive(id, url, subNav) ? "active" : ""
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
  showMobileHeader: PropTypes.bool,
  prefetch: PropTypes.bool,
};

export default Header;
