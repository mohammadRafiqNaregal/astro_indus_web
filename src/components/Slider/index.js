import React, { useRef, useState } from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";
import Slider from "react-slick";

import LinkComponent from "components/LinkComponent";
import CommonService from "helpers/common.service";
import leftArrow from "images/common/slider_left_arrow.svg";
import rightArrow from "images/common/slider_right_arrow.svg";
import playBtn from "images/play-btn.svg";

import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./index.css";

export const SlickButtonFix = ({ currentSlide, slideCount, children, ...props }) => <span {...props}>{children}</span>;
function SliderComponent({
  contentData,
  imageData,
  heading,
  handleImageClick,
  headingColor = "#fff",
  subHeading,
  showPlayBtn,
  trackingPrefix,
}) {
  const sliderImageData = useRef(imageData.length <= 3 ? imageData.concat(imageData) : imageData);
  const sliderContentData = useRef(contentData.length <= 3 ? contentData.concat(contentData) : contentData);
  const [slideIndex, setslideIndex] = useState(0);
  const [leftSlideIndex, setLeftSlideIndex] = useState(sliderImageData.current.length - 1);
  const [hideSlide, setHideSlide] = useState(sliderImageData.current.length - 1);
  const [rightSlideIndex, setRightSlideIndex] = useState(1);
  const [isSliding, setIsSliding] = useState(false);
  const settings = {
    centerMode: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    variableWidth: true,
    speed: CommonService.isMobile ? 500 : 1000,
    beforeChange: (current, next) => {
      const dataLen = sliderImageData.current.length;
      let leftIndex = next - 1;
      let rightIndex = next + 1;
      setslideIndex(next);
      if (next === 0) leftIndex = dataLen - 1;
      if (next === dataLen - 1) rightIndex = 0;
      if (next === leftSlideIndex) setHideSlide(leftIndex);
      else setHideSlide(leftIndex ? leftIndex - 1 : dataLen - 1);
      setLeftSlideIndex(leftIndex);
      setRightSlideIndex(rightIndex);
      setIsSliding(true);
    },
    afterChange: () => {
      setIsSliding(false);
    },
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
        breakpoint: 1200,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="home-slider-heading-mobile">
        <h2 style={{ color: headingColor }}>{heading}</h2>
        {subHeading && (
          <h4 className="slider-subheading" style={{ color: headingColor }}>
            {subHeading}
          </h4>
        )}
      </div>

      <div className="slider-container">
        <div className="slider-content-container">
          <div className="slider-heading">
            <h2 style={{ color: headingColor }}>{heading}</h2>
            {subHeading && (
              <h4 className="slider-subheading" style={{ color: headingColor }}>
                {subHeading}
              </h4>
            )}
          </div>

          {sliderContentData.current.map((obj, index) => {
            return (
              <div
                className={`slider-content ${
                  index === slideIndex
                    ? "activeSlide-content"
                    : leftSlideIndex === index
                    ? "leftSlide-content"
                    : rightSlideIndex === index
                    ? "rightSlide-content"
                    : "inactiveContent"
                }`}
                key={index}
              >
                {obj.subHeading && <p className="slider-sub-heading">{obj.subHeading}</p>}
                <p className="slider-text">{obj.text}</p>
              </div>
            );
          })}
        </div>

        <div className="image-slider">
          <div className="slider-right-fade-cover" />

          <Slider {...settings}>
            {sliderImageData.current.map((obj, idx) => (
              <div
                className={`slide ${
                  idx === slideIndex
                    ? "activeSlide"
                    : leftSlideIndex === idx
                    ? "leftSlide"
                    : rightSlideIndex === idx
                    ? "rightSlide"
                    : "inactiveSlide"
                } ${hideSlide === idx ? "hidden" : ""} `}
                key={idx}
              >
                <LinkComponent
                  key={idx}
                  url={obj.redirectUrl}
                  trackingPrefix={trackingPrefix}
                  trackingId={obj?.caption}
                >
                  <div
                    onClick={() => idx === slideIndex && !isSliding && handleImageClick && handleImageClick(obj)}
                    className="slider-image-container"
                  >
                    {React.isValidElement(obj.image) ? (
                      obj.image
                    ) : (
                      <GatsbyImage
                        alt=""
                        className="slider-image"
                        image={obj.img}
                        layout="cover"
                        placeholder="blurred"
                      />
                    )}
                    {showPlayBtn && <img alt="play button" className="slider-image-play" src={playBtn} />}
                  </div>

                  <p className="slider-caption">{obj.caption}</p>
                </LinkComponent>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}
SlickButtonFix.propTypes = {
  currentSlide: PropTypes.any,
  slideCount: PropTypes.any,
  children: PropTypes.any,
};
SliderComponent.propTypes = {
  contentData: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      subHeading: PropTypes.string,
    })
  ).isRequired,
  imageData: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.element,
      caption: PropTypes.string.isRequired,
    })
  ).isRequired,
  heading: PropTypes.string.isRequired,
  handleImageClick: PropTypes.func,
  headingColor: PropTypes.string,
  subHeading: PropTypes.string,
  showPlayBtn: PropTypes.bool,
  trackingPrefix: PropTypes.string,
};

export default SliderComponent;
