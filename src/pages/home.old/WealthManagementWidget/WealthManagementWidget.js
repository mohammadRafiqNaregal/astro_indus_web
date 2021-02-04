import React from "react";
import { useStaticQuery, graphql, Link } from "gatsby";
import Img from "gatsby-image";

import Button from "../../../components/Button/Button";

import WidgetContainer from "../../../components/WidgetContainer/WidgetContainer";
import WhiteArrow from "../../../images/white-arrow.svg";
import PurpleArrow from "../../../images/purple-arrow.svg";

import "./WealthManagementWidget.css";

const WealthManagementWidget = () => {
    const data = useStaticQuery(graphql`
        query WealthManagementWidgetQuery {
            mobileImage: file(relativePath: { eq: "fs-homepage-mobile.png" }) {
                childImageSharp {
                    fluid {
                        aspectRatio
                        base64
                        srcSet
                    }
                }
            }

            desktopImage: file(
                relativePath: { eq: "fs-homepage-desktop.png" }
            ) {
                childImageSharp {
                    fluid {
                        aspectRatio
                        base64
                        srcSet
                    }
                }
            }
        }
    `);

    let sources = [
        data.desktopImage.childImageSharp.fluid,
        {
            ...data.mobileImage.childImageSharp.fluid,
            media: `(max-width: 600px)`,
        },
    ];

    return (
        <WidgetContainer stylesClass="phonepe-wealth-hp__container">
            <div className="phonepe-wealth-hp">
                <div className="phonepe-wealth-hp__img-container">
                    <Img
                        fluid={sources}
                        imgStyle={{
                            objectFit: "contain",
                            height: "100%",
                        }}
                    />
                </div>
                <div className="phonepe-wealth-hp__content">
                    <h3>INTRODUCING</h3>
                    <h2>
                        Our Investment <br />
                        &amp; Insurance Solutions
                    </h2>
                    <p>
                        Invest money, secure your wealth and achieve your
                        financial goals!
                    </p>
                    <Link
                        to="/wealth-management/"
                        className="wphp-btn-container"
                    >
                        <span className="wphp-btn-container__btn">
                            <span>Know More</span>

                            <span className="arrow arrow-purple">
                                <img src={PurpleArrow} />
                            </span>
                            <span className="arrow arrow-white">
                                <img src={WhiteArrow} />
                            </span>
                        </span>
                    </Link>
                </div>
            </div>
        </WidgetContainer>
    );
};

export default WealthManagementWidget;
