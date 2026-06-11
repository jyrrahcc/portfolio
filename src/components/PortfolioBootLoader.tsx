import { memo } from "react";
import { BrandLogoMark } from "@/components/brand/BrandLogoMark";
import { BRAND_COLORS } from "@/constants/brand-tokens";

interface PortfolioBootLoaderProps {
  progress: number;
  exiting?: boolean;
}

const PortfolioBootLoader = memo(
  ({ progress, exiting = false }: PortfolioBootLoaderProps) => (
    <div
      className="portfolio-boot-loader"
      data-exiting={exiting ? "true" : undefined}
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
      aria-label="Loading portfolio"
    >
      <div className="portfolio-boot-loader__glow" aria-hidden />
      <div className="portfolio-boot-loader__content">
        <div className="portfolio-boot-loader__logo" aria-hidden>
          <BrandLogoMark size="lg" showHalo />
        </div>
        <p className="portfolio-boot-loader__eyebrow">Portfolio</p>
        <h1 className="portfolio-boot-loader__title">
          John Yrrah <span>Cabiles</span>
        </h1>
        <p className="portfolio-boot-loader__subtitle">Full Stack Developer</p>
        <div className="portfolio-boot-loader__progress" aria-hidden>
          <div
            className="portfolio-boot-loader__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="portfolio-boot-loader__status">
          {progress >= 100
            ? "Ready"
            : progress >= 70
              ? "Loading project universe"
              : progress >= 35
                ? "Loading page assets"
                : "Preparing experience"}
        </p>
      </div>
      <span className="sr-only">
        Loading John Yrrah Cabiles portfolio, {progress} percent
      </span>
    </div>
  ),
);

PortfolioBootLoader.displayName = "PortfolioBootLoader";

export default PortfolioBootLoader;

/** Inline styles for boot screen — mirrors header JY. wordmark before Tailwind loads. */
export const bootLoaderStyles = `
.portfolio-boot-loader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${BRAND_COLORS.canvas};
  color: #e8ecf4;
  font-family: "Instrument Sans", system-ui, sans-serif;
  transition: opacity 0.35s var(--ease-luxury, cubic-bezier(0.32, 0.72, 0, 1)),
    visibility 0.35s;
}
.portfolio-boot-loader[data-exiting="true"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.portfolio-boot-loader__glow {
  position: absolute;
  width: min(70vw, 520px);
  height: min(70vw, 520px);
  border-radius: 50%;
  background: radial-gradient(circle, ${BRAND_COLORS.accent}33 0%, transparent 70%);
  filter: blur(40px);
  pointer-events: none;
}
.portfolio-boot-loader__content {
  position: relative;
  z-index: 1;
  width: min(92vw, 420px);
  text-align: center;
  padding: 2rem 1.5rem;
}
.portfolio-boot-loader__logo {
  display: inline-flex;
  justify-content: center;
  margin-bottom: 1.25rem;
}
.portfolio-boot-loader__eyebrow {
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${BRAND_COLORS.fog};
  margin: 0 0 0.5rem;
}
.portfolio-boot-loader__title {
  font-family: "Syne", system-ui, sans-serif;
  font-size: clamp(1.35rem, 4.5vw, 1.75rem);
  font-weight: 700;
  margin: 0 0 0.35rem;
  line-height: 1.2;
}
.portfolio-boot-loader__title span {
  color: ${BRAND_COLORS.accent};
}
.portfolio-boot-loader__subtitle {
  margin: 0 0 1.75rem;
  font-size: 0.95rem;
  color: ${BRAND_COLORS.fog};
}
.portfolio-boot-loader__progress {
  height: 3px;
  width: 100%;
  border-radius: 999px;
  background: ${BRAND_COLORS.canvasElevated};
  overflow: hidden;
  margin-bottom: 0.75rem;
}
.portfolio-boot-loader__progress-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, ${BRAND_COLORS.accent}, ${BRAND_COLORS.secondary});
  transition: width 0.2s ease-out;
}
.portfolio-boot-loader__status {
  margin: 0;
  font-size: 0.8rem;
  color: ${BRAND_COLORS.fog};
}
@media (prefers-reduced-motion: reduce) {
  .portfolio-boot-loader,
  .portfolio-boot-loader__progress-fill {
    transition: none;
  }
}
`;
