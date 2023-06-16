import {
  localeString,
  abbreviateNumber,
  getPercentage,
  abbreviateNumberWithoutSpace,
  isEmpty,
  generateUUID,
} from "../common";

describe("localeString", () => {
  it("should expose a function", () => {
    expect(localeString).toBeDefined();
  });

  it("Should return number with 2 decimals", () => {
    expect(localeString(234.346)).toBe("234.35");
  });
  it("Should return same number for int", () => {
    expect(localeString(234)).toBe("234");
  });
});

describe("abbreviateNumber", () => {
  it("should expose a function", () => {
    expect(abbreviateNumber).toBeDefined();
  });

  it("abbreviateNumber should return expected output", () => {
    expect(abbreviateNumber(20 * 10e6)).toBe("20 Cr");
  });
});
describe("getPercentage", () => {
  it("should expose a function", () => {
    expect(getPercentage).toBeDefined();
  });

  it("getPercentage should return expected output", () => {
    expect(getPercentage(25, 100)).toBe(25);
  });
});

describe("abbreviateNumberWithoutSpace", () => {
  it("should expose a function", () => {
    expect(abbreviateNumberWithoutSpace).toBeDefined();
  });

  it("abbreviateNumberWithoutSpace should return expected output", () => {
    expect(abbreviateNumberWithoutSpace(20 * 10e6)).toBe("20Cr");
  });
});
describe("isEmpty", () => {
  it("should expose a function", () => {
    expect(isEmpty).toBeDefined();
  });

  it("isEmpty should return expected output", () => {
    expect(isEmpty(0)).toBeFalsy();
    expect(isEmpty()).toBeTruthy();
  });
});
describe("generateUUID", () => {
  it("should expose a function", () => {
    expect(generateUUID).toBeDefined();
  });

  it("generateUUID should return expected output", () => {
    expect(generateUUID()).toBeTruthy();
  });
});
