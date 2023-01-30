import React, { memo } from "react";

import PropTypes from "prop-types";

import Shimmer from "components/Shimmer/shimmer";
import { abbreviateNumber, localeString } from "helpers/common";
import { exploreConstants } from "helpers/explore/constants";
import speak from "helpers/speak";

import "./users.css";

const UsersSection = memo(props => {
  const { data, filters, loading } = props;
  const { aggregated = {} } = data || {};
  const { registeredUsers, appOpens } = aggregated;

  const currentQuarterYear = ` Q${filters.quarter} ${filters.year}`;

  const list = [
    {
      label: (
        <>
          Registered PhonePe users till <span className="titleCase">{currentQuarterYear}</span>
        </>
      ),
      value: localeString(registeredUsers),
      speakValue: abbreviateNumber(registeredUsers, null, 3, true),
    },
    {
      label: (
        <>
          PhonePe app opens in <span className="titleCase">{currentQuarterYear}</span>{" "}
        </>
      ),
      value: localeString(appOpens),
      speakValue: abbreviateNumber(appOpens, null, 3, true),
    },
  ];

  return (
    <>
      <div className="explore-user-header">
        <h2 className="explore-user-header__title">Users</h2>
      </div>

      <div className="explore-user-content">
        <div className="explore-user-content__detailsSection">
          {list.map((item, index) => {
            return (
              <h3 className="explore-user-content__detailsSection__title" key={index}>
                {item.label}

                <strong onDoubleClick={() => speak(item.speakValue)} title={item.speakValue}>
                  <Shimmer isLoading={loading}>{item.value ? item.value : exploreConstants.NULL_VALUES_STRING}</Shimmer>
                </strong>
              </h3>
            );
          })}
        </div>
      </div>
    </>
  );
});

UsersSection.displayName = "UsersSection";

UsersSection.propTypes = {
  data: PropTypes.shape({
    aggregated: PropTypes.shape({
      registeredUsers: PropTypes.number.isRequired,
      appOpens: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired, // TODO
  filters: PropTypes.shape({
    quarter: PropTypes.number.isRequired,
    year: PropTypes.number.year,
  }).isRequired,
  loading: PropTypes.bool.isRequired,
};

export default UsersSection;
