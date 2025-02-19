import React, { useCallback, useEffect, useRef, useState } from "react";

import { withAssetPrefix } from "gatsby";
import PropTypes from "prop-types";

import MapComponent from "components/MapboxWrapper";
import ApiPaths from "constants/apiPaths";
import appRoutes from "constants/appRoutes";
import CommonService from "helpers/common.service";
import { exploreConstants } from "helpers/explore/constants";
import { fetchRegionsHover, getParamsForApi, processedMapData } from "helpers/explore/data";
import { getFiltersFromUrl, getFiltersUrl } from "helpers/explore/factory";
import NavigationService from "helpers/navigation.service";
import leftArrow from "images/chevron-left-purple.svg";
import MobileRotateImg from "images/mobile-rotate.svg";
import FilterSection from "pageComponents/explore/filterSection/filterSection";
import RightPane from "pageComponents/explore/rightPane";

import "./index.css";

const showLocationFilters = CommonService.isWindow;

const getGeoJsons = (setAllDistrictsGeoJson, setAllStatesGeoJson, setGeoJsonLoading) => {
  fetch(withAssetPrefix("/map/district_with_parent_geo_min_versioned.json"))
    .then(res => res.json())
    .then(data => setAllDistrictsGeoJson(data));
  fetch(withAssetPrefix("/map/geojson_states_min.json"))
    .then(res => res.json())
    .then(data => {
      setAllStatesGeoJson(data);
      setGeoJsonLoading(false);
    });
};

const getEndpoints = (filters, isInsuranceView = false) => {
  let rightPane, topEntity, mapCount, allStatesCount, allDistrictsCount;
  if (isInsuranceView) {
    rightPane = ApiPaths.insurenceTransactCount(filters);
    topEntity = ApiPaths.insurenceTopEntity(filters);
    mapCount = ApiPaths.insurenceMapTransactCount(filters);
    allStatesCount = ApiPaths.insurenceAllStatesCount(filters);
    allDistrictsCount = filters.state ? ApiPaths.insurenceAllDistrictsCount(filters) : undefined;
  } else {
    rightPane = ApiPaths.transactCount(filters);
    topEntity = ApiPaths.topEntity(filters);
    mapCount = ApiPaths.mapTransactCount(filters);
    allStatesCount = ApiPaths.allStatesCount(filters);
    allDistrictsCount = filters.state ? ApiPaths.allDistrictsCount(filters) : undefined;
  }
  return {
    rightPane,
    topEntity,
    mapCount,
    allStatesCount,
    allDistrictsCount,
  };
};

let allDistricts, allStates;

const parseUrl = (pathname, meta, skipValidation = false, isInsuranceView = false) => {
  let filters, endpoints, filtersForApi;

  let urlPath = isInsuranceView ? `insurance/${pathname ? pathname : ""}` : pathname;
  if (`/explore/${urlPath}` === appRoutes.EXPLORE_INSURANCE_BASE) {
    urlPath = appRoutes.EXPLORE_INSURANCE_FULL.replace("/explore/", "");
  }

  filters = getFiltersFromUrl(
    urlPath,
    undefined,
    meta,
    `/explore/${urlPath}` === appRoutes.EXPLORE_INSURANCE_BASE || skipValidation
  );

  if (filters?.error) {
    return { error: filters.error };
  }

  filtersForApi = getParamsForApi(filters, skipValidation);
  endpoints = getEndpoints(filters, isInsuranceView);

  return {
    filters,
    endpoints,
    filtersForApi,
  };
};

let { filters, endpoints, filtersForApi } = {};

const getHoverData = endpoints => {
  const { allStatesCount, allDistrictsCount } = endpoints;

  const successStates = response => {
    allStates = response;
  };
  const successDistricts = response => {
    allDistricts = response;
  };

  fetchRegionsHover(filters, allStatesCount, successStates, undefined, true);

  if (allDistrictsCount) {
    fetchRegionsHover(filters, allDistrictsCount, successDistricts);
  }
};

