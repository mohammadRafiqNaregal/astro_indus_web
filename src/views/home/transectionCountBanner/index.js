import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import Button from "components/Button";
import appRoutes from "constants/appRoutes";
import { localeString } from "helpers/common";
import speak from "helpers/speak";
import rightArrow from "images/common/rightArrow.svg";

import "./index.css";

const TransectionCountBanner = () => {
  const count = 7000e7,
    quarter = "Q4",
    year = "2022";
  const bannerFormattedNumber = localeString(count);
  const bannerAbbreviatedNumber = "7000+ Crore";
  return (
    <div className="transection_count_section">
      <div className="homeComponents__transactiondetails">
        <div className="homeComponents__transactiondetails__transactionvideo">
          <video autoPlay muted disableRemotePlayback playsInline>
            <source src="./videos/pulse-video.mp4?v=1" type="video/mp4" />
          </video>
          <StaticImage
            className="homeComponents__transactiondetails__img"
            objectFit="contain"
            placeholder="blurred"
            src="../../../images/home/india_hp_image.png"
            alt=""
          />
        </div>
        <div className="homeComponents__transactiondetails__details">
          <h2 className="title" title={bannerFormattedNumber}>
            <p onClick={() => speak("7000 plus Crores")}>{bannerAbbreviatedNumber}</p>
            <span>Transactions {quarter && year && <>{`till ${quarter} '${year.toString().substr(2)}`}</>}</span>
          </h2>
          <h1 className="copy">Top payment trends from {"India's"} leading payments app</h1>

          <Button
            text="Explore Now"
            url={appRoutes.EXPLORE_FULL}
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

export default TransectionCountBanner;
