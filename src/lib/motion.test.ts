import { afterEach, describe, expect, test, vi } from "vitest";
import { REDUCED_MOTION_QUERY, prefersReducedMotion } from "./motion";

describe("prefersReducedMotion", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("follows the reduced-motion media query", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query === REDUCED_MOTION_QUERY, media: query }));
    expect(prefersReducedMotion()).toBe(true);
  });

  test("is false when the browser cannot answer the query", () => {
    vi.stubGlobal("matchMedia", undefined);
    expect(prefersReducedMotion()).toBe(false);
  });
});
