import speakHelper from "../speak";

describe("speakHelper", () => {
  it("should expose a function", () => {
    expect(speakHelper).toBeDefined();
    window.speechSynthesis = {
      getVoices: jest.fn(() => [{ lang: "hi-IN" }]),
      cancel: jest.fn(),
      speak: jest.fn(),
    };
    window.SpeechSynthesisUtterance = jest.fn();
    speakHelper("test");
  });
});
