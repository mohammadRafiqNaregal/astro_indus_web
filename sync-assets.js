const fs = require("fs");
const path = require("path");
const klaw = require("klaw");
const resolve = path.resolve;
const relative = path.relative;
const publicDir = resolve("./public");
const fetch = require("node-fetch");
const uploadQueue = [];
const FormData = require("form-data");
const range = require("lodash.range");
// ENV vars
const gandalfUsername = process.env.GANDALF_USERNAME;
const gandalfPassword = process.env.GANDALF_PASSWORD;
const docstoreURL = process.env.DOCSTORE_URL;
const gandalfURL = process.env.GANDALF_URL;

if (!gandalfUsername || !gandalfPassword || !docstoreURL || !gandalfURL) {
    console.log("Critical parameters not found. Exiting.");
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
        NAMESPACE: "docstore",
    };
    let authResp = await fetch(gandalfURL, {
        method: "POST",
        body: JSON.stringify(loginBody),
        headers: postHeaders,
    });
    let authJson = await authResp.json();
    return authJson;
};

const uploadFile = async (filePath, bearerToken) => {
    const readStream = fs.createReadStream(resolve(publicDir, filePath));
    const postHeaders = { Authorization: `Bearer ${bearerToken}` };
    const postBody = new FormData();
    postBody.append("file", readStream);
    const customHeaders = getHeadersByType(path.extname(filePath));
    const fileUploadRequest = {
        namespace: "webstatic",
        fileUploadContext: {
            type: "PUBLIC",
            publicFileMetaData: {
                publicFileType: "CDN",
                cacheTTL: 3600,
            },
        },
        docCreationTime: Date.now(),
        encrypt: false,
        externalContext: {
            externalRefId: filePath,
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
        .then(res => res.json())
        .then(json => console.log(json));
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
        ".json",
        ".gif",
        ".mp4",
        ".js",
        ".css",
        ".otf",
        ".xml",
        ".txt",
        ".map",
    ];
    if (extensionsToUpload.indexOf(fileExtension) === -1) {
        return;
    }
    const key = createSafeFileId(relative(publicDir, item.path));
    uploadQueue.push(key);
};

const serializePromises = immediate => {
    let last = Promise.resolve();
    return function(...a) {
        last = last.catch(() => {}).then(() => immediate(...a));
        return last;
    };
};

const limitConcurrency = (immediate, maxConcurrent) => {
    const workers = range(maxConcurrent);
    const findWorker = serializePromises(() => Promise.race(workers));
    return function(...a) {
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

const getHeadersByType = type => {
    const commonHeaders = {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "max-age=3600",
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
                "Cache-Control": "max-age=300",
            };
    }
    return commonHeaders;
};

uploadFilesBatched = limitConcurrency(uploadFile, 20);

const syncAssets = async () => {
    const gandalfResp = await loginGandalf();
    const bearerToken = gandalfResp.token;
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
