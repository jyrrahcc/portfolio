import { useEffect, useState } from "react";
import { runPortfolioBoot } from "@/lib/portfolio-boot";

export interface PortfolioBootState {
  ready: boolean;
  progress: number;
}

/**
 * Gates first paint until fonts, images, WebGL textures, and critical chunks are ready.
 */
export const usePortfolioBoot = (): PortfolioBootState => {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    runPortfolioBoot((value) => {
      if (!cancelled) setProgress(value);
    }, { reducedMotion }).then(() => {
      if (cancelled) return;
      setProgress(100);
      window.setTimeout(
        () => {
          if (!cancelled) setReady(true);
        },
        reducedMotion ? 0 : 120,
      );
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { ready, progress };
};
