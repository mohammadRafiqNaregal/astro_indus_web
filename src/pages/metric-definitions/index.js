import React from "react";

import { list } from "data/metrics-definitions";
import "./index.css";

function MetricsDefinitions() {
  return (
    <div className="metrics__definitions">
      <div className="metrics__definitions__content">
        <h2 className="metrics__definitions__content__title">Metric definitions</h2>

        <ul className="metrics__definitions__content__grid">
          {list?.map((item, index) => {
            return (
              <li className="metrics__definitions__content__grid__item" key={index}>
                <div className="metrics__definitions__content__grid__item__content">
                  <h3 className="metrics__definitions__content__grid__item__content__title">
                    {item.subtitle}

                    <span>{item.title}</span>
                  </h3>

                  <p className="metrics__definitions__content__grid__item__content__copy">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default MetricsDefinitions;
