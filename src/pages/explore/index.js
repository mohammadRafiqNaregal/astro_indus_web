import React, { useState, useEffect } from "react";
import styles from "./index.module.scss";
import Layout from "../../components/Layout/Layout";
import MapComponent from "../../components/MapboxWrapper";

// const DATA_URL =
//   "https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/contour/covid-by-county.json" // eslint-disable-line
// data: "https://raw.githubusercontent.com/gabber12/GeoJson-Data-of-Indian-States/master/Indian_States.json",

// const DATA_URL = "http://localhost:8082/lat-long"; // eslint-disable-line
// const DATA_URL = "http://localhost:8082/pincode" // eslint-disable-line
const DATA_URL = "http://localhost:8082/grid10"; // eslint-disable-line


const IndexPage = () => {
  const [mapData, setMapData] = React.useState({});
  const [percentiles, setPercentiles] = React.useState(-1);
  React.useEffect(() => {
    const onSuccess = response => {
      const filtered = []; //response.filter(el => el["t1.state"] != "" && el["t1.state"] != undefined);
      let max = -1;
      response.forEach(el => {
        if (el["t1.state"]) {
          const newEl = {
            state: el["t1.state"],
            lat: el["t1.lat"],
            lng: el["t1.lng"],
            no_of_transactions: el["t1.no_of_transactions"],
            percentile: 0,
          }
          max = (newEl.no_of_transactions > max ? newEl.no_of_transactions : max);
          filtered.push(newEl);
        }
      });

      const sorted = filtered.sort((a, b) => a.no_of_transactions < b.no_of_transactions ? 1 : -1)
      sorted.forEach((el, index) => {
        el.percentile = ((sorted.length - index) * 100)  / sorted.length;
      });

      const percentiles = {
        "95": sorted[parseInt(sorted.length * 0.05)].no_of_transactions,
        "90": sorted[parseInt(sorted.length * 0.1)].no_of_transactions,
        "85": sorted[parseInt(sorted.length * 0.15)].no_of_transactions,
        "80": sorted[parseInt(sorted.length * 0.2)].no_of_transactions,
        "75": sorted[parseInt(sorted.length * 0.25)].no_of_transactions,
        "70": sorted[parseInt(sorted.length * 0.3)].no_of_transactions,
        "60": sorted[parseInt(sorted.length * 0.4)].no_of_transactions,
        "50": sorted[parseInt(sorted.length * 0.5)].no_of_transactions,
        "40": sorted[parseInt(sorted.length * 0.6)].no_of_transactions,
        "30": sorted[parseInt(sorted.length * 0.7)].no_of_transactions,
        "20": sorted[parseInt(sorted.length * 0.8)].no_of_transactions,
        "10": sorted[parseInt(sorted.length * 0.9)].no_of_transactions,
      };
      console.log("percentiles", percentiles);
      console.log(JSON.stringify(sorted));
      setPercentiles(percentiles);
      setMapData(sorted);
    }
    fetch(DATA_URL)
      .then(res => res.json())
      .then(onSuccess);
  }, []);
  return (
    <Layout showFooter={false}>
      <div id="mainDiv" className={styles.container}>
          <div className={styles.exploreComponents}>
            <div className={styles.exploreComponents__containerMbl}>
              <div className={styles.exploreComponents__containerMbl__header}>
                <h2 className={styles.exploreComponents__containerMbl__header__title}>Transactions</h2>
                <select className={styles.exploreComponents__containerMbl__header__selOption}>
                  <option>Mar ’20</option>
                  <option>Apr ’20</option>
                </select>
              </div>
            </div>
            <div className={styles.exploreComponents__map}>
              <MapComponent data={mapData} percentiles={percentiles} />
            </div>
            <div className={styles.exploreComponents__container}>
              <div className={styles.exploreComponents__container__header}>
                <h2 className={styles.exploreComponents__container__header__title}>Transactions</h2>
                <select className={styles.exploreComponents__container__header__selOption}>
                  <option>Mar ’20</option>
                  <option>Apr ’20</option>
                </select>
              </div>
              <div className={styles.exploreComponents__container__content}>
                <div className={styles.exploreComponents__container__content__toggleSection}>
                  Compare with overall digital payments
                  <input type="checkbox" id="switch" /><label for="switch">Toggle</label>
                </div>
                <div className={styles.exploreComponents__container__content__detailsSection}>
                  <h3 className={styles.exploreComponents__container__content__detailsSection__title}>All transactions (UPI + Cards + Wallets) <strong>12,82,83,209</strong></h3>
                  <p className={styles.exploreComponents__container__content__detailsSection__copy}><strong>135,51,24,831</strong> Overall UPI + Cards + Wallet</p>
                </div>
                <div className={styles.exploreComponents__container__content__detailsSection}>
                  <h3 className={styles.exploreComponents__container__content__detailsSection__title}>UPI transactions <strong>10,98,52,189</strong></h3>
                  <p className={styles.exploreComponents__container__content__detailsSection__copy}><strong>135,51,24,831</strong> Total UPI transactions</p>
                </div>
                <div className={styles.exploreComponents__container__content__detailsSummary}>
                  <dl>
                    <dt>Total Transaction value</dt>
                    <dd>₹200 Cr</dd>
                  </dl>
                  <dl>
                    <dt>Avg. Transaction value</dt>
                    <dd>₹268</dd>
                  </dl>
                </div>
                <div className={styles.exploreComponents__container__content__categorySection}>
                  <h2 className={styles.exploreComponents__container__content__categorySection__title}>Categories</h2>
                  <ul className={styles.exploreComponents__container__content__categorySection__grid}>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Store payments </span> <strong>12,82,83,209</strong>
                  </li>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Person to Person transfer </span> <strong>10,01,20,000</strong>
                  </li>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Recharge </span> <strong>3,48,32,732</strong>
                  </li>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Bill payments </span> <strong>1,28,80,000</strong>
                  </li>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Investments </span> <strong>73,82,732</strong>
                  </li>
                  <li className={styles.exploreComponents__container__content__categorySection__grid__item}>
                    <span>Insurance </span> <strong>53,32,289</strong>
                  </li>
                  </ul>
                </div>
                <div className={styles.exploreComponents__container__content__filterDetailsSection}>
                  <input type="radio" name="filterRdo" id="filterRdoStates" checked />
                  <label for="filterRdoStates">States</label>
                  <input type="radio" name="filterRdo" id="filterRdoDistricts" />
                  <label for="filterRdoDistricts">Districts</label>
                  <input type="radio" name="filterRdo" id="filterRdoPincodes" />
                  <label for="filterRdoPincodes">Pincodes</label>

                  <div className={styles.exploreComponents__container__content__filterDetailsSection__content}>
                    <h2 className={styles.exploreComponents__container__content__filterDetailsSection__content__title}>Top 5 States</h2>
                    <ul className={styles.exploreComponents__container__content__filterDetailsSection__content__grid}>
                    <li className={styles.exploreComponents__container__content__filterDetailsSection__content__grid__item}>
                      <h3 className={styles.itemTitle}>Karnataka</h3>
                      <p className={styles.itemGraphBlue}><span style={{width:'225px'}}>&nbsp;</span><b>100K</b></p>
                      <p className={styles.itemGraphWhite}><span style={{width:'291px'}}>&nbsp;</span><b>120k</b></p>
                    </li>
                    <li className={styles.exploreComponents__container__content__filterDetailsSection__content__grid__item}>
                      <h3 className={styles.itemTitle}>Maharastra</h3>
                      <p className={styles.itemGraphBlue}><span style={{width:'204px'}}>&nbsp;</span><b>95K</b></p>
                      <p className={styles.itemGraphWhite}><span style={{width:'215px'}}>&nbsp;</span><b>99k</b></p>
                    </li>
                    <li className={styles.exploreComponents__container__content__filterDetailsSection__content__grid__item}>
                      <h3 className={styles.itemTitle}>Delhi</h3>
                      <p className={styles.itemGraphBlue}><span style={{width:'183px'}}>&nbsp;</span><b>80K</b></p>
                      <p className={styles.itemGraphWhite}><span style={{width:'229px'}}>&nbsp;</span><b>102k</b></p>
                    </li>
                    <li className={styles.exploreComponents__container__content__filterDetailsSection__content__grid__item}>
                      <h3 className={styles.itemTitle}>Utter Pradesh</h3>
                      <p className={styles.itemGraphBlue}><span style={{width:'153px'}}>&nbsp;</span><b>70K</b></p>
                      <p className={styles.itemGraphWhite}><span style={{width:'266px'}}>&nbsp;</span><b>110k</b></p>
                    </li>
                    <li className={styles.exploreComponents__container__content__filterDetailsSection__content__grid__item}>
                      <h3 className={styles.itemTitle}>Uttarkhand</h3>
                      <p className={styles.itemGraphBlue}><span style={{width:'146px'}}>&nbsp;</span><b>65K</b></p>
                      <p className={styles.itemGraphWhite}><span style={{width:'170px'}}>&nbsp;</span><b>75k</b></p>
                    </li>
                    </ul>
                  </div>

                  <div className={styles.exploreComponents__container__content__filterDetailsSection__notice}>
                    <h2 className={styles.exploreComponents__container__content__filterDetailsSection__notice__title}>Offline Digital Share <span>45%</span></h2>
                    <p className={styles.exploreComponents__container__content__filterDetailsSection__notice__copy}>Almost half of the offline digital payments happens through PhonePe</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </Layout>
  )
}

export default IndexPage
