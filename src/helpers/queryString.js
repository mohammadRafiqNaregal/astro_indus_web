function getUrlParams(locationUrl) {
    let result = {};
    let params = (locationUrl.search.split("?")[1] || "").split("&");
    for (let param in params) {
        if (params.hasOwnProperty(param)) {
            var paramParts = params[param].split("=");
            result[paramParts[0]] = decodeURIComponent(paramParts[1] || "");
        }
    }
    return result;
}

export default getUrlParams;
