import React from "react";

import { withAssetPrefix } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import Button from "components/Button";
import DotsSquare from "components/DotsSquare";
import downloadIcon from "images/common/download_icon.svg";

import "./index.css";

export function Card({ title, img, description, link1, link2, btnText1, btnText2 }) {
  return (
    <div className="report-card-wrapper">
      <div className="card-container">
        <div className="card-content">
          <div>
            <p className="title">{title}</p>

            <p className="description">{description}</p>
          </div>

          <div className="cta-section">
            <Button
              external
              leadingIcon={downloadIcon}
              target="_blank"
              text={btnText1}
              url={withAssetPrefix(link1)}
              wrapperClass="cta-section-btn"
              trackingId={`${title}:${btnText1}`}
            />
            {btnText2 && (
              <Button
                external
                leadingIcon={downloadIcon}
                target="_blank"
                text={btnText2}
                url={withAssetPrefix(link2)}
                wrapperClass="cta-section-btn"
                trackingId={`${title}:${btnText2}`}
              />
            )}
          </div>
        </div>

        <div className="image-section">
          <GatsbyImage alt="" image={img} layout="cover" placeholder="blurred" />
        </div>
      </div>
    </div>
  );
}

function ReportsCardSection({ cardsData }) {
  return (
    <section className="reports-card-section-wrapper">
      <div className="reports-card-section-container max-content-width">
        <div className="reports-card-container">
          <DotsSquare className="reports-card-container-dotsSquare" />
          <DotsSquare className="reports-card-container-dotsSquare-bottom" />
          {cardsData.map((obj, i) => (
            <Card key={i} {...obj} />
          ))}
        </div>
      </div>
    </section>
  );
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  img: PropTypes.object,
  description: PropTypes.string.isRequired,
  link1: PropTypes.string,
  link2: PropTypes.string,
  btnText1: PropTypes.string.isRequired,
  btnText2: PropTypes.string,
};

ReportsCardSection.propTypes = {
  cardsData: PropTypes.arrayOf(PropTypes.object),
};

export default ReportsCardSection;
