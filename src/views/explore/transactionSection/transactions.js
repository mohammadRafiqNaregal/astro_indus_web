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
  const { ppTransactionCount, totalTransactionValue, averageTransactionValue, children = [] } = props.data || {};

  return (
    <>
      <div className="transactions-header">
        <h2 className="transactions-header__title">Transactions</h2>
      </div>

      <div className="explore-transactions-content">
        <div className="explore-transactions-content__detailsSection">
          <h3 className="explore-transactions-content__detailsSection__title">
            All PhonePe transactions (UPI + Cards + Wallets)
            <Shimmer isLoading={props.loading}>
              {" "}
              <strong
                onDoubleClick={() => speak(abbreviateNumber(ppTransactionCount, null, 3, true))}
                title={abbreviateNumber(ppTransactionCount)}
              >
                {localeString(ppTransactionCount) || exploreConstants.NULL_VALUES_STRING}
              </strong>
            </Shimmer>
          </h3>
        </div>

        <div className="explore-transactions-content__detailsSummary">
          <dl>
            <dt>Total payment value</dt>

            <dd>
              <Shimmer isLoading={props.loading}>
                {totalTransactionValue ? (
                  <>
                    {"₹"}
                    {abbreviateNumber(totalTransactionValue, false, 0, false)}
                  </>
                ) : (
                  exploreConstants.NULL_VALUES_STRING
                )}
              </Shimmer>
            </dd>
          </dl>

          <dl>
            <dt>Avg. transaction value</dt>

            <dd>
              <Shimmer isLoading={props.loading}>
                {averageTransactionValue ? (
                  <>
                    {"₹"}
                    {localeString(averageTransactionValue, 0)}
                  </>
                ) : (
                  exploreConstants.NULL_VALUES_STRING
                )}
              </Shimmer>
            </dd>
          </dl>
        </div>

        <div className="explore-transactions-content__categorySection">
          <h2 className="explore-transactions-content__categorySection__title">Categories</h2>

          <ul className="explore-transactions-content__categorySection__grid">
            <Shimmer isLoading={props.loading}>
              <RenderCategories categories={children} loading={props.loading} />
            </Shimmer>
          </ul>
        </div>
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
  data: PropTypes.shape({
    ppTransactionCount: PropTypes.number.isRequired,
    totalTransactionValue: PropTypes.number.isRequired,
    averageTransactionValue: PropTypes.number.isRequired,
    children: PropTypes.any, // TODO
  }),
};

export default TransactionSection;
