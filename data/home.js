import appRoutes from "../src/helpers/constants/appRoutes";

export const heroSectionData = [
  {
    title: "Unlocking the Essence",
    subHeading: "of the Bharatiya Consumer",
    text: `A Generational Insight Into India's Evolving Consumer Landscape`,
    buttonText: "Explore Now",
    url: `${appRoutes.ARTICLES}unlocking_the_essence_of_the_bharatiya_consumer/`,
    imageName: "dentsu-x-phonepe",
    type: "EXPLORE",
  },
  {
    title: "Explore Pulse 2.0",
    subHeading: "Walkthrough video",
    text: `Top trends & insights from India’s leading payments app`,
    buttonText: "Explore Now",
    url: appRoutes.ABOUT_US,
    imageName: "pulse-2",
    type: "EXPLORE",
  },
  {
    title: "Insurance",
    titleColor: "#c98bdb",
    heading: "in India",
    text: `Discover the latest trends & data-driven insights from the Indian insurance market`,
    buttonText: "Explore Now",
    url: appRoutes.EXPLORE_INSURANCE_FULL,
    imageName: "insurance_thumbnail",
    type: "EXPLORE",
  },
  {
    bannerName: "transectionBanner",
    type: "EXPLORE",
  },
  {
    heading: "PhonePe Pulse Conversations",
    text: `Watch in-depth conversations with experts highlighting the industry's beat of progress!`,
    buttonText: "View All",
    url: appRoutes.CONVERSATIONS,
    imageName: "decoding-bcg-report",
    type: "CONVERSATION",
  },
  {
    heading: "Digital Payments in India: A US$10 Tn Opportunity!",
    text: `Check out the new PhonePe Pulse - BCG report on what the future holds for digital payments in India.`,
    buttonText: "Download the report now",
    file: `PhonePe_Pulse_BCG_report`,
    imageName: "bcg-report",
    type: "REPORT",
  },
];

export const postType = { ARTICLE: "ARTICLE", FUN_FACT: "FUN FACT", VIDEO: "VIDEO", CONVERSATION: "CONVERSATION" };

export const spotLightdata = [
  {
    type: postType.VIDEO,
    title: "Know more about Pulse",
    imageName: "spotlight_1",
    videoId: "Yy03rjSUIB8",
  },
  {
    type: postType.ARTICLE,
    title: "Innovation leading to accelerated growth: The merchant journey",
    imageName: "spotlight_2",
    redirectUrl: `${appRoutes.ARTICLES}innovation_leading_to_accelerated_growth/`,
  },
  {
    type: postType.ARTICLE,
    title: "Generational habits are redefining India’s digital economy",
    imageName: "spotlight_4",
    redirectUrl: `${appRoutes.ARTICLES}unlocking_the_essence_of_the_bharatiya_consumer/`,
  },
];
