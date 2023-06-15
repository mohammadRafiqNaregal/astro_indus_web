import "@testing-library/jest-dom";

global.beforeAll(() => {
  jest.mock("gatsby");
  jest.mock("gatsby-plugin-image");
});

global.afterAll(() => {
  jest.restoreAllMocks();
});
