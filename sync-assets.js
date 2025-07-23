require("dotenv").config({
  path: `.env.${process.env.BUILD_ENV}`,
});

const fs = require("fs");
const path = require("path");

const FormData = require("form-data");
const klaw = require("klaw");
const fetch = require("node-fetch");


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
    namespace: ,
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
      if (res.ok) {
        return res.json()
      } else {
        res.text().then(txt => { throw new Error(`${res.status}, ${txt}`) })
      }
    })
    .then(json => console.log(json))
    .catch(err => {
      console.error("File upload error: ", docstoreURL, filePath);
      console.log("err", err);
      process.exit(1);
    });
};

// TODO :: Run on preprod and check headers.
const getHeadersByType = (type, cacheAge) => {
  const commonHeaders = {
    "Cache-Control": `public, max-age=${cacheAge}`,
  };
  return commonHeaders;
};
