import React from "react";
import WidgetContainer from "../WidgetContainer/WidgetContainer";
import FsButtonWidget from "../FsButtonWidget/FsButtonWidget";

import dotPills from "../../images/wealth/pills/high-returns.png";

import "./FsBenefitsWidget.css";

const FsBenefitsWidget = ({
    pageTitle,
    pageDeepLink,
    pageBtnText,
    pageContent,
}) => {
    return (
        <WidgetContainer stylesClass="fs-benefits">
            <div className="fs-benefits__pills">
                <img src={dotPills} alt="pills icon" />
            </div>
            <h1>{pageTitle}</h1>
            <div className="fs-benefits__container">
                {pageContent.map(child => (
                    <section>
                        {child.length % 2 === 0 ? (
                            child.map(({ fsIcon, fsContent }) => (
                                <article>
                                    <img src={fsIcon} alt="" />
                                    <p>{fsContent}</p>
                                </article>
                            ))
                        ) : (
                            <>
                                <article>
                                    <img src={child[0].fsIcon} alt="" />
                                    <p>{child[0].fsContent}</p>
                                </article>
                                <article></article>
                            </>
                        )}
                    </section>
                ))}
            </div>
            <FsButtonWidget pageDeepLink={pageDeepLink} btnText={pageBtnText} />
        </WidgetContainer>
    );
};

export default FsBenefitsWidget;
