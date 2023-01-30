import "./index.css";
import React from "react";

import PropTypes from "prop-types";

import ReportsCardSection from "pageComponents/reports/ReportsCardSection";
import ReportsHeroBanner from "pageComponents/reports/ReportsHeroBanner";

function ReportsPage({ pageContext }) {
  const { cardsData, heroBannarData } = pageContext;
  return (
    <div className="reports-page">
      <ReportsHeroBanner heroBannarData={heroBannarData} />
      <ReportsCardSection cardsData={cardsData} />
    </div>
  );
}

ReportsPage.propTypes = {
  pageContext: PropTypes.shape({
    contentData: PropTypes.arrayOf(PropTypes.object),
    imageData: PropTypes.arrayOf(PropTypes.object),
    cardsData: PropTypes.arrayOf(PropTypes.object),
    parallaxData: PropTypes.object,
    heroBannarData: PropTypes.object,
  }).isRequired,
};

export default ReportsPage;
