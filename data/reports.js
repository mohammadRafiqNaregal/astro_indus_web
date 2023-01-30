import apiPaths from "../src/helpers/constants/apiPaths";

export const reportsCardData = [
  {
    title: "Q4 2021 (Oct - Dec) Report",
    description:
      "The PhonePe Pulse report showcased that merchant transactions registered a robust QoQ growth driven by the holiday season, festivities and multiple e-commerce shopping sales.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q4_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q4_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    imageName: "q4-2021",
  },
  {
    title: "Q3 2021 (Jul - Sep) Report",
    description:
      "The trend of digital payments becoming a Pan-India habit continued with 720 out of 726 districts in the country registering positive growth in digital transactions volume.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q3_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_Q3_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    imageName: "q3-2021",
  },
  {
    title: "Annual (2020-2021) Report",
    description:
      "PhonePe launches the Pulse Report, which brings forth rich insights into the evolution of digital payment adoption across India since 2016.",
    link1: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_2021_L_Cr.pdf`,
    btnText1: "FIGURES IN LAKH & CRORE",
    link2: `${apiPaths.baseApiUrl}/static/docs/Pulse_Report_2021_M_B.pdf`,
    btnText2: "FIGURES IN MILLIONS",
    imageName: "annual-20-21",
  },
];

export const heroBannerData = {
  bannerType: "HERO_IMAGE",
  heading: "REPORTS",
  headingColor: "#fff",
  imageName: "hero-banner",
  text: "Check out the new PhonePe Pulse - BCG report on what the future holds for digital payments in India.",
  textHeading: "Digital Payments in India: A US$10 Tn Opportunity!",
  btnText: "DOWNLOAD REPORT",
  btnUrl: `${apiPaths.baseApiUrl}/static/docs/PhonePe_Pulse_BCG_report.pdf`,
};
