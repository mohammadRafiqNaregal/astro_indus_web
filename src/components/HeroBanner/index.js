import React, { useCallback, useEffect, useState } from "react";

import PropTypes from "prop-types";

import Button from "components/Button";
import CommonService from "helpers/common.service";

import DotsSquare from "../DotsSquare";
import MediaPlayer from "../mediaPlayer";

import "./index.css";

export const bannerTypeConst = {
  HERO_IMAGE: "HERO_IMAGE",
  NAKED: "NAKED",
  OVERLAY_IMAGE_BANNER: "OVERLAY_IMAGE_BANNER",
};

function HeroBanner({
  image,
  heading,
  headingColor,
  textHeading,
  text,
  btnText,
  btnUrl,
  btnAction = "",
  bannerType = bannerTypeConst.HERO_IMAGE,
  btnLeadingIcon,
  trackingId,
  trackingPrefix = "HERO",
  showDescInMobile = false,
  externalBtnUrl = false,
}) {
  const [selectedVideoId, setSelectedVideoId] = useState();
  const [selectedAudioPath, setSelectedAudioPath] = useState();
  const resetSelectedMedia = () => {
    setSelectedVideoId();
    setSelectedAudioPath();
  };
  const [showDesc, setShowDesc] = useState(false);

  const requireMediaPlayer = btnAction.match(/^player:/);

  const handleBtnClick = useCallback(() => {
    if (!btnAction.match(/^player:(youtube|spotify):.+$/)) return;
    const [, playerType, mediaId] = btnAction.match(/player:([^:]+):(.+)/);
    if (playerType === "youtube") {
      setSelectedVideoId(mediaId);
    } else if (playerType === "spotify") {
      setSelectedAudioPath(mediaId);
    }
  }, [btnAction, setSelectedAudioPath, setSelectedVideoId]);
  useEffect(() => {
    setShowDesc(showDescInMobile || !CommonService.isMobile);
  }, [showDescInMobile, CommonService.isMobile]);

  switch (bannerType) {
    case bannerTypeConst.HERO_IMAGE:
      return (
        <section className="hero-banner">
          {image && <div className="hero-banner-image">{image}</div>}

          <div className="hero-banner-content">
            <h1 className="hero-banner-content-heading" style={headingColor ? { color: headingColor } : {}}>
              {heading}
            </h1>

            <div className="hero-banner-text">
              <h2 className="hero-banner-text-heading">{textHeading}</h2>

              {showDesc && <p className="hero-banner-text-desc">{text}</p>}

              <Button
                className="hero-banner-text-btn"
                text={btnText}
                {...(btnUrl && { url: btnUrl })}
                {...(btnAction && { onClick: handleBtnClick })}
                {...(btnLeadingIcon && { leadingIcon: btnLeadingIcon })}
                trackingId={trackingId}
                trackingPrefix={trackingPrefix}
                external={externalBtnUrl}
              />

              {requireMediaPlayer ? (
                <MediaPlayer
                  resetSelectedMedia={resetSelectedMedia}
                  selectedAudioPath={selectedAudioPath}
                  selectedVideoId={selectedVideoId}
                />
              ) : null}
            </div>
          </div>
        </section>
      );
    case bannerTypeConst.NAKED:
      return (
        <section className="naked-hero-banner">
          <div className="naked-hero-banner-content">
            <h1 className="naked-hero-banner-content-heading" style={headingColor ? { color: headingColor } : {}}>
              {heading}
            </h1>

            <div className="max-content-width">
              <div className="naked-hero-banner-text">
                <h2 className="naked-hero-banner-text-heading">{textHeading}</h2>

                <p className="naked-hero-banner-text-desc">{text}</p>
              </div>
            </div>
          </div>

          <DotsSquare className="naked-hero-banner-dotsSquare" />
        </section>
      );
    case bannerTypeConst.OVERLAY_IMAGE_BANNER:
      return (
        <section className="overlay-image-banner">
          <div className="overlay-image-banner-image">{image}</div>

          <div className="overlay-image-banner-content">
            <h1 className="overlay-image-banner-content-heading" style={headingColor ? { color: headingColor } : {}}>
              {heading}
            </h1>

            <div className="max-content-width">
              <div className="overlay-image-banner-text">
                <h2 className="overlay-image-banner-text-heading">{textHeading}</h2>

                <p className="overlay-image-banner-text-desc">{text}</p>
              </div>
            </div>
          </div>

          <DotsSquare className="overlay-image-banner-dotsSquare" />
        </section>
      );
  }
}

HeroBanner.propTypes = {
  image: PropTypes.element,
  heading: PropTypes.string.isRequired,
  headingColor: PropTypes.string.isRequired,
  textHeading: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  btnText: PropTypes.string,
  btnUrl: PropTypes.string,
  btnAction: PropTypes.string,
  bannerType: PropTypes.string,
  btnLeadingIcon: PropTypes.any,
  trackingId: PropTypes.string,
  trackingPrefix: PropTypes.string,
  showDescInMobile: PropTypes.bool,
  externalBtnUrl: PropTypes.bool,
};

export default HeroBanner;
