import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { OtherProjects } from "./OtherProjects";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

describe("OtherProjects", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<OtherProjects />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  test("shows the LLM connector card first, then the courier card", () => {
    const titles = [...container.querySelectorAll("article h2")].map((heading) => heading.textContent);

    expect(titles).toEqual(["LLM connector", "Courier management system"]);
  });

  test("each card links to its repository", () => {
    const links = [...container.querySelectorAll("article a")].map((link) => link.getAttribute("href"));

    expect(links).toEqual([
      "https://github.com/Vaibhav0710/LLM_Connector_BoilerPlate",
      "https://github.com/Vaibhav0710/Courier-management-system",
    ]);
  });
});
