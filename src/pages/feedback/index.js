import React, { useCallback, useRef } from "react";

import FeedbackImage from "images/feedback/feedback.png";

import "./index.css";

function Feedback() {
  const defaultTooltip = "Click to copy";
  const hiddenInputRef = useRef();
  const tooltipRef = useRef();

  const doCopy = useCallback(() => {
    /* Get the text field */
    const copyText = hiddenInputRef.current;

    /* Select the text field */
    copyText.select();
    copyText.setSelectionRange(0, 99999); /* For mobile devices */

    /* Copy the text inside the text field */
    document.execCommand("copy");

    const tooltip = tooltipRef.current;
    tooltip.innerHTML = "Copied";
  }, []);

  const mouseInFunc = useCallback(() => {
    const tooltip = tooltipRef.current;
    tooltip.innerHTML = defaultTooltip;
  }, []);

  return (
    <div className="container">
      <div className="feedbackComponents">
        <div className="feedbackComponents__content">
          <div className="feedbackComponents__success">
            <img alt="feedback" src={FeedbackImage} />

            <div className="feedbackComponents__success-content">
              We would love to hear what you thought of Pulse, and what features {"you'd"} like to see next!
              <br />
              <br />
              Please share your feedback at{" "}
              <div className="tooltip" onClick={doCopy} onMouseEnter={mouseInFunc}>
                <div className="tooltiptext" ref={tooltipRef}>
                  {defaultTooltip}
                </div>
                pulse@phonepe.com
              </div>
              <input
                ref={hiddenInputRef}
                style={{
                  position: "absolute",
                  left: `${-1e4}px`,
                }}
                type="text"
                value="pulse@phonepe.com"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
