export const ANIMATION_DELAYS = {
  INSTANT: 0,
  FAST: 100,
  SHORT: 200,
  MEDIUM: 400,
  LONG: 600,
  VERY_LONG: 800,
  STAGGER: 100,
} as const;

export const ANIMATION_DURATIONS = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 700,
} as const;

export const SCROLL_THRESHOLDS = {
  VIEWPORT_ENTRY: 0.2,
  HALF_VISIBLE: 0.5,
  FULLY_VISIBLE: 1,
} as const;

export const THROTTLE_DELAYS = {
  MOUSE_MOVE: 16, // ~60fps
  SCROLL: 100,
  RESIZE: 200,
} as const;
