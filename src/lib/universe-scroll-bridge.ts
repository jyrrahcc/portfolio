import type { UniverseChapterState } from "@/lib/project-universe-layout";

const OPACITY_STEP = 0.08;

const MOVE_STEP = 0.03;

export const shouldPublishUniverseUiState = (
  prev: UniverseChapterState,
  next: UniverseChapterState,
): boolean =>
  prev.focusIndex !== next.focusIndex ||
  prev.isIntro !== next.isIntro ||
  Math.abs(prev.moveProgress - next.moveProgress) >= MOVE_STEP ||
  Math.abs(prev.panelOpacity - next.panelOpacity) >= OPACITY_STEP ||
  Math.abs(prev.focusZoom - next.focusZoom) >= OPACITY_STEP ||
  Math.abs(prev.contentReveal - next.contentReveal) >= OPACITY_STEP ||
  Math.abs(prev.introOpacity - next.introOpacity) >= OPACITY_STEP;
