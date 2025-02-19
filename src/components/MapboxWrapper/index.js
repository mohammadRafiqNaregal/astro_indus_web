import React, { memo, useCallback, useEffect, useRef, useState } from "react";

import { FlyToInterpolator, WebMercatorViewport } from "@deck.gl/core";
import DeckGL from "@deck.gl/react";
import PropTypes from "prop-types";

import CommonService from "helpers/common.service";
import { exploreConstants } from "helpers/explore/constants";

import BottomLeftActionBar from "./components/bottomLeftActionBar";
import Summary from "./components/hover-summary";
import { getDistrictMapVersion } from "./helper";
import { GeoJson } from "./layers/geojson";
import { Hexagon } from "./layers/hexagon";
import { textLayer } from "./layers/text";

import "./index.css";

const getZoom = ({ state } = {}) => {
  const isMobile = CommonService.isMobile;
  if (state) {
    return isMobile ? 4.8 : 5.7;
  }

  return isMobile ? 2.9 : 4.6;
};

const deckStyles = {
  mixBlendMode: "lighten",
  height: "100%",
  width: "100%",
  position: "relative",
};

const longitude = CommonService.isMobile ? 80 : 78,
  latitude = CommonService.isMobile ? 23 : 19,
  INITIAL_VIEW_STATE = {
    longitude,
    latitude,
    pitch: CommonService.isMobile ? 40.5 : 40.5,
    bearing: CommonService.isMobile ? 15.25 : 30.25,
    zoom: getZoom(),
    minZoom: CommonService.isMobile ? 2 : 4.5,
    maxZoom: 7,
    transitionInterpolator:
      CommonService.isWindow &&
      new FlyToInterpolator({
        speed: 12,
        curve: 2.814,
      }),
  };

const zoomIncrementBy = 0.5;

const centeringTransitionDuration = 600;

