import * as React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer.old/Footer";
import styles from "./index.module.scss";
import Layout from "../../components/Layout/Layout";

const HomePage = () => {
  return (
    <Layout showFLButton={true}>
      <div id="mainDiv" className={styles.container}>
        <div className={styles.homeComponents}>
          <section className={styles.homeComponents__transactiondetails}>
            <div className={styles.homeComponents__transactiondetails__details}>
              <h2 className={styles.title}>
                275,28,15,740 <span>Transactions</span>
              </h2>
              <p className={styles.copy}>
                Find out the top payment trends on India’s leading payments app
              </p>
              <a href="#" className={styles.exploreBtn}>
                Explore Now
              </a>
            </div>
          </section>
          <section className={styles.homeComponents__transactiontestimony}>
            <div className={styles.homeComponents__transactiontestimony__wrapper}>
              <div className={styles.homeComponents__transactiontestimony__details}>
                <h2 className={styles.title}>
                  India runs on lightening fast payments
                </h2>
                <p className={styles.copy}>
                  Users across 500 cities and 19,000 pincodes are transacting
                  digitally! This is a testimony to the power of Digital India.
                </p>
              </div>
              <ul className={styles.homeComponents__transactiontestimony__grid}>
                <li className={styles.homeComponents__transactiontestimony__grid__item}>
                  <a href="#">
                    <h3>
                      Monthly transaction value <span>₹1,212,11,160</span>
                    </h3>
                    <p>
                      PhonePe handles more transaction value than the GDP of 21
                      countries
                    </p>
                  </a>
                </li>
                <li className={ styles.homeComponents__transactiontestimony__grid__item }>
                  <a href="#">
                    <h3>
                      UPI transactions <span>40%</span>
                    </h3>
                    <p>1 out of every 3 UPI transactions are made on PhonePe</p>
                  </a>
                </li>
                <li className={ styles.homeComponents__transactiontestimony__grid__item } >
                  <a href="#">
                    <h3>
                      Users <span>40%</span>
                    </h3>
                    <p>% of Bescom Bills are paid online through PhonePe</p>
                  </a>
                </li>
                <li
                  className={ styles.homeComponents__transactiontestimony__grid__item }
                >
                  <a href="#">
                    <h3>
                      User preference <span>87%</span>
                    </h3>
                    <p>
                      Growth of online electricity bill payments since the last 3
                      years
                    </p>
                  </a>
                </li>
              </ul>
            </div>
          </section>
          <section className={styles.homeComponents__transactionnews}>
            <div className={styles.homeComponents__transactionnews__details}>
              <h2 className={styles.title}>
                All that’s new about the way we pay
              </h2>
              <ul className={styles.homeComponents__transactionnews__details__grid}>
                <li className={styles.homeComponents__transactionnews__details__grid__item}>
                  <a href="#">
                    <h3 className={styles.itemtitle}>Trends</h3>
                    <p className={styles.itemcopy}>
                      <strong>Digital Payments is a pan-India habit now</strong>
                    </p>
                    <p className={styles.itemsubcopy}>
                      Top payment trends from tier-2 and tier-3 cities in India
                    </p>
                  </a>
                </li>
                <li className={styles.homeComponents__transactionnews__details__grid__item}>
                  <a href="#">
                    <h3 className={styles.itemtitle}>INSIGHTS</h3>
                    <p className={styles.itemcopy}>
                      <strong>Standing up for causes we care about</strong>
                    </p>
                    <p className={styles.itemsubcopy}>
                      Here’s how Indians donated ₹200cr for COVID relief
                    </p>
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
