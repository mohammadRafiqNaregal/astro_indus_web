import React, { useEffect, useState } from "react";

import PropTypes from "prop-types";

import "./index.css";

function SelectElement(props) {
  const { text, selectedValue, onChange, children, list, active, changeActive, disabled } = props;

  const [open, setOpen] = useState(typeof active == "boolean" ? active : false);
  const handleToggle = () => setOpen(!open);

  const handleChange = e => {
    const value = e?.currentTarget?.getAttribute("value");
    handleToggle();
    if (typeof onChange === "function") {
      onChange(value);
    }
  };

  useEffect(() => {
    setOpen(typeof active === "boolean" ? active : open);
  }, [active]);

  useEffect(() => {
    if (typeof changeActive === "function") changeActive(open);
  }, [open]);

  return (
    <div>
      <label className={`selOption ${open ? "open" : "close"} ${disabled ? "disabled" : ""}`} onClick={handleToggle}>
        <span>{text || list?.find(item => item.value === selectedValue)?.text}</span>
      </label>

      {open && !children ? (
        <div className="selectOptionsWrap">
          <div className="selectOptionsWrap__content">
            <ul>
              {list.map(({ value, text }, index) => {
                return (
                  value !== selectedValue && (
                    <li key={index} onClick={handleChange} value={value}>
                      {text}
                    </li>
                  )
                );
              })}
            </ul>
          </div>
        </div>
      ) : null}

      {open ? children : null}
    </div>
  );
}

SelectElement.propTypes = {
  text: PropTypes.string,
  selectedValue: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  children: PropTypes.any, // TODO
  list: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    })
  ).isRequired,
  active: PropTypes.bool,
  changeActive: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default SelectElement;
