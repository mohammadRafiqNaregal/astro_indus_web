import React, { useEffect, useMemo, useState } from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import LinkComponent from "components/LinkComponent";
import CommonService from "helpers/common.service";
import downArrow from "images/chevron-down.svg";
import greenArrowSVG from "images/common/green-arrow-long.svg";

import "./index.css";

const INITIAL_CARD_LIMIT_DESKTOP = 4;
const INITIAL_CARD_LIMIT_MOBILE = 8;

export function ArticleCard({ cardType, title, image, tag, articleId }) {
  return (
    <div className="newArticles-card-wrapper">
      <LinkComponent url={`/articles/${articleId}/`} trackingPrefix="NEW_ARTICLES">
        <div className={`card-container ${cardType}`}>
          <div className={`image-section ${cardType}-image`}>{image}</div>

          <div className={`card-content ${cardType}-content`}>
            <p className="type-title">{tag}</p>

            <div className="subtitle-section">
              <p>{title}</p>

              <div className="learn-more-section">
                <img alt="arrow icon" src={greenArrowSVG} />

                <p>Learn more</p>
              </div>
            </div>
          </div>
        </div>
      </LinkComponent>
    </div>
  );
}

function NewArticlesSection({ articleListData }) {
  const [mobileFlag, setMobileFlag] = useState(false);
  const [showMoreCardsVisible, setShowMoreCardsVisible] = useState(true);

  const [whats_new_articles_col_1, whats_new_articles_col_2] = useMemo(() => {
    const n = articleListData.length % 2;
    return [
      articleListData.filter(({ id }) => (id & 1) === n).sort((a, b) => b.id - a.id),
      articleListData.filter(({ id }) => (id & 1) !== n).sort((a, b) => b.id - a.id),
    ];
  }, [articleListData]);
  useEffect(() => {
    setMobileFlag(CommonService.isMobile);
  }, []);
  return (
    <section className="newArticles-section-wrapper">
      <div className="newArticles-section-container max-content-width">
        <div className="section-title">
          <p>{"HERE'S WHAT'S NEW"}</p>
        </div>

        <div className="newArticles-card-container">
          {mobileFlag ? (
            <div className="left-column">
              {articleListData
                .sort((a, b) => b.id - a.id)
                .slice(0, showMoreCardsVisible ? INITIAL_CARD_LIMIT_MOBILE : articleListData.length)
                .map(({ title, thumbImage: image, tag = "TAGS", id, slug }, index) => (
                  <ArticleCard
                    articleId={slug}
                    cardType={index % 2 ? "horizontal-card" : "vertical-card"}
                    image={<GatsbyImage className="image-section-image" image={image} alt="" />}
                    key={id}
                    tag={tag}
                    title={title}
                  />
                ))}
            </div>
          ) : (
            <>
              <div className="left-column">
                {whats_new_articles_col_1
                  .slice(0, showMoreCardsVisible ? INITIAL_CARD_LIMIT_DESKTOP : whats_new_articles_col_1.length)
                  .map(({ title, thumbImage: image, tag = "TAGS", id, slug }, index) => (
                    <ArticleCard
                      articleId={slug}
                      cardType={index % 2 ? "horizontal-card" : "vertical-card"}
                      image={<GatsbyImage className="image-section-image" image={image} alt="" />}
                      key={id}
                      tag={tag}
                      title={title}
                    />
                  ))}
              </div>

              <div className="right-column">
                {whats_new_articles_col_2
                  .slice(0, showMoreCardsVisible ? INITIAL_CARD_LIMIT_DESKTOP : whats_new_articles_col_2.length)
                  .map(({ title, thumbImage: image, tag = "TAGS", id, slug }, index) => (
                    <ArticleCard
                      articleId={slug}
                      cardType={index % 2 ? "vertical-card" : "horizontal-card"}
                      image={<GatsbyImage className="image-section-image" image={image} alt="" />}
                      key={id}
                      tag={tag}
                      title={title}
                    />
                  ))}
              </div>
            </>
          )}
        </div>

        {showMoreCardsVisible ? (
          <p className="newArticles-section-load-more" onClick={() => setShowMoreCardsVisible(false)}>
            LOAD MORE
            <img alt="" src={downArrow} />
          </p>
        ) : null}
      </div>
    </section>
  );
}

ArticleCard.propTypes = {
  cardType: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  image: PropTypes.element.isRequired,
  tag: PropTypes.string.isRequired,
  articleId: PropTypes.string.isRequired,
};

NewArticlesSection.propTypes = {
  articleListData: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      slug: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      thumbImage: PropTypes.any.isRequired,
    })
  ).isRequired,
};

export default NewArticlesSection;
