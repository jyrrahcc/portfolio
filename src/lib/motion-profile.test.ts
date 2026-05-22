import { describe, expect, it } from "vitest";
import {
  buildMotionProfile,
  classifyMotionTier,
  getMotionFeatureFlags,
} from "./motion-profile";

describe("motion profile", () => {
  it("classifies low-end devices as low tier", () => {
    const tier = classifyMotionTier({
      reducedMotion: false,
      deviceMemory: 2,
      hardwareConcurrency: 2,
      isMobile: true,
    });

    expect(tier).toBe("low");
  });

  it("classifies capable desktops as high tier", () => {
    const tier = classifyMotionTier({
      reducedMotion: false,
      deviceMemory: 8,
      hardwareConcurrency: 8,
      isMobile: false,
    });

    expect(tier).toBe("high");
  });

  it("disables immersive effects for reduced motion", () => {
    const flags = getMotionFeatureFlags({
      tier: "high",
      reducedMotion: true,
    });

    expect(flags.enableWebGL).toBe(false);
    expect(flags.enableAmbientEffects).toBe(false);
    expect(flags.enableSoundFx).toBe(false);
  });

  it("disables WebGL feature when browser support is unavailable", () => {
    const profile = buildMotionProfile({
      reducedMotion: false,
      hardwareConcurrency: 8,
      deviceMemory: 8,
      isMobile: false,
      webglSupported: false,
    });

    expect(profile.features.enableWebGL).toBe(false);
    expect(profile.features.enableHorizontalStory).toBe(true);
  });

  it("builds a consistent profile from browser-like capabilities", () => {
    const profile = buildMotionProfile({
      reducedMotion: false,
      hardwareConcurrency: 12,
      deviceMemory: 16,
      isMobile: false,
    });

    expect(profile.tier).toBe("high");
    expect(profile.features.enableWebGL).toBe(true);
    expect(profile.features.enableHorizontalStory).toBe(true);
  });
});
