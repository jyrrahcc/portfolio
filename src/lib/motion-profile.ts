export type MotionTier = "low" | "medium" | "high";

export interface MotionCapabilityInput {
  reducedMotion: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  isMobile: boolean;
  webglSupported?: boolean;
}

export interface MotionFeatureInput {
  tier: MotionTier;
  reducedMotion: boolean;
}

export interface MotionFeatureFlags {
  enableWebGL: boolean;
  /** Full R3F Project Universe — high tier only; medium uses lightweight CSS path */
  enableUniverseWebGL: boolean;
  enableHorizontalStory: boolean;
  enableAmbientEffects: boolean;
  enableSoundFx: boolean;
}

export interface MotionProfile {
  reducedMotion: boolean;
  tier: MotionTier;
  features: MotionFeatureFlags;
}

export const classifyMotionTier = ({
  reducedMotion,
  deviceMemory,
  hardwareConcurrency,
  isMobile,
}: MotionCapabilityInput): MotionTier => {
  if (reducedMotion) return "low";

  const memory = deviceMemory ?? 4;
  const cores = hardwareConcurrency ?? 4;

  if (isMobile && (memory <= 4 || cores <= 4)) return "low";
  if (memory >= 8 && cores >= 8 && !isMobile) return "high";
  return "medium";
};

export const getMotionFeatureFlags = ({
  tier,
  reducedMotion,
}: MotionFeatureInput): MotionFeatureFlags => {
  if (reducedMotion) {
    return {
      enableWebGL: false,
      enableUniverseWebGL: false,
      enableHorizontalStory: false,
      enableAmbientEffects: false,
      enableSoundFx: false,
    };
  }

  return {
    enableWebGL: tier !== "low",
    enableUniverseWebGL: tier === "high",
    enableHorizontalStory: tier !== "low",
    enableAmbientEffects: tier === "high",
    enableSoundFx: tier !== "low",
  };
};

export const buildMotionProfile = (
  input: MotionCapabilityInput,
): MotionProfile => {
  const tier = classifyMotionTier(input);
  const baseFeatures = getMotionFeatureFlags({
    tier,
    reducedMotion: input.reducedMotion,
  });

  return {
    reducedMotion: input.reducedMotion,
    tier,
    features: {
      ...baseFeatures,
      enableWebGL:
        baseFeatures.enableWebGL && input.webglSupported !== false,
    },
  };
};
