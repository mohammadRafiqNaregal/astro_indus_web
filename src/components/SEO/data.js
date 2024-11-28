import appRoutes from "constants/appRoutes";
import CommonService from "helpers/common.service";
import deep_dive_into_merchant_digitisation_journey_india_header from "images/articles/deep_dive_into_merchant_digitisation_journey_india_banner.png";
import seo_brave_world_insight_header from "images/articles/detailedArticle/brave_world_insight_header.png";
import changing_landscape_of_financial_services_india_header from "images/articles/detailedArticle/changing_landscape_of_financial_services_india_header.png";
import decoding_opportunity_header from "images/articles/detailedArticle/decoding_opportunity_header.png";
import digital_payments_is_Pan_india_habit from "images/articles/detailedArticle/digital-payments-header.png";
import digitisation_potential_of_north_east_india_header from "images/articles/detailedArticle/digitisation_potential_of_north_east_india_header.png";
import future_of_payments_header from "images/articles/detailedArticle/future_of_payments_header.png";
import seo_gold_insight_header from "images/articles/detailedArticle/gold_insight_header.png";
import JoyOfGivingHeaderImage from "images/articles/detailedArticle/joy_of_giving_header.png";
import peeking_into_indian_basket from "images/articles/detailedArticle/peeking_into_ind_basket_header.png";
import seo_qr_payments_header from "images/articles/detailedArticle/qr_payments_header.png";
import the_changing_landscape_of_insurance_in_india_header from "images/articles/detailedArticle/the_changing_landscape_of_insurance_in_india_header.png";
import innovation_leading_to_accelerated_growth_header from "images/articles/innovation_leading_to_accelerated_growth_header.png";
import unlocking_the_essence_of_the_bharatiya_consumer from "images/articles/unlocking_the_essence_of_the_bharatiya_consumer.jpg";
import explore_og_image from "images/og_image/explore.png";

// TODO: remove this
const BASE_APP_ROUTE = "https://www.phonepe.com/pulse";

