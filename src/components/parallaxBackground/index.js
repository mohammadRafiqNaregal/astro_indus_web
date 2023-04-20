import React, { useEffect, useRef } from "react";

import PropTypes from "prop-types";

import Button from "components/Button";

import "./index.css";

function ParallaxBackground({ image, title, heading, btnText, btnUrl, titleColor, handleCtaClick }) {
  const imageDivRef = useRef(null);
  useEffect(() => {
    if (imageDivRef.current) {
      const parallaxEffect = () => {
        const parallax = imageDivRef.current;
        let offset = window.pageYOffset;
        let coords = offset * 0.4;
        parallax.style.transform = "translateY(" + coords + "px)";
      };
      window.addEventListener("scroll", parallaxEffect);
      parallaxEffect();
      return () => window.removeEventListener("scroll", parallaxEffect);
    }
  }, []);

  const trackingPrefix = "PARALLAX";

  return (
    <div className="parallax-section">
      <div className="parallax-image" ref={imageDivRef}>
        {image}
      </div>

      <div className="parallax-content">
        <h4 className="parallax-content-title" style={titleColor ? { color: titleColor } : {}}>
          {title}
        </h4>

        <h2 className="parallax-content-heading">{heading}</h2>
        {handleCtaClick ? (
          <Button
            className="parallax-content-button"
            text={btnText}
            onClick={handleCtaClick}
            trackingPrefix={trackingPrefix}
          />
        ) : (
          <Button className="parallax-content-button" text={btnText} url={btnUrl} trackingPrefix={trackingPrefix} />
        )}
      </div>
    </div>
  );
}

ParallaxBackground.propTypes = {
  image: PropTypes.element.isRequired,
  title: PropTypes.string.isRequired,
  heading: PropTypes.string.isRequired,
  btnText: PropTypes.string.isRequired,
  btnUrl: PropTypes.string.isRequired,
  titleColor: PropTypes.string.isRequired,
  handleCtaClick: PropTypes.func,
};

export default ParallaxBackground;
