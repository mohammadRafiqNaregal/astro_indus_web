import React from "react";
import WidgetContainer from "../WidgetContainer/WidgetContainer";
import AbsButton from "../Button/AbsButton";

import "./FsBottomBanner.css";

const FsBottomBanner = ({ children, pageDeepLink, btnText }) => (
    <WidgetContainer stylesClass="fs-bb">
        <div className="fs-bb-content">
            {children}
            <div className="fs-bb__btn-container">
                <div className="fs-bb__btn-container__dta">
                    <AbsButton
                        btnText="Download the app"
                        btnStyle="btnStyle"
                        pagePath="https://phon.pe/phonepeStoreLink"
                        btnArrowFlag={true}
                    />
                </div>
                <div className="fs-bb__btn-container__gtp">
                    <AbsButton
                        btnText={btnText}
                        btnStyle="btnStyle"
                        pagePath={pageDeepLink}
                        btnArrowFlag={true}
                    />
                </div>
            </div>
        </div>
    </WidgetContainer>
);

export default FsBottomBanner;

FsBottomBanner.defaultProps = {
    pageDeepLink: "https://phon.pe/phonepeStoreLink",
    btnText: "Invest Now",
};
