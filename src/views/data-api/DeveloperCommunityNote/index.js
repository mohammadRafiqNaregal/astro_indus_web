import React from "react";

import DotsSquare from "components/DotsSquare";

import "./index.css";

export function DeveloperCommunityNote() {
  return (
    <section className="developer-note-section-wrapper">
      <DotsSquare className="developer-note-section-wrapper-dotsSquare" />

      <div className="developer-note-section-container max-content-width">
        <p className="info-text">
          To unleash the power of information and to give back to the ecosystem and the{" "}
          <strong>developer community</strong>, we decided to open the anonymised aggregate data sets that demystify the
          what, why and how of digital payments in India. Licensed under the{" "}
          <strong className="underline">CDLA-Permissive-2.0 open data license</strong>, the PhonePe Pulse Dataset API is
          a first-of-its-kind open data initiative in the payments space.
          <p className="disclaimer">
            <strong> Disclaimer : </strong>PhonePe (including its affiliates) does not guarantee, make any
            representation or warranty as to the accuracy, usefulness, reliability, completeness or currency of the data
            published on this website. The data published here is based on PhonePe's internal data (as may be available
            on the date of publication) and PhonePe, without any undertaking to update this published data, reserves the
            right to make changes including methodologies or attributes such as location, categories, user demographics
            etc. Nothing on this website shall be construed as definitive forecasts and reference to any specific
            product, process or service by any trade name, trademark, manufacturer or otherwise does not constitute or
            imply its endorsement or recommendation by PhonePe. The user may, at his/her sole discretion, rely on this
            published data for any purpose and without holding PhonePe liable for any loss, damage, cost or expense
            he/she incurs by relying on such information. Use or reproduction of this published data by the user shall
            be as permitted under applicable law.
          </p>
        </p>
      </div>
    </section>
  );
}
