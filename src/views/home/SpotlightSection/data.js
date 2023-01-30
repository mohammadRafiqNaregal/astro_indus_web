import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import appRoutes from "src/helpers/constants/appRoutes";

export const postType = { ARTICLE: "ARTICLE", FUN_FACT: "FUN_FACT", VIDEO: "VIDEO" };

export const data = [
  {
    type: postType.VIDEO,
    title: "Why we created Pulse?",
    image: (
      <StaticImage
        alt="samsung mobile phone"
        className="image-section-image"
        placeholder="blurred"
        src="../../../images/spotlight/spotlight_1.jpg"
      />
    ),
    redirectUrl: `${appRoutes.ARTICLES}`,
    videoId: "c_1H6vivsiA",
  },
  {
    type: postType.ARTICLE,
    title: "India is steadily progressing towards the vision of becoming a cashless economy",
    image: (
      <StaticImage
        alt="samsung mobile phone"
        className="image-section-image"
        placeholder="blurred"
        src="../../../images/spotlight/spotlight_4.jpg"
      />
    ),
    redirectUrl: `${appRoutes.ARTICLES}changing_landscape_of_financial_services_india`,
  },
  {
    type: postType.ARTICLE,
    title: "PhonePe has been built for a billion-population scale from day one",
    image: (
      <StaticImage
        alt="money"
        className="image-section-image"
        placeholder="blurred"
        src="../../../images/spotlight/spotlight_2.jpg"
      />
    ),
    redirectUrl: `${appRoutes.ARTICLES}evolution_and_future_of_india_digital_payment`,
  },
];
