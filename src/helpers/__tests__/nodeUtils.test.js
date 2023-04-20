import { formatBranch } from "../nodeUtils";

describe("formatBranch", () => {
  it("should expose a function", () => {
    expect(formatBranch).toBeDefined();
  });

  it("Should return bracnh", () => {
    expect(formatBranch("feat/test-new_1")).toBe("feat/test-new-1");
  });
});
