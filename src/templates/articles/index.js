import React from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import HeroBanner from "components/HeroBanner/index";
import appRoutes from "constants/appRoutes";
import ArticleParallax from "pageComponents/articles/articlePrallax/index";
import ArticleSlider from "pageComponents/articles/articleSlider";
import NewArticlesSection from "pageComponents/articles/NewArticlesSection";

import "./index.css";

function ArticlesIndex({ pageContext }) {
  const { heroPick, articleListData, sliderImageData, sliderContentData } = pageContext;

  return (
    <div className="article-index">
      <HeroBanner
        btnText="Know more"
        btnUrl={`${appRoutes.ARTICLES}${heroPick.slug}/`}
        heading="ARTICLES"
        headingColor="#60c47f"
        image={<GatsbyImage alt={heroPick.title} image={heroPick.image} />}
        text={heroPick.description}
        textHeading={heroPick.title}
      />

      <ArticleSlider sliderImageData={sliderImageData} sliderContentData={sliderContentData} />

      <ArticleParallax />

      <NewArticlesSection articleListData={articleListData} />
    </div>
  );
}

ArticlesIndex.propTypes = {
  pageContext: PropTypes.shape({
    heroPick: PropTypes.shape({
      slug: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      image: PropTypes.object.isRequired,
      description: PropTypes.string.isRequired,
    }).isRequired,
    articleListData: PropTypes.array.isRequired,
    sliderImageData: PropTypes.array,
    sliderContentData: PropTypes.array,
  }).isRequired,
};

export default ArticlesIndex;
