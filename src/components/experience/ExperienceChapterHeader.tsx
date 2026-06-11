import { memo } from "react";
import { cn } from "@/lib/utils";
import type { TimelineChapterState } from "@/lib/timeline-journey-layout";

interface ExperienceChapterHeaderProps {
  chapter: Pick<
    TimelineChapterState,
    "headerCompact" | "headerOpacity" | "focusIndex"
  >;
  stepCount: number;
  headerRef?: React.RefObject<HTMLElement | null>;
}

const ExperienceChapterHeader = memo(
  ({ chapter, stepCount, headerRef }: ExperienceChapterHeaderProps) => (
    <header
      ref={headerRef}
      className="relative z-10 shrink-0 border-b border-border/30 bg-background px-4 py-4 text-center md:px-6 md:py-5"
      style={{ opacity: chapter.headerOpacity }}
    >
      <p
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:block"
        aria-hidden={!chapter.headerCompact}
      >
        {String(chapter.focusIndex + 1).padStart(2, "0")} /{" "}
        {String(stepCount).padStart(2, "0")}
      </p>

      <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-accent">
        Experience
      </p>
      <h2
        className={cn(
          "font-heading font-bold tracking-tight text-foreground transition-[font-size] duration-300 ease-out",
          chapter.headerCompact
            ? "text-xl md:text-2xl"
            : "text-2xl md:text-4xl",
        )}
      >
        Professional Journey
      </h2>

      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
          chapter.headerCompact
            ? "grid-rows-[0fr] opacity-0"
            : "grid-rows-[1fr] opacity-100",
        )}
        aria-hidden={chapter.headerCompact}
      >
        <div className="overflow-hidden">
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground md:mt-3 md:text-base">
            Enterprise delivery, internship foundation, and academic roots.
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Scroll to explore each role
          </p>
        </div>
      </div>
    </header>
  ),
);

ExperienceChapterHeader.displayName = "ExperienceChapterHeader";

export default ExperienceChapterHeader;
