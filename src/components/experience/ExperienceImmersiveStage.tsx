import { memo, useMemo } from "react";
import { cn } from "@/lib/utils";
import { getSpineMarkerTopPercent } from "@/lib/timeline-journey-layout";
import type { TimelineChapterState } from "@/lib/timeline-journey-layout";
import type { TimelineExperience } from "@/components/experience/TimelineExperienceCard";
import TimelineExperienceCard from "@/components/experience/TimelineExperienceCard";

interface ExperienceImmersiveStageProps {
  experiences: TimelineExperience[];
  stepCount: number;
  chapter: TimelineChapterState;
  expandedIds: number[];
  spineRef: React.RefObject<HTMLDivElement | null>;
  onToggleExpanded: (id: number) => void;
}

const ACTIVE_STACK = {
  opacity: 1,
  scale: 1,
  y: 0,
  blurPx: 0,
  zIndex: 10,
  pointerEvents: true,
} as const;

const ExperienceImmersiveStage = memo(
  ({
    experiences,
    stepCount,
    chapter,
    expandedIds,
    spineRef,
    onToggleExpanded,
  }: ExperienceImmersiveStageProps) => {
    const active = experiences[chapter.focusIndex];
    const isExpanded = active ? expandedIds.includes(active.id) : false;

    const spineMarkers = useMemo(
      () =>
        experiences.map((exp, index) => ({
          id: exp.id,
          top: getSpineMarkerTopPercent(index, stepCount),
          isActive: chapter.focusIndex === index,
          color: exp.color,
        })),
      [experiences, stepCount, chapter.focusIndex],
    );

    return (
      <div
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
        data-timeline-stage
      >
        <div className="mx-auto flex h-full min-h-0 w-full max-w-[82rem] flex-1 items-center gap-3 px-2 py-2 md:gap-5 md:px-4 md:py-3">
          <div className="relative hidden w-8 shrink-0 sm:block" aria-hidden>
            <div className="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-border/60" />
            <div className="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 overflow-hidden">
              <div
                ref={spineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent/70 to-purple-500 will-change-transform"
              />
            </div>
            {spineMarkers.map((marker) => (
              <div
                key={marker.id}
                className="absolute left-1/2 -translate-x-1/2 transition-[top] duration-300 ease-out"
                style={{ top: `${marker.top}%` }}
              >
                <div
                  className={cn(
                    "rounded-full transition-[width,height] duration-300",
                    marker.isActive
                      ? cn("h-3.5 w-3.5 bg-gradient-to-r", marker.color)
                      : "h-2 w-2 bg-muted-foreground/40",
                  )}
                />
              </div>
            ))}
          </div>

          <div
            className="flex h-full min-h-0 min-w-0 flex-1 items-center"
            aria-live="polite"
            aria-atomic="true"
          >
            {active && (
              <div
                key={active.id}
                className="experience-card-enter w-full min-w-0 min-h-0 max-h-full flex flex-col"
              >
                <TimelineExperienceCard
                  experience={active}
                  stackStyle={ACTIVE_STACK}
                  isActive
                  isExpanded={isExpanded}
                  onToggle={() => onToggleExpanded(active.id)}
                  immersive
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  },
);

ExperienceImmersiveStage.displayName = "ExperienceImmersiveStage";

export default ExperienceImmersiveStage;
