import React from "react";

import PropTypes from "prop-types";

import SliderComponent from "components/Slider";

import "./index.css";

function ArticleSlider({ sliderImageData, sliderContentData }) {
  return (
    <section className="article-slider-section">
      <SliderComponent
        contentData={sliderContentData}
        heading="POPULAR PICKS"
        imageData={sliderImageData}
        headingColor="#60C47F"
        subHeading="Detailed articles on use cases in digital payments"
        trackingPrefix="POPULAR_PICKS"
      />
    </section>
  );
}

ArticleSlider.propTypes = {
  sliderImageData: PropTypes.array,
  sliderContentData: PropTypes.array,
};

export default ArticleSlider;
