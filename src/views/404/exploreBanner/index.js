import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import Button from "components/Button";
import rightArrow from "images/common/rightArrow.svg";

import "./index.css";

function BannerSectionForExplore() {
  return (
    <section className="exploreBanner-404">
      <div className="exploreBanner-404-content">
        <StaticImage
          className="exploreBanner-404-image"
          objectFit="contain"
          placeholder="blurred"
          src="../../../images/404/india-hp-image.png"
          alt=""
        />

        <div className="exploreBanner-404-details">
          <h2 className="exploreBanner-404-details-title">
            <span>Why {"don't"} you have a look at how Digital payments are growing in India?</span>
          </h2>

          <Button
            className="exploreBtn"
            text="Explore Now"
            textColor="#210d38"
            url={process.env.GATSBY_EXPLORE_FULL_PATH}
            bgColor="#e9d6ff"
            trailingIcon={rightArrow}
            wrapperClass="exploreBtnWrapper"
          />
        </div>
      </div>
    </section>
  );
}

export default BannerSectionForExplore;
