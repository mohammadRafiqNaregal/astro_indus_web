import React, { useEffect, useState } from "react";

import { StaticImage } from "gatsby-plugin-image";
import { PropTypes } from "prop-types";

import Button from "components/Button";
import { localeString } from "helpers/common";
import speak from "helpers/speak";
import rightArrow from "images/common/rightArrow.svg";
import "./index.css";
import CommonService from "src/helpers/common.service";

const TransectionCountBanner = ({ quarterlyUpdateData }) => {
  const bannerFormattedNumber = localeString(quarterlyUpdateData.count);
  const [isMobile, setIsMobile] = useState(true);
  useEffect(() => {
    setIsMobile(CommonService.isMobile);
  }, [CommonService.isWindow]);

  return (
    <div className="transection_count_section">
      <div className="homeComponents__transactiondetails">
        <div className="homeComponents__transactiondetails__transactionvideo">
          {isMobile ? (
            <StaticImage
              className="homeComponents__transactiondetails__img"
              objectFit="contain"
              placeholder="blurred"
              src="../../../images/home/india_hp_image.png"
              alt=""
            />
          ) : (
            <video autoPlay muted disableRemotePlayback playsInline>
              <source src="./videos/pulse-video.mp4?v=1" type="video/mp4" />
            </video>
          )}
        </div>
        <div className="homeComponents__transactiondetails__details">
          <h2 className="title" title={bannerFormattedNumber}>
            <p onClick={() => speak(quarterlyUpdateData.speakString)}>{quarterlyUpdateData.bannerAbbreviatedNumber}</p>
            <span>
              Transactions{" "}
              {quarterlyUpdateData.quarterStr && quarterlyUpdateData.year && (
                <>{`till ${quarterlyUpdateData.quarterStr} '${quarterlyUpdateData.year.toString().substr(2)}`}</>
              )}
            </span>
          </h2>
          <h1 className="copy">Top trends across {"India's"} digital payments industry </h1>

          <Button
            text="Explore Now"
            url={process.env.GATSBY_EXPLORE_FULL_PATH}
            wrapperClass="homeComponents__transactiondetails_btn"
            textColor="#210d38"
            bgColor="#e9d6ff"
            trailingIcon={rightArrow}
          />
        </div>
      </div>
    </div>
  );
};
TransectionCountBanner.propTypes = {
  quarterlyUpdateData: PropTypes.shape({
    quarterStr: PropTypes.string,
    quarterNum: PropTypes.number,
    year: PropTypes.string,
    count: PropTypes.number,
    bannerAbbreviatedNumber: PropTypes.string,
    speakString: PropTypes.string,
  }),
};

export default TransectionCountBanner;
