import path from "path";

import cssTransformer from "css-to-react-native";
import { getImage } from "gatsby-plugin-image";

import articleIndexData from "./data/articles";
import {
  conversationSliderData,
  conversationCardsData,
  convParallaxData,
  convHeroBannerData,
} from "./data/conversations";
import funFactsData from "./data/fun-facts";
import { heroSectionData, spotLightdata, postType } from "./data/home";
import { reportsCardData, heroBannerData } from "./data/reports";

const updateDataInArray = (
  queryData,
  dataArray,
  inputKeyArray = ["imageName"],
  outputKeyArray = ["img"],
  extractKey = "node",
  isImage = true
) => {
  if (inputKeyArray.length !== outputKeyArray.length)
    throw Error("Invalid param to updateDataInArray function -> inputKeyArray & outputKeyArray must have same length");
  const getReqData = cardName => {
    const node = queryData.edges.find(({ node }) => node.name === cardName);
    const res = node && (isImage ? node[extractKey] : node.node[extractKey]);
    return res;
  };
  return dataArray.map((d, i) => {
    const temp = {};
    for (let i = 0; i < inputKeyArray.length; i++) {
      temp[outputKeyArray[i]] = isImage ? getImage(getReqData(d[inputKeyArray[i]])) : getReqData(d[inputKeyArray[i]]);
    }
    return { ...d, ...temp };
  });
};

const updateDataInObj = (
  queryData,
  obj,
  inputKeyArray = ["imageName"],
  outputKeyArray = ["img"],
  extractKey = "node",
  isImage = true
) => updateDataInArray(queryData, [obj], inputKeyArray, outputKeyArray, extractKey, isImage)[0];

export const loadFunFactsData = async graphql => {
  const funfactImagesQuery = await graphql(
    `
      query funFactsImagesQuery {
        allFile(filter: { sourceInstanceName: { eq: "fun-fact-images" } }) {
          edges {
            node {
              name
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
      }
    `
  );
  if (funfactImagesQuery.errors) {
    throw funfactImagesQuery.errors;
  }
  const CardData = updateDataInArray(funfactImagesQuery.data.allFile, funFactsData, ["cardName"]);
  return CardData;
};

export const loadConversationImages = async graphql => {
  const convImagesQuery = await graphql(
    `
      query conversationImagesQuery {
        allFile(filter: { sourceInstanceName: { eq: "conversation-images" } }) {
          edges {
            node {
              name
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
      }
    `
  );
  if (convImagesQuery.errors) {
    throw convImagesQuery.errors;
  }
  const imageData = updateDataInArray(convImagesQuery.data.allFile, conversationSliderData.imageData);
  const cardsData = updateDataInArray(convImagesQuery.data.allFile, conversationCardsData);
  const parallaxData = updateDataInObj(convImagesQuery.data.allFile, convParallaxData, undefined, ["parallaxImg"]);
  const heroBannarData = updateDataInObj(convImagesQuery.data.allFile, convHeroBannerData, undefined, [
    "heroBannarImg",
  ]);
  return {
    imageData,
    cardsData,
    contentData: conversationSliderData.contentData,
    parallaxData,
    heroBannarData,
  };
};

export const loadArticlesData = async graphql => {
  const articlesDataQuery = await graphql(
    `
      query {
        articlesMD: allMarkdownRemark(filter: { frontmatter: { type: { eq: "article" } } }) {
          edges {
            node {
              frontmatter {
                id
                slug
                title
                description
              }
              htmlAst
            }
          }
        }
        articlesImages: allFile(filter: { sourceInstanceName: { eq: "article-images" } }) {
          edges {
            node {
              relativePath
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
      }
    `
  );

  if (articlesDataQuery.errors) {
    throw articlesDataQuery.errors;
  }

  const { articlesMD, articlesImages: rawQueryResponse } = articlesDataQuery.data;

  const articlesImages = (() => {
    const imageMap = {};
    rawQueryResponse.edges.forEach(({ node }) => {
      const { relativePath } = node;
      imageMap[relativePath] = getImage(node);
    });
    return imageMap;
  })();

  const articlesData = {
    pages: [],
    images: {},
    hero: {},
  };

  for (const edge of articlesMD.edges) {
    const { frontmatter, htmlAst } = edge.node;

    const images = {};

    (function collectAllImages(ast) {
      const { tagName, children = [], properties } = ast;
      if (tagName === "img") {
        const relativePath = path.relative("src/images/articles", path.resolve("data/articles", properties.src));
        images[relativePath] = articlesImages[relativePath];
      } else {
        children.forEach(collectAllImages);
      }
    })(htmlAst);

    const { id, slug, title, description } = frontmatter;

    articlesData.pages.push({
      id,
      slug,
      htmlAst: await preprocessHTMLAst(htmlAst),
      images,
      title,
      description,
      thumbImage: articlesImages[`thumbs/${id}.png`],
    });
  }

  if (!articleIndexData.heroPick) {
    throw Error("Article Index page Hero data not specified");
  }
  const ArticleIndexHero = articlesData.pages.find(({ slug }) => slug === articleIndexData.heroPick);
  const ArticleIndexHeroImage = articlesImages["hero.png"];

  articlesData.sliderImages = articleIndexData.popularPicks.map(popularPickSlug => {
    const obj = articlesData.pages.find(({ slug }) => slug === popularPickSlug);
    return {
      img: obj.thumbImage,
      caption: obj.title,
      redirectUrl: `/articles/${obj.slug}/`,
    };
  });
  articlesData.sliderContent = articleIndexData.popularPicksContentData;

  if (!ArticleIndexHero || !ArticleIndexHeroImage) {
    throw Error("Couldn't find metadata for article hero banner");
  }

  articlesData.hero = {
    slug: ArticleIndexHero.slug,
    title: ArticleIndexHero.title,
    description: ArticleIndexHero.description,
    image: ArticleIndexHeroImage,
  };

  return articlesData;
};

