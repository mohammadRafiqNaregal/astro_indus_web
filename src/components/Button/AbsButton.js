import React from "react";
import classNames from "classnames";
import WhiteArrow from "../../images/white-arrow.svg";
import "./Button.css";
const AbsButton = ({ btnText, pagePath, btnStyle, btnArrowFlag }) => {
    return (
        <a href={pagePath} className="btn-container" target="_blank">
            <span className={classNames("btn-container__btn", btnStyle)}>
                <span>{btnText}</span>
                {btnArrowFlag ? (
                    <span className="arrow">
                        <img src={WhiteArrow} />
                    </span>
                ) : null}
            </span>
        </a>
    );
};

export default AbsButton;

AbsButton.defaultProps = {
    pagePath: "/",
    btnStyle: "",
    btnArrowFlag: true,
};
