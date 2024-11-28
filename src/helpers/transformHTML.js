import React from "react";

import { withPrefix } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

import LinkComponent from "src/components/LinkComponent";

const voidTags = new Set(["img", "hr", "br"]);

/**
 * Returns JSX from HTML Abstract syntax tree
 * @param {Object} htmlAST Tree of HTML tags
 * @returns
 */
export function transformArticleHTML(htmlAST, images, key = "root") {
  if (!htmlAST) return;
  const { type, children: childrenAST, value, tagName, properties } = htmlAST;

  if (properties?.className && Array.isArray(properties.className)) {
    properties.className = properties?.className?.join(" ");
  }

  if (type === "text") return <React.Fragment key={key}>{value}</React.Fragment>;

  const children = childrenAST?.map((childAST, i) => transformArticleHTML(childAST, images, i));

  if (type === "root") return <React.Fragment>{children}</React.Fragment>;

  if (type === "element") {
    if (voidTags.has(tagName)) {
      if (tagName === "img") {
        const { src } = properties;

        const relativeSrc = src.replace("../../src/images/articles/", "");

        if (!images[relativeSrc]) throw Error("Unable to find article image", relativeSrc);

        return (
          <GatsbyImage
            key={key}
            {...properties}
            className={`article-image ${properties?.className ?? ""}`}
            image={images[relativeSrc]}
            layout={properties?.layout ?? "constrained"}
            placeholder="blurred"
          />
        );
      } else return React.createElement(tagName, { key, ...properties }, null);
    } else if (tagName === "p") {
      return <React.Fragment key={key}>{children}</React.Fragment>;
    } else if (tagName === "a") {
      if (properties.dataExternal === "true") {
        return (
          <a {...properties} href={withPrefix(properties.href)}>
            {children}
          </a>
        );
      }
      return (
        <LinkComponent key={key} url={properties.href} {...properties}>
          {children}
        </LinkComponent>
      );
    }
    return React.createElement(tagName, { key, ...properties }, children);
  }

  throw new Error("Unhandled htmlAST type", type);
}
