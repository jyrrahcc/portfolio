interface StoryParams {
  progress: number;
  slides: number;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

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
