import { GeoJsonLayer } from "@deck.gl/layers";

const GeoJson = props => {
  const {
    id,
    data,

    opacity = 1,
    parameters,
    onClick,
    regionName,
    highlightColor,
    lineColor = [255, 255, 255, 255],
    lineWidth = 2000,
    setCentroid,
    pickable = true,
    autoHighlight = true,
  } = props;

  const handleClick = e => {
    typeof onClick === "function" && onClick(e);
  };

  return new GeoJsonLayer({
    id: `${id}-${Date.now()}`,
    data,
    dataTransform: data => {
      const response = data.data || data;

      if (regionName) {
        const found = response?.features?.find(feature => feature?.properties?.name === regionName);
        if (found) {
          const [lng, lat] = found?.properties?.centroid || [];
          if (typeof setCentroid === "function") {
            setCentroid({ lng, lat });
          }
        }
      }
      return response;
    },
    pickable,
    autoHighlight,
    getFillColor: [57, 34, 84, 255],

    highlightColor: highlightColor || [233, 214, 255, 255 * opacity],

    wireframe: !!regionName,

    opacity,

    parameters,
    updateTriggers: {
      getFillColor: [regionName],
    },

    getLineColor: () => lineColor,
    getLineWidth: lineWidth,

    onClick: handleClick,
  });
};
export { GeoJson };
