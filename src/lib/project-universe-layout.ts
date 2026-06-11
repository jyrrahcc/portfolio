import type { HorizontalStoryMetrics } from "@/lib/horizontal-story";

/** Longer pin than generic horizontal story — no snap; scroll carries you through each world. */
export const UNIVERSE_INTRO_HOLD_VH = 120;
export const UNIVERSE_STEP_VH = 300;
/** Dwell on project 01 after intro — planet + card grow before orbit advances. */
export const UNIVERSE_POST_INTRO_HOLD_VH = 300;
/** Extra scroll after the final project locks in — Contact only follows this hold. */
export const UNIVERSE_OUTRO_HOLD_VH = 320;

export interface UniverseStoryMetrics extends HorizontalStoryMetrics {
  postIntroHoldRatio: number;
  outroHoldRatio: number;
  /** Scroll progress where moveProgress begins (end of first-project dwell). */
  movePhaseStartRatio: number;
  /** Scroll progress where moveProgress reaches 1 (start of last-project dwell). */
  movePhaseEndRatio: number;
}

export const getUniverseStoryMetrics = (slides: number): UniverseStoryMetrics => {
  const steps = Math.max(slides - 1, 1);
  const pinScrollEndVh =
    UNIVERSE_INTRO_HOLD_VH +
    UNIVERSE_POST_INTRO_HOLD_VH +
    steps * UNIVERSE_STEP_VH +
    UNIVERSE_OUTRO_HOLD_VH;
  const postIntroHoldRatio = UNIVERSE_POST_INTRO_HOLD_VH / pinScrollEndVh;
  const outroHoldRatio = UNIVERSE_OUTRO_HOLD_VH / pinScrollEndVh;
  const introHoldRatio = UNIVERSE_INTRO_HOLD_VH / pinScrollEndVh;
  return {
    trackHeightVh: pinScrollEndVh,
    pinScrollEndVh,
    introHoldRatio,
    postIntroHoldRatio,
    outroHoldRatio,
    movePhaseStartRatio: introHoldRatio + postIntroHoldRatio,
    movePhaseEndRatio: 1 - outroHoldRatio,
  };
};

/** Movement 0–1; clamped at 0 during post-intro and at 1 during outro. */
export const getUniverseMoveProgress = (
  progress: number,
  introHoldRatio: number,
  postIntroHoldRatio: number,
  outroHoldRatio: number,
): number => {
  const scroll = clamp(progress);
  if (scroll <= introHoldRatio) return 0;

  const moveStart = introHoldRatio + postIntroHoldRatio;
  if (postIntroHoldRatio > 0 && scroll < moveStart) return 0;

  const moveEnd = 1 - outroHoldRatio;
  if (outroHoldRatio > 0 && scroll >= moveEnd) return 1;

  const moveSpan = moveEnd - moveStart;
  if (moveSpan <= 0) return 1;
  return clamp((scroll - moveStart) / moveSpan);
};

export interface OrbitPose {
  x: number;
  y: number;
  z: number;
}

export interface UniverseCardTransform {
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  rotationY: number;
}

