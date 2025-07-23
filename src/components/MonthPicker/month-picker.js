import React, { memo, useCallback, useEffect, useState } from "react";

import { navigate } from "gatsby";
import PropTypes from "prop-types";

import "./month-picker.css";

import Global from "helpers/constants/global";

const list = [
  { quarter: '1', year: 2018 },
  { quarter: '2', year: 2018 },
  { quarter: '3', year: 2018 },
  { quarter: '4', year: 2018 },
  { quarter: '1', year: 2019 },
  { quarter: '2', year: 2019 },
  { quarter: '3', year: 2019 },
  { quarter: '4', year: 2019 },
  { quarter: '1', year: 2020 },
  { quarter: '2', year: 2020 },
  { quarter: '3', year: 2020 },
  { quarter: '4', year: 2020 },
  { quarter: '1', year: 2021 },
  { quarter: '2', year: 2021 },
  { quarter: '3', year: 2021 },
  { quarter: '4', year: 2021 },
  { quarter: '1', year: 2022 },
  { quarter: '2', year: 2022 },
  { quarter: '3', year: 2022 },
  { quarter: '4', year: 2022 },
  { quarter: '1', year: 2023 },
  { quarter: '2', year: 2023 },
  { quarter: '3', year: 2023 },
  { quarter: '4', year: 2023 },
  { quarter: '1', year: 2024 },
  { quarter: '2', year: 2024 },
  { quarter: '3', year: 2024 },
  { quarter: '4', year: 2024 },
]

export const monthsMap = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

let years = [];

export const quartersMonthsMap = {
  1: "(Jan - Mar)",
  2: "(Apr - Jun)",
  3: "(Jul - Sep)",
  4: "(Oct - Dec)",
};
export const quartersOptions = [1, 2, 3, 4].map(q => ({
  value: q,
  text: `Q${q} ${quartersMonthsMap[q]}`,
}));

const date = new Date();
const currentYear = date.getFullYear();
let pristine = true;

const getMonthYearFromTimestampRange = (props, short = false) => {
  const { from, to } = props || {};

  if (!from || !to) return {};
  const date = new Date(to);

  const month = Global.MONTHS[date.getMonth() + 1];
  const year = date.getFullYear()?.toString();

  return {
    month: short ? month?.substr(0, 3) : month,
    year: short ? year.toString().substr(2) : year,
  };
};

const MonthPickerComponent = memo(props => {
  const { filters, meta } = props;
  const { quarters } = (meta && meta[`${filters.viewType}s`][currentYear]) || {};
  const {
    onQuarterChange,
    autoSelectYear = currentYear,
    autoSelectQuarter = quarters && quarters[quarters.length],
    active,
    changeActive,
  } = props;

  const [isOpen, setIsOpen] = React.useState(typeof active === "boolean" ? active : false);

  useEffect(() => {
    handleToggle(typeof active === "boolean" ? active : isOpen);
  }, [active]);

  useEffect(() => {
    if (typeof changeActive === "function") changeActive(isOpen);
    if (isOpen) {
      setSelectedYear(autoSelectYear);
      setSelectedQuarter(autoSelectQuarter);
    }
  }, [isOpen]);

  const { viewType = "" } = filters;

  const viewTypeMap = `${viewType}s`.toLowerCase();

  const availableYears = meta && meta[viewTypeMap];

  years = Object.keys(availableYears || {});
  const [, setSelectedQuarter] = React.useState(autoSelectQuarter);
  const [selectedYear, setSelectedYear] = React.useState(autoSelectYear);

  const handleQuarterChange = useCallback(
    selectedValue => {
      if (selectedValue.year === undefined) return;

      if (pristine) return;

      typeof onQuarterChange === "function" && onQuarterChange(selectedValue);
      handleToggle(false);
    },
    [onQuarterChange]
  );

  const updateYear = value => {
    if (value === selectedYear) return;

    setSelectedYear(value);

    pristine = false;
  };

  const updateQuarter = useCallback(
    e => {
      const newValue = e?.target?.value;
      setSelectedQuarter(() => {
        pristine = false;
        handleQuarterChange({ quarter: newValue, year: selectedYear });
        return newValue;
      });
    },
    [selectedYear]
  );

  const [currIndex, setCurrIndex] = useState(0);

  useEffect(() => {
    if (currIndex >= list.length) return;
    const id = setTimeout(() => {
      console.log('doing it');
      navigate(`/explore/user/${list[currIndex].year}/${list[currIndex].quarter}/`);
      // handleQuarterChange({ quarter: '2', year: 2020 });
      setCurrIndex(currIndex + 1);
    }, 500);

    return () => {
      clearTimeout(id);
    }
  }, [handleQuarterChange, currIndex, setCurrIndex])

  const handleToggle = useCallback(open => {
    setIsOpen(open);
  }, []);

  const handleDropdownLabelClick = useCallback(() => {
    handleToggle(!isOpen);
  }, [isOpen]);

  const checkDisabled = useCallback((quarter, year) => {
    let disabled = false;
    const availableQuarters = meta[viewTypeMap][year]?.quarters;
    if (!availableQuarters.includes(quarter)) {
      disabled = true;
    }

    return disabled;
  });

  const prevYear = useCallback(() => {
    const currentIndex = years.findIndex(year => Number(year) === Number(selectedYear));
    if (currentIndex <= 0) return;
    updateYear(years[currentIndex - 1]);
  });

  const nextYear = useCallback(() => {
    const currentIndex = years.findIndex(year => Number(year) === Number(selectedYear));
    if (currentIndex >= years.length - 1) return;
    updateYear(years[currentIndex + 1]);
  });

  const currentYearIndex = years.findIndex(year => Number(year) === Number(selectedYear));

  return (
    <div className="monthWrapper">
      <label
        className={`monthWrapper__header__selOption ${isOpen ? "open" : "no-open"}`}
        htmlFor="toggleMonthPicker"
        onClick={handleDropdownLabelClick}
      >
        <span>
          Q{autoSelectQuarter} {autoSelectYear}
        </span>
      </label>

      {isOpen ? (
        <div className="monthWrapper__header__selOption__details details">
          <div className="monthWrapper__header__selOption__details__year">
            <button className="previous" disabled={currentYearIndex <= 0} onClick={prevYear}>
              {" "}
            </button>

            <div className="animateLeft">{selectedYear}</div>

            <button className="next" disabled={currentYearIndex >= years.length - 1} onClick={nextYear}>
              {" "}
            </button>
          </div>

          <div className="monthWrapper__header__selOption__details__month">
            {quartersOptions.map((quarter, index) => (
              <button
                className={
                  quarter.value === autoSelectQuarter && Number(selectedYear) === Number(autoSelectYear)
                    ? "selected"
                    : ""
                }
                disabled={checkDisabled(quarter.value, selectedYear)}
                key={index}
                onClick={updateQuarter}
                value={quarter.value}
              >
                {quarter.text}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
});

MonthPickerComponent.displayName = "MonthPickerComponent";

MonthPickerComponent.propTypes = {
  filters: PropTypes.shape({
    viewType: PropTypes.string.isRequired,
  }).isRequired,
  meta: PropTypes.any, // TODO
  onQuarterChange: PropTypes.func.isRequired,
  autoSelectYear: PropTypes.number,
  autoSelectQuarter: PropTypes.number.isRequired,
  active: PropTypes.bool,
  changeActive: PropTypes.func,
};

export default MonthPickerComponent;
export { getMonthYearFromTimestampRange };