const MapComponent = memo(props => {
  const hexagon = useRef(undefined),
    geoJson = useRef(undefined),
    geoJsonDistricts = useRef(undefined),
    textLayerStates = useRef(undefined),
    oldRegionName = useRef(undefined),
    oldDistrictMapVersion = useRef(undefined),
    oldHexagonData = useRef(undefined);

  const { parentProps, handleHover } = props;

  const {
    data,
    quarter,
    year,
    allStatesGeoJson,
    allDistrictsGeoJson,
    regionName,
    onRegionClick,
    viewType,
    processedMapData,
    disableLoading,
    showFunfactSlider,
    backToCountry,
    funfactSlideClicked,
    isSummaryVisible,
    setFunfactSlideClicked,
    setShowFunfactSlider,
    isInsuranceView,
    setMapLoading,
  } = parentProps;

  const colorRange = exploreConstants.colorRange[viewType];

  const [loading, setLoading] = useState(parentProps.loading);

  const setLoadingWrap = useCallback(t => {
    if (CommonService.isiOS15) {
      setLoading(t);
    }
  }, []);

  useEffect(() => {
    setLoadingWrap(parentProps.loading);
  }, [parentProps.loading]);

  const setCentroid = useCallback(
    ({ lng, lat }) => {
      const zoomlevel = getZoom({ state: regionName });
      performZoom(zoomlevel, lat, lng, centeringTransitionDuration);
    },
    [regionName]
  );

  const [viewport, setViewport] = useState(() => {
    const returnObj = {
      ...INITIAL_VIEW_STATE,
      onTransitionEnd,
      zoom: getZoom({ state: regionName }),
    };

    if (regionName) {
      const found = allStatesGeoJson.features.find(feature => feature.properties.name === regionName);
      if (found) {
        const [lng, lat] = found.properties.centroid;
        returnObj.longitude = lng || INITIAL_VIEW_STATE.longitude;
        returnObj.latitude = lat || INITIAL_VIEW_STATE.latitude;
      }
    }
    return returnObj;
  });

  useEffect(() => {
    return () => {
      oldRegionName.current =
        oldHexagonData.current =
        hexagon.current =
        geoJson.current =
        oldDistrictMapVersion.current =
          undefined;
    };
  }, []);

  const performZoom = useCallback(
    (zoom, lat, lng, transitionDuration = 240) => {
      if (zoom > INITIAL_VIEW_STATE.maxZoom || zoom < INITIAL_VIEW_STATE.minZoom) {
        return;
      }
      const obj = {
        zoom,
        transitionDuration,
      };

      if (lat) {
        obj.latitude = lat;
      }
      if (lng) {
        obj.longitude = lng;
      }

      let viewportWebMercator = new WebMercatorViewport(viewport);
      viewportWebMercator = {
        ...viewport,
        ...obj,
        transitionInterpolator: new FlyToInterpolator({
          speed: 0.001,
          curve: 1.814,
        }),
        onTransitionEnd,
      };
      setViewport(viewportWebMercator);
    },
    [viewport]
  );

  const handleClick = useCallback(event => {
    const { object } = event;
    if (!object) return;
    const region = object?.properties?.name;
    const centroid = object?.properties?.centroid;
    if (!centroid) return;

    if (regionName === region) return;
    setLoadingWrap(true);

    const [lng, lat] = centroid;

    const zoom = getZoom({ state: region });

    performZoom(zoom, lat, lng);

    if (typeof onRegionClick === "function") {
      onRegionClick({ name: region });
    }
    setShowFunfactSlider(false);
  });

  oldDistrictMapVersion.current = getDistrictMapVersion(year, quarter);

  hexagon.current =
    data && oldHexagonData.current === data
      ? hexagon.current
      : Hexagon({
          data,

          opacity: regionName ? 0.2 : 0.4,
          colorRange,
          processedMapData,
        });
  oldHexagonData.current = data;

  geoJson.current =
    geoJson.current ||
    GeoJson({
      id: "geoJsonStates",

      data: allStatesGeoJson,

      parameters: {
        depthTest: false,
      },
      regionName,
      filled: true,
      onClick: handleClick,
    });

  if (
    (regionName && oldRegionName.current !== regionName) ||
    oldDistrictMapVersion !== getDistrictMapVersion(year, quarter)
  ) {
    oldRegionName.current = regionName;
    const districtsOfState = allDistrictsGeoJson?.[getDistrictMapVersion(year, quarter)]?.features?.filter(
      feature => feature.properties.parent === regionName
    );
    geoJsonDistricts.current = GeoJson({
      id: "geoJsonDistricts",

      data: districtsOfState,
      lineColor: [255, 255, 255, 255],
      lineWidth: 1000,
      regionName,
      parameters: {
        depthTest: false,
      },
      setCentroid,
      filled: true,
    });
  }

  if (!regionName) {
    geoJsonDistricts.current = undefined;
    oldRegionName.current = undefined;
  }

  if (regionName) {
    textLayerStates.current = textLayer({
      id: "textJsonStates",
      data: allStatesGeoJson?.features,
      fontSize: 14,

      textColor: [255, 255, 255, 255],
    });
  } else {
    textLayerStates.current = undefined;
  }

  const increaseZoom = useCallback(() => {
    performZoom(viewport.zoom + zoomIncrementBy);
  });

  const onRecenterClick = useCallback(
    () => () => {
      const { latitude, longitude } = viewport;
      performZoom(getZoom({ state: regionName }), latitude, longitude, centeringTransitionDuration);
    },
    [viewport, regionName]
  );

  const decreaseZoom = useCallback(() => {
    performZoom(viewport.zoom - zoomIncrementBy);
  }, [viewport]);

  const onTransitionEnd = useCallback(() => {
    setLoadingWrap(false);
    disableLoading();
  }, []);

  useEffect(() => {
    if (!regionName) {
      setCentroid({
        lng: INITIAL_VIEW_STATE.longitude,
        lat: INITIAL_VIEW_STATE.latitude,
      });
      return;
    }

    if (regionName) {
      const found = allStatesGeoJson?.features?.find(feature => feature.properties.name === regionName);
      if (typeof setCentroid === "function") {
        const centroid = found?.properties?.centroid;
        if (centroid) {
          const [lng, lat] = centroid;
          setCentroid({ lng, lat });
        }
      }
    }
  }, [regionName]);

  let layers = [geoJson.current, geoJsonDistricts.current, hexagon.current, textLayerStates.current];

  return (
    <>
      {CommonService.isiOS15 && loading ? <div className="loader" /> : null}

      <DeckGL
        controller
        initialViewState={viewport}
        layers={layers}
        onClick={handleClick}
        onHover={handleHover}
        style={deckStyles}
        onLoad={() => {
          setMapLoading(false);
        }}
      />

      <BottomLeftActionBar
        colorRange={colorRange}
        data={data}
        decreaseZoom={decreaseZoom}
        increaseZoom={increaseZoom}
        onRecenterClick={onRecenterClick}
        showFunfactSlider={showFunfactSlider}
        backToCountry={backToCountry}
        funfactSlideClicked={funfactSlideClicked}
        isSummaryVisible={isSummaryVisible}
        setFunfactSlideClicked={setFunfactSlideClicked}
        setShowFunfactSlider={setShowFunfactSlider}
        isInsuranceView={isInsuranceView}
      />
    </>
  );
});

