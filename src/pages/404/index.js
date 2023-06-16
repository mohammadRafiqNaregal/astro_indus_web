import React, { useEffect } from "react";

import { graphql, useStaticQuery } from "gatsby";
import { getImage, GatsbyImage, withArtDirection } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import DotsSquare from "components/DotsSquare";
import Layout from "components/Layout";
import BannerSectionForExplore from "pageComponents/404/exploreBanner";
import Tiles from "pageComponents/404/Tiles/tiles";
import "./index.css";

function NotFoundPage() {
  const data = useStaticQuery(graphql`
    query {
      desktopImage: file(relativePath: { eq: "404/404.png" }) {
        childImageSharp {
          gatsbyImageData(placeholder: BLURRED)
        }
      }
      mobileImage: file(relativePath: { eq: "404/404Mobile.png" }) {
        childImageSharp {
          gatsbyImageData(placeholder: BLURRED)
        }
      }
    }
  `);
  const image = withArtDirection(getImage(data.desktopImage), [
    {
      media: "(max-width: 768px)",
      image: getImage(data.mobileImage),
    },
  ]);
  const banner404 = <GatsbyImage alt="not_found_banner" image={image} className="not_found_banner" />;
  return (
    <WrapperElement>
      <div className="not_found_page" data-testid="not_found_page">
        <div className="not_found_container">
          <section className="not_found">
            <div className="not_found__video">
              {banner404}
              <p>{"Oops, couldn't find what you're looking for!"}</p>
            </div>
          </section>
        </div>

        <BannerSectionForExplore />

        <div className="interesting_read_section">
          <section className="not_found_tiles">
            <Tiles title="Also here are some interesting reads for you" />
          </section>
          <DotsSquare className="interesting_read_section_right_dots_square" />
          <DotsSquare className="interesting_read_section_left_dots_square" />
        </div>
      </div>
    </WrapperElement>
  );
}

function WrapperElement({ children }) {
  const layoutRendered = typeof document !== "undefined" ? document.getElementsByClassName("layout") : [];
  useEffect(() => {
    if (typeof document !== "undefined" && layoutRendered.length > 1) {
      const duplicateLayout = document.querySelector(".layout .content .layout");
      duplicateLayout.firstChild?.remove();
      duplicateLayout.lastChild?.remove();
      duplicateLayout.firstChild?.removeAttribute("class");
      duplicateLayout.removeAttribute("class");
    }
  }, [layoutRendered.length]);
  return layoutRendered.length ? <>{children}</> : <Layout>{children}</Layout>;
}

WrapperElement.propTypes = {
  children: PropTypes.any,
};

export default NotFoundPage;
