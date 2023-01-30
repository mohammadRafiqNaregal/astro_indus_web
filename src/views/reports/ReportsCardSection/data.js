import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import apiPaths from "helpers/constants/apiPaths";

export const reportsCard = [
  {
    title: "Q4 2021 (Oct - Dec) Report",
    description:
      "The PhonePe Pulse report showcased that merchant transactions registered a robust QoQ growth driven by the holiday season, festivities and multiple e-commerce shopping sales.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q4_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q4_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    image: (
      <StaticImage
        alt="bcg report"
        className="image-section"
        placeholder="blurred"
        src="../../../images/reports/q4-2021.png"
      />
    ),
  },
  {
    title: "Q3 2021 (Jul - Sep) Report",
    description:
      "The trend of digital payments becoming a Pan-India habit continued with 720 out of 726 districts in the country registering positive growth in digital transactions volume.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q3_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q3_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    image: (
      <StaticImage
        alt="bcg report"
        className="image-section"
        placeholder="blurred"
        src="../../../images/reports/q3-2021.png"
      />
    ),
  },
  {
    title: "Annual (2020-2021) Report",
    description:
      "PhonePe launches the Pulse Report, which brings forth rich insights into the evolution of digital payment adoption across India since 2016.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    image: (
      <StaticImage
        alt="bcg report"
        className="image-section"
        placeholder="blurred"
        src="../../../images/reports/annual-20-21.png"
      />
    ),
  },
];