export const preprocessHTMLAst = async htmlAst => {
  const { children: childrenAst, properties } = htmlAst;
  if (properties && properties.style) {
    properties.style = cssTransformer(properties.style.split(/;\s*/).map(KV => KV.split(/:\s*/)));
  }
  if (Array.isArray(childrenAst)) {
    const newChildrenAst = [];
    for (let i = 0; i < childrenAst.length; ++i) {
      newChildrenAst.push(await preprocessHTMLAst(childrenAst[i]));
    }
  }
  return htmlAst;
};

export const loadReportsData = async graphql => {
  const reportsQuery = await graphql(
    `
      query {
        reportsImagesQuery: allFile(filter: { sourceInstanceName: { eq: "report-images" } }) {
          edges {
            node {
              name
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
        reportsPdfQuery: allFile(filter: { sourceInstanceName: { eq: "report-pdfs" } }) {
          edges {
            node {
              publicURL
              name
              extension
            }
          }
        }
      }
    `
  );
  if (reportsQuery.errors) {
    throw reportsQuery.errors;
  }
  const queryData = reportsQuery.data;
  const tempCardsData = updateDataInArray(queryData.reportsImagesQuery, reportsCardData);
  const cardsData = updateDataInArray(
    queryData.reportsPdfQuery,
    tempCardsData,
    ["file1", "file2"],
    ["link1", "link2"],
    "publicURL",
    false
  );
  const tempHeroBannarData = updateDataInObj(queryData.reportsImagesQuery, heroBannerData, undefined, [
    "heroBannarImg",
  ]);
  const heroBannarData = updateDataInObj(
    queryData.reportsPdfQuery,
    tempHeroBannarData,
    ["fileName"],
    ["btnUrl"],
    "publicURL",
    false
  );
  return {
    cardsData,
    heroBannarData,
  };
};
export const loadHomeData = async graphql => {
  const homeImagesQuery = await graphql(
    `
      query reportsImagesQuery {
        allFile(filter: { sourceInstanceName: { eq: "home-images" } }) {
          edges {
            node {
              name
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
      }
    `
  );
  if (homeImagesQuery.errors) {
    throw homeImagesQuery.errors;
  }
  const spotlightImagesQuery = await graphql(
    `
      query reportsImagesQuery {
        allFile(filter: { sourceInstanceName: { eq: "spotlight-images" } }) {
          edges {
            node {
              name
              childImageSharp {
                gatsbyImageData(placeholder: BLURRED, quality: 80)
              }
            }
          }
        }
      }
    `
  );
  if (spotlightImagesQuery.errors) {
    throw spotlightImagesQuery.errors;
  }
  const heroSliderData = updateDataInArray(homeImagesQuery.data.allFile, heroSectionData);
  const spotLightCardData = updateDataInArray(spotlightImagesQuery.data.allFile, spotLightdata);
  return {
    heroSliderData,
    spotLightCardData,
    postType,
  };
};
export const addBcgUrlInHomeData = (homeDataObj, reportDataObj) => {
  return homeDataObj.heroSliderData.map(obj => {
    if (reportDataObj.heroBannarData.fileName === obj.file) {
      obj.url = reportDataObj.heroBannarData.btnUrl;
    }
    return obj;
  });
};
