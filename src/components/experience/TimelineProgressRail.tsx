import { memo } from "react";
import { cn } from "@/lib/utils";

export interface TimelineStepMeta {
  id: number;
  label: string;
  period: string;
}

interface TimelineProgressRailProps {
  steps: TimelineStepMeta[];
  focusIndex: number;
  onSelect: (index: number) => void;
}

const TimelineProgressRail = memo(
  ({ steps, focusIndex, onSelect }: TimelineProgressRailProps) => (
    <nav
      className="flex flex-col items-center gap-3 px-4 pt-2"
      aria-label="Journey chapters"
    >
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="tablist"
      >
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={index === focusIndex}
            aria-label={`${step.label}, ${step.period}`}
            onClick={() => onSelect(index)}
            className={cn(
              "min-h-11 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer",
              index === focusIndex
                ? "border-accent bg-accent/15 text-accent shadow-[0_0_24px_hsl(var(--accent)/0.25)]"
                : "border-border/70 bg-background/60 text-muted-foreground hover:border-accent/40 hover:text-foreground",
            )}
          >
            <span className="block font-semibold">{step.label}</span>
            {step.period ? (
              <span className="block text-[10px] opacity-75 mt-0.5">
                {step.period}
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2" aria-hidden>
        {steps.map((step, index) => (
          <span
            key={step.id}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              index === focusIndex
                ? "w-8 bg-accent"
                : "w-2 bg-muted-foreground/40",
            )}
          />
        ))}
      </div>
    </nav>
  ),
);

TimelineProgressRail.displayName = "TimelineProgressRail";

export default TimelineProgressRail;
