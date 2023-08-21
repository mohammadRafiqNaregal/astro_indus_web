import React from "react";

import PropTypes from "prop-types";

import { exploreConstants } from "helpers/explore/constants";

import Tabs from "../tabs";

import "./topEntities.css";

const defaultCurrentTab = "States";

function TopEntities(props) {
  const { viewType, topEntity, currentTab = defaultCurrentTab, isInsuranceView } = props;
  return (
    <div className={`topEntities-content ${viewType === exploreConstants.viewTypes.USERS ? "users" : ""}`}>
      <div className="topEntities-content__filterDetailsSection">
        {topEntity && currentTab ? (
          <Tabs selectedTab={currentTab} topEntity={topEntity} viewType={viewType} isInsuranceView={isInsuranceView} />
        ) : null}
      </div>
    </div>
  );
}

TopEntities.propTypes = {
  viewType: PropTypes.string,
  topEntity: PropTypes.any,
  currentTab: PropTypes.string,
  isInsuranceView: PropTypes.bool,
};

export default TopEntities;
