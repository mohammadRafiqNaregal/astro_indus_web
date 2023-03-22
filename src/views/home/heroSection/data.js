import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import ApiPaths from "constants/apiPaths";
import appRoutes from "constants/appRoutes";

export const data = [
  {
    title: "Insurance",
    titleColor: "#c98bdb",
    heading: "in India",
    text: `Discover the latest trends & data-driven insights from the Indian insurance market`,
    buttonText: "Explore Now",
    url: appRoutes.EXPLORE_INSURANCE_FULL,
    image: (
      <StaticImage
        alt=""
        className="slide-thumbnail-image"
        placeholder="blurred"
        src="../../../images/home/slider/insurance_thumbnail.png"
        quality={100}
        objectFit="contain"
      />
    ),
  },
  {
    bannerName: "transectionBanner",
  },
  {
    heading: "PhonePe Pulse Conversations",
    text: `Watch in-depth conversations with experts highlighting the industry's beat of progress!`,
    buttonText: "View All",
    url: appRoutes.CONVERSATIONS,
    image: (
      <StaticImage
        alt="BCG Boston consulting group"
        className="slide-thumbnail-image"
        placeholder="blurred"
        src="../../../images/home/slider/decoding-bcg-report.png"
      />
    ),
  },
  {
    heading: "Digital Payments in India: A US$10 Tn Opportunity!",
    text: `Check out the new PhonePe Pulse - BCG report on what the future holds for digital payments in India.`,
    buttonText: "Download the report now",
    url: `${ApiPaths.baseApiUrl}/static/docs/PhonePe_Pulse_BCG_report.pdf`,
    image: (
      <StaticImage
        alt="BCG Boston consulting group"
        className="slide-thumbnail-image"
        placeholder="blurred"
        src="../../../images/home/slider/bcg-report.png"
        objectFit="contain"
      />
    ),
  },
];
