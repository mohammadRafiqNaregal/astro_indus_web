import React, { useCallback, useEffect, useRef, useState } from "react";

import { GatsbyImage } from "gatsby-plugin-image";
import PropTypes from "prop-types";

import Button from "components/Button";
import DotsSquare from "components/DotsSquare";
import LinkComponent from "components/LinkComponent";

import "./index.css";

const cardIDs = ["l6", "l5", "l4", "l3", "l2", "l1", "m", "r1", "r2", "r3", "r4", "r5", "r6"];

const loaderAnimations = [...new Array(13).fill("0").map((_, i) => `${i < 2 || i > 10 ? "r4" : cardIDs[i]}load`)];

const animattionsArr = [
  [
    `l4load`,
    `anim_l6_l5`,
    `anim_l6_l4`,
    ...new Array(10).fill(0).map((_, i) => `anim_${cardIDs[i]}_${cardIDs[i + 3]}`),
  ],
  [`l4load`, `anim_l6_l5`, ...new Array(11).fill(0).map((_, i) => `anim_${cardIDs[i]}_${cardIDs[i + 2]}`)],
  [`l4load`, ...new Array(12).fill(0).map((_, i) => `anim_${cardIDs[i]}_${cardIDs[i + 1]}`)],
  [...new Array(13).fill("")],
  [...new Array(12).fill(0).map((_, i) => `anim_${cardIDs[i + 1]}_${cardIDs[i]}`), `r4load`],
  [...new Array(11).fill(0).map((_, i) => `anim_${cardIDs[i + 2]}_${cardIDs[i]}`), `anim_r6_r5`, `r4load`],
  [
    ...new Array(10).fill(0).map((_, i) => `anim_${cardIDs[i + 3]}_${cardIDs[i]}`),
    `anim_r6_r4`,
    `anim_r6_r5`,
    `r4load`,
  ],
];

/**
 * Randomise elements of an array
 * @param {Array} arr array to be randomised
 * @param {Boolean} inPlace in-place or return a new array
 */
const randomiseArray = (arr, inPlace = true) => {
  const newArr = new Array(arr.length).fill(0);
  const indexes = new Array(arr.length).fill(0).map((_, i) => i);
  let j = 0;
  while (indexes.length > 0) {
    const pick = Math.floor(Math.random() * indexes.length); // [0, length-1]
    newArr[j++] = arr[indexes[pick]];
    indexes.splice(pick, 1);
  }
  if (!inPlace) return newArr;
  for (let i = 0; i < arr.length; ++i) {
    arr[i] = newArr[i];
  }
};

const transitionDuration = 500;

function Page({ pageContext }) {
  const { cardData: CardData = [] } = pageContext;

  const [left, setLeft] = useState(CardData.length - 3);

  const animations = useRef([...new Array(13).fill("0")]);
  const keyOff = useRef(0);

  const inTransition = useRef(false);

  const [data2, setData2] = useState([...CardData, ...CardData]);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const updateLeft = useCallback(
    dir => () => {
      if (dir < -3 || dir > 3 || inTransition.current) return;
      inTransition.current = true;
      animations.current = animattionsArr[dir + 3];
      setLeft(left => (left + dir + CardData.length) % CardData.length);
      setTimeout(() => {
        inTransition.current = false;
      }, transitionDuration);
    },
    [CardData.length, setLeft, inTransition]
  );

  const randomise = useCallback(() => {
    if (inTransition.current) return;
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    inTransition.current = true;
    animations.current = loaderAnimations;
    const randomized_data = randomiseArray(CardData, false);
    keyOff.current += data2.length;
    setData2([...randomized_data, ...randomized_data]);
    setTimeout(() => {
      inTransition.current = false;
    }, transitionDuration);
  }, [inTransition, setData2, animations, keyOff, CardData, data2.length]);

  useEffect(() => {
    if (!window) return;
    const keyHandler = e => {
      if (e.keyCode === 37) {
        // left arrow
        updateLeft(-1)();
      } else if (e.keyCode === 39) {
        // right arrow
        updateLeft(1)();
      }
    };
    window.addEventListener("keydown", keyHandler);

    return () => {
      window.removeEventListener("keydown", keyHandler);
    };
  }, [updateLeft]);

  const handleTouch = useCallback(
    type => e => {
      if (type === "end") {
        const diffX = e.changedTouches[0].screenX - touchStartX.current;
        const diffY = e.changedTouches[0].screenY - touchStartY.current;
        if (Math.abs(diffY) > 0.6 * Math.abs(diffX)) return;

        if (diffX > 10) {
          updateLeft(-1)();
        } else if (diffX < -10) {
          updateLeft(1)();
        }
      }
      touchStartX.current = e.changedTouches[0].screenX;
      touchStartY.current = e.changedTouches[0].screenY;
    },
    [touchStartX, touchStartY, updateLeft]
  );

  return (
    <div className="fun-facts-container">
      <div className="page-top">
        <div className="page-title">FUN FACTS</div>

        <Button
          className="randomise-button randomise-button-desk"
          onClick={randomise}
          text="RANDOMISE"
          trackingId="RANDOMISE"
        />
      </div>

      <div className="cards" onTouchEnd={handleTouch("end")} onTouchStart={handleTouch("start")}>
        <div className="cards-origin">
          {data2.map(
            ({ link, img, title }, i) =>
              i >= left &&
              i < left + 13 && (
                <div
                  className={`card card-${i % CardData.length} ${cardIDs[i - left] ?? "no-display"}`}
                  key={(i % CardData.length) + keyOff.current}
                  onClick={updateLeft(i - (left + 6))}
                  style={{
                    animationName: animations.current[i - left],
                  }}
                >
                  <GatsbyImage alt="" className="card-image" image={img} layout="constrained" placeholder="blurred" />

                  {link ? (
                    <LinkComponent
                      className={`card-link ${i === left + 6 ? "visible" : ""}`}
                      url={link}
                      trackingId={title}
                    >
                      View more
                    </LinkComponent>
                  ) : null}
                </div>
              )
          )}
        </div>

        <DotsSquare className="cards-section-dotsSquare" />

        <DotsSquare className="fun-facts-container-dotsSquare" />
      </div>

      <div className="card-info" key={left + 6}>
        <div className="heading">{data2[left + 6].heading}</div>

        <div className="title">{data2[left + 6].title}</div>

        <div className="description">{data2[left + 6].description}</div>
      </div>

      <div className="randomise-button randomise-button-mob" onClick={randomise}>
        RANDOMISE
      </div>

      <br />
    </div>
  );
}

Page.propTypes = {
  pageContext: PropTypes.shape({
    cardData: PropTypes.array.isRequired,
  }).isRequired,
};

export default Page;
