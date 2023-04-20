import React from "react";

import { withAssetPrefix } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import HeroBanner from "components/HeroBanner";
import downloadIcon from "images/common/download_icon.svg";
import "./index.css";
import DotsSquare from "src/components/DotsSquare";

const ReportsHeroBanner = ({ heroBannarData }) => {
  return (
    <section className="reports-hero-section">
      <DotsSquare className="reports-hero-section-dotsSquare" />
      <HeroBanner
        {...heroBannarData}
        btnUrl={withAssetPrefix(heroBannarData.btnUrl)}
        btnLeadingIcon={downloadIcon}
        image={<GatsbyImage alt="" image={heroBannarData.heroBannarImg} layout="constrained" placeholder="blurred" />}
        trackingId={`${heroBannarData?.textHeading}`}
        showDescInMobile
      />
      <DotsSquare className="reports-hero-section-dotsSquare-bottom" />
    </section>
  );
};

ReportsHeroBanner.propTypes = {
  heroBannarData: PropTypes.shape({
    heroBannarImg: PropTypes.object,
    heading: PropTypes.string.isRequired,
    headingColor: PropTypes.string.isRequired,
    textHeading: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    btnText: PropTypes.string.isRequired,
    btnUrl: PropTypes.string,
    btnAction: PropTypes.string,
  }),
};

export default ReportsHeroBanner;
