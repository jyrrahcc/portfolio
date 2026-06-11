import { describe, expect, it } from "vitest";
import {
  getActiveStoryIndex,
  getHorizontalMoveProgress,
  getHorizontalStoryMetrics,
  getHorizontalTranslatePercent,
  HORIZONTAL_INTRO_HOLD_VH,
  HORIZONTAL_STEP_VH,
} from "./horizontal-story";

describe("horizontal story helpers", () => {
  it("allocates more scroll distance per project than the old 100vh step", () => {
    const metrics = getHorizontalStoryMetrics(5);
    expect(metrics.pinScrollEndVh).toBe(
      HORIZONTAL_INTRO_HOLD_VH + 4 * HORIZONTAL_STEP_VH,
    );
    expect(metrics.pinScrollEndVh).toBeGreaterThan(400);
  });

  it("maps movement progress after intro hold", () => {
    const hold = getHorizontalStoryMetrics(5).introHoldRatio;
    expect(getHorizontalMoveProgress(0, hold)).toBe(0);
    expect(getHorizontalMoveProgress(hold, hold)).toBe(0);
    expect(getHorizontalMoveProgress(1, hold)).toBe(1);
  });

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
