import { HERO_VISUAL } from "@/constants/hero-visual";

export interface HeroMotionState {
  depth: number;
  cameraDrift: number;
  ambientIntensity: number;
  shiftX: number;
  shiftY: number;
  scale: number;
  orbitSpeed: number;
  cameraZ: number;
  lookAtX: number;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/** Smoothstep + power curve so scroll motion feels gradual */
export const easeHeroScroll = (progress: number) => {
  const safe = clamp(progress);
  return Math.pow(safe * safe * (3 - 2 * safe), 1.45);
};

export const getHeroMotionState = (progress: number): HeroMotionState => {
  const t = easeHeroScroll(progress);
  const { cluster, camera } = HERO_VISUAL;

  return {
    depth: 0.08 + t * 0.2,
    cameraDrift: t * 0.12,
    ambientIntensity: 0.38 + t * 0.3,
    shiftX: cluster.xStart - t * (cluster.xStart - cluster.xEnd),
    shiftY: 0.03 - t * 0.05,
    scale: cluster.scaleStart + t * (cluster.scaleEnd - cluster.scaleStart),
    orbitSpeed: 0.14 + t * 0.08,
    cameraZ: 5.35 - t * 0.3,
    lookAtX:
      camera.lookAtStart[0] +
      t * (camera.lookAtEnd[0] - camera.lookAtStart[0]),
  };
};
