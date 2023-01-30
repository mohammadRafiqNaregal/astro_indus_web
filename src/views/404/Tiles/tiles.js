import React from "react";

import { StaticImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import LinkComponent from "components/LinkComponent";
import appRoutes from "constants/appRoutes";
import downArrow from "images/chevron-down.svg";

import "./tiles.css";

const tiles = [
  {
    type: "Conversations",
    title: "Conversations",
    subtitle: "Visual stories showcasing the beat of progress",
    to: appRoutes.CONVERSATIONS,
    image: (
      <StaticImage
        className="not-found-grid-item-image"
        objectFit="cover"
        placeholder="blurred"
        src="../../../images/404/conversation.png"
        alt=""
      />
    ),
    showNewBadge: true,
  },
  {
    type: "Spotlight",
    title: "Spotlight",
    subtitle: "View detailed articles on use cases in digital payments",
    image: (
      <StaticImage
        className="not-found-grid-item-image"
        objectFit="cover"
        placeholder="blurred"
        src="../../../images/404/spotlight.png"
        alt=""
      />
    ),
    to: appRoutes.ARTICLES,
    showNewBadge: true,
  },
];

function Tile({ title, subtitle, to, showNewBadge, image }) {
  return (
    <LinkComponent url={to} className="not-found-grid-item">
      {image}
      <div className="not-found-grid-item-content">
        <h3 className="not-found-grid-item-content-title">
          {title}
          {showNewBadge ? <span className="newbadge">New</span> : null}
        </h3>

        <div className="not-found-grid-item-content-detail">
          <p className="itemsubcopy">{subtitle}</p>

          <div className="not-found-grid-item-content-view_more">
            <img alt="" className="not-found-grid-item-content-view_more-right_arrow" src={downArrow} />
          </div>
        </div>
      </div>
    </LinkComponent>
  );
}

function Tiles({ title }) {
  return (
    <>
      <h2 className="not-found-title">{title}</h2>
      <div className="not-found-grid">
        {tiles.map((tile, index) => (
          <Tile {...tile} key={index} />
        ))}
      </div>
    </>
  );
}

Tile.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
  showNewBadge: PropTypes.bool.isRequired,
  image: PropTypes.element,
};

Tiles.propTypes = {
  title: PropTypes.string.isRequired,
};

export default Tiles;
