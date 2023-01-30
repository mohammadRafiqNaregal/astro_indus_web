import React from "react";

import PropTypes from "prop-types";

import Button from "components/Button";
import DotsSquare from "components/DotsSquare";

import { externalLinksData } from "./data";

import "./index.css";

function ExternalLinkCard({ title, subTitle, link, trackingId }) {
  return (
    <div className="external-link-card">
      <div className="left-section">
        <p className="heading">{title}</p>

        <p className="sub-heading">{subTitle}</p>
      </div>

      <div className="right-section">
        <Button external target="_blank" text="OPEN" url={link} trackingId={trackingId} />
      </div>
    </div>
  );
}

function ExternalLinkCardSection() {
  return (
    <section className="external-link-card-wrapper">
      <DotsSquare className="external-link-card-wrapper-dotsSquare" />

      <div className="external-link-card-container max-section-width">
        {externalLinksData.map(({ title, subTitle, link }, idx) => (
          <ExternalLinkCard key={idx} link={link} subTitle={subTitle} title={title} trackingId={title} />
        ))}
      </div>
    </section>
  );
}

ExternalLinkCard.propTypes = {
  title: PropTypes.string.isRequired,
  subTitle: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
  trackingId: PropTypes.string.isRequired,
};

export default ExternalLinkCardSection;
