import React from "react";
import WidgetContainer from "../../../components/WidgetContainer/WidgetContainer";
import "./InThePressWidget.css";

import Button from "../../../components/Button/Button";

const InThePressWidget = () => {
    return (
        <WidgetContainer stylesClass="in-the-press-container">
            <div className="in-the-press-container__head-content">
                <h2>In the Press</h2>
                <p>Read what the press has to say about us.</p>
            </div>
            <div className="in-the-press-container__card-container">
                <div
                    className="in-the-press-container__card-container__card"
                    id="card-one"
                >
                    <a
                        href="https://yourstory.com/2020/12/fintech-startup-phonepe-launches-vernacular-voice-notifications-business-app"
                        target="_blank"
                    >
                        <p>22 December</p>
                        <h2 className="in-the-press-container__card-container__card__title">
                            PhonePe introduces vernacular voice notifications on
                            business app
                        </h2>
                        <p className="in-the-press-container__card-container__card__subtext ">
                            PhonePe on Tuesday said its business app will now be
                            able to alert merchants about payments in over
                            nine...
                        </p>
                        <div className="in-the-press-container__card-container__card__el-wrapper">
                            <div className="in-the-press-container__card-container__card__el-wrapper__pointer-el">
                                <div>
                                    <span>YourStory</span>
                                </div>
                                <div>
                                    <span className="arrow-el">&#8594;</span>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
                <div className="in-the-press-container__card-container__card">
                    <a
                        href="https://www.livemint.com/insurance/news/phonepeicici-pru-new-term-insurance-policy-premium-starts-from-rs-149-features-benefits-11609925062715.html"
                        target="_blank"
                    >
                        <p>07 January</p>
                        <h2 className="in-the-press-container__card-container__card__title">
                            PhonePe-ICICI Pru new term insurance policy: Premium
                            starts from ₹149. Features, benefits
                        </h2>
                        <p className="in-the-press-container__card-container__card__subtext ">
                            PhonePe, one of the most popular digital payments
                            platform in India, joined hands with ICICI
                            Prudential...
                        </p>
                        <div className="in-the-press-container__card-container__card__el-wrapper">
                            <div className="in-the-press-container__card-container__card__el-wrapper__pointer-el">
                                <div>
                                    <span>Livemint</span>
                                </div>
                                <div>
                                    <span className="arrow-el">&#8594;</span>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
                <div
                    className="in-the-press-container__card-container__card"
                    id="card-three"
                >
                    <a
                        href="https://www.thehindubusinessline.com/news/phonepe-partners-with-hyderabad-metro-to-offer-cashless-rides/article33270344.ece"
                        target="_blank"
                    >
                        <p>07 December</p>

                        <h2 className="in-the-press-container__card-container__card__title">
                            PhonePe partners with Hyderabad Metro to offer
                            cashless rides
                        </h2>
                        <p className="in-the-press-container__card-container__card__subtext ">
                            payments platform PhonePe on Monday announced that
                            it has partnered with L&amp;T Metro Rail
                            (Hyderabad)...
                        </p>
                        <div className="in-the-press-container__card-container__card__el-wrapper">
                            <div className="in-the-press-container__card-container__card__el-wrapper__pointer-el">
                                <div>
                                    <span>Business Line</span>
                                </div>
                                <div>
                                    <span className="arrow-el">&#8594;</span>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
            <div className="in-the-press-container__btn">
                <Button btnText="See All News" pagePath="/press/" />
            </div>
        </WidgetContainer>
    );
};
export default InThePressWidget;
