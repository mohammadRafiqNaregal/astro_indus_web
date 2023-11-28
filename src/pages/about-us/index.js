import React from "react";

import "./index.css";

function IndexPage() {
  return (
    <div className="aboutComponents">
      <div className="aboutComponents__content">
        <div className="aboutComponents__content__details">
          <section>
            <h2 className="aboutComponents__content__details__title">About Pulse</h2>
          </section>

          <section>
            <div className="aboutComponents__content__details__videoWrapper">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                frameBorder="0"
                height="315"
                src="https://www.youtube.com/embed/Yy03rjSUIB8?rel=0"
                title="YouTube video player"
                width="560"
              />
            </div>
          </section>

          <section>
            <p className="aboutComponents__content__details__copy">
              The Indian digital payments story has truly captured the {"world's"} imagination. From the largest towns
              to the remotest villages, there is a payments revolution being driven by the penetration of mobile phones
              and data.
            </p>
          </section>

          <section>
            <p className="aboutComponents__content__details__copy">
              When PhonePe started 5 years back, we were constantly looking for definitive data sources on digital
              payments in India. Some of the questions we were seeking answers to were - How are consumers truly using
              digital payments? What are the top cases? Are kiranas across Tier 2 and 3 getting a facelift with the
              penetration of QR codes? <br />
              This year as we became {"India's"} largest digital payments platform with 46% UPI market share, we decided
              to demystify the what, why and how of digital payments in India.
            </p>
          </section>

          <section>
            <p className="aboutComponents__content__details__copy">
              This year, as we crossed 2000 Cr. transactions and 30 Crore registered users, we thought as {"India's "}
              largest digital payments platform with 46% UPI market share, we have a ring-side view of how India sends,
              spends, manages and grows its money. So it was time to demystify and share the what, why and how of
              digital payments in India.
            </p>
          </section>

          <section>
            <p className="aboutComponents__content__details__copy">
              PhonePe Pulse is your window to the world of how India transacts with interesting trends, deep insights
              and in-depth analysis based on our data put together by the PhonePe team.
            </p>
          </section>

          <section>
            <div className="aboutComponents__content__details__videoWrapper">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                frameBorder="0"
                height="315"
                src="https://www.youtube.com/embed/c_1H6vivsiA?rel=0"
                title="YouTube video player"
                width="560"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default IndexPage;
