import * as React from "react";

import PropTypes from "prop-types";

import { transformArticleHTML } from "src/helpers/transformHTML";

import "./article.css";

function Article({ pageContext }) {
  const { htmlAst, images } = pageContext;

  const Content = transformArticleHTML(htmlAst, images);

  return (
    <div className="article">
      <div className="articleComponent">
        <div className="articleComponent-content">
          <div className="articleComponent-content-details">{Content}</div>
        </div>
      </div>
    </div>
  );
}

Article.propTypes = {
  pageContext: PropTypes.shape({
    htmlAst: PropTypes.object.isRequired,
    images: PropTypes.object.isRequired,
  }).isRequired,
};

export default Article;
