import React, { memo } from "react";

import PropTypes from "prop-types";

import { exploreConstants } from "helpers/explore/constants";
import { getTabsToDisplay, processRightPaneData, processedTopEntity } from "helpers/explore/data";
import { useFetch } from "helpers/hooks/useFetch/useFetch";

import TopEntities from "./topEntities/topEntities";
import TransactionSection from "./transactionSection/transactions";
import UsersSection from "./users/users";

const RightPane = memo(props => {
  const { filters, endpoints, isInsuranceView } = props;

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
      {filters && (filters?.viewType === exploreConstants.viewTypes.TRANSACTIONS || isInsuranceView) && (
        <TransactionSection
          data={rightPaneData}
          state={filters.state}
          loading={rightPaneLoading}
          isInsuranceView={isInsuranceView}
        />
      )}

      {filters?.viewType === exploreConstants.viewTypes.USERS && (
        <UsersSection data={rightPaneData} filters={filters} loading={rightPaneLoading} />
      )}

      <TopEntities
        currentTab={currentTab}
        topEntity={topEntity}
        viewType={filters?.viewType}
        isInsuranceView={isInsuranceView}
      />
    </>
  );
});

RightPane.displayName = "RightPane";

RightPane.propTypes = {
  filters: PropTypes.shape({
    quarter: PropTypes.number.isRequired,
    year: PropTypes.number.year,
    viewType: PropTypes.string.isRequired,
    state: PropTypes.string,
  }),
  endpoints: PropTypes.shape({
    rightPane: PropTypes.string.isRequired,
    topEntity: PropTypes.string.isRequired,
  }),
  isInsuranceView: PropTypes.bool,
};

export default RightPane;
