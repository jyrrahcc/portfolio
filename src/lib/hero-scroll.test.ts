import { describe, expect, it } from "vitest";
import { getHeroMotionState } from "./hero-scroll";

describe("hero scroll motion state", () => {
  it("clamps negative progress to intro state", () => {
    const state = getHeroMotionState(-0.3);
    expect(state.depth).toBeCloseTo(0.15);
    expect(state.cameraDrift).toBeCloseTo(0);
  });

  it("maps midpoint progress to active scene drift", () => {
    const state = getHeroMotionState(0.5);
    expect(state.depth).toBeGreaterThan(0.3);
    expect(state.cameraDrift).toBeGreaterThan(0.2);
  });

  it("caps values at final stage", () => {
    const state = getHeroMotionState(1.5);
    expect(state.depth).toBeCloseTo(0.75);
    expect(state.ambientIntensity).toBeCloseTo(0.8);
  });
});
