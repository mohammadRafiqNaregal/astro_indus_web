import "./index.css";

import React, { useState } from "react";

import PropTypes from "prop-types";

import DotsSquare from "components/DotsSquare";
import LinkComponent from "components/LinkComponent";
import MediaPlayer from "components/mediaPlayer";
import { sendCustomEvent } from "helpers/garfield";
import blueArrowSVG from "images/home/arrow-icon-blue.svg";
import greenArrowSVG from "images/home/arrow-icon-green.svg";
import yellowArrowSVG from "images/home/arrow-icon-yellow.svg";
import playBtn from "images/play-btn.svg";

import { data, postType } from "./data";

export function SpotlightCard({ cardType, title, image, cardDataType, redirectUrl, videoId, playVideo }) {
  const { PHONEPE_PAGE_ID } = typeof window !== "undefined" ? window : {};
  return (
    <div className="spotlight-card-wrapper">
      {cardDataType === postType.VIDEO ? (
        <div
          className={`card-container ${cardType}`}
          onClick={() => {
            sendCustomEvent(`BTN-${PHONEPE_PAGE_ID}`, `SPOTLIGHT:${title}`);
            playVideo(videoId);
          }}
        >
          <div className={`card-content ${cardType}-content`}>
            {cardDataType === postType.VIDEO ? (
              <p className="type-title">{"CONVERSATION"}</p>
            ) : (
              <p className="type-title">{cardDataType === postType.ARTICLE ? "ARTICLE" : "FUN FACT"}</p>
            )}

            <div className="subtitle-section">
              <p>{title}</p>

              <div className="learn-more-section">
                {cardDataType === postType.VIDEO ? (
                  <img alt="arrow icon" src={yellowArrowSVG} />
                ) : (
                  <img alt="arrow icon" src={cardType === "horizontal-card-2" ? blueArrowSVG : greenArrowSVG} />
                )}

                <p>Learn more</p>
              </div>
            </div>
          </div>

          <div className={`image-section ${cardType}-image`}>{image}</div>
          <img alt="play button" className="card-image-play-icon" src={playBtn} />
        </div>
      ) : (
        <LinkComponent url={redirectUrl} trackingPrefix="SPOTLIGHT" trackingId={title}>
          <div className={`card-container ${cardType}`}>
            <div className={`card-content ${cardType}-content`}>
              <p className="type-title">{cardDataType === postType.ARTICLE ? "ARTICLE" : "FUN FACT"}</p>

              <div className="subtitle-section">
                <p>{title}</p>

                <div className="learn-more-section">
                  <img alt="arrow icon" src={cardType === "horizontal-card-2" ? blueArrowSVG : greenArrowSVG} />
                  <p>Learn more</p>
                </div>
              </div>
            </div>

            <div className={`image-section ${cardType}-image`}>{image}</div>
          </div>
        </LinkComponent>
      )}
    </div>
  );
}

export function SpotlightCardLayout({ data, layoutType, playVideo }) {
  switch (layoutType) {
    case "THREE_CARD":
      return (
        <div className="three-cards-layout">
          <div className="right-section">
            <SpotlightCard
              cardDataType={data?.[0]?.type}
              cardType="video-vertical-card"
              image={data?.[0]?.image}
              redirectUrl={data?.[0]?.redirectUrl}
              title={data?.[0]?.title}
              videoId={data?.[0]?.videoId}
              playVideo={playVideo}
            />
          </div>

          <div className="left-section">
            <SpotlightCard
              cardDataType={data?.[1]?.type}
              cardType="horizontal-card"
              image={data?.[1]?.image}
              redirectUrl={data?.[1]?.redirectUrl}
              title={data?.[1]?.title}
            />

            <SpotlightCard
              cardDataType={data?.[2]?.type}
              cardType="horizontal-card"
              image={data?.[2]?.image}
              redirectUrl={data?.[2]?.redirectUrl}
              title={data?.[2]?.title}
            />
          </div>
        </div>
      );

    case "SIX_CARD":
      return (
        <>
          <div className="three-cards-layout">
            <div className="right-section">
              <SpotlightCard
                cardDataType={data?.[0]?.type}
                cardType="vertical-card"
                image={data?.[0]?.image}
                redirectUrl={data?.[0]?.redirectUrl}
                title={data?.[0]?.title}
              />
            </div>

            <div className="left-section">
              <SpotlightCard
                cardDataType={data?.[1]?.type}
                cardType="horizontal-card"
                image={data?.[1]?.image}
                redirectUrl={data?.[1]?.redirectUrl}
                title={data?.[1]?.title}
              />

              <SpotlightCard
                cardDataType={data?.[2]?.type}
                cardType="horizontal-card-2"
                image={data?.[2]?.image}
                redirectUrl={data?.[2]?.redirectUrl}
                title={data?.[2]?.title}
              />
            </div>
          </div>

          <div className="three-cards-layout mirrored">
            <div className="right-section">
              <SpotlightCard
                cardDataType={data?.[3]?.type}
                cardType="vertical-card"
                image={data?.[3]?.image}
                redirectUrl={data?.[3]?.redirectUrl}
                title={data?.[3]?.title}
              />
            </div>

            <div className="left-section">
              <SpotlightCard
                cardDataType={data?.[4]?.type}
                cardType="horizontal-card"
                image={data?.[4]?.image}
                redirectUrl={data?.[4]?.redirectUrl}
                title={data?.[4]?.title}
              />

              <SpotlightCard
                cardDataType={data?.[5]?.type}
                cardType="horizontal-card-2"
                image={data?.[5]?.image}
                redirectUrl={data?.[5]?.redirectUrl}
                title={data?.[5]?.title}
              />
            </div>
          </div>
        </>
      );

    default:
      return null;
  }
}

function SpotlightSection() {
  const [selectedVideoId, setSelectedVideoId] = useState();
  const [selectedAudioPath, setSelectedAudioPath] = useState();
  const resetSelectedMedia = () => {
    setSelectedVideoId();
    setSelectedAudioPath();
  };

  return (
    <>
      <section className="spotlight-section-wrapper">
        <DotsSquare className="spotlight-section-wrapper-dotsSquare" />

        <div className="spotlight-section-container max-content-width">
          <div className="section-title">
            <p>SPOTLIGHT</p>
          </div>

          <div className="spotlight-card-container">
            <SpotlightCardLayout data={data} layoutType="THREE_CARD" playVideo={setSelectedVideoId} />
          </div>

          <DotsSquare className="spotlight-section-container-dotsSquare" />
        </div>
      </section>

      <MediaPlayer
        resetSelectedMedia={resetSelectedMedia}
        selectedAudioPath={selectedAudioPath}
        selectedVideoId={selectedVideoId}
      />
    </>
  );
}

SpotlightCard.propTypes = {
  cardType: PropTypes.oneOf([
    "vertical-card",
    "video-vertical-card",
    "horizontal-card-2",
    "horizontal-card-2",
    "horizontal-card",
  ]).isRequired,
  title: PropTypes.string.isRequired,
  image: PropTypes.element.isRequired,
  cardDataType: PropTypes.string.isRequired,
  redirectUrl: PropTypes.string.isRequired,
  videoId: PropTypes.string,
  playVideo: PropTypes.func,
};

SpotlightCardLayout.propTypes = {
  layoutType: PropTypes.string,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      image: PropTypes.element.isRequired,
      redirectUrl: PropTypes.string.isRequired,
      videoId: PropTypes.string,
    })
  ),
  playVideo: PropTypes.func,
};

export default SpotlightSection;
