import React, { memo } from "react";

import PropTypes from "prop-types";

import Shimmer from "components/Shimmer/shimmer";
import { abbreviateNumber, localeString } from "helpers/common";
import { exploreConstants } from "helpers/explore/constants";
import speak from "helpers/speak";

import "./transactions.css";

const RenderCategories = memo(({ categories }) => {
  if (!categories) return;

  return categories.map((category, index) => {
    if (!category) return undefined;
    const { name, ppTransactionCount } = category;
    return (
      <li className="explore-transactions-content__categorySection__grid__item" key={index}>
        <span>{name}</span>

        <strong title={abbreviateNumber(ppTransactionCount)}>{localeString(ppTransactionCount)}</strong>
      </li>
    );
  });
});

const TransactionSection = memo(props => {
  const { isInsuranceView, state } = props;
  const data = props.data || {};
  const values = isInsuranceView
    ? {
        count: data.count,
        amount: data.amount,
        avg: data.avg,
      }
    : {
        count: data.ppTransactionCount,
        amount: data.totalTransactionValue,
        avg: data.averageTransactionValue,
      };

  return (
    <>
      <div className="transactions-header">
        <h2 className="transactions-header__title">{isInsuranceView ? "Insurance" : "Transactions"}</h2>
      </div>

      <div className="explore-transactions-content">
        <div className="explore-transactions-content__detailsSection">
          <h3 className="explore-transactions-content__detailsSection__title">
            {isInsuranceView ? (
              <>
                <span className="capitalize">{state || "All India"}</span> Insurance Policies Purchased (Nos.)
              </>
            ) : (
              "All PhonePe transactions (UPI + Cards + Wallets)"
            )}
            <Shimmer isLoading={props.loading}>
              {" "}
              <strong
                onDoubleClick={() => speak(abbreviateNumber(values.count, null, 3, true))}
                title={abbreviateNumber(values.count)}
              >
                {localeString(values.count) || exploreConstants.NULL_VALUES_STRING}
              </strong>
            </Shimmer>
          </h3>
        </div>

        <div className="explore-transactions-content__detailsSummary">
          <dl>
            <dt>{isInsuranceView ? "Total premium value" : "Total payment value"}</dt>

            <dd>
              <Shimmer isLoading={props.loading}>
                {values.amount ? (
                  <>
                    {"₹"}
                    {abbreviateNumber(values.amount, false, 0, false)}
                  </>
                ) : (
                  exploreConstants.NULL_VALUES_STRING
                )}
              </Shimmer>
            </dd>
          </dl>

          <dl>
            <dt>{isInsuranceView ? "Average premium value" : "Avg. transaction value"}</dt>

            <dd>
              <Shimmer isLoading={props.loading}>
                {values.avg ? (
                  <>
                    {"₹"}
                    {localeString(values.avg, 0)}
                  </>
                ) : (
                  exploreConstants.NULL_VALUES_STRING
                )}
              </Shimmer>
            </dd>
          </dl>
        </div>

        {!props.isInsuranceView && (
          <div className="explore-transactions-content__categorySection">
            <h2 className="explore-transactions-content__categorySection__title">Categories</h2>

            <ul className="explore-transactions-content__categorySection__grid">
              <Shimmer isLoading={props.loading}>
                <RenderCategories categories={data.children} loading={props.loading} />
              </Shimmer>
            </ul>
          </div>
        )}
      </div>
    </>
  );
});

TransactionSection.displayName = "TransactionSection";
RenderCategories.displayName = "RenderCategories";

RenderCategories.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      ppTransactionCount: PropTypes.number.isRequired,
    })
  ).isRequired,
};

TransactionSection.propTypes = {
  loading: PropTypes.bool.isRequired,
  isInsuranceView: PropTypes.bool,
  state: PropTypes.string,
  data: PropTypes.shape({
    ppTransactionCount: PropTypes.number,
    totalTransactionValue: PropTypes.number,
    averageTransactionValue: PropTypes.number,
    count: PropTypes.number,
    amount: PropTypes.number,
    avg: PropTypes.number,
    children: PropTypes.any, // TODO
  }),
};

export default TransactionSection;
