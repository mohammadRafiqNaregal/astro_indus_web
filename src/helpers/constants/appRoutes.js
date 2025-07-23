const appRoutes = {
  HOME: "/",
  REPORTS: "/reports/",
  DATA_APIS: "/data-api/",
  EXPLORE_BASE: `/explore/`,
  // manually needs to be chanegd :bummer
  EXPLORE_FULL: `/explore/transaction/2017/4/`,
  EXPLORE_TRANSACTION_BASE: `/explore/transaction/`,
  EXPLORE_INSURANCE_BASE: `/explore/insurance/`,
  EXPLORE_INSURANCE_FULL: `/explore/user/2017/4/`,
  FUN_FACTS: "/fun-facts/",
  ARTICLES: "/articles/",
  CONVERSATIONS: "/conversations/",
  METRIC_DEFINITIONS: "/metric-definitions/",
  ABOUT_US: "/about-us/",
  FEEDBACK: "/feedback/",
  TNC: "/terms-and-conditions/",
  PRIVACY_POLICY: "/privacy-policy/",
  PHONEPE_COM: "https://www.phonepe.com",
  GITHUB: "https://github.com/PhonePe/pulse#readme",
  PAGE_NOT_FOUND: "/404/",
};

export const getPageID = path => {
  // dynamic pages
  if (/^\/articles\/.+/.test(path)) {
    // article specific page
    const slug = path.match(/^\/articles\/([^/]+)/);
    if (slug && slug[1]) {
      return `ARTICLES/${slug[1]}`;
    }
    return `ARTICLES/ERR/${path}`;
  }

  if (/^\/?$/.test(path)) {
    // since this is not mutually exclusive path,
    // may cause bugs, so outside mapping
    return "HOME";
  }

  const mapping = {
    "/reports": "REPORTS",
    "/data-api": "DATA_APIS",
    "/explore": "EXPLORE",
    "/fun-facts": "FUN_FACTS",
    "/articles": "ARTICLES",
    "/conversations": "CONVERSATIONS",
    "/metric-definitions": "METRIC_DEFINITIONS",
    "/about-us": "ABOUT_US",
    "/feedback": "FEEDBACK",
    "/terms-and-conditions": "TNC",
    "/privacy-policy": "PRIVACY_POLICY",
    "/404": "PAGE_NOT_FOUND",
  };

  const pathKeys = Object.keys(mapping);

  for (const pathKey of pathKeys) {
    if (new RegExp(`^${pathKey}`).test(path)) {
      return mapping[pathKey];
    }
  }

  return `UNKNOWN-${path}`;
};

export default appRoutes;
