import { DateUtils } from "../date-now.service";

describe("DateUtils", () => {
  let instance;

  beforeEach(() => {
    instance = new DateUtils();
  });

  it("instance should be an instanceof DateUtils", () => {
    expect(instance instanceof DateUtils).toBeTruthy();
    DateUtils.setTimeDiff(4545456564);
    DateUtils.setTimeDiff();
  });
});
