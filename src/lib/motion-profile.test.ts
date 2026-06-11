import { describe, expect, it } from "vitest";
import { buildMotionProfile, classifyMotionTier } from "./motion-profile";

describe("motion profile", () => {
  it("enables horizontal story on medium desktop tier", () => {
    const profile = buildMotionProfile({
      reducedMotion: false,
      isMobile: false,
      deviceMemory: 8,
      hardwareConcurrency: 8,
      webglSupported: true,
    });
    expect(profile.tier).toBe("high");
    expect(profile.features.enableHorizontalStory).toBe(true);
    expect(profile.features.enableUniverseWebGL).toBe(true);
  });

  it("uses CSS project universe on medium tier without full WebGL scene", () => {
    const profile = buildMotionProfile({
      reducedMotion: false,
      isMobile: false,
      deviceMemory: 6,
      hardwareConcurrency: 6,
      webglSupported: true,
    });
    expect(profile.tier).toBe("medium");
    expect(profile.features.enableHorizontalStory).toBe(true);
    expect(profile.features.enableUniverseWebGL).toBe(false);
    expect(profile.features.enableWebGL).toBe(true);
  });

  it("disables horizontal story when reduced motion is preferred", () => {
    const profile = buildMotionProfile({
      reducedMotion: true,
      isMobile: false,
      deviceMemory: 16,
      hardwareConcurrency: 12,
      webglSupported: true,
    });
    expect(profile.features.enableHorizontalStory).toBe(false);
  });

  it("classifies mobile with limited hardware as low tier", () => {
    expect(
      classifyMotionTier({
        reducedMotion: false,
        isMobile: true,
        deviceMemory: 4,
        hardwareConcurrency: 4,
      }),
    ).toBe("low");
  });
});
