import React, { useCallback } from "react";

import PropTypes from "prop-types";

import "./index.css";

import { exploreConstants } from "helpers/explore/constants";

const MapBreadCrumb = React.memo(props => {
  let { state, district, onCountryClick, onStateClick, onDistrictClick } = props;

  const onRegionClick = useCallback(
    () => () => {
      onCountryClick(exploreConstants.FILTER_KEYS.COUNTRY, "india");
    },
    [onCountryClick]
  );

  const arr = [];
  arr.push({ text: "All India", fn: onRegionClick(onCountryClick) });
  state && arr.push({ text: state, fn: onRegionClick(onStateClick) });
  district && arr.push({ text: district, fn: onRegionClick(onDistrictClick) });

  return (
    <div className="breadcrumb">
      {arr.map((el, index) => {
        if (!el.text) return undefined;
        return (
          <span key={index}>
            {index !== 0 && <span className="separator">&nbsp;</span>}

            {index === arr.length - 1 ? (
              <span className="button">{el.text}</span>
            ) : (
              <button onClick={el.fn}>{el.text}</button>
            )}
          </span>
        );
      })}
    </div>
  );
});

MapBreadCrumb.displayName = "MapBreadCrumb";

MapBreadCrumb.propTypes = {
  state: PropTypes.string,
  district: PropTypes.string,
  onCountryClick: PropTypes.func,
  onStateClick: PropTypes.func,
  onDistrictClick: PropTypes.func,
};

export default MapBreadCrumb;
