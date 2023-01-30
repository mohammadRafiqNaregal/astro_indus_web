import { TextLayer } from "@deck.gl/layers";

const capitalize = s => {
  if (typeof s !== "string") return "";
  const str = s.toLowerCase().replace(/\b[a-z](?=[a-z]{2})/g, function (letter) {
    return letter.toUpperCase();
  });
  return str;
};

const textLayer = props => {
  const { id, data, textColor = [247, 248, 243], fontSize = 18, pixelOffset = [0, 0], getText } = props;
  return new TextLayer({
    id,
    data: data,
    pickable: true,
    extruded: true,
    getPosition: d => d.properties.centroid,
    getText: d => (typeof getText === "function" ? getText : `${capitalize(d.properties.name)}`),
    getSize: fontSize,
    getColor: textColor,
    fontFamily: '"UniNeue", -apple-system, Roboto, sans-serif, serif',
    getTextAnchor: "middle",
    getAlignmentBaseline: "top",
    getPixelOffset: pixelOffset,
  });
};
export { textLayer };
