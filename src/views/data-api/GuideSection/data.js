import React from "react";

import { StaticImage } from "gatsby-plugin-image";

export const dataApiGuideData = [
  {
    title: "Aggregated",
    subTitle: "Aggregated values of various payment categories as shown under Categories section",
    image: (
      <StaticImage
        alt="aggregated data"
        className="guide-card-image"
        placeholder="blurred"
        src="../../../images/data-api/aggregated.jpg"
      />
    ),
  },
  {
    title: "Map",
    subTitle: "Total values at the State and District levels",
    image: (
      <StaticImage
        alt="aggregated data"
        className="guide-card-image"
        placeholder="blurred"
        src="../../../images/data-api/map.jpg"
      />
    ),
  },
  {
    title: "Top",
    subTitle: "Totals of top States / Districts / Postal Codes",
    image: (
      <StaticImage
        alt="aggregated data"
        className="guide-card-image"
        placeholder="blurred"
        src="../../../images/data-api/top.jpg"
      />
    ),
  },
];
