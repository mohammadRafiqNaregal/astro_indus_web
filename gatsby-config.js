require("dotenv").config({
  path: `.env.${process.env.BUILD_ENV}`,
});

const { formatBranch } = require("./src/helpers/nodeUtils");

const { BUILD_ENV: buildEnv, CI_COMMIT_REF_NAME, SITE_HOST: siteHost, PATH_PREFIX: pathPrefix } = process.env;

const gitBranch = formatBranch(CI_COMMIT_REF_NAME);

let assetPrefix = process.env.ASSET_PREFIX;
let robotsPolicy = [{ userAgent: "*", allow: "/" }];

if (buildEnv === "stage" || buildEnv === "preprod") {
  assetPrefix = `${assetPrefix}/${gitBranch}/${buildEnv}`;
  robotsPolicy = [{ userAgent: "*", disallow: "/" }];
} else if (buildEnv === "production") {
  assetPrefix = `${assetPrefix}/${process.env.CI_PIPELINE_IID}`;
}

module.exports = {
  assetPrefix,
  pathPrefix,
  siteMetadata: {
    title: `PhonePe Pulse`,
    description: `PhonePe.com/pulse revolutionizing payments by building India's Payments App to provide a cashless and a seamless payment experience.`,
    siteUrl: `https://www.phonepe.com/pulse`,
    author: `@PhonePe`,
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `fun-fact-images`,
        path: `${__dirname}/src/images/fun-facts`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `conversation-images`,
        path: `${__dirname}/src/images/conversations`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `article-images`,
        path: `${__dirname}/src/images/articles`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `home-images`,
        path: `${__dirname}/src/images/home`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `spotlight-images`,
        path: `${__dirname}/src/images/spotlight`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `report-images`,
        path: `${__dirname}/src/images/reports`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `report-pdfs`,
        path: `${__dirname}/static/report-pdfs`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `article-md`,
        path: `${__dirname}/data/articles`,
      },
    },
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaults: {
          placeholder: `blurred`,
          backgroundColor: `transparent`,
        },
      },
    },
    `gatsby-plugin-image`,
    `gatsby-transformer-sharp`,
    `gatsby-transformer-remark`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `PhonePe.com`,
        short_name: `PhonePe Pulse`,
        start_url: `/`,
        background_color: `#663399`,
        theme_color: `#663399`,
        display: `minimal-ui`,
        icon: `src/images/logo.png`, // This path is relative to the root of the site.
      },
    },
    `gatsby-plugin-postcss`,
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        output: `.`,
        query: `
          {
            site {
              siteMetadata {
                siteUrl
              }
            }

            allSitePage {
              nodes {
                path
              }
            }
          }
        `,
        serialize: ({ path }) => {
          return {
            url: path,
          };
        },
      },
    },
    {
      resolve: "gatsby-plugin-robots-txt",
      options: {
        host: siteHost,
        policy: robotsPolicy,
      },
    },
    {
      resolve: "gatsby-plugin-sentry",
      options: {
        dsn: "https://2f3957b4fa9c467e98e6c9a3db3dcd6f@sentry.phonepe.com/20",
        sampleRate: 1.0,
        environment: buildEnv,
        enabled: buildEnv !== "development",
        debug: buildEnv !== "production",
      },
    },
    "gatsby-plugin-split-css",
    // "gatsby-plugin-webpack-bundle-analyser-v2",
  ],
};
