export interface HeroMotionState {
  depth: number;
  cameraDrift: number;
  ambientIntensity: number;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const getHeroMotionState = (progress: number): HeroMotionState => {
  const safe = clamp(progress);

  return {
    depth: 0.15 + safe * 0.6,
    cameraDrift: safe * 0.45,
    ambientIntensity: 0.35 + safe * 0.45,
  };
};
