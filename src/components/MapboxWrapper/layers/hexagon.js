import { HexagonLayer } from "@deck.gl/aggregation-layers";

import HttpService from "helpers/http.service";

const material = {
  ambient: 0.64,
  diffuse: 0.6,
  shininess: 320,
  specularColor: [51, 51, 51],
};

export const colorRangeDefault = [
  [209, 127, 225], // RED
  [172, 147, 201], // ORANGE
  [5, 195, 222],
  [161, 243, 255],
  [40, 184, 113], // GREEN
  [250, 222, 110],
  [247, 164, 106],
  [214, 103, 94],
];

const percentileToColor = {
  99.5: 100,
  98: 95,
  95: 90,
  90: 80,
  80: 70,
  60: 60,
  50: 50,
  40: 40,
  30: 30,
  20: 20,
  10: 10,
};

let columnsMap, percentiles;

let oldUrl = "";
const generatePromise = url => {
  if (oldUrl === url) {
    return;
  }
  return new Promise(resolve => {
    HttpService.get(url)
      .then(response => resolve(response))
      .catch(() => {
        resolve(null);
      });
  });
};

const Hexagon = props => {
  let {
    data: dataUrl,
    colorRange = colorRangeDefault,
    coverage = 0.9,
    opacity = 0.5,
    radius = 7500,
    intensity = 3500,
    extruded = true,
    processedMapData,
  } = props;

  let data = generatePromise(dataUrl);

  return new HexagonLayer({
    data,
    dataTransform: response => {
      if (!response?.data) return [];

      const processedData = processedMapData(response.data);

      columnsMap = processedData?.data?.columnsMap;
      percentiles = processedData?.meta?.percentiles;

      return processedData?.data?.data || [];
    },
    colorRange,
    coverage,
    opacity,
    useDevicePixels: false,
    radius,

    elevationRange: [0, 100],
    elevationScale: intensity,
    extruded,

    getPosition: d => {
      if (d[columnsMap.lat] >= -180 && d[columnsMap.lat] <= 180) {
        return [d[columnsMap.lng], d[columnsMap.lat]];
      }
    },
    getElevationValue: d => {
      let max = 0;
      d.forEach(el => {
        if (max < el[columnsMap.metric]) max = el[columnsMap.metric];
      });
      return Math.sqrt(max);
    },
    getColorValue: d => {
      let max = 0;

      d.forEach(el => {
        if (max < el[columnsMap.metric]) max = el[columnsMap.metric];
      });

      for (let item of percentiles) {
        if (max >= item.value) {
          const t = percentileToColor[parseFloat(item.percentile)];
          return t;
        }
      }
      return 0;
    },
    pickable: false,
    material,

    transitions: {
      getElevationValue: 1000,
    },
  });
};

export { Hexagon };
