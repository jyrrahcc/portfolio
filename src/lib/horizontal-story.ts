interface StoryParams {
  progress: number;
  slides: number;
}

/** Viewport heights of scroll before horizontal movement begins (chapter intro). */
export const HORIZONTAL_INTRO_HOLD_VH = 100;

/** Viewport heights of scroll budget per project step (after intro). */
export const HORIZONTAL_STEP_VH = 175;

export interface HorizontalStoryMetrics {
  trackHeightVh: number;
  pinScrollEndVh: number;
  introHoldRatio: number;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

export const getHorizontalStoryMetrics = (slides: number): HorizontalStoryMetrics => {
  const steps = Math.max(slides - 1, 1);
  const pinScrollEndVh = HORIZONTAL_INTRO_HOLD_VH + steps * HORIZONTAL_STEP_VH;
  return {
    trackHeightVh: pinScrollEndVh,
    pinScrollEndVh,
    introHoldRatio: HORIZONTAL_INTRO_HOLD_VH / pinScrollEndVh,
  };
};

/** Progress through the movement phase only (0–1), after intro hold. */
export const getHorizontalMoveProgress = (
  progress: number,
  introHoldRatio: number,
): number => {
  if (progress <= introHoldRatio) return 0;
  return clamp((progress - introHoldRatio) / (1 - introHoldRatio));
};

export const getHorizontalTranslatePercent = ({
  progress,
  slides,
}: StoryParams): number => {
  if (slides <= 1) return 0;
  const safe = clamp(progress);
  const value = -(slides - 1) * 100 * safe;
  return Object.is(value, -0) ? 0 : value;
};

export const getActiveStoryIndex = ({ progress, slides }: StoryParams): number => {
  if (slides <= 1) return 0;
  const safe = clamp(progress);
  return Math.min(slides - 1, Math.round(safe * (slides - 1)));
};
