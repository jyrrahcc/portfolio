import type { AboutBeatId } from "@/constants/about-narrative";
import {
  ABOUT_SCROLL,
  ABOUT_STORY_BEATS,
} from "@/constants/about-narrative";

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const ABOUT_BEAT_THRESHOLDS = ABOUT_SCROLL.beatThresholds;

export const ABOUT_BEAT_COUNT = ABOUT_STORY_BEATS.length;

export const getBeatSegment = (beatIndex: number) => {
  const start = ABOUT_BEAT_THRESHOLDS[beatIndex] ?? 0;
  const end = ABOUT_BEAT_THRESHOLDS[beatIndex + 1] ?? 1;
  const center = (start + end) / 2;
  return { start, end, center, duration: end - start };
};

export const getAboutSnapPoints = (): number[] =>
  ABOUT_STORY_BEATS.map((_, i) => getBeatSegment(i).center);

export const getSnappedProgress = (progress: number): number => {
  const safe = clamp(progress);
  const points = getAboutSnapPoints();
  let nearest = points[0];
  let minDist = Infinity;
  for (const point of points) {
    const dist = Math.abs(safe - point);
    if (dist < minDist) {
      minDist = dist;
      nearest = point;
    }
  }
  return nearest;
};

export const getActiveBeatIndex = (progress: number): number => {
  const safe = clamp(progress);
  for (let i = ABOUT_BEAT_THRESHOLDS.length - 2; i >= 0; i -= 1) {
    if (safe >= ABOUT_BEAT_THRESHOLDS[i]) return i;
  }
  return 0;
};

export const getActiveBeatId = (progress: number): AboutBeatId => {
  const index = getActiveBeatIndex(progress);
  return ABOUT_STORY_BEATS[index]?.id ?? "ignite";
};

export const isBeatVisible = (
  beatIndex: number,
  progress: number,
): boolean => getActiveBeatIndex(progress) === beatIndex;

export const getBeatLocalProgress = (
  progress: number,
  beatIndex?: number,
): number => {
  const index = beatIndex ?? getActiveBeatIndex(progress);
  const { start, end } = getBeatSegment(index);
  if (end <= start) return 0;
  return clamp((progress - start) / (end - start));
};

/** @deprecated Use isBeatVisible */
export const getBeatOpacity = (
  progress: number,
  beatIndex: number,
): number => (isBeatVisible(beatIndex, progress) ? 1 : 0);

export type AboutBeatPhase = AboutBeatId;

/** Distinct 3D pose per beat — large deltas so motion reads on scroll. */
const BEAT_ANCHORS: readonly {
  coreX: number;
  coreY: number;
  coreScale: number;
  orbitSpread: number;
  coreRotation: number;
  rotationSpeed: number;
  ringOpacity: number;
  satelliteScale: number;
  cameraZ: number;
}[] = [
  { coreX: 0.45, coreY: 0.32, coreScale: 0.72, orbitSpread: 0.5, coreRotation: 0, rotationSpeed: 0.05, ringOpacity: 0.85, satelliteScale: 0.8, cameraZ: 4.65 },
  { coreX: 0.78, coreY: 0.44, coreScale: 0.92, orbitSpread: 0.82, coreRotation: 0.55, rotationSpeed: 0.07, ringOpacity: 1, satelliteScale: 1, cameraZ: 4.25 },
  { coreX: 1.05, coreY: 0.52, coreScale: 1.1, orbitSpread: 1.15, coreRotation: 1.05, rotationSpeed: 0.09, ringOpacity: 1, satelliteScale: 1.18, cameraZ: 3.85 },
  { coreX: 1.22, coreY: 0.58, coreScale: 1.06, orbitSpread: 1.38, coreRotation: 1.65, rotationSpeed: 0.11, ringOpacity: 0.92, satelliteScale: 1.28, cameraZ: 3.95 },
  { coreX: 0.95, coreY: 0.48, coreScale: 0.65, orbitSpread: 0.4, coreRotation: 2.1, rotationSpeed: 0.04, ringOpacity: 0.35, satelliteScale: 0.55, cameraZ: 5.15 },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpAnchor = (
  from: (typeof BEAT_ANCHORS)[number],
  to: (typeof BEAT_ANCHORS)[number],
  t: number,
) => ({
  coreX: lerp(from.coreX, to.coreX, t),
  coreY: lerp(from.coreY, to.coreY, t),
  coreScale: lerp(from.coreScale, to.coreScale, t),
  orbitSpread: lerp(from.orbitSpread, to.orbitSpread, t),
  coreRotation: lerp(from.coreRotation, to.coreRotation, t),
  rotationSpeed: lerp(from.rotationSpeed, to.rotationSpeed, t),
  ringOpacity: lerp(from.ringOpacity, to.ringOpacity, t),
  satelliteScale: lerp(from.satelliteScale, to.satelliteScale, t),
  cameraZ: lerp(from.cameraZ, to.cameraZ, t),
});

export interface AboutBeatPhaseState {
  phase: AboutBeatPhase;
  coreScale: number;
  cameraZ: number;
  orbitSpread: number;
  coreRotation: number;
  rotationSpeed: number;
  portalOpacity: number;
  ringOpacity: number;
  satelliteScale: number;
  coreX: number;
  coreY: number;
  /** 0–1 for CSS portal nudge */
  portalShiftX: number;
  portalShiftY: number;
}

export const getAboutBeatPhaseState = (
  progress: number,
): AboutBeatPhaseState => {
  const safe = clamp(progress);
  const index = getActiveBeatIndex(safe);
  const local = getBeatLocalProgress(safe, index);
  const phase = getActiveBeatId(safe);

  const from = BEAT_ANCHORS[index] ?? BEAT_ANCHORS[0];
  const to = BEAT_ANCHORS[Math.min(index + 1, BEAT_ANCHORS.length - 1)];
  const anchor = lerpAnchor(from, to, local);

  const portalOpacity = safe > 0.9 ? 1 - (safe - 0.9) * 9 : 1;

  return {
    phase,
    portalOpacity: clamp(portalOpacity),
    ...anchor,
    portalShiftX: (anchor.coreX - 0.45) / 0.8,
    portalShiftY: (anchor.coreY - 0.32) / 0.3,
  };
};

/** @deprecated */
export const getAboutMotionState = (progress: number) => {
  const s = getAboutBeatPhaseState(progress);
  return {
    depth: s.coreScale - 0.5,
    coreRotation: s.coreRotation,
    orbitSpread: s.orbitSpread,
    portalOpacity: s.portalOpacity,
  };
};
