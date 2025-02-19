import { districtMapVersions } from "src/helpers/explore/constants";

function trimCoords(arr) {
  for (var i = 0; i < arr.length; i++)
    if (Array.isArray(arr[i])) trimCoords(arr[i]);
    else arr[i] = Math.round(arr[i] * 10000000) / 10000000;
  return arr;
}
function trimGeoJson(response) {
  var f = { ...response };
  for (let i in f.features) {
    f.features[i].geometry.coordinates = trimCoords(f.features[i].geometry.coordinates);
  }

  return f;
}

export const getDistrictMapVersion = (year, quarter) => {
  // Using Array.find() to find the first matching version
  const map = districtMapVersions.find(
    ({ startYear, startQuarter, endYear, endQuarter }) =>
      (year > startYear || (year === startYear && quarter >= startQuarter)) &&
      (!endYear || year < endYear || (year === endYear && quarter <= endQuarter))
  );

  // If a version is found, return the version name, otherwise return 'v1' (default version)
  return map ? map.version : "v1";
};

export default trimGeoJson;
