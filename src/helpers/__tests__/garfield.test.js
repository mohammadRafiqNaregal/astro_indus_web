import { sendCustomEvent } from "../garfield";

describe("DateUtils", () => {
  window.ga = jest.fn();

  it("should expose a function", () => {
    expect(sendCustomEvent).toBeDefined();
    sendCustomEvent();
  });
});
