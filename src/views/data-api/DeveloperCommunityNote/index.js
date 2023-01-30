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
        </p>
      </div>
    </section>
  );
}
