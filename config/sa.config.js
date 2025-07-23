require("dotenv").config({
  path: `.env.${process.env.BUILD_ENV}`,
});
const path = require("node:path");

const { formatBranch } = require("../src/helpers/nodeUtils");

const { resolve } = path;
const publicDir = "./public";
const saveFile = "__sa.json";
const {
  DOCSTORE_URL: docstoreURL,
  ACCESS_CONTROL_ALLOW_ORIGIN: accessControlOrigin,
  BUILD_ENV: buildEnv,
  CACHE_TTL,
  PATH_PREFIX: pathPrefix,
  CI_COMMIT_REF_NAME,
} = process.env;

const { OLYMPUS_URL, OLYMPUS_CLIENT_ID, OLYMPUS_CLIENT_SECRET_KEY } = process.env;

const cacheTTL = Number(CACHE_TTL);
const gitBranch = formatBranch(CI_COMMIT_REF_NAME);

const HOURLY_CACHED_FILES = ["page-data/explore/*/page-data.json"];
const YEARLY_CACHED_FILES = [
  "district_with_parent_geo_min",
  "geojson_states_min",
  "deckgl-bundle-",
  "pulse_header_logo",
];


if (!OLYMPUS_URL || !OLYMPUS_CLIENT_ID || !OLYMPUS_CLIENT_SECRET_KEY || !docstoreURL) {
  console.log("Critical Olympus parameters not found. Exiting.", OLYMPUS_CLIENT_ID, OLYMPUS_URL);
  process.exit(1);
}

const getHeaders = (filePath) => {
  const type = path.extname(filePath);
  const commonHeaders = {
    "Access-Control-Allow-Origin": accessControlOrigin,
    "X-Content-Type-Options": "nosniff",
  };
  if (filePath === saveFile) {
    return commonHeaders;
  }
  switch (type) {
    case ".js":
      return {
        ...commonHeaders,
        "Content-Type": "application/javascript",
      };
    case ".json":
      return {
        ...commonHeaders,
        "Cache-Control": "max-age=300", // TODO: serve gatsby related jsons from mesos
      };
    case ".woff2":
      return {
        ...commonHeaders,
        "Cache-Control": "max-age=31536000",
      };
    default:
      return commonHeaders;
  }
};

const cacheTTLController = (filePath) => {
  if (filePath === saveFile) return 0;
  if (HOURLY_CACHED_FILES.includes(filePath)) {
    return 3600;
  }
  if (YEARLY_CACHED_FILES.some(str => filePath.indexOf(str) > -1)) {
    return 31536000;
  }
  return cacheTTL;
};

/**
 * @type {import('@phonepe/sync-assets').ISyncAssetsConfig}
 */
const SyncAssetConfig = {
  olympusIMClientConfig: {
    url: new URL(OLYMPUS_URL).origin,
    clientId: OLYMPUS_CLIENT_ID,
    clientKey: OLYMPUS_CLIENT_SECRET_KEY,
  },
  docstoreConfig: {
    url: new URL(docstoreURL).origin,
    namespace: "pulsestatic",
    cdnCacheTTL: cacheTTLController,
    extInclude: [
      ".png",
      ".svg",
      ".jpg",
      ".jpeg",
      ".webp",
      ".json",
      ".gif",
      ".woff2",
      ".mp4",
      ".js",
      ".css",
      ".otf",
      ".xml",
      ".txt",
      ".csv",
      ".pdf",
    ],
    headers: getHeaders,
    extRefIDPrefix: "test-sa-0",  // TODO: update post basic testing
  },
  metricsConfig: {
    host: process.env.METRICS_INGESTION_HOST,
    path: "/ingestion/v3/telegraf/metrics/bulk",
  },
  uploadDir: publicDir,
  saveFile,
  loglevel: 'verbose',
};

module.exports = SyncAssetConfig;
