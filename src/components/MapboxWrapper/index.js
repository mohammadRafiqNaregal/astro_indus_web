// =====================

import React from "react";
import { StaticMap } from "react-map-gl";
import DeckGL from "@deck.gl/react";
import geojsonData from "./states_india.json";
import styles from "./index.module.scss";

import {
    ContourLayer,
    HeatmapLayer,
    HexagonLayer,
    ScreenGridLayer,
} from "@deck.gl/aggregation-layers";
import { GeoJsonLayer, ScatterplotLayer } from "@deck.gl/layers";
import { AmbientLight, PointLight, LightingEffect } from "@deck.gl/core";
import { scatterplotLayerWrapper } from "./ScatterplotLayer";

import { WebMercatorViewport } from "@deck.gl/core";

const ambientLight = new AmbientLight({
    color: [255, 255, 255],
    intensity: 1.0,
});

const pointLight1 = new PointLight({
    color: [255, 255, 255],
    intensity: 0.8,
    position: [-0.144528, 49.739968, 80000],
});

const pointLight2 = new PointLight({
    color: [255, 255, 255],
    intensity: 0.8,
    position: [-3.807751, 54.104682, 8000],
});

const lightingEffect = new LightingEffect({
    ambientLight,
    pointLight1,
    pointLight2,
});

const material = {
    ambient: 0.64,
    diffuse: 0.6,
    shininess: 320,
    specularColor: [51, 51, 51],
};
// export const colorRange = [
//   [1, 152, 189],
//   [73, 227, 206],
//   [216, 254, 181],
//   [254, 237, 177],
//   [254, 173, 84],
//   [209, 55, 78],
// ]

//Threshold colors
// export const colorRange = [
//     [5, 195, 222],
//     [73, 227, 206],
//     [216, 254, 181],
//     [254, 237, 177],
//     [254, 173, 84],
//     [209, 55, 78],
// ];

const colors = {
    DARKPURPLE: [129, 101, 161, 150],
    PURPLE: [57, 34, 84],
    DARKBLUE: [35, 145, 161, 85],
    RED: [214, 103, 94],
    BLUE: [161, 243, 255],
    LIGHTBLUE: [5, 195, 222],
    // YELLOW: [250, 222, 110, 85],
    YELLOW: [250, 222, 110],
    WHITE: [255, 255, 255],
    ORANGE: [247, 164, 106],
};
// colors.PURPLE,
export const colorRange = [
    // colors.DARKPURPLE,
    // colors.PURPLE,
    colors.DARKBLUE,
    colors.BLUE,
    colors.LIGHTBLUE,
    colors.YELLOW,
    colors.ORANGE,
    colors.RED,
];

const longitude = 82,
    latitude = 21;

const INITIAL_VIEW_STATE = {
    longitude,
    latitude,
    pitch: 40.5,
    // bearing: -27,
    bearing: 35.25,
    zoom: 4.7,
      minZoom: 5,
      maxZoom: 7,
};

export const BANDS = [
    { threshold: [0.1, 1], color: [255, 255, 178] },
    { threshold: [1, 10], color: [254, 204, 92] },
    { threshold: [10, 100], color: [253, 141, 60] },
    { threshold: [100, 500], color: [240, 59, 32] },
    { threshold: [500, 2000], color: [189, 0, 38] },
    { threshold: [2000, 5000], color: [159, 0, 80] },
];

export const LINES = [
    { threshold: 1, color: [255, 255, 178], strokeWidth: 2 },
    { threshold: 10, color: [254, 204, 92], strokeWidth: 2 },
    { threshold: 100, color: [253, 141, 60], strokeWidth: 2 },
    { threshold: 500, color: [240, 59, 32], strokeWidth: 2 },
    { threshold: 2000, color: [189, 0, 38], strokeWidth: 2 },
    { threshold: 5000, color: [159, 0, 80], strokeWidth: 2 },
];

