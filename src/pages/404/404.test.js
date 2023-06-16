import React from "react";

import { render } from "@testing-library/react";

import NotFoundPage from ".";

let spy, spy1;
beforeAll(() => {
  spy = jest.spyOn(document, "getElementsByClassName");
  spy1 = jest.spyOn(document, "querySelector");
});

beforeAll(() => {
  jest.clearAllMocks();
});

describe("NotFoundPage component", () => {
  it("should be defined", () => {
    const { getByTestId } = render(<NotFoundPage />);
    expect(getByTestId("not_found_page")).toBeDefined();
  });

  it("remove duplicate layout div", () => {
    const newDiv = document.createElement("div");
    newDiv.className = "layout";
    const contentDiv = document.createElement("div");
    contentDiv.className = "content";
    const childDiv = document.createElement("div");
    childDiv.className = "layout";
    childDiv.setAttribute("data-testid", "duplicate-layout");
    contentDiv.appendChild(childDiv);
    newDiv.appendChild(contentDiv);
    document.body.appendChild(newDiv);
    spy.mockReturnValueOnce([newDiv, newDiv]);
    spy1.mockReturnValueOnce(childDiv);
    const { getByTestId } = render(<NotFoundPage />);
    expect(getByTestId("duplicate-layout").classList.contains("layout")).toBe(false);
  });
});
