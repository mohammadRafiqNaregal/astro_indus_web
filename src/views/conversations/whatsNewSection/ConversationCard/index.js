import React from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import { sendCustomEvent } from "helpers/garfield";
import playBtn from "images/play-btn.svg";

import "./index.css";

function ConversationCard({
  tags,
  title,
  description,
  img,
  type,
  setSelectedAudioPath,
  setSelectedVideoId,
  path,
  youtubeId,
}) {
  const { PHONEPE_PAGE_ID } = typeof window !== "undefined" ? window : {};
  return (
    <div className="convesation-card">
      <div
        className="convesation-card-image-container"
        onClick={() => {
          sendCustomEvent(`BTN-${PHONEPE_PAGE_ID}`, `WHATSNEW:${title}`);
          type === "audio" ? setSelectedAudioPath(path) : setSelectedVideoId(youtubeId);
        }}
      >
        <GatsbyImage alt="" className="convesation-card-image" image={img} layout="constrained" placeholder="blurred" />

        <img alt="play button" className="convesation-card-play" src={playBtn} />
      </div>

      <div className="convesation-card-details">
        <h5 className="convesation-card-details-tags">{tags}</h5>

        <h3 className="convesation-card-details-title">{title}</h3>

        <p className="convesation-card-details-description">{description}</p>
      </div>
    </div>
  );
}

ConversationCard.propTypes = {
  tags: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  img: PropTypes.any.isRequired,
  type: PropTypes.string,
  setSelectedAudioPath: PropTypes.func.isRequired,
  setSelectedVideoId: PropTypes.func.isRequired,
  path: PropTypes.string,
  youtubeId: PropTypes.string,
};

export default ConversationCard;