export interface UniverseChapterState {
  scrollProgress: number;
  moveProgress: number;
  focusIndex: number;
  segmentProgress: number;
  introOpacity: number;
  panelOpacity: number;
  /** 0–1 zoom amount when a project is in focus (camera / hero scale) */
  focusZoom: number;
  /** 0 during intro hold, ramps to 1 so hero planet/card do not appear too early */
  contentReveal: number;
  isIntro: boolean;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/** Staging positions — deeper Z keeps orbit behind the hero card plane */
export const UNIVERSE_ORBIT_POSES: OrbitPose[] = [
  { x: -2.6, y: 0.55, z: -4.2 },
  { x: 2.3, y: 0.4, z: -3.9 },
  { x: -1.8, y: -0.9, z: -4.4 },
  { x: 2.6, y: -0.5, z: -3.8 },
  { x: 0.15, y: 1.05, z: -4.5 },
  { x: -0.7, y: -1.1, z: -4.1 },
];

/** Left-side hero staging — planet + preview image sit here when in focus */
export const UNIVERSE_FOCUS_LEFT = { x: -2.15, y: 0.1, z: 0.62 };
const CENTER = UNIVERSE_FOCUS_LEFT;

export const UNIVERSE_ACCENT_HEX: Record<string, string> = {
  "alumni-bazaar": "#6366f1",
  gogusto: "#22d3ee",
  "derive-travel": "#34d399",
  "crypto-wallet": "#f59e0b",
  "admin-platform": "#a78bfa",
  "workforce-360": "#3b82f6",
};

export const getUniverseAccent = (slug: string) =>
  UNIVERSE_ACCENT_HEX[slug] ?? "#22d8ff";

export interface UniversePlanetTransform {
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
}

/** Orbit “planet” markers — grow as their project enters focus (ExperienceOrbit-style). */
export const getPlanetTransform = (
  index: number,
  moveProgress: number,
  slideCount: number,
  contentReveal = 1,
): UniversePlanetTransform => {
  const orbit =
    UNIVERSE_ORBIT_POSES[index % UNIVERSE_ORBIT_POSES.length] ??
    UNIVERSE_ORBIT_POSES[0];
  if (slideCount <= 1) {
    return { x: orbit.x, y: orbit.y, z: orbit.z, scale: 0.55, opacity: 1 };
  }

  const focus = moveProgress * (slideCount - 1);
  const dist = Math.abs(focus - index);
  const proximity = clamp(1 - dist);
  const eased = easeInOutCubic(proximity) * clamp(contentReveal);

  return {
    x: lerp(orbit.x * 0.88, UNIVERSE_FOCUS_LEFT.x, eased),
    y: lerp(orbit.y * 0.88, UNIVERSE_FOCUS_LEFT.y, eased),
    z: lerp(orbit.z + 0.35, UNIVERSE_FOCUS_LEFT.z, eased),
    scale: lerp(0.12, 1.15, eased),
    opacity: lerp(0.22, 1, eased) * clamp(contentReveal),
  };
};

export const getCardTransform = (
  index: number,
  moveProgress: number,
  slideCount: number,
): UniverseCardTransform => {
  if (slideCount <= 1) {
    return { ...CENTER, scale: 1, opacity: 1, rotationY: 0 };
  }

  const focus = moveProgress * (slideCount - 1);
  const local = focus - index;
  const orbit =
    UNIVERSE_ORBIT_POSES[index % UNIVERSE_ORBIT_POSES.length] ??
    UNIVERSE_ORBIT_POSES[0];

  if (local < 0) {
    return {
      x: orbit.x * 0.7,
      y: orbit.y * 0.7,
      z: orbit.z - 0.6,
      scale: 0.26,
      opacity: 0.12,
      rotationY: orbit.x * 0.06,
    };
  }

  if (local > 1) {
    return {
      x: orbit.x,
      y: orbit.y,
      z: orbit.z,
      scale: 0.36,
      opacity: 0.28,
      rotationY: orbit.x * 0.1,
    };
  }

  const enterEnd = 0.28;
  const exitStart = 0.72;

  if (local < enterEnd) {
    const t = easeInOutCubic(local / enterEnd);
    return {
      x: lerp(orbit.x, CENTER.x, t),
      y: lerp(orbit.y, CENTER.y, t),
      z: lerp(orbit.z, CENTER.z, t),
      scale: lerp(0.25, 1.35, t),
      opacity: lerp(0, 1, Math.max(0, (t - 0.08) / 0.92)),
      rotationY: lerp(orbit.x * 0.1, 0, t),
    };
  }

  if (local < exitStart) {
    return { ...CENTER, scale: 1.35, opacity: 1, rotationY: 0 };
  }

  const t = easeInOutCubic((local - exitStart) / (1 - exitStart));
  return {
    x: lerp(CENTER.x, orbit.x * 0.75, t),
    y: lerp(CENTER.y, orbit.y * 0.75, t),
    z: lerp(CENTER.z, orbit.z - 0.5, t),
    scale: lerp(1.35, 0.2, t),
    opacity: lerp(1, 0, Math.min(1, t * 1.4)),
    rotationY: lerp(0, orbit.x * 0.08, t),
  };
};

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** Dead zone at segment midpoints — stops focusIndex flicker (card remount / animation restart). */
const FOCUS_SWITCH_MARGIN = 0.2;

export const getStableFocusIndex = (
  focusFloat: number,
  slideCount: number,
  currentIndex: number,
): number => {
  const max = Math.max(slideCount - 1, 0);
  const safe = Math.max(0, Math.min(max, focusFloat));
  if (slideCount <= 1) return 0;

  if (safe >= currentIndex + 0.5 + FOCUS_SWITCH_MARGIN) {
    return Math.min(max, currentIndex + 1);
  }
  if (safe <= currentIndex - 0.5 - FOCUS_SWITCH_MARGIN) {
    return Math.max(0, currentIndex - 1);
  }
  return currentIndex;
};

export const getUniverseChapterState = (
  scrollProgress: number,
  slideCount: number,
  introHoldRatio: number,
  previousFocusIndex = 0,
  postIntroHoldRatio = 0,
  outroHoldRatio = 0,
): UniverseChapterState => {
  const scroll = clamp(scrollProgress);
  const isIntro = scroll <= introHoldRatio;
  const moveStart = introHoldRatio + postIntroHoldRatio;
  const moveProgress = getUniverseMoveProgress(
    scroll,
    introHoldRatio,
    postIntroHoldRatio,
    outroHoldRatio,
  );
  const focusFloat = moveProgress * Math.max(slideCount - 1, 0);
  const focusIndex = getStableFocusIndex(
    focusFloat,
    slideCount,
    previousFocusIndex,
  );
  const segmentProgress =
    slideCount > 1 ? focusFloat - focusIndex : 0;

  const introOpacity = isIntro
    ? 1
    : clamp(1 - (scroll - introHoldRatio) / 0.08);

  const revealSpan = Math.max(moveStart - introHoldRatio, 0.001);
  const contentReveal = isIntro
    ? 0
    : scroll < moveStart
      ? clamp((scroll - introHoldRatio) / revealSpan)
      : 1;

  const focusAlignment =
    slideCount > 0 ? smoothstep(0.55, 0.12, Math.abs(focusFloat - focusIndex)) : 0;

  /** Matches active planet scale in getPlanetTransform — keeps card in sync with 3D zoom. */
  const planetGrow =
    !isIntro && slideCount > 0
      ? getPlanetTransform(
          focusIndex,
          moveProgress,
          slideCount,
          contentReveal,
        ).scale / 1.15
      : 0;

  const panelOpacity = isIntro ? 0 : focusAlignment * planetGrow;

  const focusZoom = panelOpacity;

  return {
    scrollProgress: scroll,
    moveProgress,
    focusIndex,
    segmentProgress,
    introOpacity,
    panelOpacity,
    focusZoom,
    contentReveal,
    isIntro,
  };
};

/** Discrete snap targets: intro home + each project focus along the pin. */
export const getUniverseSnapPoints = (slideCount: number): number[] => {
  const { movePhaseStartRatio: moveStart, movePhaseEndRatio: moveEnd } =
    getUniverseStoryMetrics(slideCount);
  if (slideCount <= 1) return [0, 1];
  const steps = slideCount - 1;
  const moveRange = moveEnd - moveStart;
  return [
    0,
    ...Array.from(
      { length: steps + 1 },
      (_, k) => moveStart + (k / steps) * moveRange,
    ),
  ];
};

const SNAP_AT_POINT_EPSILON = 0.012;

/**
 * Snap along scroll direction so releasing the wheel never pulls backward
 * (nearest-round snap was the main cause of “scroll down, jump up”).
 */
export const snapUniverseScrollProgressDirectional = (
  value: number,
  slideCount: number,
  _introHoldRatio: number,
  direction: 1 | -1,
): number => {
  const points = getUniverseSnapPoints(slideCount);
  const safe = clamp(value);

  const atPoint = points.find((p) => Math.abs(safe - p) < SNAP_AT_POINT_EPSILON);
  if (atPoint !== undefined) return atPoint;

  if (direction > 0) {
    const ahead = points.find((p) => p > safe + SNAP_AT_POINT_EPSILON);
    return ahead ?? points[points.length - 1];
  }

  const behind = [...points].reverse().find((p) => p < safe - SNAP_AT_POINT_EPSILON);
  return behind ?? points[0];
};

/** @deprecated Prefer directional snap with Lenis — kept for tests / utilities */
export const snapUniverseScrollProgress = (
  value: number,
  slideCount: number,
  introHoldRatio: number,
): number =>
  snapUniverseScrollProgressDirectional(value, slideCount, introHoldRatio, 1);
