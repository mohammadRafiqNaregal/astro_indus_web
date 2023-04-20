import React, { memo, useCallback } from "react";

import PropTypes from "prop-types";

import { abbreviateNumber, localeString } from "helpers/common";
import { exploreConstants } from "helpers/explore/constants";

import "./hover-summary.css";

const Summary = memo(props => {
  const { quarter, viewType, isInsuranceView } = props || {};

  const getTransactionList = useCallback((props, isInsuranceView) => {
    const { count: ppTransactionCount = 0, amount: totalTransactionValue = 0, name, regionName } = props.hoverInfo;

    const averageTransactionValue = ppTransactionCount ? totalTransactionValue / ppTransactionCount : 0;

    const list = [
      {
        label: regionName || "India",
        value: name.replace("district", ""),
      },
      {
        label: isInsuranceView ? "Insurance Policies (Nos.)" : "All transactions",
        value: localeString(ppTransactionCount),
      },
      {
        label: isInsuranceView ? "Total premium value" : "Total payment value",
        value: `₹${abbreviateNumber(totalTransactionValue, false, 0, false)}`,
      },
      {
        label: isInsuranceView ? "Avg. premium value" : "Avg. transaction value",
        value: `₹${localeString(averageTransactionValue, 0)}`,
      },
    ];
    return list;
  }, []);

  const getUsersList = useCallback(
    props => {
      const { registeredUsers = 0, appOpens, name, regionName } = props.hoverInfo;

      const list = [
        {
          label: regionName || "India",
          value: name.replace("district", ""),
        },
        {
          label: "Registered users",
          value: registeredUsers ? localeString(registeredUsers) : exploreConstants.NULL_VALUES_STRING,
        },
        {
          label: `App opens in Q${quarter}`,
          value: appOpens ? localeString(appOpens, true) : exploreConstants.NULL_VALUES_STRING,
        },
      ];
      return list;
    },
    [quarter]
  );

  const isUsers = viewType === exploreConstants.viewTypes.USERS;

  if (!props.hoverInfo) return <></>;

  const list =
    viewType === exploreConstants.viewTypes.TRANSACTIONS || isInsuranceView
      ? getTransactionList(props, isInsuranceView)
      : getUsersList(props);

  return (
    <div className={`hover-summary-container ${isUsers ? "users" : ""}`} id="hoverInfo">
      {list.map((item, index) => {
        return (
          <div className="hover-summary-container__content__detailsSection" key={index}>
            <h3 className="hover-summary-container__content__detailsSection__title">
              {item.label}

              <small className={`${isUsers ? "users" : ""}`}>{item.value}</small>
            </h3>
          </div>
        );
      })}
    </div>
  );
});

Summary.displayName = "Summary";

Summary.propTypes = {
  hoverInfo: PropTypes.shape({
    count: PropTypes.number,
    amount: PropTypes.number,
    name: PropTypes.string.isRequired,
    regionName: PropTypes.string,
    registeredUsers: PropTypes.number,
    appOpens: PropTypes.number,
  }).isRequired,
  isInsuranceView: PropTypes.bool,
};

export default Summary;
