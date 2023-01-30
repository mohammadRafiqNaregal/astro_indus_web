import React from "react";

import { graphql, useStaticQuery } from "gatsby";
import PropTypes from "prop-types";
import Helmet from "react-helmet";

import default_og_image from "images/og_image/home_og_image.jpeg";

import { seoParamsMap } from "./data";

// const getBodyClassNames = ({ noScrollDesktop, noScrollMobile }) => {
//   if (noScrollDesktop && noScrollMobile) {
//     return "no-scroll";
//   }

//   if (noScrollMobile) {
//     return "no-scroll-mobile";
//   }

//   if (noScrollDesktop) {
//     return "no-scroll-desktop";
//   }
// };

function SEO({ uri }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
          }
        }
      }
    `
  );

  const currentObj = seoParamsMap[uri] || {};
  const metaDescription = currentObj.description || site.siteMetadata.description;
  return (
    <Helmet
      htmlAttributes={{
        lang: "en",
      }}
      // bodyAttributes={{
      //   class: getBodyClassNames({ noScrollDesktop, noScrollMobile }),
      // }}
      title={currentObj.title || site.siteMetadata.title}
      titleTemplate={
        currentObj.showCommonTitleInFront ? `${site.siteMetadata.title}: %s` : `%s | ${site.siteMetadata.title}`
      }
      link={[{ rel: `canonical`, href: currentObj.url }]}
      meta={[
        {
          name: `description`,
          content: metaDescription,
        },
        {
          property: `og:title`,
          content: currentObj.title,
        },
        {
          property: `og:url`,
          content: currentObj.url,
        },
        {
          property: `og:description`,
          content: metaDescription,
        },
        {
          property: `og:type`,
          content: `website`,
        },
        {
          property: `og:image`,
          itemprop: "image",
          content: currentObj.image || default_og_image,
        },
        {
          name: `twitter:card`,
          content: `summary_large_image`,
        },
        {
          name: `twitter:creator`,
          content: site.siteMetadata.author,
        },
        {
          name: `twitter:title`,
          content: currentObj.title,
        },
        {
          name: `twitter:image:alt`,
          content: "PhonePe Pulse",
        },
        {
          name: `twitter:site`,
          content: site.siteMetadata.author,
        },

        {
          name: `twitter:description`,
          content: metaDescription,
        },
        {
          name: `viewport`,
          content: "width=device-width, minimum-scale=1.0 initial-scale=1",
        },
        {
          name: `og:site_name`,
          content: "PhonePe Pulse",
        },
      ].concat([])}
    />
  );
}

SEO.propTypes = {
  uri: PropTypes.string,
};

export default SEO;
