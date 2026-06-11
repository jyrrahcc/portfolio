import { memo } from "react";
import TimelineProgressRail, {
  type TimelineStepMeta,
} from "@/components/experience/TimelineProgressRail";

interface ExperienceImmersiveFooterProps {
  steps: TimelineStepMeta[];
  focusIndex: number;
  activeTitle?: string;
  activeCompany?: string;
  onSelect: (index: number) => void;
}

const ExperienceImmersiveFooter = memo(
  ({
    steps,
    focusIndex,
    activeTitle,
    activeCompany,
    onSelect,
  }: ExperienceImmersiveFooterProps) => (
    <footer
      className="experience-chapter-footer shrink-0 border-t border-border/40 bg-background/95 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] pt-3"
      aria-label="Journey navigation"
    >
      {activeTitle && (
        <p className="mb-2 hidden truncate px-4 text-center text-sm text-foreground md:block">
          {activeTitle}
          {activeCompany ? (
            <span className="font-normal text-muted-foreground">
              {" "}
              · {activeCompany}
            </span>
          ) : null}
        </p>
      )}
      <TimelineProgressRail
        steps={steps}
        focusIndex={focusIndex}
        onSelect={onSelect}
      />
    </footer>
  ),
);

ExperienceImmersiveFooter.displayName = "ExperienceImmersiveFooter";

export default ExperienceImmersiveFooter;
