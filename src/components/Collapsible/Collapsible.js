import React, { Component } from "react";
import CollapsibleItem from "./CollapsibleItem";

import "./Collapsible.css";

class Collapsible extends Component {
    constructor(props) {
        super(props);
        const openSections = {};
        this.props.children.forEach(child => {
            if (child.props.isOpen) {
                openSections[child.props.label] = true;
            }
        });

        this.state = { openSections };
    }

    onClick = label => {
        const { allowMultipleOpen } = this.props;
        const { openSections } = this.state;
        const isOpen = !!openSections[label];

        if (allowMultipleOpen) {
            this.setState({
                openSections: {
                    ...openSections,
                    [label]: !isOpen,
                },
            });
        } else {
            this.setState({
                openSections: {
                    [label]: !isOpen,
                },
            });
        }
    };

    render() {
        const { children } = this.props;
        const { openSections } = this.state;

        return (
            <div>
                {children.map(child => (
                    <CollapsibleItem
                        isOpen={!!openSections[child.props.label]}
                        label={child.props.label}
                        onClick={this.onClick}
                    >
                        {child.props.children}
                    </CollapsibleItem>
                ))}
            </div>
        );
    }
}

Collapsible.defaultProps = {
    allowMultipleOpen: false,
};
export default Collapsible;
