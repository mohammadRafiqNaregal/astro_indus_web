import React from "react";

import PropTypes from "prop-types";

import DotsSquare from "components/DotsSquare";

import { dataApiGuideData } from "./data";

import "./index.css";

function GuideSectionCard({ image, title, subTitle, index }) {
  return (
    <div className="card-wrapper">
      <div className="left-section">{image}</div>

      <div className="right-section">
        <div className="index-number-box">
          <div>
            <p>{index}</p>
          </div>
        </div>

        <div className="guide-info-section">
          <p className="title">{title}</p>

          <p className="sub-title">{subTitle}</p>
        </div>
      </div>
    </div>
  );
}

function GuideSection() {
  return (
    <section className="data-guide-section-wrapper">
      <DotsSquare className="data-guide-section-wrapper-dotsSquare" />

      <div className="data-guide-section-container max-content-width">
        <div className="data-guide-section-title">
          <p>GUIDE</p>
        </div>

        <div className="data-guide-section-sub-title">
          <p>
            This data has been structured to provide details on data cuts of Transactions and Users on the Explore tab.
          </p>
        </div>

        <div className="guide-cards-section">
          {dataApiGuideData.map(({ image, title, subTitle }, index) => (
            <GuideSectionCard image={image} index={++index} key={index} subTitle={subTitle} title={title} />
          ))}
        </div>
      </div>
    </section>
  );
}

GuideSectionCard.propTypes = {
  image: PropTypes.element.isRequired,
  title: PropTypes.string.isRequired,
  subTitle: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
};

export default GuideSection;
