import React, { Component } from "react";
import Tab from "./ContactTab";

import "./ContactTabWidget.css";
class ContactTabWidget extends Component {
    state = {
        activeTab: this.props.children[0].props.label,
    };

    onClickTabItem = tab => {
        this.setState({ activeTab: tab });
    };

    render() {
        const { children } = this.props;
        const { activeTab } = this.state;
        return (
            <div className="cu-tabs">
                <ol className="cu-tab-list">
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
                <div className="cu-tab-content">
                    {children.map(child => {
                        if (child.props.label !== activeTab) return undefined;
                        return child.props.children;
                    })}
                </div>
            </div>
        );
    }
}

export default ContactTabWidget;
