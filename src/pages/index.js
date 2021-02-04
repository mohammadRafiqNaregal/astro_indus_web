import React from "react";
import HomePage from "./home";
import ExplorePage from "./explore";
import { Router } from "@reach/router";
class IndexPage extends React.Component {
    render() {
        return (
            <Router>
                <HomePage path="/" />
                <ExplorePage path="/explore" />
            </Router>
        );
    }
}

export default IndexPage;