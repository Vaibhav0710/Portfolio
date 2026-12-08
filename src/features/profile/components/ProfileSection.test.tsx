import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { ProfileSection } from "./ProfileSection";

const renderPortraits = () => {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(<ProfileSection />);
  return [...container.querySelectorAll<HTMLImageElement>('img[alt^="Portrait"]')];
};

const classesOf = (image: HTMLImageElement | undefined) => image?.className.split(" ") ?? [];

describe("ProfileSection portrait", () => {
  test("the light photo shows in light mode and hides in dark mode", () => {
    const light = renderPortraits().find((image) => image.getAttribute("src")?.endsWith("theme=light"));

    expect(classesOf(light)).toContain("dark:hidden");
    expect(classesOf(light)).not.toContain("hidden");
  });

  test("the dark photo hides in light mode and shows in dark mode", () => {
    const dark = renderPortraits().find((image) => image.getAttribute("src")?.endsWith("theme=dark"));

    expect(classesOf(dark)).toEqual(expect.arrayContaining(["hidden", "dark:block"]));
  });
});
