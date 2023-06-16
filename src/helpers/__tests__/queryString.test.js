import getUrlQueryParams from "../queryString";

describe("getUrlQueryParams", () => {
  it("should expose a function", () => {
    expect(getUrlQueryParams).toBeDefined();
  });

  it("getUrlQueryParams should return expected output", () => {
    const location = { search: "http://dummy.com/?page=1&name=testing%2Ctest" };
    expect(getUrlQueryParams(location)).toHaveProperty("page", "1");
    expect(getUrlQueryParams(location)).toHaveProperty("name", "testing,test");
  });
});
