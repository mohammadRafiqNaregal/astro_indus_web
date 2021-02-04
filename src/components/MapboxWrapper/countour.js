import React from "react"
import { StaticMap } from "react-map-gl"
import DeckGL from "@deck.gl/react"
import {
  ContourLayer
} from "@deck.gl/aggregation-layers"
// import { GeoJsonLayer } from "@deck.gl/layers"
import { AmbientLight, PointLight, LightingEffect } from "@deck.gl/core"

// const DATA_URL =
//   "https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/contour/covid-by-county.json" // eslint-disable-line
// const DATA_URL = "http://localhost:8082/lat-long" // eslint-disable-line
// const DATA_URL = "http://localhost:8082/pincode" // eslint-disable-line
const DATA_URL = "http://localhost:8082/grid10" // eslint-disable-line

const longitude = 77,
  latitude = 22

const INITIAL_VIEW_STATE = {
  longitude,
  latitude,
    pitch: 40.5,
    bearing: -27,
  zoom: 4.5,
//   minZoom: 5,
  //   maxZoom: 15,
}

// export const BANDS = [
//   { threshold: [1, 100], color: [255, 255, 178] },
//   { threshold: [100, 500], color: [254, 204, 92] },
//   { threshold: [500, 1000], color: [253, 141, 60] },
//   { threshold: [1000, 5000], color: [240, 59, 32] },
//   { threshold: [5000, 10000], color: [189, 0, 38] },
//   { threshold: [10000, 100000], color: [159, 0, 80] },
// ]

export const BANDS = [
  { threshold: [1, 1000], color: [255, 255, 178] },
  { threshold: [1000, 10000], color: [254, 204, 92] },
  { threshold: [10000, 100000], color: [253, 141, 60] },
  { threshold: [100000, 500000], color: [240, 59, 32] },
  { threshold: [5000000, 10000000], color: [189, 0, 38] },
  { threshold: [10000000, 60000000], color: [159, 0, 80] },
]

export const LINES = [
  { threshold: 1, color: [255, 255, 178], strokeWidth: 2 },
  { threshold: 10000, color: [254, 204, 92], strokeWidth: 2 },
  { threshold: 100000, color: [253, 141, 60], strokeWidth: 2 },
  { threshold: 500000, color: [240, 59, 32], strokeWidth: 2 },
  { threshold: 10000000, color: [189, 0, 38], strokeWidth: 2 },
  { threshold: 60000000, color: [159, 0, 80], strokeWidth: 2 },
]

const MS_PER_WEEK = 1000 * 60 * 60 * 24 * 7

export default function ContourComponent({
  data = DATA_URL,
  week = 35,
  contours = BANDS,
  cellSize = 6 * 1000,
  mapStyle = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
}) {
  const intensity = 20,
    threshold = 0.01,
    radiusPixels = 1,
    radius = 1100,
    upperPercentile = 100,
    coverage = 1

  const layers = [
    new ContourLayer({
      data,
      id: "contour-layer",
      //   getPosition: d => [d.longitude, d.latitude],
      getPosition: d => [d[1], d[0]],
      getWeight: d => 1 * 1e5,
      //   updateTriggers: {
      //     getWeight: week,
      //   },
      pickable: true,
      aggregation: "MAX",
      contours,
      cellSize,
    }),
  ]

  const getTooltipHeatmap = info => {
    // if (!info.object) {
    //   return null
    // }
    // // const date = new Date(Date.UTC(2020, 0, 20) + week * MS_PER_WEEK)
    // const { threshold } = info.object.contour
    // let str
    // if (threshold[1] === 1) {
    //   str = "<1 new case"
    // } else if (threshold[0] === 2000) {
    //   str = ">2,000 new cases"
    // } else {
    //   str = `${threshold[0]}-${threshold[1]} new cases`
    // }

    // return `\
    //     Week of ${date.toJSON().slice(0, 10)}
    //     ${str} per 100K residents`
  }
  //   const getTooltipHexagon = ({ object }) => {
  //     if (!object) {
  //       return null
  //     }
  //     const lat = object.position[1]
  //     const lng = object.position[0]
  //     const count = object.points.length

  //     return `\
  //         latitude: ${Number.isFinite(lat) ? lat.toFixed(6) : ""}
  //         longitude: ${Number.isFinite(lng) ? lng.toFixed(6) : ""}
  //         ${count} Transactions`
  //   }

  return (
    <DeckGL
      initialViewState={INITIAL_VIEW_STATE}
      controller={true}
      layers={layers}
    //   getTooltip={getTooltipHeatmap}
      style={{ mixBlendMode: "lighten" }}
    >
      <StaticMap reuseMaps mapStyle={mapStyle} preventStyleDiffing={true} />
    </DeckGL>
  )
}
