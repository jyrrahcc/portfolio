import { describe, expect, it } from "vitest";
import { shouldPublishUniverseUiState } from "./universe-scroll-bridge";
import type { UniverseChapterState } from "./project-universe-layout";

const base: UniverseChapterState = {
  scrollProgress: 0.5,
  moveProgress: 0.4,
  focusIndex: 1,
  segmentProgress: 0.2,
  introOpacity: 0,
  panelOpacity: 1,
  focusZoom: 1,
  contentReveal: 1,
  isIntro: false,
};

describe("universe scroll bridge", () => {
  it("skips react updates for tiny opacity deltas", () => {
    expect(
      shouldPublishUniverseUiState(base, { ...base, panelOpacity: 0.97 }),
    ).toBe(false);
  });

  it("publishes when focus index changes", () => {
    expect(
      shouldPublishUniverseUiState(base, { ...base, focusIndex: 2 }),
    ).toBe(true);
  });

  it("publishes when move progress advances enough for CSS transforms", () => {
    expect(
      shouldPublishUniverseUiState(base, { ...base, moveProgress: 0.44 }),
    ).toBe(true);
  });
});
