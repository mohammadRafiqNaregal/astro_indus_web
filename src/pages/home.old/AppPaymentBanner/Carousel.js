import React from "react";
import "./Carousel.css";
import requestInterval from "../../../helpers/RequestInterval";
import verge from "verge";

class Carousel extends React.Component {
    constructor(props) {
        super(props);
        this.carouselRef = React.createRef();
        this.firstItemRef = React.createRef();
        this.timer = null;
        this.itemWidth = this.getItemWidth();
        this.iteration = 0;
        this.start = true;
        this.state = {
            activeIndex: 0,
            counter: 0,
        };
    }

    getItemWidth() {
        const viewportWidth = verge.viewportW();
        if (viewportWidth > 600) {
            return 1920;
        } else {
            return viewportWidth;
        }
    }

    componentDidMount() {
        this.carouselRef.current.addEventListener(
            "transitionend",
            this.sliceItems
        );
        this.firstItemRef = this.carouselRef.current.childNodes[
            this.state.activeIndex
        ];
        this.timer = requestInterval(this.rotateItems, 5000);
    }

    sliceItems = () => {
        this.firstItemRef.style.transform = `translateX(${this.getActiveTransition()}px)`;
        this.firstItemRef = this.carouselRef.current.childNodes[
            this.state.activeIndex
        ];
    };

    componentWillUnmount() {
        window.cancelAnimationFrame(this.timer);
    }

    getActiveTransition = () => {
        return (
            this.iteration * this.itemWidth * this.props.items.length +
            this.props.items.length * this.itemWidth
        );
    };

    rotateItems = () => {
        let newActiveIndex =
            this.state.activeIndex === this.props.items.length - 1
                ? 0
                : this.state.activeIndex + 1;
        if (this.state.activeIndex === 0 && !this.start) {
            this.iteration = this.iteration + 1;
        }
        let newCounter = this.state.counter + 1;
        this.setState(state => ({
            counter: newCounter,
            activeIndex: newActiveIndex,
        }));
        this.start = false;
    };

    getItems = () => {
        return (
            this.props.items &&
            this.props.items.map((item, idx) => {
                return (
                    <div
                        className="carousel-item"
                        key={idx}
                        style={{ width: this.itemWidth }}
                    >
                        {item}
                    </div>
                );
            })
        );
    };

    render() {
        return (
            <>
                <div className="carousel-container">
                    <div
                        className="carousel-items"
                        ref={this.carouselRef}
                        style={{
                            transform: `translateX(-${this.state.counter *
                                this.itemWidth}px)`,
                        }}
                    >
                        {this.getItems()}
                    </div>
                </div>
            </>
        );
    }
}

export default Carousel;
