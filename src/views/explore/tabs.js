import React, { memo, useEffect, useMemo } from "react";

import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";

import { abbreviateNumber } from "helpers/common";
import { exploreConstants } from "helpers/explore/constants";

const TabBody = memo(({ list, currentTab, viewType }) => (
  <div className="topEntities-content__filterDetailsSection__content">
    <h2 className="topEntities-content__filterDetailsSection__content__title">
      Top {list?.length} {currentTab}
    </h2>

    <ul className="topEntities-content__filterDetailsSection__content__grid">
      {list?.map((entity, index) => (
        <li className="topEntities-content__filterDetailsSection__content__grid__item" key={index}>
          <h3 className="number">{index + 1}</h3>

          <h3 className="itemTitle">{entity?.entityName}</h3>

          <p className={`itemGraphBlue ${viewType === exploreConstants.viewTypes.USERS ? "users" : ""}`}>
            <b>{abbreviateNumber(entity?.metric?.count, true, 2, false, false, undefined, false)}</b>
          </p>
        </li>
      ))}
    </ul>
  </div>
));

const Tabs = memo(props => {
  const { viewType = exploreConstants.viewTypes.TRANSACTIONS, topEntity = {}, selectedTab } = props;
  const tabs = useMemo(() => {
    return Object.keys(topEntity).filter(el => topEntity[el]) || [];
  }, [topEntity]);
  const [currentTab, setCurrentTab] = React.useState(tabs[0]);
  const currentTabIndex = tabs.findIndex(tab => tab === currentTab);

  const handleTabChange = e => {
    setCurrentTab(e.target.value);
  };
  const handleIndexChange = index => {
    setCurrentTab(tabs[index]);
  };

  useEffect(() => {
    const tab = tabs.find(tab => tab === selectedTab) || tabs[0];
    setCurrentTab(tab);
  }, [selectedTab, setCurrentTab, tabs]);

  return (
    <>
      {Object.keys(topEntity).map((tab, index) => {
        if (!topEntity[tab]) return <></>;
        return (
          <label className={tab === currentTab ? "active" : ""} htmlFor={`filterRdo${tab}`} key={index}>
            {tab}

            <input
              checked={tab === currentTab}
              id={`filterRdo${tab}`}
              name="filterRdo"
              onChange={handleTabChange}
              type="radio"
              value={tab}
            />
          </label>
        );
      })}

      <SwipeableViews index={currentTabIndex} onChangeIndex={handleIndexChange}>
        {Object.keys(topEntity).map((tab, index) => {
          const list = topEntity[tab]?.list;
          return <TabBody currentTab={tab} key={index} list={list} viewType={viewType} />;
        })}
      </SwipeableViews>
    </>
  );
});

Tabs.displayName = "Tabs";
TabBody.displayName = "TabBody";

TabBody.propTypes = {
  list: PropTypes.arrayOf(
    PropTypes.shape({
      entityName: PropTypes.string.isRequired,
      metric: PropTypes.shape({
        count: PropTypes.number,
      }),
    })
  ).isRequired,
  currentTab: PropTypes.string.isRequired,
  viewType: PropTypes.string.isRequired,
};

Tabs.propTypes = {
  viewType: PropTypes.string.isRequired,
  topEntity: PropTypes.objectOf(
    PropTypes.shape({
      list: PropTypes.arrayOf(
        PropTypes.shape({
          entityName: PropTypes.string.isRequired,
          metric: PropTypes.shape({
            count: PropTypes.number,
          }),
        })
      ).isRequired,
    })
  ),
  selectedTab: PropTypes.string.isRequired,
};

export default Tabs;
