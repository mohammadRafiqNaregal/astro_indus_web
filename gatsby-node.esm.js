/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

import path from "path";

import fetch from "node-fetch";

import allDistrictsGeoJson from "./data/map/district_with_parent_geo_min.json";
import allStatesGeoJson from "./data/map/geojson_states_min.json";
import { loadArticlesData, loadConversationImages, loadFunFactsData, loadReportsData } from "./gatsby-node-helper";
import appRoutes from "./src/helpers/constants/appRoutes";

const {
  BUILD_ENV: buildEnv,
  BACKEND_BASE_API_URL: baseUrl,
  PATH_PREFIX: pathPrefix,
  SITE_HOST: siteHost,
} = process.env;

console.log("buildEnv: ", buildEnv);
console.log("pathPrefix: ", pathPrefix);
console.log("siteHost: ", siteHost);

// You can delete this file if you're not using it
export const createPages = async ({ actions, graphql }) => {
  // need createRedirect action in actions collection
  // to make the redirection magic happen.
  // https://www.gatsbyjs.org/docs/bound-action-creators/

  const { createPage, createRedirect } = actions;

  const funfactCardData = await loadFunFactsData(graphql);
  const convDataObj = await loadConversationImages(graphql);
  const articlesData = await loadArticlesData(graphql);
  const reportDataObj = await loadReportsData(graphql);

  const createPageArray = [
    {
      path: "/fun-facts/",
      componentPath: "src/templates/fun-facts/index.js",
      data: {
        navLikTheme: "#55C0DA",
        cardData: funfactCardData,
      },
    },
    {
      path: "/conversations/",
      componentPath: "src/templates/conversations/index.js",
      data: {
        navLikTheme: "#F8CD47",
        ...convDataObj,
      },
    },
    {
      path: "/articles/",
      componentPath: "src/templates/articles/index.js",
      data: {
        navLikTheme: "#60C47F",
        heroPick: {
          ...articlesData.hero,
          // slug, title, description, image
        },
        articleListData: articlesData.pages.map(({ id, slug, title, thumbImage }) => ({
          id,
          slug,
          title,
          thumbImage,
        })),
        sliderImageData: articlesData.sliderImages,
        sliderContentData: articlesData.sliderContent,
      },
    },
    {
      path: "/reports/",
      componentPath: "src/templates/reports/index.js",
      data: reportDataObj,
    },
  ];

  createPageArray.forEach(obj => {
    createPage({
      path: obj.path,
      component: path.resolve(obj.componentPath),
      context: obj.data,
    });
    console.log(`${obj.path} Created`);
  });

  articlesData.pages.forEach(({ slug, htmlAst, images }) => {
    createPage({
      path: `/articles/${slug}/`,
      component: path.resolve("src/templates/articles/article.js"),
      context: {
        navLikTheme: "#60C47F",
        htmlAst,
        images,
      },
    });
    console.log(`/articles/${slug}/ Created`);
  });

  createPage({
    path: appRoutes.HOME,
    component: path.resolve("src/pages/home/index.js"),
    context: {
      sliderImageData: convDataObj.imageData,
      sliderContentData: convDataObj.contentData,
    },
  });
  console.log("/HOME/ Created");

  let redirectBatch = [
    { f: `${appRoutes.EXPLORE_BASE}`, t: `${appRoutes.EXPLORE_FULL}` },
    { f: `${appRoutes.EXPLORE_INSURANCE_BASE}`, t: `${appRoutes.EXPLORE_INSURANCE_FULL}` },
  ];

  redirectBatch.forEach(({ f, t }) => {
    createRedirect({
      fromPath: f,
      redirectInBrowser: true,
      toPath: t,
    });
  });
};

export const onCreatePage = async ({ page, actions }) => {
  const { createPage } = actions;

  if (page.path.match(/^\/explore\/$/)) {
    try {
      const initData = await fetch(`${baseUrl}/init.json`)
        .then(res => res.json())
        .then(res => res && res.data && res.data.meta);
      const pathParams = [`/explore/*`];
      const template = path.resolve("src/pages/explore/index.js");
      console.log("INIT DATA URL", `${baseUrl}/init.json`);
      console.log("INIT DATA DOWNLOADED", initData);
      pathParams.forEach(pathParam => {
        createPage({
          path: pathParam,
          matchPath: pathParam,
          component: template,
          context: {
            allStatesGeoJson,
            allDistrictsGeoJson,
            initData,
            showFooter: false,
            showMobileHeader: false,
            isInsuranceView: false,
            navLikTheme: "#F8CD47",
          },
        });
      });
      createPage({
        path: "/explore/insurance/*",
        matchPath: "/explore/insurance/*",
        component: template,
        context: {
          allStatesGeoJson,
          allDistrictsGeoJson,
          initData: {
            ...initData,
            insurances: {
              ...initData.transactions,
              2018: undefined,
              2019: { months: [10, 11, 12], quarters: [4] },
            },
          },
          showFooter: false,
          showMobileHeader: false,
          isInsuranceView: true,
          navLikTheme: "#60C47F",
        },
      });
    } catch (ex) {
      console.log("Error ", ex);
      process.exit(1);
    }
  }
};

export const onCreateWebpackConfig = ({ actions }) => {
  actions.setWebpackConfig({
    resolve: {
      extensions: [".js", ".css"],
      alias: {
        src: path.join(__dirname, "src"),
        data: path.join(__dirname, "data"),
        pages: path.join(__dirname, "src/pages"),
        fonts: path.join(__dirname, "src/fonts"),
        styles: path.join(__dirname, "src/styles"),
        images: path.join(__dirname, "src/images"),
        helpers: path.join(__dirname, "src/helpers"),
        constants: path.join(__dirname, "src/helpers/constants"),
        components: path.join(__dirname, "src/components"),
        pageComponents: path.join(__dirname, "src/views/"),
      },
    },
    ...(buildEnv !== "development" && {
      devtool: false,
    }),
  });
};
