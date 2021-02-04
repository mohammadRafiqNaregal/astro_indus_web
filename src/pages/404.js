import React, { useEffect, useRef } from "react";
import { Link } from "gatsby";
import Layout from "../components/Layout/Layout";
import SEO from "../components/seo";
import WidgetContainer from "../components/WidgetContainer/WidgetContainer";
import VideoPoster from "../images/404/404-static-image.png";

import "./404.css";

const NotFoundPage = () => {
    let video404Ref = useRef(null);
    useEffect(() => {
        video404Ref.current.play();
    });
    return (
        <Layout>
            <WidgetContainer stylesClass="not_found_container">
                <div className="not_found">
                    <SEO title="404: Not found" />
                    <div className="not_found__video">
                        <video
                            autoplay
                            loop
                            preload
                            muted
                            ref={video404Ref}
                            poster={VideoPoster}
                            disableRemotePlayback
                            playsInline
                        >
                            <source
                                src="https://website.phonepe.com/assets/404/404-animation-mob-2x.mp4"
                                type="video/mp4"
                                media="(max-width: 600px)"
                            />
                            <source
                                src="https://website.phonepe.com/assets/404/404-animation-web-2x.mp4"
                                type="video/mp4"
                            />
                        </video>
                    </div>
                    <div className="not_found__content">
                        <h1>Uh-oh!</h1>
                        <p>
                            We're having trouble finding the page you're looking
                            for. Try going back to the
                            <Link to="/">homepage</Link> or see our
                            <a href="https://support.phonepe.com/">
                                Help Center
                            </a>
                            for more information.
                        </p>
                    </div>
                </div>
            </WidgetContainer>
        </Layout>
    );
};

export default NotFoundPage;