export const seoParamsMap = {
  "/": {
    title: "Top Trends on Digital Transactions Across India",
    description:
      "Top payment trends from India's leading PhonePe payments app - Look at deep insights, trends and in-depth analysis based on PhonePe transaction data across India which are put together by the team.",
    url: `${BASE_APP_ROUTE}/`,
    showCommonTitleInFront: true,
  },
  "/explore": {
    title: "Explore Insights on Online Transactions Across India",
    description:
      "With PhonePe Pulse, know about the vast Online Transaction data across different districts & states of India. Learn the different kinds of transactions that took place across India",
    url: CommonService.isWindow ? window.location.href : `${BASE_APP_ROUTE}${appRoutes.EXPLORE_BASE}`,
    image: explore_og_image,
  },
  "/explore/insurance": {
    title: "All India Insurance Policies Purchased in 2022/23 - Latest Data | PhonePe Pulse",
    description: `Discover the latest data, trends and insights on all India insurance policies purchased in FY 2022/23 at PhonePe Pulse.`,
    image: explore_og_image,
    metaKeywords: [
      "Insurance policies sold in India",
      "Insurance industry statistics India",
      "Insurance market share India",
      "Insurance penetration India",
      "Insurance market size India",
      "Statistics for insurance",
      "Total premium value insurance India",
      "Average premium value insurance India",
      "Pincode insurance data India",
      "State insurance data India",
      "District insurance data India",
    ],
  },
  "/reports": {
    title: "Download Reports on Digital Payments & User Behaviour",
    description:
      "Download the quarterly and annual PDF reports with a commentary on digital payments in India from the PhonePe team. Choose to Download in millions/lakhs",
    url: `${BASE_APP_ROUTE}${appRoutes.REPORTS}`,
  },
  "/conversations": {
    title: "Conversations are visual stories showcasing the beat of progress",
    description:
      "Pulse demystifies data showcasing the beat of progress in the Indian digital payments landscape, with its rich repository of trends, insights, and in-depth analysis.",
    url: `${BASE_APP_ROUTE}${appRoutes.CONVERSATIONS}`,
  },
  "/articles": {
    title: "Case Studies & Insights on Digital Payments",
    description:
      "PhonePe teams brings you the articles on the use cases of the PhonePe payment app from Consumer & Merchant perspective. Learn the different notions attached to Online Payment in India",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}`,
  },
  "/articles/deep_dive_into_merchant_digitisation_journey_india": {
    title: "Deep dive into the merchant digitisation journey in India",
    description:
      "Vivek Lohcheb in conversation with Karthik Raghupathy about the merchant acceptance journey of digital payments in India",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}deep_dive_into_merchant_digitisation_journey_india/`,
    image: deep_dive_into_merchant_digitisation_journey_india_header,
  },
  "/articles/changing_landscape_of_financial_services_india": {
    title: "The Changing Landscape of Financial Services in India",
    description:
      "Hemant Gala in conversation with Karthik Raghupathy about the next wave of digital financial inclusion",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}changing_landscape_of_financial_services_india/`,
    image: changing_landscape_of_financial_services_india_header,
  },
  "/articles/tech_power_indias_digital_payment_industry": {
    title: "How technology powers India's digital payments industry",
    description: "Rahul Chari in conversation with Chandra Srikant on technology being a gamechanger for the industry",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}digital_payments_is_a_pan_India_habit/`,
    image: digital_payments_is_Pan_india_habit,
  },
  "/articles/evolution_and_future_of_india_digital_payment": {
    title: "The Evolution & Future of India's Digital Payments Industry",
    description: "Sameer Nigam in conversation with Karthik Raghupathy about the Indian digital payments landscape",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}evolution_and_future_of_india_digital_payment/`,
    image: future_of_payments_header,
  },
  "/articles/decoding_10tn_opportunity": {
    title: "Decoding the US$10Tn Opportunity!",
    description:
      "Industry experts decode the PhonePe Pulse - BCG report & discuss the growth, challenges & future of digital payments in India",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}decoding_10tn_opportunity/`,
    image: decoding_opportunity_header,
  },
  "/articles/digitisation_potential_of_north_east_India": {
    title: "Unlocking the digitisation potential of North East India",
    description: "The PhonePe Pulse data throws light on the varied use case of digital payments in the NER",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}digitisation_potential_of_north_east_India/`,
    image: digitisation_potential_of_north_east_india_header,
  },
  "/articles/the_changing_landscape_of_insurance_in_india": {
    title: "Busting Myths about the Indian Insurance Market",
    description:
      "Get to Know about Insurance Myths and Bust them with PhonePe data. Explore the changing landscape of Insurance in India.",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}the_changing_landscape_of_insurance_in_india/`,
    image: the_changing_landscape_of_insurance_in_india_header,
  },
  "/articles/peeking_into_indian_basket": {
    title: "How Indian Spends Their Money - An In-Depth Report",
    description:
      "Know the story and insights of charity and donation done through PhonePe. With PhonePe, users can donate meals & rations to underprivileged families",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}peeking_into_indian_basket/`,
    image: peeking_into_indian_basket,
  },
  "/articles/indians_experience_the_joy_of_giving": {
    title: "Insight of Charity and Donations on PhonePe",
    description:
      "Know the story and insights of charity and donations done through PhonePe. With PhonePe, users can donate meals & rations to underprivileged families.",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}indians_experience_the_joy_of_giving/`,
    image: JoyOfGivingHeaderImage,
  },
  "/articles/digital_payments_is_a_pan_India_habit": {
    title: "How Digital Payments is a Pan India Habit?",
    description:
      "Learn how Online Transactions or Digital Payments is becoming a dive into India's future transactions. Know the factors that mentors the progress behind such drive",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}digital_payments_is_a_pan_India_habit/`,
    image: digital_payments_is_Pan_india_habit,
  },
  "/articles/going_where_the_road_takes_him": {
    title: "Going Where the Road Takes Him",
    description:
      "Learn about the interesting story from a PhonePe User, who paid across 75 Petrol Pumps in 13 States in a year! Know what this means for Online Transactions",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}going_where_the_road_takes_him/`,
    image: seo_qr_payments_header,
  },
  "/articles/the_new_normal_in_a_brave_new_world": {
    title: "The New Normal in a Brave New World",
    description:
      "A Payments App built for India, by Indians! Our Vision is to build India's largest transaction platform anchored on payments. A scalable ecosystem that creates maximum positive impact for all stakeholders.",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}the_new_normal_in_a_brave_new_world/`,
    image: seo_brave_world_insight_header,
  },
  "/articles/not_just_investment_gold_is_a_sentiment": {
    title: "Not just investment, Gold is a sentiment!",
    description:
      "Learn how people has started to purchase Gold from PhonePe App. Know why online purchase of Gold has changed it's consumption rate over the years",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}not_just_investment_gold_is_a_sentiment/`,
    image: seo_gold_insight_header,
  },
  "/articles/innovation_leading_to_accelerated_growth": {
    title: "Innovation leading to accelerated growth: The merchant journey",
    description:
      "PhonePe's innovative offerings empowers merchants, boosts financial inclusion, and enhances economic growth, aligning with India's superpower aspirations.",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}innovation_leading_to_accelerated_growth/`,
    image: innovation_leading_to_accelerated_growth_header,
  },
  "/articles/unlocking_the_essence_of_the_bharatiya_consumer": {
    title: "Unlocking the Essence of the Bharatiya Consumer: A Generational Insight",
    description:
      "Explore how generational preferences, behaviours, and aspirations are reshaping India's digital economy and consumer landscape.",
    url: `${BASE_APP_ROUTE}${appRoutes.ARTICLES}unlocking_the_essence_of_the_bharatiya_consumer/`,
    image: unlocking_the_essence_of_the_bharatiya_consumer,
  },
  "/fun-facts": {
    title: "Fun Facts and Insights on Customer and Merchant's Statistics",
    description:
      "Know the fun facts on the ground stories about PhonePe's customers and merchant partners. Learn the Fun statistics based on the data from PhonePe Payment App",
    url: `${BASE_APP_ROUTE}${appRoutes.FACTS}`,
  },
};
