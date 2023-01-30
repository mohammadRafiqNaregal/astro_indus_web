import React, { useState } from "react";

import PropTypes from "prop-types";

import MediaPlayer from "components/mediaPlayer";
import SliderComponent from "components/Slider";

import "./index.css";

function ConversationSlider({ wrapperClass, heading, contentData, imageData, trackingPrefix }) {
  const [selectedVideoId, setSelectedVideoId] = useState();
  const [selectedAudioPath, setSelectedAudioPath] = useState();
  const resetSelectedMedia = () => {
    setSelectedVideoId();
    setSelectedAudioPath();
  };
  return (
    <>
      <section className={wrapperClass || "conversation-slider-section"}>
        <SliderComponent
          contentData={contentData}
          handleImageClick={({ type, path, youtubeId }) =>
            type === "audio" ? setSelectedAudioPath(path) : setSelectedVideoId(youtubeId)
          }
          heading={heading || "POPULAR PICKS"}
          subHeading={"Visual stories showcasing the beat of progress"}
          imageData={imageData}
          headingColor="#f8cd47"
          showPlayBtn
          trackingPrefix={trackingPrefix || "POPULAR_PICKS"}
        />
      </section>

      <MediaPlayer
        resetSelectedMedia={resetSelectedMedia}
        selectedAudioPath={selectedAudioPath}
        selectedVideoId={selectedVideoId}
      />
    </>
  );
}

ConversationSlider.propTypes = {
  wrapperClass: PropTypes.string,
  heading: PropTypes.string,
  trackingPrefix: PropTypes.string,
  contentData: PropTypes.arrayOf(PropTypes.object),
  imageData: PropTypes.arrayOf(PropTypes.object),
};

export default ConversationSlider;
