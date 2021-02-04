/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from "react";
import PropTypes from "prop-types";
import { useStaticQuery, graphql } from "gatsby";

import Footer from "../Footer";
import Header from "../Header";
import SEO from "../seo";

const Layout = ({ children, fullWidthHeader, showHeader = true, showFooter = true }) => {
    const data = useStaticQuery(graphql`
        query SiteTitleQuery {
            site {
                siteMetadata {
                    title
                }
            }
        }
    `);
    console.log("showHeader, showFooter", showHeader, showFooter);
    return (
        <>
            <SEO />
            {showHeader ? <Header fullWidthHeader={fullWidthHeader} /> : null}
            <main>{children}</main>
            {showFooter ? <Footer /> : null}
        </>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};

Layout.defaultProps = {
    showHeader: true,
    showFooter: true,
    fullWidthHeader: false,
};

export default Layout;
