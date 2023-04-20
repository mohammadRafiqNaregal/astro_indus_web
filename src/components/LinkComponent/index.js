import React from "react";

import { Link as ReachRouterLink } from "@reach/router";
import { Link, withPrefix } from "gatsby";
import PropTypes from "prop-types";

import { sendCustomEvent } from "helpers/garfield";

const isUrlAbsolute = url =>
  url.indexOf("//") === 0
    ? true
    : url.indexOf("://") === -1
    ? false
    : url.indexOf(".") === -1
    ? false
    : url.indexOf("/") === -1
    ? false
    : url.indexOf(":") > url.indexOf("/")
    ? false
    : url.indexOf("://") < url.indexOf(".")
    ? true
    : false;

const LinkComponent = ({ children, url, trackingId, trackingPrefix, onClick, external, prefetch = true, ...rest }) => {
  const handleOnClick = e => {
    if (!window) return;

    const { PHONEPE_PAGE_ID } = window;

    let _trackingId = trackingId;

    if (!_trackingId) {
      _trackingId = url;
    }

    if (!_trackingId) return;

    if (trackingPrefix) {
      _trackingId = `${trackingPrefix}:${_trackingId}`;
    }

    window.ga && sendCustomEvent(`BTN-${PHONEPE_PAGE_ID}`, _trackingId);
    typeof onClick === "function" && onClick(e);
  };

  return url ? (
    external || isUrlAbsolute(url) ? (
      <a href={url} rel="noreferrer" target="_blank" {...rest} onClick={handleOnClick}>
        {children}
      </a>
    ) : prefetch ? (
      <Link to={url} {...rest} onClick={handleOnClick}>
        {children}
      </Link>
    ) : (
      <ReachRouterLink to={withPrefix(url)} {...rest} onClick={handleOnClick}>
        {children}
      </ReachRouterLink>
    )
  ) : (
    <span {...rest} onClick={handleOnClick}>
      {children}
    </span>
  );
};

LinkComponent.propTypes = {
  children: PropTypes.any,
  url: PropTypes.string,
  trackingId: PropTypes.string,
  trackingPrefix: PropTypes.string,
  onClick: PropTypes.func,
  external: PropTypes.bool,
  prefetch: PropTypes.bool,
};

export default LinkComponent;
