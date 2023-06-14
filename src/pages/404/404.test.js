import React from "react";

import { render } from "@testing-library/react";

import NotFoundPage from ".";

describe("NotFoundPage component", () => {
  it("should expose a function", () => {
    const { getByTestId } = render(<NotFoundPage />);
    expect(getByTestId("not_found_page")).toBeDefined();
  });
});
