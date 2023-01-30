import React from "react";

import PropTypes from "prop-types";

import ConversationSlider from "pageComponents/conversations/conversationSlider/index";

import "./index.css";

function HomeSlider({ imageData, contentData }) {
  return (
    <ConversationSlider
      heading="CONVERSATIONS"
      wrapperClass="home-slider-section"
      imageData={imageData}
      contentData={contentData}
      trackingPrefix="CONVERSATIONS"
    />
  );
}
HomeSlider.propTypes = {
  imageData: PropTypes.arrayOf(PropTypes.object),
  contentData: PropTypes.arrayOf(PropTypes.object),
};
export default HomeSlider;
