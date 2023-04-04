import React from "react";

import PropTypes from "prop-types";

import HeroSection from "pageComponents/home/heroSection";
import HomeSlider from "pageComponents/home/homeSlider";
import SpotlightSection from "pageComponents/home/SpotlightSection";

import "./index.css";

function HomePage({ pageContext }) {
  const {
    sliderImageData = [],
    sliderContentData = [],
    heroSliderData,
    spotLightCardData,
    postType,
    quarterlyUpdateData,
  } = pageContext;
  return (
    <div className="home-page">
      <HeroSection heroSliderData={heroSliderData} quarterlyUpdateData={quarterlyUpdateData} />

      <HomeSlider imageData={sliderImageData} contentData={sliderContentData} />

      <SpotlightSection spotLightCardData={spotLightCardData} postType={postType} />
    </div>
  );
}

HomePage.propTypes = {
  pageContext: PropTypes.shape({
    sliderImageData: PropTypes.arrayOf(PropTypes.object),
    sliderContentData: PropTypes.arrayOf(PropTypes.object),
    heroSliderData: PropTypes.arrayOf(PropTypes.object),
    spotLightCardData: PropTypes.arrayOf(PropTypes.object),
    postType: PropTypes.object,
    quarterlyUpdateData: PropTypes.object,
  }).isRequired,
};

export default HomePage;
