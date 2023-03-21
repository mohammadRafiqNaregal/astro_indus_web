import React, { memo, useCallback, useState } from "react";

import PropTypes from "prop-types";

import MapBreadCrumb from "components/MapBreadCrumb";
import MonthPickerComponent from "components/MonthPicker/month-picker";
import SelectElement from "components/Select";
import { exploreConstants } from "helpers/explore/constants";

import "./filterSection.css";

const FilterSection = memo(props => {
  const { filters = {}, onQuarterChange, onViewTypeChange, backToCountry, meta, isInsuranceView } = props;
  const { country, state, district } = filters;

  const [activeWidget, setActiveWidget] = useState("");

  const onViewChange = useCallback(
    value => {
      onViewTypeChange({ viewType: value });
    },
    [onViewTypeChange]
  );

  const closeWidgets = useCallback(() => {
    setActiveWidget("");
  }, [setActiveWidget]);

  const viewSelectCallback = useCallback(
    active => {
      if (active) {
        setActiveWidget("view");
      } else {
        if (activeWidget === "view") closeWidgets();
      }
    },
    [activeWidget, setActiveWidget, closeWidgets]
  );

  const monthPickerCallback = useCallback(
    active => {
      if (active) {
        setActiveWidget("month");
      } else {
        if (activeWidget === "month") closeWidgets();
      }
    },
    [activeWidget, setActiveWidget, closeWidgets]
  );

  const viewTypeList = Object.keys(exploreConstants?.viewTypes)
    .map(key => {
      const text = exploreConstants.viewTypesTextMap[exploreConstants?.viewTypes[key]];
      const value = exploreConstants?.viewTypes[key];
      if (!isInsuranceView && key === "INSURANCE") return null;
      return { value, text };
    })
    .filter(Boolean);

  return (
    <>
      {activeWidget !== "" && <div className="filter-section-overlay" onClick={closeWidgets} />}

      <div className="filter-section">
        <MapBreadCrumb country={country} district={district} onCountryClick={backToCountry} state={state} />

        <div className="filterControlGroup">
          <div className={`filterControl ${isInsuranceView ? "disabled" : ""}`}>
            <SelectElement
              active={activeWidget === "view"}
              changeActive={viewSelectCallback}
              list={viewTypeList}
              onChange={onViewChange}
              selectedValue={filters?.viewType}
              disabled={isInsuranceView}
            />
          </div>

          <div className="filterControl">
            <MonthPickerComponent
              active={activeWidget === "month"}
              autoSelectQuarter={filters?.quarter}
              autoSelectYear={filters?.year}
              changeActive={monthPickerCallback}
              filters={filters}
              meta={meta}
              onQuarterChange={onQuarterChange}
            />
          </div>
        </div>
      </div>
    </>
  );
});

FilterSection.displayName = "FilterSection";

FilterSection.propTypes = {
  filters: PropTypes.shape({
    country: PropTypes.string.isRequired,
    state: PropTypes.string.isRequired,
    district: PropTypes.string.isRequired,
  }).isRequired,
  onQuarterChange: PropTypes.func.isRequired,
  onViewTypeChange: PropTypes.func.isRequired,
  backToCountry: PropTypes.func.isRequired,
  meta: PropTypes.any, // TODO
  isInsuranceView: PropTypes.bool,
};

export default FilterSection;
