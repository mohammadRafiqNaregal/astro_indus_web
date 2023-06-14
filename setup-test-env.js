import "@testing-library/jest-dom";

global.beforeEach(() => {
  jest.mock("gatsby");
  jest.mock("gatsby-plugin-image");
});

global.afterEach(() => {
  jest.restoreAllMocks();
});
