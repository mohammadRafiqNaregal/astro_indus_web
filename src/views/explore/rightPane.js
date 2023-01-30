import React, { memo } from "react";

import PropTypes from "prop-types";

import { exploreConstants } from "helpers/explore/constants";
import { getTabsToDisplay, processRightPaneData, processedTopEntity } from "helpers/explore/data";
import { useFetch } from "helpers/hooks/useFetch/useFetch";

import TopEntities from "./topEntities/topEntities";
import TransactionSection from "./transactionSection/transactions";
import UsersSection from "./users/users";

const RightPane = memo(props => {
  const { filters, endpoints } = props;

  const [rightPaneData, rightPaneLoading] = useFetch(
    endpoints?.rightPane,
    "",

    false,
    processRightPaneData(filters)
  );

  const [topEntity] = useFetch(
    endpoints?.topEntity,

    "",
    false,
    processedTopEntity(filters)
  );

  const { currentTab } = getTabsToDisplay(filters, topEntity) || {};

  return (
    <>
      {filters?.viewType === exploreConstants.viewTypes.TRANSACTIONS && (
        <TransactionSection data={rightPaneData} loading={rightPaneLoading} />
      )}

      {filters?.viewType === exploreConstants.viewTypes.USERS && (
        <UsersSection data={rightPaneData} filters={filters} loading={rightPaneLoading} />
      )}

      <TopEntities currentTab={currentTab} topEntity={topEntity} viewType={filters?.viewType} />
    </>
  );
});

RightPane.displayName = "RightPane";

RightPane.propTypes = {
  filters: PropTypes.shape({
    quarter: PropTypes.number.isRequired,
    year: PropTypes.number.year,
    viewType: PropTypes.string.isRequired,
  }).isRequired,
  endpoints: PropTypes.shape({
    rightPane: PropTypes.string.isRequired,
    topEntity: PropTypes.string.isRequired,
  }).isRequired,
};

export default RightPane;
