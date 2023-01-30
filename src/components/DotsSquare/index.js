import React from "react";

import PropTypes from "prop-types";
import "./index.css";

function DotsSquare({ style, className }) {
  return <div className={`dots-square-container ${className}`} style={style} />;
}

DotsSquare.propTypes = {
  style: PropTypes.any,
  className: PropTypes.string,
};

export default DotsSquare;
