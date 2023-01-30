import React from "react";

import PropTypes from "prop-types";

export default function HTML(props) {
  return (
    <html {...props.htmlAttributes}>
      <head>
        <meta charSet="utf-8" />

        <meta content="ie=edge" httpEquiv="x-ua-compatible" />

        <meta
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
          data-react-helmet="true"
          name="viewport"
        />

        {props.headComponents}
      </head>

      <body {...props.bodyAttributes}>
        {props.preBodyComponents}

        <div dangerouslySetInnerHTML={{ __html: props.body }} id="___gatsby" key="body" />

        {props.postBodyComponents}
      </body>
    </html>
  );
}

HTML.propTypes = {
  htmlAttributes: PropTypes.object,
  headComponents: PropTypes.array,
  bodyAttributes: PropTypes.object,
  preBodyComponents: PropTypes.array,
  body: PropTypes.string,
  postBodyComponents: PropTypes.array,
};
