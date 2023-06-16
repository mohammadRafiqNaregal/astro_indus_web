const React = require("react");
const plugin = jest.requireActual("gatsby-plugin-image");

const mockImage = ({ imgClassName, objectFit, ...props }) =>
  React.createElement("img", {
    ...props,
    className: imgClassName,
  });
const imageData = {
  images: {
    fallback: {
      src: `imagesrc.jpg`,
      srcSet: `imagesrcset.jpg 1x`,
    },
  },
  layout: `constrained`,
  width: 1,
  height: 2,
};

module.exports = {
  ...plugin,
  GatsbyImage: jest.fn().mockImplementation(mockImage),
  StaticImage: jest.fn().mockImplementation(mockImage),
  getImage: jest.fn().mockImplementation(() => imageData),
  withArtDirection: jest.fn().mockImplementation(() => imageData),
};
