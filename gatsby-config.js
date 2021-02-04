const buildEnv = process.env.BUILD_ENV
    ? process.env.BUILD_ENV
    : process.env.NODE_ENV;
let assetPrefix = `https://www.phonepe.com/webstatic`;
let siteHost = `https://www.phonepe.com`;

let robotsPolicy = [
    { userAgent: "*", allow: "/", disallow: ["/app/offers*", "/docspp/"] },
];

if (buildEnv === "stage") {
    assetPrefix = `https://stg-docstore.phonepe.com/public/external/webstatic`;
    siteHost = `https://preprod42.phonepe.com`;
    robotsPolicy = [{ userAgent: "*", disallow: "/" }];
}

module.exports = {
    assetPrefix,
    siteMetadata: {
        title: `Pulse :: PhonePe India's Payments App - PhonePe.com`,
        description: `PhonePe.com revolutionizing payments by building India's Payments App to provide a cashless and a seamless payment experience.`,
        siteUrl: `https://www.phonepe.com`,
        author: `@PhonePe_`,
    },
    plugins: [
        `gatsby-plugin-react-helmet`,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `images`,
                path: `${__dirname}/src/images`,
            },
        },
        `gatsby-plugin-sass`,
        `gatsby-transformer-sharp`,
        `gatsby-plugin-sharp`,
        {
            resolve: `gatsby-plugin-manifest`,
            options: {
                name: `PhonePe.com`,
                short_name: `PhonePe`,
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
              output: `sitemap.xml`,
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
              }`,
              serialize: ({ site, allSitePage }) =>
                allSitePage.nodes.filter(node => node.path === node.path.toLowerCase())
                .map(node => {
                  return {
                    url: `${site.siteMetadata.siteUrl}${node.path}`,
                    changefreq: `daily`,
                    priority: 0.7,
                  }
                })
            }
          },
        {
            resolve: "gatsby-plugin-robots-txt",
            options: {
                host: siteHost,
                policy: robotsPolicy,
            },
        },
    ],
};
