/* global document, google */
// import { GoogleMapsOverlay as DeckOverlay } from "@deck.gl/google-maps"
import { ScatterplotLayer } from "@deck.gl/layers"
import { scaleLog } from "d3-scale"
import GL from "@luma.gl/constants"

// Set your Google Maps API key here or via environment variable

// Map delta percentage points to color
const COLORS = {
  RED: [159, 0, 0],
  ORANGE: [255, 156, 0],
  BLUE: [0, 128, 255],
}
const getColor = percent => {

  if (percent > 5) {
    return COLORS.RED
  }
  if (percent > 1) {
    return COLORS.ORANGE
  }
  return COLORS.BLUE
}
// const MALE_COLOR = [0, 128, 255]
// const FEMALE_COLOR =
const total = 311496538;

const scatterplotLayerWrapper = ({ data, year = 2020 }) => {
  return new ScatterplotLayer({
    data,
    opacity: 0.7,
    // getPosition: d => [d.longitude, d.latitude],
    getPosition: d => {
    //   total += d[1];
    //   if (index > 100) {
    //       console.log("total", total);
    //   }
    //   index++;
      return [d[3], d[2]];
    },

    getRadius: d => {
      const transactionCount = d[1]
      //   console.log(transactionCount);
      return transactionCount ? Math.sqrt(transactionCount) / 4 : 0
    },

    getFillColor: d => {
      const transactionCount = d[1]
      const percent = (transactionCount / total) * 100
      return getColor(percent)
    },
    radiusUnits: "pixels",
    radiusScale: 0.02,
    radiusMinPixels: 2,

    pickable: true,
    autoHighlight: true,
    highlightColor: [255, 200, 0, 200],

    // updateTriggers: {
    //   getRadius: year,
    //   getFillColor: year,
    // },
    transitions: {
      getRadius: 1000,
      getFillColor: 1000,
    },

    // This is not a standard ScatterplotLayer prop
    // We attach it to the layer to access it in getTooltip
    year,
  })
}

export { scatterplotLayerWrapper }
