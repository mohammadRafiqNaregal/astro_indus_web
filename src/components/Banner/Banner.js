import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Img from "gatsby-image";
import "./Banner.css";
/*
 * This component is built using `gatsby-image` to automatically serve optimized
 * images with lazy loading and reduced file sizes. The image is loaded using a
 * `useStaticQuery`, which allows us to load the image from directly within this
 * component, rather than having to pass the image data down from pages.
 *
 * For more information, see the docs:
 * - `gatsby-image`: https://gatsby.dev/gatsby-image
 * - `useStaticQuery`: https://www.gatsbyjs.org/docs/use-static-query/
 */

const Banner = () => {
    const data = useStaticQuery(graphql`
        query MyQuery {
            file(relativePath: { eq: "homepage-banner.png" }) {
                childImageSharp {
                    fluid(maxHeight: 625, maxWidth: 1366) {
                        aspectRatio
                        base64
                        srcSet
                    }
                }
            }
        }
    `);
    console.log(data);
    return (
        <div className="banner-container">
            <Img fluid={data.file.childImageSharp.fluid} />
        </div>
    );
};

export default Banner;
