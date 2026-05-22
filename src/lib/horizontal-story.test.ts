import { describe, expect, it } from "vitest";
import { getActiveStoryIndex, getHorizontalTranslatePercent } from "./horizontal-story";

describe("horizontal story helpers", () => {
  it("returns zero translate at start", () => {
    expect(getHorizontalTranslatePercent({ progress: 0, slides: 5 })).toBe(0);
  });

  it("returns full translate at end", () => {
    expect(getHorizontalTranslatePercent({ progress: 1, slides: 5 })).toBe(-400);
  });

  it("derives active index from progress", () => {
    expect(getActiveStoryIndex({ progress: 0.52, slides: 5 })).toBe(2);
  });
});
