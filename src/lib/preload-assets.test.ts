import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { preloadImage, preloadImages, isImagePreloaded } from "./preload-assets";

describe("preload-assets", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "Image",
      class MockImage {
        onload: (() => void) | null = null;
        onerror: (() => void) | null = null;
        decoding = "async";
        private _src = "";
        get src() {
          return this._src;
        }
        set src(value: string) {
          this._src = value;
          queueMicrotask(() => this.onload?.());
        }
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("marks images as preloaded after load", async () => {
    await preloadImage("/test.svg");
    expect(isImagePreloaded("/test.svg")).toBe(true);
  });

  it("reports progress while preloading a batch", async () => {
    const ratios: number[] = [];
    await preloadImages(["/a.svg", "/b.svg"], {
      onProgress: (ratio) => ratios.push(ratio),
    });
    expect(ratios.at(-1)).toBe(1);
  });
});