function ExploreComponent(props) {
  const skipValidation = useRef(false);
  const { pageContext } = props;
  const [loading, setLoading] = useState(false);
  const [showFunfactSlider, setShowFunfactSlider] = useState(false);
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);
  const [funfactSlideClicked, setFunfactSlideClicked] = useState(false);
  const [allDistrictsGeoJson, setAllDistrictsGeoJson] = useState(null);
  const [allStatesGeoJson, setAllStatesGeoJson] = useState(null);
  const [geoJsonLoading, setGeoJsonLoading] = useState(false);
  const [mapLoading, setMapLoading] = useState(false);

  useEffect(() => {
    setGeoJsonLoading(true);
    getGeoJsons(setAllDistrictsGeoJson, setAllStatesGeoJson, setGeoJsonLoading);
    setMapLoading(true);
  }, []);
  const isInsuranceView = pageContext.isInsuranceView;
  const setLoadingWrap = useCallback(t => {
    if (CommonService.isiOS15) {
      setLoading(t);
    }
  }, []);

  const disableLoading = useCallback(() => {
    setLoadingWrap(false);
  }, []);

  const obj = allStatesGeoJson
    ? parseUrl(
        props["*"],
        {
          yearsQuarters: pageContext.initData,
          states: allStatesGeoJson,
          viewTypes: exploreConstants.viewTypes,
        },
        skipValidation.current,
        isInsuranceView
      )
    : null;

  const isMobile = CommonService.isMobile;
  const [isLandscapeOrientation, setLandscapeOrientation] = useState(CommonService.isLandscapeOrientation(isMobile));

  const resizeHandler = useCallback(() => {
    setLandscapeOrientation(CommonService.isLandscapeOrientation(isMobile));
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", resizeHandler);
      return () => window.removeEventListener("resize", resizeHandler);
    }
  }, []);

  if (CommonService.isWindow) {
    if (!skipValidation.current) {
      skipValidation.current = true;
    }

    if (obj && !obj.error) {
      filters = obj.filters;
      endpoints = obj.endpoints;
      filtersForApi = obj.filtersForApi;
      getHoverData(endpoints, filters);
    }
  }

  /* #region callback */
  const updateFilters = useCallback((filters, newFilters) => {
    return {
      ...filters,
      ...newFilters,
    };
  }, []);

  const setFiltersInUrl = useCallback(
    filters => {
      const redirectUrl = getFiltersUrl(filters);
      NavigationService.redirectTo(`${redirectUrl}`);
    },
    [filters]
  );

  const onQuarterChange = useCallback(
    props => {
      const { quarter, year } = props;
      const _filters = updateFilters(filters, {
        quarter,
        year,
      });
      setFiltersInUrl(_filters);
    },
    [filters]
  );

  const onViewTypeChange = useCallback(
    ({ viewType }) => {
      const _filters = updateFilters(filters, {
        viewType,
      });
      setFiltersInUrl(_filters);
    },
    [filters]
  );

  const onDetailsSelection = useCallback(
    (type = exploreConstants.FILTER_KEYS.STATE, name) => {
      const _filters = updateFilters(filters, {
        [exploreConstants.FILTER_KEYS.STATE]: name.toLowerCase(),
      });
      setFiltersInUrl(_filters);
    },
    [filters]
  );

  const backToCountry = useCallback((type = exploreConstants.FILTER_KEYS.COUNTRY, name = "india") => {
    const _filters = updateFilters(filters, {
      [exploreConstants.FILTER_KEYS.COUNTRY]: undefined,
      [exploreConstants.FILTER_KEYS.DISTRICT]: undefined,
      [exploreConstants.FILTER_KEYS.STATE]: undefined,
      [exploreConstants.FILTER_KEYS.COUNTRY]: name,
      lastEvent: exploreConstants.eventTypes.REGION_CHANGE,
      currentLevelSelection: exploreConstants.FILTER_KEYS.COUNTRY,
      regionName: undefined,
    });
    setLoadingWrap(true);
    setFiltersInUrl(_filters);
    setFunfactSlideClicked(false);
  }, []);

  const handleRegionClick = useCallback(({ name }) => {
    return onDetailsSelection(null, name);
  }, []);

  const getRegionInfo = useCallback(() => {
    return {
      allDistricts,
      allStates,
    };
  }, [filters]);
  /* #endregion */

  if (CommonService.isWindow && obj?.error && appRoutes.EXPLORE_INSURANCE_BASE !== props.location.pathname) {
    NavigationService.redirectTo(appRoutes.PAGE_NOT_FOUND);
    return <>Loading...</>;
  }
  if (appRoutes.EXPLORE_INSURANCE_BASE === props.location.pathname && CommonService.isWindow) {
    window.history.replaceState({}, "", appRoutes.EXPLORE_INSURANCE_FULL);
  }
  const handleRightpaneToggleClick = () => {
    backToCountry();
    setFunfactSlideClicked(false);
  };
  return (
    <>
      {isMobile && isLandscapeOrientation ? (
        <div className="landscape-orientation-overlay">
          <div className="landscape-orientation-overlay__img">
            <img alt="" src={MobileRotateImg} />
          </div>

          <div className="landscape-orientation-overlay__title">Please rotate your device</div>

          <div className="landscape-orientation-overlay__subtitle">
            We {"don't"} support landscape mode yet. Please go back to portrait mode for the best experience
          </div>
        </div>
      ) : null}

      <div className="explore-page" id="mainDiv">
        <div className="exploreComponents">
          <div className="exploreComponents__map">
            {CommonService.isWindow ? (
              geoJsonLoading || !allStatesGeoJson ? (
                <div className="exploreComponents-placeholder">
                  <div className="exploreComponents-placeholder-loader"></div>
                </div>
              ) : (
                <>
                  {mapLoading && (
                    <div className="exploreComponents-placeholder">
                      <div className="exploreComponents-placeholder-loader"></div>
                    </div>
                  )}
                  <MapComponent
                    allDistrictsGeoJson={allDistrictsGeoJson}
                    allStatesGeoJson={allStatesGeoJson}
                    backToCountry={backToCountry}
                    data={endpoints.mapCount}
                    disableLoading={disableLoading}
                    getRegionInfo={getRegionInfo}
                    loading={loading}
                    onRegionClick={handleRegionClick}
                    processedMapData={processedMapData}
                    quarter={filters.quarter}
                    year={filters.year}
                    regionName={filters.district || filters.state}
                    setIsSummaryVisible={setIsSummaryVisible}
                    showFunfactSlider={showFunfactSlider}
                    viewType={filters.viewType}
                    funfactSlideClicked={funfactSlideClicked}
                    isSummaryVisible={isSummaryVisible}
                    setFunfactSlideClicked={setFunfactSlideClicked}
                    setShowFunfactSlider={setShowFunfactSlider}
                    isInsuranceView={isInsuranceView}
                    setMapLoading={setMapLoading}
                  />
                  {showLocationFilters ? (
                    <FilterSection
                      backToCountry={backToCountry}
                      filters={filters}
                      meta={pageContext?.initData}
                      onQuarterChange={onQuarterChange}
                      onViewTypeChange={onViewTypeChange}
                      isInsuranceView={isInsuranceView}
                    />
                  ) : null}
                </>
              )
            ) : null}
          </div>

          <div
            className={`exploreComponents__container ${showFunfactSlider ? "explore-funfact-visible" : ""} 
            ${funfactSlideClicked ? "explore-funfact-clicked" : ""}  ${isInsuranceView ? "insurance-view" : ""}`}
          >
            <div
              className={`exploreComponents__container__wrap ${funfactSlideClicked ? "explore-funfact-clicked" : ""}`}
            >
              {CommonService.isWindow ? (
                <RightPane
                  endpoints={endpoints}
                  filters={filters}
                  filtersForApi={filtersForApi}
                  isInsuranceView={isInsuranceView}
                />
              ) : null}
            </div>
          </div>

          <div
            className={`exploreComponents-rightpane-toggle ${
              showFunfactSlider && funfactSlideClicked ? "explore-funfact-clicked" : ""
            }`}
            onClick={handleRightpaneToggleClick}
          >
            <img alt="toggle slider" src={leftArrow} />
          </div>
        </div>
      </div>
    </>
  );
}

function ExploreContainer(props) {
  // from /explore/ it redirects to /explore/params... so if someone hits partial URL it won't render as pageContext isn't passed from gatsby-node.js - duplication happens with page-data.json
  if (!props?.pageContext?.initData) return <></>;

  return <ExploreComponent {...props} />;
}

ExploreComponent.propTypes = {
  "*": PropTypes.string.isRequired,
  "pageContext": PropTypes.shape({
    initData: PropTypes.any, // TODO
    allStatesGeoJson: PropTypes.any, // TODO
    allDistrictsGeoJson: PropTypes.any,
    viewType: PropTypes.string,
    isInsuranceView: PropTypes.bool,
  }).isRequired,
  "quarter": PropTypes.number,
  "year": PropTypes.number,
  "location": PropTypes.shape({
    pathname: PropTypes.string,
  }),
};

ExploreContainer.propTypes = {
  pageContext: PropTypes.shape({
    initData: PropTypes.any, // TODO
  }).isRequired,
};

export default ExploreContainer;
