import React, { Component } from "react";
import Tab from "./Tab";

import "./TabWidget.css";

class Tabs extends Component {
    state = {
        activeTab: this.props.children[0].props.label,
    };

    onClickTabItem = tab => {
        this.setState({ activeTab: tab });
    };

    render() {
        const { children, TabsHeaderTitle } = this.props;
        const { activeTab } = this.state;
        return (
            <div className="tabs">
                <h2>{TabsHeaderTitle}</h2>
                <ol className="tab-list">
                    {children.map(child => {
                        const { label } = child.props;

                        return (
                            <Tab
                                activeTab={activeTab}
                                key={label}
                                label={label}
                                onClick={this.onClickTabItem}
                            />
                        );
                    })}
                </ol>
                <div className="tab-content">
                    {children.map(child => {
                        if (child.props.label !== activeTab) return undefined;
                        return child.props.children;
                    })}
                </div>
            </div>
        );
    }
}

export default Tabs;
