import { forwardRef, memo } from "react";
import type { AboutStoryBeat } from "@/constants/about-narrative";
import AboutBeatSupport from "./AboutBeatSupport";

interface AboutStoryLineProps {
  beat: AboutStoryBeat;
}

const AboutStoryLine = memo(
  forwardRef<HTMLDivElement, AboutStoryLineProps>(({ beat }, ref) => (
    <div ref={ref} className="about-story-copy w-full max-w-2xl">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        {beat.eyebrow && (
          <p
            data-about-line="eyebrow"
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent"
          >
            {beat.eyebrow}
          </p>
        )}
        <span
          data-about-line="chapter"
          className="text-[10px] font-medium tabular-nums text-muted-foreground/45"
          aria-hidden
        >
          {beat.chapter} / 05
        </span>
      </div>

      <h2
        data-about-line="headline"
        className="mt-3 font-heading text-[clamp(1.85rem,4.5vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-foreground drop-shadow-[0_2px_24px_hsl(var(--background)/0.9)]"
      >
        {beat.headline}
      </h2>

      {beat.subhead && (
        <p
          data-about-line="subhead"
          className="mt-2 text-lg font-medium text-accent sm:text-xl"
        >
          {beat.subhead}
        </p>
      )}

      <p
        data-about-line="body"
        className="mt-4 max-w-xl text-[clamp(0.95rem,1.7vw,1.0625rem)] leading-relaxed text-muted-foreground"
      >
        {beat.body}
      </p>

      {beat.caption && (
        <p
          data-about-line="caption"
          className="mt-3 text-sm text-muted-foreground/80"
        >
          {beat.caption}
        </p>
      )}

      <div className="mt-5">
        <AboutBeatSupport beat={beat} />
      </div>

      {beat.ctas && beat.ctas.length > 0 && (
        <div
          data-about-line="ctas"
          className="pointer-events-auto mt-6 flex flex-wrap gap-3"
        >
          {beat.ctas.map((cta) => (
            <a
              key={cta.href}
              href={cta.href}
              className="inline-flex min-h-[44px] items-center rounded-full border border-accent/50 bg-background/70 px-5 py-2.5 text-sm font-semibold text-accent backdrop-blur-md transition-colors hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {cta.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )),
);

AboutStoryLine.displayName = "AboutStoryLine";

export default AboutStoryLine;
