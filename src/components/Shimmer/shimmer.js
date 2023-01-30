import React, { memo } from "react";

import PropTypes from "prop-types";

import "./shimmer.css";

const Shimmer = memo(props => {
  const { children, lines, isLoading } = props;
  return isLoading ? (
    <div className="boxWrap">
      {lines.map((line, index) => (
        <div className="line" key={index} style={{ width: line.width }} />
      ))}
    </div>
  ) : (
    children
  );
});

Shimmer.displayName = "Shimmer";

Shimmer.defaultProps = {
  isLoading: true,
  lines: [{ width: "100%", height: "40px" }],
};

Shimmer.propTypes = {
  isLoading: PropTypes.bool,
  lines: PropTypes.arrayOf(
    PropTypes.shape({
      width: PropTypes.string.isRequired,
      height: PropTypes.string.isRequired,
    })
  ),
  children: PropTypes.any, // TODO
};

export default Shimmer;
