
/** Scroll beat where the section title is full-size before compacting */
export const TIMELINE_INTRO_HOLD_VH = 14;
export const TIMELINE_STEP_VH = 72;
/** Scroll hold for the last step before the section unpins */
export const TIMELINE_OUTRO_HOLD_VH = 48;
/** Pin panel only; scroll distance comes from ScrollTrigger end + pinSpacing */
export const TIMELINE_PIN_PANEL_VH = 100;

export interface TimelineStoryMetrics {
  trackHeightVh: number;
  pinScrollEndVh: number;
  introHoldRatio: number;
  outroHoldRatio: number;
}

export interface TimelineChapterState {
  scrollProgress: number;
  moveProgress: number;
  focusIndex: number;
  segmentProgress: number;
  introOpacity: number;
  /** Title visibility (stays on screen; compacts instead of disappearing) */
  headerOpacity: number;
  /** True after intro — smaller title, subtitle hidden */
  headerCompact: boolean;
  /** Scroll-driven title lift (px) */
  headerSlideY: number;
  /** Scroll-driven title scale (0–1) */
  headerScale: number;
  /** Horizontal slide offset (px) while advancing between roles */
  cardSlideX: number;
  spineProgress: number;
}

export interface TimelineCardStackStyle {
  opacity: number;
  scale: number;
  y: number;
  blurPx: number;
  zIndex: number;
  pointerEvents: boolean;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const TITLE_HOLD = 0.1;

export const getTimelineHeaderCompact = (
  scrollProgress: number,
  introHoldRatio: number,
): boolean => {
  const scroll = clamp(scrollProgress);
  const holdEnd = Math.max(introHoldRatio, TITLE_HOLD);
  return scroll > holdEnd;
};

export const getTimelineHeaderOpacity = (
  scrollProgress: number,
  introHoldRatio: number,
): number => {
  const scroll = clamp(scrollProgress);
  const holdEnd = Math.max(introHoldRatio, TITLE_HOLD);
  if (scroll <= holdEnd * 0.5) return 1;
  if (scroll >= holdEnd + 0.06) return 1;
  return lerp(0.82, 1, (scroll - holdEnd * 0.5) / (holdEnd * 0.5 + 0.06));
};

export const getTimelineHeaderSlideY = (
  scrollProgress: number,
  introHoldRatio: number,
): number => 0;

export const getTimelineHeaderScale = (
  scrollProgress: number,
  introHoldRatio: number,
): number => {
  const scroll = clamp(scrollProgress);
  const holdEnd = Math.max(introHoldRatio, TITLE_HOLD);
  if (scroll <= holdEnd) return 1;
  return lerp(1, 0.78, clamp((scroll - holdEnd) / 0.1));
};

/** Cards ease in from the right as scroll advances between roles */
export const getTimelineCardSlideX = (segmentProgress: number): number =>
  (1 - clamp(segmentProgress)) * 32;

export const getTimelineStoryMetrics = (steps: number): TimelineStoryMetrics => {
  const slideSteps = Math.max(steps - 1, 1);
  const pinScrollEndVh = TIMELINE_INTRO_HOLD_VH + slideSteps * TIMELINE_STEP_VH + TIMELINE_OUTRO_HOLD_VH;
  return {
    trackHeightVh: TIMELINE_PIN_PANEL_VH,
    pinScrollEndVh,
    introHoldRatio: TIMELINE_INTRO_HOLD_VH / pinScrollEndVh,
    outroHoldRatio: TIMELINE_OUTRO_HOLD_VH / pinScrollEndVh,
  };
};

export const getTimelineMoveProgress = (
  progress: number,
  introHoldRatio: number,
  outroHoldRatio: number,
): number => {
  if (progress <= introHoldRatio) return 0;
  const moveRange = 1 - introHoldRatio - outroHoldRatio;
  if (moveRange <= 0) return 1;
  return clamp((progress - introHoldRatio) / moveRange);
};

export const getTimelineChapterState = (
  scrollProgress: number,
  stepCount: number,
  introHoldRatio: number,
  outroHoldRatio: number,
): TimelineChapterState => {
  const scroll = clamp(scrollProgress);
  const moveProgress = getTimelineMoveProgress(scroll, introHoldRatio, outroHoldRatio);
  const focusFloat = moveProgress * Math.max(stepCount - 1, 0);
  const focusIndex = Math.min(
    stepCount - 1,
    Math.max(0, Math.round(focusFloat)),
  );
  const segmentProgress =
    stepCount > 1 ? focusFloat - Math.floor(focusFloat) : 0;

  return {
    scrollProgress: scroll,
    moveProgress,
    focusIndex,
    segmentProgress,
    introOpacity: 1,
    headerOpacity: getTimelineHeaderOpacity(scroll, introHoldRatio),
    headerCompact: getTimelineHeaderCompact(scroll, introHoldRatio),
    headerSlideY: getTimelineHeaderSlideY(scroll, introHoldRatio),
    headerScale: getTimelineHeaderScale(scroll, introHoldRatio),
    cardSlideX: getTimelineCardSlideX(segmentProgress),
    spineProgress: scroll,
  };
};

/** Spine marker position (%) for each chapter */
export const getSpineMarkerTopPercent = (
  index: number,
  stepCount: number,
): number => {
  if (stepCount <= 1) return 50;
  const t = index / (stepCount - 1);
  return 14 + t * 68;
};

export const getCardStackStyle = (
  index: number,
  state: Pick<TimelineChapterState, "focusIndex" | "segmentProgress">,
  stepCount: number,
): TimelineCardStackStyle => {
  if (stepCount <= 1) {
    return {
      opacity: 1,
      scale: 1,
      y: 0,
      blurPx: 0,
      zIndex: 10,
      pointerEvents: true,
    };
  }

  const focusFloat = state.focusIndex + state.segmentProgress;
  const delta = index - focusFloat;
  const abs = Math.abs(delta);

  if (abs < 0.55) {
    const t = 1 - abs / 0.55;
    return {
      opacity: lerp(0.28, 1, t),
      scale: lerp(0.9, 1, t),
      y: delta * 56,
      blurPx: lerp(6, 0, t),
      zIndex: 10 + Math.round(t * 4),
      pointerEvents: t > 0.72,
    };
  }

  return {
    opacity: 0.14,
    scale: 0.86,
    y: delta * 80,
    blurPx: 8,
    zIndex: 1,
    pointerEvents: false,
  };
};

export const getScrollProgressForStep = (
  stepIndex: number,
  stepCount: number,
  introHoldRatio: number,
  outroHoldRatio: number,
): number => {
  const hold = introHoldRatio;
  const steps = Math.max(stepCount - 1, 1);
  const moveRange = 1 - introHoldRatio - outroHoldRatio;
  if (stepIndex <= 0) return hold * 0.55;
  const moveProgress = stepIndex / steps;
  return hold + moveProgress * moveRange;
};

export const getTimelineScrollYForStep = (
  stepIndex: number,
  stepCount: number,
  trigger: { start: number; end: number },
): number => {
  const metrics = getTimelineStoryMetrics(stepCount);
  const progress = getScrollProgressForStep(
    stepIndex,
    stepCount,
    metrics.introHoldRatio,
    metrics.outroHoldRatio,
  );
  return trigger.start + (trigger.end - trigger.start) * progress;
};
