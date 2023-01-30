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

export default trimGeoJson;
