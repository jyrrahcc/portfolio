import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronRight,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import OptimizedImage from "@/components/OptimizedImage";
import type { TimelineCardStackStyle } from "@/lib/timeline-journey-layout";

export interface TimelineExperience {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  period: string;
  duration: string;
  type: string;
  color: string;
  achievements: {
    icon: LucideIcon;
    text: string;
    impact: string;
  }[];
  highlights: string[];
  technologies: string[];
  skills: { name: string; growth: number }[];
}

interface TimelineExperienceCardProps {
  experience: TimelineExperience;
  stackStyle: TimelineCardStackStyle;
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  immersive?: boolean;
}

const achievementMotion = {
  hidden: { opacity: 0, y: 10 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  }),
};

const DetailsPanelContent = ({
  experience,
  immersive,
  isActive,
}: {
  experience: TimelineExperience;
  immersive: boolean;
  isActive: boolean;
}) => {
  if (immersive) {
    return (
      <div className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <section className="min-w-[12rem] sm:col-span-2 lg:col-span-1">
          <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-foreground">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
            Key Highlights
          </h4>
          <ul className="space-y-2">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                <span className="min-w-0">{highlight}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="min-w-[10rem]">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span key={tech} className="tech-tag text-xs">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="min-w-[10rem]">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground">
            Skills Developed
          </h4>
          <div className="space-y-2.5">
            {experience.skills.map((skill) => (
              <div key={skill.name} className="min-w-0">
                <div className="mb-1 flex justify-between gap-2 text-xs">
                  <span className="min-w-0 font-medium text-foreground">
                    {skill.name}
                  </span>
                  <span className="shrink-0 text-accent">+{skill.growth}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    data-timeline-skill-fill
                    data-skill-target={skill.growth}
                    className={cn(
                      "h-full w-0 bg-gradient-to-r",
                      experience.color,
                    )}
                    style={
                      isActive ? { width: `${skill.growth}%` } : undefined
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <Briefcase className="h-4 w-4 text-accent" aria-hidden />
          Key Highlights
        </h4>
        <ul className="space-y-2">
          {experience.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <div
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden
              />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-foreground">
          Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-foreground">
          Skills Developed
        </h4>
        <div className="space-y-3">
          {experience.skills.map((skill) => (
            <div key={skill.name}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-foreground">{skill.name}</span>
                <span className="text-accent">+{skill.growth}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  data-timeline-skill-fill
                  data-skill-target={skill.growth}
                  className={cn("h-full w-0 bg-gradient-to-r", experience.color)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CardSummary = ({
  experience,
  isActive,
  immersive,
  isExpanded,
  onToggle,
}: {
  experience: TimelineExperience;
  isActive: boolean;
  immersive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) => (
  <>
    <div className={`bg-gradient-to-r ${experience.color} p-5 text-white md:p-6 shrink-0`}>
      <div className="flex items-start gap-4">
        <OptimizedImage
          src={experience.logo}
          alt={experience.company}
          className="h-14 w-14 shrink-0 rounded-xl object-cover ring-2 ring-white/50 shadow-lg md:h-16 md:w-16"
          width={64}
          height={64}
        />
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              {experience.type}
            </span>
            <span className="text-xs opacity-80">{experience.duration}</span>
          </div>
          <h3 className="mb-1 text-lg font-bold md:text-xl">{experience.title}</h3>
          <p className="text-sm font-medium opacity-90">{experience.company}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs opacity-80">
            <span className="flex min-w-0 items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0" aria-hidden />
              <span className="truncate">{experience.location}</span>
            </span>
            {experience.period ? (
              <span className="flex shrink-0 items-center gap-1">
                <Calendar className="h-3 w-3 shrink-0" aria-hidden />
                {experience.period}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>

    {immersive ? (
      <div
        className={cn(
          "grid gap-3 p-4 md:p-5 flex-1 overflow-y-auto min-h-0",
          isExpanded ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2",
        )}
      >
        {experience.achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <div
              key={achievement.text}
              className="flex min-w-0 items-start gap-3 rounded-lg bg-muted/30 p-3"
            >
              <div
                className={cn(
                  "shrink-0 rounded-lg bg-gradient-to-r p-2",
                  experience.color,
                )}
              >
                <Icon className="h-4 w-4 text-white" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-foreground">
                  {achievement.text}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {achievement.impact}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    ) : (
      <motion.div
        className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 md:p-5"
        initial={false}
        animate={isActive ? "show" : "hidden"}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.04 } },
        }}
      >
        {experience.achievements.map((achievement, i) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.text}
              custom={i}
              variants={achievementMotion}
              className="flex min-w-0 items-start gap-3 rounded-lg bg-muted/30 p-3"
            >
              <div
                className={cn(
                  "shrink-0 rounded-lg bg-gradient-to-r p-2",
                  experience.color,
                )}
              >
                <Icon className="h-4 w-4 text-white" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-foreground">
                  {achievement.text}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {achievement.impact}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    )}

    {immersive ? (
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        tabIndex={isActive ? 0 : -1}
        className="flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 border-t border-border px-4 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/5"
      >
        {isExpanded ? "Hide details" : "View full details"}
        <ChevronRight
          className={cn(
            "h-4 w-4 shrink-0 transition-transform duration-200",
            isExpanded && "rotate-180",
          )}
          aria-hidden
        />
      </button>
    ) : (
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        tabIndex={isActive ? 0 : -1}
        className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 border-t border-border px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/5"
      >
        {isExpanded ? "Show Less" : "Show More Details"}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            isExpanded && "rotate-180",
          )}
          aria-hidden
        />
      </button>
    )}
  </>
);

const TimelineExperienceCard = memo(
  ({
    experience,
    stackStyle,
    isActive,
    isExpanded,
    onToggle,
    immersive = false,
  }: TimelineExperienceCardProps) => {
    if (immersive) {
      return (
        <div
          data-timeline-card
          className={cn(
            "flex flex-1 w-full min-w-0 min-h-0 items-stretch gap-3 md:gap-5 max-h-full",
            isExpanded ? "flex-row" : "flex-col",
          )}
          aria-hidden={!isActive}
        >
          <article
            className={cn(
              "glass-premium flex min-w-0 min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 shadow-deep ring-1 ring-accent/20 max-h-full",
              isExpanded
                ? "w-[min(100%,26rem)] shrink-0 rounded-r-none border-r-0 md:w-[38%] md:max-w-md"
                : "w-full",
            )}
          >
            <CardSummary
              experience={experience}
              isActive={isActive}
              immersive
              isExpanded={isExpanded}
              onToggle={onToggle}
            />
          </article>

          {isExpanded && (
            <aside
              className="experience-details-enter glass-premium flex min-w-0 min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 shadow-deep ring-1 ring-accent/15 max-h-full"
            >
              <div className="flex-1 overflow-y-auto p-4 md:p-5">
                <DetailsPanelContent
                  experience={experience}
                  immersive
                  isActive={isActive}
                />
              </div>
            </aside>
          )}
        </div>
      );
    }

    return (
      <motion.article
        data-timeline-card
        className="glass-premium overflow-hidden rounded-2xl border border-white/10 shadow-deep transition-shadow duration-300 will-change-transform hover:shadow-colored"
        style={{
          opacity: stackStyle.opacity,
          scale: stackStyle.scale,
          y: stackStyle.y,
          zIndex: stackStyle.zIndex,
          filter:
            stackStyle.blurPx > 0 ? `blur(${stackStyle.blurPx}px)` : undefined,
          pointerEvents: stackStyle.pointerEvents ? "auto" : "none",
        }}
        aria-hidden={stackStyle.opacity < 0.35}
      >
        <CardSummary
          experience={experience}
          isActive={isActive}
          immersive={false}
          isExpanded={isExpanded}
          onToggle={onToggle}
        />

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-border p-6">
                <DetailsPanelContent
                  experience={experience}
                  immersive={false}
                  isActive={isActive}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    );
  },
);

TimelineExperienceCard.displayName = "TimelineExperienceCard";

export default TimelineExperienceCard;
