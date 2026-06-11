import { describe, expect, it } from "vitest";
import {
  getAboutBeatPhaseState,
  getAboutSnapPoints,
  getActiveBeatId,
  getActiveBeatIndex,
  getBeatLocalProgress,
  getSnappedProgress,
  isBeatVisible,
  getBeatSegment,
} from "./about-scroll";

describe("about-scroll", () => {
  it("maps progress to beat indices", () => {
    expect(getActiveBeatIndex(0.05)).toBe(0);
    expect(getActiveBeatIndex(0.25)).toBe(1);
    expect(getActiveBeatIndex(0.45)).toBe(2);
  });

  it("shows only one beat at a time", () => {
    expect(isBeatVisible(1, 0.25)).toBe(true);
    expect(isBeatVisible(0, 0.25)).toBe(false);
  });

  it("snaps to nearest beat center", () => {
    expect(getSnappedProgress(0.24)).toBeCloseTo(0.3, 1);
  });

  it("moves 3D anchor per beat with visible deltas", () => {
    const ignite = getAboutBeatPhaseState(0.1);
    const builder = getAboutBeatPhaseState(0.3);
    const proof = getAboutBeatPhaseState(0.5);
    expect(builder.coreX).toBeGreaterThan(ignite.coreX);
    expect(proof.coreY).toBeGreaterThan(builder.coreY);
    expect(proof.orbitSpread).toBeGreaterThan(ignite.orbitSpread);
  });

  it("provides snap points at segment centers", () => {
    const snaps = getAboutSnapPoints();
    expect(snaps).toHaveLength(5);
    expect(snaps[0]).toBeCloseTo(0.09, 2);
  });

  it("returns beat ids from progress", () => {
    expect(getActiveBeatId(0.05)).toBe("ignite");
    expect(getActiveBeatId(0.45)).toBe("proof");
  });

  it("derives local progress within segment", () => {
    const { center } = getBeatSegment(2);
    expect(getBeatLocalProgress(center, 2)).toBeCloseTo(0.5, 1);
  });
});
