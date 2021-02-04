module.exports = {
    plugins: [
        require("postcss-import")(),
        require("precss")(),
        require("postcss-url")(),
        require("autoprefixer")(),
        require("postcss-preset-env")(),
    ],
};
