import React, { useEffect } from "react";

import PropTypes from "prop-types";

import "./index.css";

function MediaPlayer({ selectedVideoId, selectedAudioPath, resetSelectedMedia }) {
  useEffect(() => {
    if (selectedVideoId || selectedAudioPath) {
      document.body.style.setProperty("overflow", "hidden", "important");
    } else {
      document.body.style.removeProperty("overflow");
    }
  }, [selectedVideoId, selectedAudioPath]);

  return (
    <div className={`media-player-modal ${selectedVideoId || selectedAudioPath ? "active" : ""}`}>
      <div className="media-player-modal_overlay" onClick={resetSelectedMedia} />

      <div className="media-player-modal_container">
        <div className="media-player-modal_content">
          <button className="media-player-modal_close" onClick={resetSelectedMedia}>
            Close | ✕
          </button>

          <div className="media-player-modal_video_container">
            {selectedVideoId ? (
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                frameBorder="0"
                src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1&rel=0`}
                title="YouTube video player"
                className="youtube_player"
              />
            ) : null}

            {selectedAudioPath ? (
              <iframe
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                frameBorder="0"
                src={selectedAudioPath}
                style={{ borderRadius: "12px", maxHeight: "60vh" }}
                title="Spotify player"
                className="spotify_player"
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

MediaPlayer.propTypes = {
  selectedVideoId: PropTypes.string,
  selectedAudioPath: PropTypes.string,
  resetSelectedMedia: PropTypes.func.isRequired,
};

export default MediaPlayer;
