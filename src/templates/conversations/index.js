import React from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import HeroBanner from "components/HeroBanner";
import ParallaxBackground from "components/parallaxBackground";
import ConversationSlider from "pageComponents/conversations/conversationSlider";
import WhatsNewSection from "pageComponents/conversations/whatsNewSection";

import "./index.css";

function ConverstaionsPage({ pageContext }) {
  const { cardsData, contentData, imageData, parallaxData, heroBannarData } = pageContext;
  return (
    <div className="conversations-container">
      <HeroBanner
        {...heroBannarData}
        image={<GatsbyImage alt="" image={heroBannarData.heroBannarImg} layout="cover" placeholder="blurred" />}
        trackingId={heroBannarData?.textHeading}
      />

      <ConversationSlider contentData={contentData} imageData={imageData} trackingPrefix="PICKS" />

      <ParallaxBackground
        {...parallaxData}
        image={<GatsbyImage alt="" image={parallaxData.parallaxImg} layout="cover" placeholder="blurred" />}
      />

      <WhatsNewSection cardsData={cardsData} />
    </div>
  );
}

ConverstaionsPage.propTypes = {
  pageContext: PropTypes.shape({
    contentData: PropTypes.arrayOf(PropTypes.object),
    imageData: PropTypes.arrayOf(PropTypes.object),
    cardsData: PropTypes.arrayOf(PropTypes.object),
    parallaxData: PropTypes.object,
    heroBannarData: PropTypes.object,
  }).isRequired,
};

export default ConverstaionsPage;
