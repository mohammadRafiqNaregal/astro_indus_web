import React, { useEffect, useRef, useState } from "react";

import { withAssetPrefix } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import { PropTypes } from "prop-types";
import Slider from "react-slick";

import Button from "components/Button";
import DotsSquare from "components/DotsSquare";
import CommonService from "helpers/common.service";
import rightArrow from "images/common/rightArrow.svg";

import TransectionCountBanner from "../transectionCountBanner";

import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./index.css";

const AUTOPLAY_TIME = 12000;
const BANNER_MAP = {
  transectionBanner: prop => <TransectionCountBanner {...prop} />,
};
function HeroSection({ heroSliderData, quarterlyUpdateData }) {
  const [timeoutId, setTimeoutId] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);
  const settings = {
    ref: sliderRef,
    dots: true,
    infinite: false,
    // dotsClass: 'home-hero-section-slider-dots',
    speed: CommonService.isMobile ? 200 : 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (oldIndex, index) => {
      if (timeoutId) clearTimeout(timeoutId);
      setActiveSlide(index);
    },
  };

  useEffect(() => {
    if (activeSlide < heroSliderData.length) {
      const id = setTimeout(() => {
        sliderRef.current?.slickGoTo(activeSlide + 1);
      }, [AUTOPLAY_TIME]);
      setTimeoutId(id);
    }
    return () => clearTimeout(timeoutId);
  }, [activeSlide]);
  return (
    <section className="home-hero-section">
      <div className="home-hero-section-slider-container">
        <Slider {...settings}>
          {heroSliderData.map((obj, index) => {
            return obj.bannerName ? (
              BANNER_MAP[obj.bannerName]({ key: index, quarterlyUpdateData })
            ) : (
              <div key={index}>
                <div className="top-section-slide">
                  <div className="top-section-slide-thumbnail">
                    <GatsbyImage
                      alt=""
                      className="slide-thumbnail-image"
                      image={obj.img}
                      layout="cover"
                      placeholder="blurred"
                      objectFit="contain"
                    />
                  </div>

                  <div className="top-section-slide-content">
                    {obj.title && (
                      <h2
                        className="top-section-slide-content-heading"
                        style={obj.titleColor ? { color: obj.titleColor, marginBottom: 0 } : { marginBottom: 0 }}
                      >
                        {obj.title}
                      </h2>
                    )}
                    {obj.heading && <h2 className="top-section-slide-content-heading">{obj.heading}</h2>}

                    {obj.subHeading && <h3 className="top-section-slide-content-sub-heading">{obj.subHeading}</h3>}

                    <p className="top-section-slide-content-text">{obj.text}</p>

                    {/* <Button text={obj.buttonText} url={obj.url} /> */}
                    <Button
                      text={obj.buttonText}
                      url={obj.type === "REPORT" ? withAssetPrefix(obj.url) : obj.url}
                      wrapperClass="top-section-slide-content-btn"
                      textColor="#210d38"
                      bgColor="#e9d6ff"
                      trailingIcon={rightArrow}
                      trackingPrefix="HERO"
                      external={obj.type === "REPORT"}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>

      <DotsSquare className="home-hero-section-dotsSquare" />
    </section>
  );
}

HeroSection.propTypes = {
  heroSliderData: PropTypes.arrayOf(PropTypes.object),
  quarterlyUpdateData: PropTypes.object,
};

export default HeroSection;
