import React, { Component } from "react";

class Tab extends Component {
    onClick = () => {
        const { label, onClick } = this.props;
        onClick(label);
    };

    addActiveClassName = (activeTab, label) => {
        let className = "tab-list-item";
        if (activeTab === label) {
            className += " tab-list-active";
        }

        return className;
    };

    render() {
        const { activeTab, label } = this.props;
        return (
            <li
                className={this.addActiveClassName(activeTab, label)}
                onClick={this.onClick}
            >
                {label}
            </li>
        );
    }
}

export default Tab;
