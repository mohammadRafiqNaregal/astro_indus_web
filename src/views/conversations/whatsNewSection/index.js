import React, { useState } from "react";

import PropTypes from "prop-types";

import MediaPlayer from "components/mediaPlayer";
import downArrow from "images/chevron-down.svg";

import ConversationCard from "./ConversationCard";

import "./index.css";

const INITIAL_VISIBLE_CARDS = 4;
function WhatsNewSection({ cardsData }) {
  const [visibleItem, setVisibleItem] = useState(INITIAL_VISIBLE_CARDS);
  const [selectedVideoId, setSelectedVideoId] = useState();
  const [selectedAudioPath, setSelectedAudioPath] = useState();
  const resetSelectedMedia = () => {
    setSelectedVideoId();
    setSelectedAudioPath();
  };
  return (
    <>
      <div className="conversation-whats-new-section">
        <h2 className="conversation-whats-new-section-heading">{"HERE'S WHAT'S NEW"}</h2>

        <div className="conversation-whats-new-section-cards">
          {cardsData.slice(0, visibleItem).map((obj, index) => (
            <ConversationCard
              key={index}
              {...obj}
              setSelectedAudioPath={setSelectedAudioPath}
              setSelectedVideoId={setSelectedVideoId}
            />
          ))}

          {visibleItem !== cardsData.length && (
            <p className="conversation-whats-new-section-load-more" onClick={() => setVisibleItem(cardsData.length)}>
              LOAD MORE
              <img alt="" src={downArrow} />
            </p>
          )}
        </div>
      </div>

      <MediaPlayer
        resetSelectedMedia={resetSelectedMedia}
        selectedAudioPath={selectedAudioPath}
        selectedVideoId={selectedVideoId}
      />
    </>
  );
}

WhatsNewSection.propTypes = {
  cardsData: PropTypes.arrayOf(PropTypes.object),
};

export default WhatsNewSection;
