import React from "react";
import { Helmet } from "react-helmet";

class GoogleCaptcha extends React.Component {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        if (typeof window !== "undefined") {
            window.verifyCallback = this.verifyCallback;
            window.captchaExpiredCallback = this.captchaExpiredCallback;
        }
    }

    verifyCallback = captcha => {
        this.props.verifyCallbackFromParent(captcha);
    };

    captchaExpiredCallback = res => {
        this.props.captchaxpiredCallbackFromParent();
    };

    ResetCaptcha() {
        window.grecaptcha.reset();
    }

    render() {
        return (
            <>
                <Helmet>
                    <script
                        src={`https://www.google.com/recaptcha/api.js`}
                        async
                        defer
                    ></script>
                </Helmet>
                <div
                    class="g-recaptcha"
                    data-sitekey="6Lf_qEcUAAAAAEoYNKeA2eJdCCCU4guF-we0UjFL"
                    data-callback="verifyCallback"
                    ref="captcha"
                    id="captcha"
                    data-expired-callback="captchaExpiredCallback"
                ></div>
            </>
        );
    }
}

export default GoogleCaptcha;
