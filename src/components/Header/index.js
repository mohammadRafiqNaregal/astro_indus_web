import React, { useCallback, useState } from "react";

import { withPrefix } from "gatsby";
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
    url: appRoutes.EXPLORE_BASE,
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

function Dropdown({ items }) {
  return (
    <div className="dropdown">
      {items.map(({ text, url, color }, index) => (
        <div className="dropdown-item" key={index}>
          <LinkComponent key={url} style={{ color }} url={url} trackingPrefix="HEADER">
            {text}
          </LinkComponent>
        </div>
      ))}
    </div>
  );
}

function Header({ insightTheme, showMobileHeader, hideHeaderNavLink }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const trackingPrefix = "HEADER";
  if (typeof document !== "undefined") {
    if (insightTheme) {
      document.documentElement.style.setProperty("--insight-theme", insightTheme);
    } else {
      document.documentElement.style.setProperty("--insight-theme", "initial");
    }
  }

  const isActive = useCallback((id, url) => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    const regex = new RegExp(withPrefix(url));
    if (id === "insights") {
      return (
        new RegExp(withPrefix(appRoutes.CONVERSATIONS)).test(path) ||
        new RegExp(withPrefix(appRoutes.ARTICLES)).test(path) ||
        new RegExp(withPrefix(appRoutes.FUN_FACTS)).test(path)
      );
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
        <LinkComponent className="home" url="/" trackingPrefix={trackingPrefix}>
          <img alt="PhonePe" className="logo_phonepe" height={30} src={Phonepe_Logo} />

          <img alt="Pulse" className="pulse_gif" height={30} src={withPrefix("/pulse.gif")} />

          <span className="divider-vert" />

          <span className="beat">THE BEAT OF PROGRESS</span>
        </LinkComponent>
      </div>

      {!hideHeaderNavLink && (
        <div className="right-pane">
          <LinkComponent className="home" url={appRoutes.HOME} trackingPrefix={trackingPrefix}>
            <img alt="PhonePe" className="logo" height={30} src={Logo} />
          </LinkComponent>

          {links.map(({ id, text, url, external = false, subNav }, index) => (
            <span
              className={`navLinks__item navLinks__${text.replace(/ /, "_")} ${isActive(id, url) ? "active" : ""}`}
              key={id}
              {...(id === "insights" ? { onMouseOver: handleHover } : {})}
            >
              <LinkComponent url={url} trackingPrefix={trackingPrefix}>
                {text}
              </LinkComponent>
              {subNav ? (
                <div className={`subnav-dropdown ${showDropdown ? "visible" : "hidden"}`} onClick={handleSubnavClick}>
                  <Dropdown items={subNav} />
                </div>
              ) : null}
            </span>
          ))}
        </div>
      )}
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
};

Header.propTypes = {
  insightTheme: PropTypes.string,
  showMobileHeader: PropTypes.bool,
  hideHeaderNavLink: PropTypes.bool,
};

export default Header;
