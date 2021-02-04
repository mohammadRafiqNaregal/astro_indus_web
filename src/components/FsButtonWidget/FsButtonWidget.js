import React from "react";
import AbsButton from "../Button/AbsButton";

import "./FsButtonWidget.css";

const FsButtonWidget = ({ pageDeepLink, btnText }) => (
    <div className="fs__btn-container">
        <div className="fs__btn-container__dta">
            <AbsButton
                btnText="Download the app"
                btnStyle="btnStyle"
                pagePath="https://phon.pe/phonepeStoreLink"
                btnArrowFlag={false}
            />
        </div>
        <div className="fs__btn-container__gtp">
            <AbsButton
                btnText={btnText}
                btnStyle="btnStyle"
                pagePath={pageDeepLink}
                btnArrowFlag={false}
            />
        </div>
    </div>
);

export default FsButtonWidget;

FsButtonWidget.defaultProps = {
    pageDeepLink: "https://phon.pe/phonepeStoreLink",
    btnText: "Invest Now",
};