function MapContainer(props) {
  const [hoverInfo, setHoverInfo] = useState();
  const { data, regionName, viewType, quarter, getRegionInfo, isInsuranceView } = props;

  const handleHover = useCallback(
    info => {
      const { object } = info;
      if (!object) {
        return setHoverInfo(undefined);
      }

      const { allStates, allDistricts } = getRegionInfo();
      const { name } = object?.properties || {};
      const state = allStates && allStates[name];
      const district = allDistricts && allDistricts[name];
      const found = district || state;
      if (found) {
        found.regionName = district ? regionName : undefined;
        if (viewType === exploreConstants.viewTypes.TRANSACTIONS) {
          if (found?.name !== hoverInfo?.name) setHoverInfo(found);
          return;
        }

        if (viewType === exploreConstants.viewTypes.USERS) {
          found.name = name;
          if (found?.name !== hoverInfo?.name) setHoverInfo(found);
          return;
        }
        if (viewType === exploreConstants.viewTypes.INSURANCE) {
          found.name = name;
          if (found?.name !== hoverInfo?.name) setHoverInfo(found);
          return;
        }
      }
      if (typeof hoverInfo === "undefined") return;
      setHoverInfo(undefined);
    },
    [viewType, regionName, quarter, data]
  );

  // useEffect(() => {
  //   setIsSummaryVisible(!!hoverInfo);
  // }, [hoverInfo]);

  return (
    <>
      {hoverInfo ? (
        <Summary hoverInfo={hoverInfo} quarter={quarter} viewType={viewType} isInsuranceView={isInsuranceView} />
      ) : null}

      <MapComponent handleHover={handleHover} parentProps={props} />
    </>
  );
}

MapComponent.displayName = "MapComponent";

MapComponent.propTypes = {
  parentProps: PropTypes.shape({
    data: PropTypes.any.isRequired,
    quarter: PropTypes.any.isRequired,
    year: PropTypes.any.isRequired,
    loading: PropTypes.bool.isRequired,
    allStatesGeoJson: PropTypes.object.isRequired,
    allDistrictsGeoJson: PropTypes.object,
    regionName: PropTypes.string.isRequired,
    onRegionClick: PropTypes.func.isRequired,
    viewType: PropTypes.string.isRequired,
    processedMapData: PropTypes.any.isRequired,
    disableLoading: PropTypes.func.isRequired,
    showFunfactSlider: PropTypes.bool.isRequired,
    backToCountry: PropTypes.func,
    funfactSlideClicked: PropTypes.bool,
    isSummaryVisible: PropTypes.bool,
    setFunfactSlideClicked: PropTypes.func,
    setShowFunfactSlider: PropTypes.func,
    isInsuranceView: PropTypes.bool,
    setMapLoading: PropTypes.func,
  }).isRequired,
  handleHover: PropTypes.func.isRequired,
};

MapContainer.propTypes = {
  data: PropTypes.any.isRequired,
  regionName: PropTypes.string.isRequired,
  viewType: PropTypes.string.isRequired,
  quarter: PropTypes.number.isRequired,
  getRegionInfo: PropTypes.func.isRequired,
  setIsSummaryVisible: PropTypes.func.isRequired,
  isInsuranceView: PropTypes.bool,
};

export default MapContainer;
