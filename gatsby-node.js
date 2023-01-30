require("dotenv").config({
  path: `.env.${process.env.BUILD_ENV}`,
});

const requireEsm = require("esm")(module);

module.exports = requireEsm("./gatsby-node.esm.js");
