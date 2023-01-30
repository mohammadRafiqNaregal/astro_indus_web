import React from "react";

import LinkComponent from "components/LinkComponent";
import appRoutes from "constants/appRoutes";
import Phonepe_Logo from "images/logo_footer.svg";

import "./index.css";

const links = [
  {
    text: "About",
    url: appRoutes.ABOUT_US,
  },
  {
    text: "Metric Definitions",
    url: appRoutes.METRIC_DEFINITIONS,
  },
  {
    text: "Share Feedback",
    url: appRoutes.FEEDBACK,
  },
  {
    text: "T&C",
    url: appRoutes.TNC,
  },
  {
    text: "Privacy Policy",
    url: appRoutes.PRIVACY_POLICY,
  },
  {
    text: "Go to PhonePe.com",
    url: appRoutes.PHONEPE_COM,
    external: true,
  },
];

function Footer() {
  const trackingPrefix = "FOOTER";

  return (
    <div className="footer-container">
      <div className="footer">
        <div className="footer-content footer-content-desktop">
          <div className="left-pane">
            <LinkComponent className="home" url={appRoutes.HOME} trackingPrefix={trackingPrefix}>
              <img alt="PhonePe" height={30} src={Phonepe_Logo} />

              <span>PhonePe Pulse</span>
            </LinkComponent>
          </div>

          <div className="right-pane">
            {links.map(({ text, url, external = false }, index) => (
              <span className="navLinks__item" key={index}>
                <LinkComponent key={url} url={url} trackingPrefix={trackingPrefix}>
                  {text}
                </LinkComponent>
              </span>
            ))}
          </div>
        </div>

        <div className="footer-content footer-content-mobile">
          <div className="row row1">
            <span>
              <LinkComponent url={appRoutes.ABOUT_US} trackingPrefix={trackingPrefix}>
                About
              </LinkComponent>
            </span>

            <span className="vl" />

            <span>
              <LinkComponent url={appRoutes.PRIVACY_POLICY} trackingPrefix={trackingPrefix}>
                Privacy Policy
              </LinkComponent>
            </span>

            <span className="vl" />

            <span>
              <LinkComponent url={appRoutes.TNC} trackingPrefix={trackingPrefix}>
                T&C
              </LinkComponent>
            </span>
          </div>

          <div className="row row2">
            <span>
              <LinkComponent url={appRoutes.METRIC_DEFINITIONS} trackingPrefix={trackingPrefix}>
                Metric Definitions
              </LinkComponent>
            </span>

            <span className="vl" />

            <span>
              <LinkComponent url={appRoutes.FEEDBACK} trackingPrefix={trackingPrefix}>
                Share Feedback
              </LinkComponent>
            </span>
          </div>

          <div className="row row3">
            <LinkComponent url={appRoutes.PHONEPE_COM} trackingPrefix={trackingPrefix} rel="noreferrer" target="_blank">
              Go to PhonePe.com
            </LinkComponent>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
