import { describe, expect, it } from "vitest";
import { HERO_VISUAL } from "@/constants/hero-visual";
import { easeHeroScroll, getHeroMotionState } from "./hero-scroll";

describe("hero scroll motion state", () => {
  it("starts with cluster on the right (high shiftX)", () => {
    const state = getHeroMotionState(0);
    expect(state.shiftX).toBeCloseTo(HERO_VISUAL.cluster.xStart);
    expect(state.lookAtX).toBeCloseTo(HERO_VISUAL.camera.lookAtStart[0]);
  });

  it("eases scroll so midpoint is still early in the motion curve", () => {
    expect(easeHeroScroll(0.5)).toBeLessThan(0.5);
  });

  it("moves cluster toward center and scales up with progress", () => {
    const early = getHeroMotionState(0.12);
    const late = getHeroMotionState(0.88);
    expect(late.shiftX).toBeLessThan(early.shiftX);
    expect(late.scale).toBeGreaterThan(early.scale);
    expect(late.lookAtX).toBeGreaterThan(early.lookAtX);
  });

  it("caps values at final stage", () => {
    const state = getHeroMotionState(1.5);
    expect(state.shiftX).toBeCloseTo(HERO_VISUAL.cluster.xEnd);
    expect(state.scale).toBeCloseTo(HERO_VISUAL.cluster.scaleEnd, 1);
  });
});
