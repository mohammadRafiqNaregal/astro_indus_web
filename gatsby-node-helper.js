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
import { reportsCardData, heroBannerData } from "./data/reports";

const appendImgInCard = (imageQuery, dataArray, dataNameKey = "imageName") => {
  const images = imageQuery.data.allFile.edges;
  const findImage = cardName => {
    const img = images.find(({ node }) => node.name === cardName);
    return img.node;
  };
  return dataArray.map((d, i) => ({ ...d, img: getImage(findImage(d[dataNameKey])) }));
};

const getImageByName = (imageQuery, imageName) => {
  const images = imageQuery.data.allFile.edges;
  const img = images.find(({ node }) => node.name === imageName);
  return getImage(img.node);
};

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
  const CardData = appendImgInCard(funfactImagesQuery, funFactsData, "cardName");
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
  const imageData = appendImgInCard(convImagesQuery, conversationSliderData.imageData);
  const cardsData = appendImgInCard(convImagesQuery, conversationCardsData);
  const parallaxImg = getImageByName(convImagesQuery, convParallaxData.imageName);
  const heroBannarImg = getImageByName(convImagesQuery, convHeroBannerData.imageName);
  return {
    imageData,
    cardsData,
    contentData: conversationSliderData.contentData,
    parallaxData: {
      ...convParallaxData,
      parallaxImg,
    },
    heroBannarData: {
      ...convHeroBannerData,
      heroBannarImg,
    },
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
  const reportsImagesQuery = await graphql(
    `
      query reportsImagesQuery {
        allFile(filter: { sourceInstanceName: { eq: "report-images" } }) {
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
  if (reportsImagesQuery.errors) {
    throw reportsImagesQuery.errors;
  }
  const cardsData = appendImgInCard(reportsImagesQuery, reportsCardData);
  const heroBannarImg = getImageByName(reportsImagesQuery, heroBannerData.imageName);
  return {
    cardsData,
    heroBannarData: {
      ...heroBannerData,
      heroBannarImg,
    },
  };
};
