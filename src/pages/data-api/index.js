import React from "react";

import { StaticImage } from "gatsby-plugin-image";

import HeroBanner, { bannerTypeConst } from "components/HeroBanner";
import { DeveloperCommunityNote } from "pageComponents/data-api/DeveloperCommunityNote";
import ExternalLinkCardSection from "pageComponents/data-api/ExternalLinkCardSection";
import GuideSection from "pageComponents/data-api/GuideSection";

import "./index.css";

const heroImage = <StaticImage alt="explore data" placeholder="blurred" src="../../images/data-api/hero-banner.jpg" />;

function DataApiPage() {
  return (
    <div className="data-api-container">
      <HeroBanner
        bannerType={bannerTypeConst.OVERLAY_IMAGE_BANNER}
        heading="DATA APIs"
        headingColor="#fff"
        image={heroImage}
        text="The Indian digital payments story has truly captured the world's imagination. From the largest towns to the remotest villages, there is a payments revolution being driven by the penetration of mobile phones, mobile internet and state-of-the-art payments infrastructure built as Public Goods championed by the central bank and the government. Founded in December 2015, PhonePe has been a strong beneficiary of the API driven digitisation of payments in India. When we started, we were constantly looking for granular and definitive data sources on digital payments in India. PhonePe Pulse is our way of giving back to the digital payments ecosystem."
        textHeading="Introduction"
      />

      <GuideSection />

      <ExternalLinkCardSection />

      <DeveloperCommunityNote />
    </div>
  );
}

export default DataApiPage;
