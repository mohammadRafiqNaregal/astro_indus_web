require("dotenv").config({
  path: `.env.${process.env.BUILD_ENV}`,
});

const fs = require("fs");
const path = require("path");

const FormData = require("form-data");
const klaw = require("klaw");
const fetch = require("node-fetch");

const { formatBranch } = require("./src/helpers/nodeUtils");

const range = n => new Array(n).fill(0).map((_, i) => i);

const uploadQueue = [];
const HOURLY_CACHED_FILES = ["page-data/explore/*/page-data.json"];
const YEARLY_CACHED_FILES = [
  "district_with_parent_geo_min",
  "geojson_states_min",
  "deckgl-bundle-",
  "pulse_header_logo",
];

const { resolve, relative } = path;
const publicDir = resolve("./public");

const {
  GANDALF_URL: gandalfURL,
  GANDALF_USERNAME: gandalfUsername,
  GANDALF_PASSWORD: gandalfPassword,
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

if (!gandalfUsername || !gandalfPassword || !docstoreURL || !gandalfURL) {
  console.log("Critical parameters not found. Exiting.");
  process.exit(1);
}

if (!OLYMPUS_URL || !OLYMPUS_CLIENT_ID || !OLYMPUS_CLIENT_SECRET_KEY) {
  console.log("Critical Olympus parameters not found. Exiting.");
  process.exit(1);
}

const createSafeFileId = key => {
  if (path.sep === "\\") {
    return key.replace(/\\/g, "/");
  }
  return key;
};

const loginGandalf = async () => {
  const loginBody = {
    type: "PASSWORD",
    username: gandalfUsername,
    password: gandalfPassword,
    ttlInfo: {
      ttlSeconds: 500,
      jwtTtlSeconds: 500,
    },
  };
  const postHeaders = {
    "Content-Type": "application/json",
    "NAMESPACE": "docstore",
  };
  let authResp = await fetch(gandalfURL, {
    method: "POST",
    body: JSON.stringify(loginBody),
    headers: postHeaders,
  });
  let { token } = await authResp.json();
  return { token: `Bearer ${token}` };
};

const loginOlympus = async () => {
  const authResp = await fetch(OLYMPUS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: `grant_type=client_credentials&client_id=${OLYMPUS_CLIENT_ID}&client_secret=${OLYMPUS_CLIENT_SECRET_KEY}`,
  });

  if (!authResp.ok) {
    console.error("Failed to fetch olumpus token", authResp.status);
  } else {
    console.log("LOGGED IN USING OLYMPUS");
  }
  const { access_token } = await authResp.json();
  return { token: `O-Bearer ${access_token}` };
};

const uploadFile = async (filePath, bearerToken) => {
  const readStream = fs.createReadStream(resolve(publicDir, filePath));
  const postHeaders = {
    Authorization: bearerToken,
  };
  const postBody = new FormData();
  postBody.append("file", readStream);
  let cacheAge = cacheTTL;
  let customHeaders = getHeadersByType(path.extname(filePath), cacheAge);
  if (HOURLY_CACHED_FILES.includes(filePath)) {
    console.log(filePath, " is HOURLY_CACHED_FILE");
    cacheAge = 3600;
    customHeaders["Cache-Control"] = "max-age=" + cacheAge;
  }
  if (YEARLY_CACHED_FILES.some(str => filePath.indexOf(str) > -1)) {
    console.log(filePath, " is YEARLY_CACHED_FILE");
    cacheAge = 31536000;
    customHeaders["Cache-Control"] = "max-age=" + cacheAge;
  }
  const fileUploadRequest = {
    namespace: "pulsestatic",
    fileUploadContext: {
      type: "PUBLIC",
      publicFileMetaData: {
        publicFileType: "CDN",
        cacheTTL: cacheAge,
      },
    },
    docCreationTime: Date.now(),
    encrypt: false,
    externalContext: {
      externalRefId:
        buildEnv === "production"
          ? `${process.env.CI_PIPELINE_IID}/pulse/${filePath}`
          : `${gitBranch}/${buildEnv}${pathPrefix || ""}/${filePath}`,
      externalType: "SINGLE",
    },
    customRespHeaders: customHeaders,
  };

  postBody.append("fileUploadRequest", JSON.stringify(fileUploadRequest));
  const options = {
    method: "POST",
    body: postBody,
    headers: postHeaders,
  };
  return fetch(docstoreURL, options)
    .then(res => {
      if(res.ok){
        return res.json()
      } else {
        res.text().then(txt => {throw new Error(`${res.status}, ${txt}`)})
      }
    })
    .then(json => console.log(json))
    .catch(err => {
      console.error("File upload error: ", docstoreURL, filePath);
      console.log("err", err);
      process.exit(1);
    });
};

const onFileRead = item => {
  if (!item.stats.isFile()) {
    return;
  }
  const fileExtension = path.extname(item.path);
  const extensionsToUpload = [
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
    ".map",
    ".csv",
    ".pdf",
  ];
  if (extensionsToUpload.indexOf(fileExtension) === -1) {
    return;
  }
  const key = createSafeFileId(relative(publicDir, item.path));
  uploadQueue.push(key);
};

const serializePromises = immediate => {
  let last = Promise.resolve();
  return function (...a) {
    last = last.catch(() => {}).then(() => immediate(...a));
    return last;
  };
};

const limitConcurrency = (immediate, maxConcurrent) => {
  const workers = range(maxConcurrent);
  const findWorker = serializePromises(() => Promise.race(workers));
  return function (...a) {
    return findWorker().then(i => {
      const promise = immediate(...a);
      workers[i] = promise.then(
        () => i,
        () => i
      );
      return promise;
    });
  };
};

// TODO :: Run on preprod and check headers.
const getHeadersByType = (type, cacheAge) => {
  const commonHeaders = {
    "Access-Control-Allow-Origin": accessControlOrigin,
    "Cache-Control": `public, max-age=${cacheAge}`,
    "X-Content-Type-Options": "nosniff",
  };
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
  }
  return commonHeaders;
};

const uploadFilesBatched = limitConcurrency(uploadFile, 20);

const syncAssets = async () => {
  const loginClient = loginOlympus;
  const authResp = await loginClient();
  const bearerToken = authResp.token;

  if (!bearerToken) {
    console.log("No bearer token found. Exiting.");
    process.exit(1);
    return;
  }
  klaw(publicDir)
    .on("data", onFileRead)
    .on("end", () => {
      uploadQueue.map(path => {
        console.log("Uploading: ", resolve(publicDir, path));
        uploadFilesBatched(path, bearerToken);
      });
    });
};

syncAssets();
