const path = require("path");

const css_aliases = {
  styles: "src/styles",
  images: "src/images",
};

module.exports = {
  syntax: "postcss-scss",
  plugins: [
    require("postcss-import")({
      resolve: (id, basedir) => {
        let aliasFound = false;
        for (let alias in css_aliases) {
          if (id.indexOf(alias) === 0) {
            id = id.replace(alias, css_aliases[alias]);
            aliasFound = true;
            break;
          }
        }
        if (aliasFound) return path.join(__dirname, id);
        return path.join(basedir, id);
      },
    }),
    // require('precss')(),
    require("postcss-url")({
      /**
       * Resolve alias to relative path
       * @param {*} options
       * @returns relative file path from active directory (not the project root i.e. __dirname) to image
       */
      url: options => {
        let { url, absolutePath } = options;
        for (let alias in css_aliases) {
          if (url.indexOf(alias) === 0) {
            url = url.replace(alias, css_aliases[alias]);
            const currentDir = absolutePath.split(alias)[0];
            url = path.relative(currentDir, url);
            break;
          }
        }
        return url;
      },
    }),
    require("postcss-nested"),
    require("postcss-simple-vars"),
    require("autoprefixer"),
    require("postcss-preset-env")(),
    require("postcss-mixins"),
    require("postcss-pxtorem"),
  ],
};
