import React, { memo } from "react";

import PropTypes from "prop-types";

import recenetrIconImage from "images/recenterIcon.svg";

import ExplorePageFunfactSlider from "../../../views/explore/funfactSlider/index";

import "./bottomLeftActionBar.css";

const BottomLeftActionBar = memo(
  ({
    increaseZoom,
    decreaseZoom,
    onRecenterClick,
    showFunfactSlider,
    backToCountry,
    funfactSlideClicked,
    isSummaryVisible,
    setFunfactSlideClicked,
    setShowFunfactSlider,
    isInsuranceView,
  }) => (
    <div className={`bottomLeftActionsBar ${showFunfactSlider ? "explore-funFact-visible" : ""}`}>
      <div className="bottomLeftActionsBar__recenterButtonWrapper">
        <div className="bottomLeftActionsBar__recenterButtonWrapper__minusButton" onClick={decreaseZoom}>
          -
        </div>

        <div className="bottomLeftActionsBar__recenterButtonWrapper__plusButton" onClick={increaseZoom}>
          +
        </div>

        <div className="bottomLeftActionsBar__recenterButtonWrapper__recenterButton" onClick={onRecenterClick()}>
          <div className="bottomLeftActionsBar__recenterButtonWrapper__recenterButton__divider" />
          <img alt="" src={recenetrIconImage} /> Recenter
        </div>
      </div>
      {!isInsuranceView && (
        <ExplorePageFunfactSlider
          backToCountry={backToCountry}
          funfactSlideClicked={funfactSlideClicked}
          isSummaryVisible={isSummaryVisible}
          setFunfactSlideClicked={setFunfactSlideClicked}
          setShowFunfactSlider={setShowFunfactSlider}
          showFunfactSlider={showFunfactSlider}
        />
      )}
    </div>
  )
);

BottomLeftActionBar.displayName = "BottomLeftActionBar";

BottomLeftActionBar.defaultProps = {
  showFunfactSlider: false,
};

BottomLeftActionBar.propTypes = {
  increaseZoom: PropTypes.func.isRequired,
  decreaseZoom: PropTypes.func.isRequired,
  onRecenterClick: PropTypes.func.isRequired,
  showFunfactSlider: PropTypes.bool,
  backToCountry: PropTypes.func,
  funfactSlideClicked: PropTypes.bool,
  isSummaryVisible: PropTypes.bool,
  setFunfactSlideClicked: PropTypes.func,
  setShowFunfactSlider: PropTypes.func,
  isInsuranceView: PropTypes.bool,
};

export default BottomLeftActionBar;