// export const BANDS = [
//   { threshold: [1, 1000], color: [255, 255, 178] },
//   { threshold: [1000, 2000], color: [254, 204, 92] },
//   { threshold: [2000, 10000], color: [253, 141, 60] },
//   { threshold: [10000, 50000], color: [240, 59, 32] },
//   { threshold: [50000, 100000], color: [189, 0, 38] },
//   { threshold: [100000, 6000000], color: [159, 0, 80] },
// ]

// export const LINES = [
//   { threshold: 1000, color: [255, 255, 178], strokeWidth: 2 },
//   { threshold: 2000, color: [254, 204, 92], strokeWidth: 2 },
//   { threshold: 10000, color: [253, 141, 60], strokeWidth: 2 },
//   { threshold: 50000, color: [240, 59, 32], strokeWidth: 2 },
//   { threshold: 100000, color: [189, 0, 38], strokeWidth: 2 },
//   { threshold: 6000000, color: [159, 0, 80], strokeWidth: 2 },
// ]

const MS_PER_WEEK = 1000 * 60 * 60 * 24 * 7;

export default function MapComponent({
    data,
    percentiles,
    week = 35,
    contours = BANDS,
    cellSize = 60000,
    // mapStyle = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
}) {
    console.log("MapComponent:: data", percentiles, data);
    const [radiusPixel, setRadiusPixel] = React.useState(5000);
    const [intensityNew, setIntensityNew] = React.useState(10000);
    const [viewStateNew, setViewStateNew] = React.useState("");
    const [colorRangeArray, setColorRangeArray] = React.useState(colorRange);

    const intensity = 20,
        // threshold = 0.005,
        threshold = 1005,
        radiusPixels = 10,
        //Below 3 are used for HexagonLayer
        radius = 4000,
        upperPercentile = 100,
        coverage = 0.1;

    const layers = [
        new GeoJsonLayer({
            data: geojsonData,
            pickable: true,
            autoHighlight: true,
            // highlightColor: [33, 13, 56],
            highlightColor: [255, 255, 255],
            filled: true,
            wireframe: true,
            extruded: false,
            opacity: 1,

            // getFillColor: ({ object }) => {
            //     return [33, 13, 56, 255];
            // },

            // getRadius: 100,

            // stroked: true,
            // strokeWidth: 2,
            // lineWidthScale: 10,

            // onHover: updateTooltip

            // getLineWidth: f => 2,
            // getElevation: f => 10,
            // getLineColor: [255, 255, 255],
            // onClick: e => console.log("clicked", e) || true
        }),

        // new ScreenGridLayer({
        //     id: "screenGrid",
        //     data,
        //     opacity: 0.8,
        //     getPosition: d => [d.lng, d.lat],
        //     // getPosition: d => [d[3], d[2]],
        //     getWeight: d => d.no_of_transactions || 0,
        //     colorDomain: [0, 10, 20, 40, 60, 100],
        //     cellSizePixels: radiusPixel,
        //     colorRange,
        //     gpuAggregation: true,
        //     aggregation: "MEAN",
        // }),

        // new HeatmapLayer({
        //     data,
        //     id: "heatmp-layer",
        //     pickable: false,
        //     colorRange: [
        //         // colors.YELLOW,
        //         // colors.LIGHTBLUE,
        //         // colors.BLUE,
        //         // colors.DARKBLUE,
        //         // colors.ORANGE,
        //         // colors.RED,
        //         [0xed, 0xf8, 0xfb],
        //         [0xbf, 0xd3, 0xe6],
        //         [0x9e, 0xbc, 0xda],
        //             [0x8c, 0x96, 0xc6],
        //             [0x88, 0x56, 0xa8],
        //         [129, 15, 124]
        //     ],
        //     opacity: 0.5,
        //     // getPosition: d => [d[3], d[2]],
        //     getPosition: d => [d.lng, d.lat],
        //     getWeight: d => d.percentile || 0,
        //     // getTooltip: d => JSON.stringify(d),
        //     radiusPixels: radiusPixel || 4,
        //     intensity: intensityNew || 10,
        //     aggregation: 'SUM',
        //     // threshold: 0,
        //     // colorDomain: [40, 50, 60, 70, 80, 90]
        //     colorDomain: [10, 20, 30, 40, 50, 60]
        //     // colorDomain: [10, 80]
        //     // colorDomain: [0, 0.1, 0.2, 0.3, 0.00247166883545479, 1]
        //     // colorDomain: [
        //     //     0,
        //     //     percentiles["10"],
        //     //     percentiles["30"],
        //     //     percentiles["40"],
        //     //     percentiles["50"],
        //     //     percentiles["60"],
        //     //     percentiles["60"],
        //     // ],
        //     // colorDomain: [
        //     //     [0, percentiles["10"]],
        //     //     [percentiles["10"], percentiles["20"]],
        //     //     [percentiles["30"], percentiles["40"]],
        //     //     [percentiles["40"], percentiles["50"]],
        //     //     [percentiles["50"], percentiles["60"]],
        //     //     [percentiles["60"], percentiles["70"]],
        //     //     [percentiles["60"], percentiles["90"]],
        //     // ]
        //     // colorDomain: [0.7, 0.75, 0.8, 0.85, 0.9, 0.95]
        //     // colorDomain: [0.7, 0.75, 0.8, 0.85, 0.9, 0.95]
        //   }),

        new HexagonLayer({
            id: "HexagonLayer",
            data,
            colorRange: colorRangeArray,
            // colorRange: [
            //     [0xed, 0xf8, 0xfb],
            //     [0xbf, 0xd3, 0xe6],
            //     [0x9e, 0xbc, 0xda],
            //     [0x8c, 0x96, 0xc6],
            //     [0x88, 0x56, 0xa8],
            //     [129, 15, 124],
            // ],
            coverage: 0.9,
            // colorDomain: [10, 20, 30, 40, 50, 60, 70],
            radius: radiusPixel,
            //   upperPercentile: 100,
            //   lowerPercentile: 20,
            elevationUpperPercentile: 100,
            elevationLowerPercentile: 0,
            // elevationRange: [0, 17274835],
            elevationRange: [0, 100],
            elevationScale: intensityNew,
            extruded: true,
            getPosition: d => [d.lng, d.lat],
            getElevationValue: (d, info) => {
                let t = 0;
                d.forEach(el => {
                    t += el.no_of_transactions;
                });
                return t;
            },
            // getElevationWeight: d => d.no_of_transactions,
            getElevationWeight: d => d.percentile,
            // getColorValue: (d, info) => {
            //     let t = 0;
            //     d.forEach(el => {
            //         t += el.no_of_transactions;
            //     });
            //     return t;
            // },
            getColorValue: (d, info) => {
                let t = 0;
                d.reduce((t, el) => {
                    t += el.no_of_transactions;
                });
                return t;
            },
            //   getColorWeight: point => 1,
            //   colorAggregation: 'SUM',
            pickable: true,
            material,
            gpuAggregation: true,
            //   transitions: {
            //       elevationScale: 100,
            //   },
            //   onClick: e => console.log("onClick", e) || true,
            //   onHover: ({ object, x, y }) => console.log("onHover", object, x, y) || true,
        }),

        // new ContourLayer({
        //   data,
        //   id: "contour-layer",
        //   //   getPosition: d => [d.longitude, d.latitude],
        //   getPosition: d => [d[1], d[0]],
        //   getWeight: d => 1,
        // //   getPosition: d => [d[2], d[1]],
        // //   getWeight: d => 1e5,
        //   //   updateTriggers: {
        //   //     getWeight: week,
        //   //   },
        //   pickable: true,
        // //   aggregation: "MAX",
        //   aggregation: "SUM",
        //   contours,
        //   cellSize: 25000,
        // }),

        // scatterplotLayerWrapper({ data }),
    ];

    // console.log(scatterplotLayerWrapper({ data }));

    const getTooltipHeatmap = info => {
        const { object } = info;
        if (!object) {
            return null;
        }
        return (
            "Transaction Count \n" +
            object.elevationValue.toLocaleString("en-IN")
        );
        // return JSON.stringify(info.object, null, "  ");

        const date = new Date(Date.UTC(2020, 0, 20) + week * MS_PER_WEEK);
        const { threshold } = info.object.contour;
        let str;
        if (threshold[1] === 1) {
            str = "<1 new case";
        } else if (threshold[0] === 2000) {
            str = ">2,000 new cases";
        } else {
            str = `${threshold[0]}-${threshold[1]} new cases`;
        }

        return `\
        Week of ${date.toJSON().slice(0, 10)}
        ${str} per 100K residents`;
    };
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

    const updateRadius = e => {
        const value = e.target.value;
        setRadiusPixel(parseFloat(value));
    };
    const updateIntensityNew = e => {
        const value = e.target.value;
        setIntensityNew(parseFloat(value));
    };

    const updateColorRangeArray = e => {
        const { value } = e.target;
        const index = parseInt(e.target.getAttribute("dataIndex"));
        let newColors = [...colorRangeArray];
        newColors[index] = value
            .split(",")
            .map(num => (parseInt(num) && parseInt(num)) || "");
        console.log(newColors[index], colorRangeArray);
        setColorRangeArray(newColors);
    };

    return (
        <>
            <div
                style={{ position: "fixed", bottom: 0, left: 0, zIndex: 99999 }}
            ></div>
            <div className={styles["leftPane"]}>
                <label htmlFor="txtRadius">
                    Radius
                    <input
                        id="txtRadius"
                        type="number"
                        onChange={updateRadius}
                        value={radiusPixel}
                    />
                </label>

                <label htmlFor="txtIntensity">
                    Intensity
                    <input
                        id="txtIntensity"
                        type="number"
                        onChange={updateIntensityNew}
                        value={intensityNew}
                    />
                </label>
                <span>Color range</span>
                {colorRangeArray.map((el, index) => {
                    return (
                        <label htmlFor={`txtIntensity-${index}`}>
                            <input
                                id={`txtIntensity-${index}`}
                                type="text"
                                dataIndex={index}
                                onChange={updateColorRangeArray}
                                value={el.join(",")}
                            />
                            <span> R,G,B,A </span>
                        </label>
                    );
                })}
                <pre>{viewStateNew}</pre>
            </div>
            <DeckGL
                initialViewState={INITIAL_VIEW_STATE}
                controller={true}
                layers={layers}
                onViewStateChange={({ viewState }) => {
                    setViewStateNew(JSON.stringify(viewState, null, "  "));
                    // const viewport = new WebMercatorViewport(viewState);

                    // const nw = viewport.unproject([0, 0]);
                    // const se = viewport.unproject([
                    //     viewport.width,
                    //     viewport.height,
                    // ]);

                    // do what you need to do
                }}
                // getTooltip={getTooltipHeatmap}
                // tooltip={{
                //     html: "<b>Elevation Value:</b> {elevationValue}",
                //     style: {
                //         backgroundColor: "steelblue",
                //         color: "white",
                //     },
                // }}
                // getTooltip= {f => {
                //   return null;
                // }}
                style={{
                    mixBlendMode: "lighten",
                    height: document.defaultView.innerHeight - 72 + "px",
                    width: "100%",
                    position: "relative",
                    // border: "1px solid white",
                }}
            >
                {/* <StaticMap
                reuseMaps
                mapStyle={mapStyle}
                preventStyleDiffing={true} */}
                />
            </DeckGL>
        </>
    );
}
