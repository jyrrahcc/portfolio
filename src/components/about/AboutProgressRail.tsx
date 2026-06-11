import { memo } from "react";
import { cn } from "@/lib/utils";
import { ABOUT_STORY_BEATS } from "@/constants/about-narrative";

interface AboutProgressRailProps {
  activeIndex: number;
  progress: number;
}

const AboutProgressRail = memo(
  ({ activeIndex, progress }: AboutProgressRailProps) => (
    <div
      className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-3 md:right-8"
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="About story progress"
    >
      <div className="relative h-28 w-px overflow-hidden rounded-full bg-border/40 md:h-36">
        <div
          className="absolute bottom-0 left-0 w-full rounded-full bg-accent transition-[height] duration-150 ease-out"
          style={{ height: `${clampPercent(progress) * 100}%` }}
        />
      </div>
      {ABOUT_STORY_BEATS.map((beat, index) => (
        <span
          key={beat.id}
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-200",
            activeIndex === index
              ? "scale-125 bg-accent shadow-[0_0_12px_hsl(var(--accent)/0.6)]"
              : "bg-muted-foreground/35",
          )}
          aria-hidden
        />
      ))}
    </div>
  ),
);

AboutProgressRail.displayName = "AboutProgressRail";

const clampPercent = (n: number) => Math.min(1, Math.max(0, n));

export default AboutProgressRail;
