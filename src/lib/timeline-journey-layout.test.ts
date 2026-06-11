import { describe, expect, it } from "vitest";
import {
  getCardStackStyle,
  getScrollProgressForStep,
  getTimelineCardSlideX,
  getTimelineChapterState,
  getTimelineHeaderOpacity,
  getTimelineStoryMetrics,
} from "./timeline-journey-layout";

describe("timeline journey layout", () => {
  it("allocates intro plus step scroll distance", () => {
    const metrics = getTimelineStoryMetrics(3);
    expect(metrics.pinScrollEndVh).toBe(14 + 2 * 72 + 48);
    expect(metrics.trackHeightVh).toBe(100);
    expect(metrics.introHoldRatio).toBeGreaterThan(0);
    expect(metrics.introHoldRatio).toBeLessThan(0.5);
  });

  it("focuses one chapter at a time after intro", () => {
    const metrics = getTimelineStoryMetrics(3);
    const mid = getTimelineChapterState(
      metrics.introHoldRatio + 0.35 * (1 - metrics.introHoldRatio),
      3,
      metrics.introHoldRatio,
      metrics.outroHoldRatio,
    );
    expect(mid.focusIndex).toBeGreaterThanOrEqual(0);
    expect(mid.focusIndex).toBeLessThanOrEqual(2);
  });

  it("emphasizes the active card in the stack", () => {
    const active = getCardStackStyle(1, { focusIndex: 1, segmentProgress: 0 }, 3);
    const distant = getCardStackStyle(0, { focusIndex: 1, segmentProgress: 0 }, 3);
    expect(active.opacity).toBeGreaterThan(distant.opacity);
    expect(active.scale).toBeGreaterThan(distant.scale);
  });

  it("keeps title visible while compacting and slides cards from the right", () => {
    const metrics = getTimelineStoryMetrics(3);
    expect(getTimelineHeaderOpacity(0, metrics.introHoldRatio)).toBe(1);
    expect(getTimelineHeaderOpacity(0.2, metrics.introHoldRatio)).toBe(1);
    const compact = getTimelineChapterState(0.15, 3, metrics.introHoldRatio, metrics.outroHoldRatio);
    expect(compact.headerCompact).toBe(true);
    expect(compact.headerSlideY).toBeLessThanOrEqual(0);
    expect(getTimelineCardSlideX(0)).toBe(32);
    expect(getTimelineCardSlideX(1)).toBe(0);
  });

  it("maps step index to scroll progress", () => {
    const metrics = getTimelineStoryMetrics(3);
    const last = getScrollProgressForStep(2, 3, metrics.introHoldRatio, metrics.outroHoldRatio);
    expect(last).toBeGreaterThan(metrics.introHoldRatio);
  });
});
