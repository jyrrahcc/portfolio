import { memo } from "react";
import type { AboutStoryBeat } from "@/constants/about-narrative";
import { cn } from "@/lib/utils";

interface AboutBeatSupportProps {
  beat: AboutStoryBeat;
}

const AboutBeatSupport = memo(({ beat }: AboutBeatSupportProps) => (
  <div className="about-beat-support flex flex-col gap-4">
    {beat.quote && (
      <blockquote
        data-about-line="quote"
        className="max-w-md border-l-2 border-accent/50 pl-4 text-sm italic leading-relaxed text-foreground/85 md:text-[0.95rem]"
      >
        {beat.quote}
      </blockquote>
    )}

    {beat.timeline && (
      <p
        data-about-line="timeline"
        className="text-xs font-medium uppercase tracking-[0.18em] text-accent/80"
      >
        {beat.timeline}
      </p>
    )}

    {beat.chips && beat.chips.length > 0 && (
      <ul
        data-about-line="chips"
        className="flex max-w-lg flex-wrap gap-2"
        aria-label="Focus areas"
      >
        {beat.chips.map((chip) => (
          <li key={chip}>
            <span
              className={cn(
                "inline-flex rounded-full border border-border/60 bg-background/50 px-3 py-1.5",
                "text-xs font-medium text-muted-foreground backdrop-blur-sm",
              )}
            >
              {chip}
            </span>
          </li>
        ))}
      </ul>
    )}
  </div>
));

AboutBeatSupport.displayName = "AboutBeatSupport";

export default AboutBeatSupport;
