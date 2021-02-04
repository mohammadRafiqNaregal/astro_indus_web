/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

// You can delete this file if you're not using it

exports.createPages = ({ actions, graphql }) => {
    // need createRedirect action in actions collection
    // to make the redirection magic happen.
    // https://www.gatsbyjs.org/docs/bound-action-creators/
    const { createRedirect } = actions;
    let homePage = "/";
    let redirectBatch = [
        { f: `/how-to-pay/`, t: `/how-to-pay/pay-by-phonepe/web/` },
        {
            f: `/how-to-pay/pay-by-phonepe/`,
            t: `/how-to-pay/pay-by-phonepe/web/`,
        },
    ];

    redirectBatch.forEach(({ f, t }) => {
        if (t === ``) {
            t = homePage;
        }
        createRedirect({
            fromPath: f,
            redirectInBrowser: true,
            toPath: t,
        });
    });
};

const fs = require("fs-extra");
const path = require("path");

exports.onPostBuild = ({ reporter }) => {
    reporter.info("copy translation files");
    fs.copySync(
        path.join(__dirname, "./src/locales"),
        path.join(__dirname, "./public/locales")
    );
};
