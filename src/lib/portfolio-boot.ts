import { loadImageTextures } from "@/lib/load-image-texture";
import {
  CRITICAL_MODULE_LOADERS,
  getCriticalPortfolioAssetUrls,
  getProjectCoverUrls,
} from "@/lib/portfolio-critical-assets";
import { preloadImages, preloadModules } from "@/lib/preload-assets";

export const MIN_BOOT_MS = 640;
export const MAX_BOOT_MS = 12_000;

export type BootProgressReporter = (progress: number) => void;

const delay = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const clampProgress = (value: number) =>
  Math.min(99, Math.max(0, Math.round(value)));

/**
 * Boots the portfolio: fonts, all page images, WebGL textures, and critical chunks.
 * Progress is weighted; a hard cap prevents indefinite blocking on slow networks.
 */
export const runPortfolioBoot = async (
  report: BootProgressReporter,
  options?: { reducedMotion?: boolean },
): Promise<void> => {
  const reducedMotion = options?.reducedMotion ?? false;
  const minBootMs = reducedMotion ? 80 : MIN_BOOT_MS;
  const maxBootMs = reducedMotion ? 2_000 : MAX_BOOT_MS;

  let fontRatio = 0;
  let imageRatio = 0;
  let textureRatio = 0;
  let moduleRatio = 0;
  let timeRatio = 0;

  const publish = () => {
    const blended =
      fontRatio * 8 +
      imageRatio * 52 +
      textureRatio * 18 +
      moduleRatio * 14 +
      timeRatio * 8;
    report(clampProgress(blended));
  };

  const bootWork = Promise.all([
    (typeof document !== "undefined" && document.fonts
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve()
    ).then(() => {
      fontRatio = 1;
      publish();
    }),

    preloadImages(getCriticalPortfolioAssetUrls(), {
      concurrency: 8,
      timeoutMs: 10_000,
      onProgress: (ratio) => {
        imageRatio = ratio;
        publish();
      },
    }).then(() => {
      imageRatio = 1;
      publish();
    }),

    loadImageTextures(getProjectCoverUrls())
      .then(() => {
        textureRatio = 1;
        publish();
      })
      .catch(() => {
        textureRatio = 1;
        publish();
      }),

    preloadModules([...CRITICAL_MODULE_LOADERS], (ratio) => {
      moduleRatio = ratio;
      publish();
    }).then(() => {
      moduleRatio = 1;
      publish();
    }),

    delay(minBootMs).then(() => {
      timeRatio = 1;
      publish();
    }),
  ]);

  await Promise.race([bootWork, delay(maxBootMs)]);
  report(100);
};
