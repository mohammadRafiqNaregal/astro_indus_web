import React from "react";

import PropTypes from "prop-types";
import Slider from "react-slick";

import LinkComponent from "components/LinkComponent";
import { SlickButtonFix } from "components/Slider";
import leftArrow from "images/common/slider_left_arrow.svg";
import rightArrow from "images/common/slider_right_arrow.svg";
import three_up_arrow from "images/three_up_arrow.svg";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

import { exploreFunfactSlideData } from "./data";

import "./index.css";

function ExplorePageFunfactSlider({
  showFunfactSlider,
  setShowFunfactSlider,
  isSummaryVisible,
  setFunfactSlideClicked,
  backToCountry,
  funfactSlideClicked,
}) {
  const settings = {
    slidesToShow: 2,
    slidesToScroll: 1,
    infinite: true,
    prevArrow: (
      <SlickButtonFix>
        <img alt="Prev Arrow" src={leftArrow} width="100%" />
      </SlickButtonFix>
    ),
    nextArrow: (
      <SlickButtonFix>
        <img alt="Next Arrow" src={rightArrow} width="100%" />
      </SlickButtonFix>
    ),
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  const handleToggleClick = () => {
    backToCountry();
    setShowFunfactSlider(!showFunfactSlider);
    setFunfactSlideClicked(false);
  };
  return (
    <div
      className={`explore-fun-fact ${showFunfactSlider ? "visible" : ""} ${isSummaryVisible ? "hide" : ""}
      ${showFunfactSlider && funfactSlideClicked ? "slide-clicked" : ""}`}
    >
      <div className={`explore-fun-fact-toggle ${showFunfactSlider ? "visible" : ""}`} onClick={handleToggleClick}>
        <span>EXPLORE SPECIAL DATA POINTS</span>

        <img alt="" src={three_up_arrow} />
      </div>

      <div className={`explore-fun-fact-slider ${showFunfactSlider ? "visible" : ""}`}>
        <Slider {...settings}>
          {exploreFunfactSlideData.map((item, index) => (
            <div className="explore-fun-fact-slider-slide" key={index}>
              <div className="explore-fun-fact-slider-slide-content">
                <div className="explore-fun-fact-slider-slide-content-title">{item.title}</div>

                <p className="explore-fun-fact-slider-slide-content-text">{item.text}</p>

                <LinkComponent
                  className="explore-fun-fact-slider-slide-content-cta"
                  onClick={() => setFunfactSlideClicked(true)}
                  url={item.ctaLink}
                >
                  {item.cta}
                </LinkComponent>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

ExplorePageFunfactSlider.propTypes = {
  showFunfactSlider: PropTypes.bool.isRequired,
  setShowFunfactSlider: PropTypes.func.isRequired,
  isSummaryVisible: PropTypes.bool.isRequired,
  setFunfactSlideClicked: PropTypes.func.isRequired,
  backToCountry: PropTypes.func.isRequired,
  funfactSlideClicked: PropTypes.bool.isRequired,
};

export default ExplorePageFunfactSlider;
