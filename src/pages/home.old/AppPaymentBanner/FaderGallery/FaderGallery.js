import React from "react";
import "./FaderGallery.css";
import requestInterval from "../../../../helpers/RequestInterval";
import Button from "../../../../components/Button/Button";

class FaderGallery extends React.Component {
    constructor(props) {
        super(props);
        this.timer = null;
        this.start = true;
        this.state = {
            activeIndex: 0,
            nextIndex: 1,
        };
    }

    componentDidMount() {
        this.timer = requestInterval(this.rotateItems, 4800);
    }

    rotateItems = () => {
        this.setState(state => {
            let newActiveIndex =
                state.activeIndex === this.props.items.length - 1
                    ? 0
                    : state.activeIndex + 1;
            let newNextIndex =
                newActiveIndex === this.props.items.length - 1
                    ? 0
                    : newActiveIndex + 1;
            return {
                activeIndex: newActiveIndex,
                nextIndex: newNextIndex,
            };
        });
        this.start = false;
    };

    getClx(idx) {
        let clx = "fader-gallery-item";
        if (idx === this.state.activeIndex) {
            clx = clx + " fade-out";
        }
        return clx;
    }

    getStyle(idx) {
        let styles = {
            opacity: 1,
            zIndex: -1,
        };
        if (idx === this.state.activeIndex) {
            styles = {
                opacity: 1,
                zIndex: 1,
            };
        } else if (idx === this.state.nextIndex) {
            styles = {
                opacity: 1,
                zIndex: 0,
            };
        }
        return styles;
    }

    getItems() {
        return (
            this.props.items &&
            this.props.items.map((item, idx) => {
                return (
                    <div>
                        <div
                            className={this.getClx(idx)}
                            style={this.getStyle(idx)}
                            key={idx}
                        >
                            {item}
                        </div>
                    </div>
                );
            })
        );
    }

    render() {
        return (
            <div className="fader-gallery-container">
                {this.getItems()}
                <div class="fader-cta-container">
                    <div className="hand-image">
                        <div className="btn-container">
                            <Button
                                btnText="Get the App"
                                pagePath="/app-download#merchant-download"
                                btnStyle="btnStyle"
                                btnArrowFlag={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default FaderGallery;
