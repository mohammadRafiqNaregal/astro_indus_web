import { navigate } from "gatsby-link";

import CommonService from "./common.service";

class NavigationService {
  static encode = string => btoa(string);

  static createHash = (filters, encoded = false) => {
    const str = Object.keys(filters)
      .filter(key => filters[key] !== undefined && filters[key] !== null)
      .map(key => `${key}=${filters[key]}`)
      .join("&");

    return encoded ? NavigationService.encode(str) : str;
  };

  static redirectTo = (path = "/", filters, encode = false) => {
    if (!CommonService.isWindow) return;

    let queryString = filters && NavigationService.createHash(filters, encode);

    if (encode) {
      queryString = `filters=${queryString}`;
    }
    navigate(`${path}${queryString ? "?" + queryString : ""}`, {
      replace: false,
    });
  };
}
export default NavigationService;
