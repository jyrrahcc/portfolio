const loadedImageUrls = new Set<string>();

export interface PreloadImagesOptions {
  /** Max parallel image requests */
  concurrency?: number;
  /** Per-image timeout (ms); resolves anyway so boot is not blocked forever */
  timeoutMs?: number;
  onProgress?: (ratio: number) => void;
}

const DEFAULT_CONCURRENCY = 8;
const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * In-memory hint that an image URL was warmed during boot.
 * Browser HTTP cache still handles repeat visits.
 */
export const isImagePreloaded = (url: string) => loadedImageUrls.has(url);

export const preloadImage = (
  src: string,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<void> => {
  if (!src || loadedImageUrls.has(src)) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      loadedImageUrls.add(src);
      resolve();
    };

    const timer = window.setTimeout(finish, timeoutMs);
    img.onload = finish;
    img.onerror = finish;
    img.decoding = "async";
    img.src = src;
  });
};

export const preloadImages = async (
  urls: readonly string[],
  options: PreloadImagesOptions = {},
): Promise<void> => {
  const {
    concurrency = DEFAULT_CONCURRENCY,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    onProgress,
  } = options;

  const unique = [...new Set(urls.filter(Boolean))];
  if (unique.length === 0) {
    onProgress?.(1);
    return;
  }

  let completed = 0;
  const report = () => {
    completed += 1;
    onProgress?.(completed / unique.length);
  };

  let index = 0;

  const worker = async () => {
    while (index < unique.length) {
      const current = unique[index];
      index += 1;
      await preloadImage(current, timeoutMs);
      report();
    }
  };

  const poolSize = Math.min(concurrency, unique.length);
  await Promise.all(Array.from({ length: poolSize }, () => worker()));
};

export const preloadModules = async (
  loaders: ReadonlyArray<() => Promise<unknown>>,
  onProgress?: (ratio: number) => void,
): Promise<void> => {
  if (loaders.length === 0) {
    onProgress?.(1);
    return;
  }

  let done = 0;
  await Promise.all(
    loaders.map(async (load) => {
      try {
        await load();
      } catch {
        // Non-blocking: route chunks may fail on offline first visit
      } finally {
        done += 1;
        onProgress?.(done / loaders.length);
      }
    }),
  );
};
