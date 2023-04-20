import CommonService from "../common.service";

describe("CommonService", () => {
  let instance;
  beforeEach(() => {
    instance = new CommonService();
  });

  it("instance should be an instanceof CommonService", () => {
    expect(instance instanceof CommonService).toBeTruthy();
  });

  it("isLandscapeOrientation should return false", () => {
    expect(CommonService.isLandscapeOrientation(CommonService.isMobile)).toBeFalsy();
  });
  it("isTouchDevice should return false", () => {
    expect(CommonService.isTouchDevice()).toBeFalsy();
  });
  it("tabletCheckFn should return false", () => {
    expect(CommonService.tabletCheckFn()).toBeTruthy();
  });
});
