import "./index.css";
import React from "react";

import PropTypes from "prop-types";

import LinkComponent from "components/LinkComponent";

function Button({
  className,
  style,
  text,
  url,
  external,
  leadingIcon,
  trailingIcon,
  target = "_blank",
  textColor,
  onClick,
  wrapperClass,
  trackingId,
  trackingPrefix,
}) {
  return (
    <LinkComponent
      target={target}
      url={url}
      className={`button-wrapper  ${wrapperClass || ""}`}
      trackingId={trackingId}
      trackingPrefix={trackingPrefix}
      external={external}
    >
      <button className={`cta-button ${className || ""}`} style={style} {...(onClick && { onClick })}>
        {leadingIcon ? <img alt="leading icon" className="leading-icon" src={leadingIcon} /> : null}
        <p style={textColor ? { color: textColor } : {}}>{text}</p>
        {trailingIcon ? <img alt="trailing icon" className="trailing-icon" src={trailingIcon} /> : null}
      </button>
    </LinkComponent>
  );
}

Button.propTypes = {
  className: PropTypes.string,
  style: PropTypes.object,
  text: PropTypes.string.isRequired,
  url: PropTypes.string,
  external: PropTypes.bool,
  leadingIcon: PropTypes.string,
  target: PropTypes.string,
  textColor: PropTypes.string,
  wrapperClass: PropTypes.string,
  onClick: PropTypes.func,
  trailingIcon: PropTypes.any,
  trackingId: PropTypes.string,
  trackingPrefix: PropTypes.string,
};
export default Button;
