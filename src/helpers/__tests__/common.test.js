import { localeString } from "../common";

describe("Locale string", () => {
  test("Should return number with 2 decimals", () => {
    expect(localeString(234.346)).toBe("234.35");
  });
  test("Should return same number for int", () => {
    expect(localeString(234)).toBe("234");
  });
});
