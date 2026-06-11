import { useState, memo, useCallback, useRef, useMemo, useEffect } from "react";
import { Award, TrendingUp, Code, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import ChapterHeader from "./ChapterHeader";
import { useMotionSystem } from "@/contexts/MotionSystemContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePortfolioReady } from "@/hooks/usePortfolioReady";
import { useLenis } from "@/hooks/useLenis";
import {
  useTimelineScrollScene,
  scrollTimelineToStep,
} from "@/hooks/useTimelineScrollScene";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";
import { TIMELINE_LOGO_URLS } from "@/lib/portfolio-critical-assets";
import TimelineExperienceCard, {
  type TimelineExperience,
} from "@/components/experience/TimelineExperienceCard";
import ExperienceChapterHeader from "@/components/experience/ExperienceChapterHeader";
import ExperienceImmersiveStage from "@/components/experience/ExperienceImmersiveStage";
import ExperienceImmersiveFooter from "@/components/experience/ExperienceImmersiveFooter";

const experiences: TimelineExperience[] = [
  {
    id: 1,
    title: "Junior Full Stack Developer",
    company: "Dowinn Group",
    logo: TIMELINE_LOGO_URLS[0],
    location: "Diosdado Macapagal Blvd, Parañaque",
    period: "June 2025 - March 2026",
    duration: "10 months",
    type: "Full-time",
    color: "from-blue-500 to-cyan-500",
    achievements: [
      {
        icon: Code,
        text: "Developed enterprise HR Management System",
        impact: "Full-stack development using React, Vite, and NestJS",
      },
      {
        icon: TrendingUp,
        text: "Backend contributor to custodial crypto wallet system",
        impact: "Real-time transactions with Redis, AWS SQS/Lambda, WaaS APIs",
      },
      {
        icon: Award,
        text: "Designed and developed production internal admin platform",
        impact: "Dashboard analytics, task tracking, RBAC, workflow automation",
      },
      {
        icon: Users,
        text: "Delivered reliable and secure financial workflows",
        impact: "Production-grade systems handling critical operations",
      },
    ],
    highlights: [
      "Developed enterprise HR Management System as a full-stack developer using React, Vite, and NestJS",
      "Backend contributor to custodial crypto wallet system implementing real-time wallet transactions using Redis, AWS SQS/Lambda, and third-party WaaS provider APIs",
      "Designed and developed production internal admin platform for company operations, workflow management, and system administration",
      "Implemented comprehensive features including dashboard analytics, task tracking, role-based & permission access control, and workflow automation using n8n",
    ],
    technologies: [
      "React",
      "Vite",
      "NestJS",
      "TypeScript",
      "Redis",
      "AWS SQS",
      "AWS Lambda",
      "PostgreSQL",
      "n8n",
      "RBAC",
      "Workflow Automation",
    ],
    skills: [
      { name: "Full Stack Development", growth: 93 },
      { name: "System Architecture", growth: 91 },
      { name: "Cloud Infrastructure", growth: 90 },
      { name: "Workflow Automation", growth: 90 },
    ],
  },
  {
    id: 2,
    title: "Full Stack Developer Intern",
    company: "Dowinn Group",
    logo: TIMELINE_LOGO_URLS[0],
    location: "Diosdado Macapagal Blvd, Parañaque",
    period: "January 2025 - May 2025",
    duration: "5 months",
    type: "Internship",
    color: "from-green-500 to-emerald-500",
    achievements: [
      {
        icon: Award,
        text: "Recognized for technical leadership and initiative",
        impact: "Consistently praised by IT Manager",
      },
      {
        icon: TrendingUp,
        text: "Reduced backend setup time by 60%",
        impact: "Created custom NestJS CLI schematics",
      },
      {
        icon: Code,
        text: "Architected enterprise HR Management System",
        impact: "Led design and development from ground up",
      },
      {
        icon: Users,
        text: "Delivered production-ready API documentation",
        impact: "Full Swagger/OpenAPI and Scalar docs",
      },
    ],
    highlights: [
      "Completed intensive full stack training: Node.js, Express, Deno, Spring Boot, NestJS, TypeScript OOP, React, Next.js",
      "Developed advanced auth mechanisms: JWT, Google OAuth, Dynamic RBAC",
      "Implemented key modules: Account Management, Employee Structure, Document Management",
      "Participated in sprint meetings with senior developers",
    ],
    technologies: [
      "NestJS",
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "JWT",
      "OAuth",
      "Swagger",
      "Clean Architecture",
    ],
    skills: [
      { name: "Backend Development", growth: 90 },
      { name: "System Architecture", growth: 91 },
      { name: "API Documentation", growth: 90 },
      { name: "Team Collaboration", growth: 90 },
    ],
  },
  {
    id: 3,
    title: "BS Information Technology",
    company: "De La Salle University - Dasmariñas",
    logo: TIMELINE_LOGO_URLS[1],
    location: "Dasmariñas, Cavite",
    period: "",
    duration: "4 years",
    type: "Education",
    color: "from-purple-500 to-pink-500",
    achievements: [
      {
        icon: Award,
        text: "Graduated Summa Cum Laude",
        impact: "With honors and consistent academic performance",
      },
      {
        icon: Award,
        text: "Dean's Lister - All Terms",
        impact: "Consistent academic excellence",
      },
      {
        icon: Code,
        text: "Developed comprehensive enterprise-level capstone project",
        impact: "Production-ready system",
      },
      {
        icon: TrendingUp,
        text: "Led multiple academic projects",
        impact: "15+ successful project deliveries",
      },
    ],
    highlights: [
      "Graduated Summa Cum Laude",
      "Dean's Lister for all 8 academic terms",
      "Developed capstone project with advanced features and functionality",
      "Mentored junior students in web development",
    ],
    technologies: [
      "ASP.NET Core",
      "Blazor",
      "C#",
      "JavaScript",
      "React",
      "Python",
      "Java",
      "MySQL",
      "MongoDB",
    ],
    skills: [
      { name: "Full Stack Development", growth: 95 },
      { name: "Clean Architecture", growth: 93 },
      { name: "Project Management", growth: 92 },
      { name: "Problem Solving", growth: 94 },
    ],
  },
];

const STEP_COUNT = experiences.length;

const StackedTimelineItem = ({
  experience,
  index,
  isExpanded,
  onToggle,
}: {
  experience: TimelineExperience;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) => (
  <div className="relative" data-timeline-item>
    <div
      className="absolute left-4 md:left-1/2 top-8 -translate-x-1/2 z-10"
      data-timeline-dot
    >
      <div
        className={cn(
          "w-4 h-4 rounded-full bg-gradient-to-r shadow-lg transition-transform duration-300",
          experience.color,
        )}
      >
        <div className="w-full h-full rounded-full bg-gradient-to-r from-accent/40 to-purple-500/40 motion-reduce:animate-none animate-ping" />
      </div>
    </div>
    <div
      className={cn(
        "ml-8 md:ml-0 mb-16",
        index % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]",
      )}
    >
      <TimelineExperienceCard
        experience={experience}
        stackStyle={{
          opacity: 1,
          scale: 1,
          y: 0,
          blurPx: 0,
          zIndex: 10,
          pointerEvents: true,
        }}
        isActive
        isExpanded={isExpanded}
        onToggle={onToggle}
      />
    </div>
  </div>
);

const InteractiveTimeline = memo(() => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const { motionProfile } = useMotionSystem();
  const portfolioReady = usePortfolioReady();
  const lenis = useLenis();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const immersiveMode =
    portfolioReady &&
    isDesktop &&
    !motionProfile.reducedMotion &&
    motionProfile.features.enableHorizontalStory;

  const scrollMotionEnabled =
    portfolioReady && !motionProfile.reducedMotion;

  const chapter = useTimelineScrollScene({
    enabled: scrollMotionEnabled,
    immersive: immersiveMode,
    stepCount: STEP_COUNT,
    sectionRef,
    trackRef,
    pinRef,
    spineRef,
    headerRef,
    layoutKey: immersiveMode ? "immersive-pin" : expandedItems.join(","),
  });

  const stepMeta = useMemo(
    () =>
      experiences.map((exp) => ({
        id: exp.id,
        label: exp.type === "Education" ? "University" : exp.company.split(" ")[0],
        period: exp.period || exp.duration,
      })),
    [],
  );

  const toggleExpanded = useCallback((id: number) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  }, []);

  const activeExperienceId = experiences[chapter.focusIndex]?.id;

  useEffect(() => {
    if (!immersiveMode) return;
    setExpandedItems((prev) =>
      prev.filter((id) => id === activeExperienceId),
    );
  }, [activeExperienceId, immersiveMode]);

  const jumpToStep = useCallback(
    (index: number) => {
      if (!lenis || !immersiveMode) return;
      scrollTimelineToStep(index, STEP_COUNT, (y, opts) =>
        lenis.scrollTo(y, opts),
      );
    },
    [lenis, immersiveMode],
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={cn(
        "relative overflow-hidden isolate",
        immersiveMode
          ? "z-[4] bg-background"
          : "bg-muted/30 section-padding section-divider",
      )}
      style={
        immersiveMode
          ? { marginTop: `-${SCROLL_HANDOFF.experienceOverlapVh}vh` }
          : undefined
      }
      aria-label="Professional journey"
    >
      {!immersiveMode && (
        <>
          <div className="absolute inset-0 gradient-mesh-bg opacity-20" aria-hidden />
          <div
            className="absolute top-1/3 left-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl floating motion-reduce:hidden"
            aria-hidden
          />
        </>
      )}

      <div ref={trackRef} data-timeline-track className="relative w-full">
        <div
          ref={pinRef}
          className={cn(
            immersiveMode
              ? "experience-pin-panel relative z-[4] w-full max-w-[100vw]"
              : "relative section-padding z-10 bg-background",
          )}
        >
          {immersiveMode ? (
            <>
              <ExperienceChapterHeader
                headerRef={headerRef}
                chapter={chapter}
                stepCount={STEP_COUNT}
              />
              <ExperienceImmersiveStage
                experiences={experiences}
                stepCount={STEP_COUNT}
                chapter={chapter}
                expandedIds={expandedItems}
                spineRef={spineRef}
                onToggleExpanded={toggleExpanded}
              />
              <ExperienceImmersiveFooter
                steps={stepMeta}
                focusIndex={chapter.focusIndex}
                activeTitle={experiences[chapter.focusIndex]?.title}
                activeCompany={experiences[chapter.focusIndex]?.company}
                onSelect={jumpToStep}
              />
              <p className="sr-only">
                Viewing {experiences[chapter.focusIndex]?.title},{" "}
                {experiences[chapter.focusIndex]?.company}
              </p>
            </>
          ) : (
            <div className="container relative mx-auto px-4">
              <div ref={headerRef}>
                <ChapterHeader
                  chapterId="experience"
                  title="Professional Journey"
                  subtitle="A timeline of experiences, achievements, and continuous growth"
                />
              </div>
              <div className="relative mx-auto max-w-6xl pb-8 section-padding pt-0">
                <div
                  className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px md:w-0.5 -translate-x-1/2 pointer-events-none"
                  aria-hidden
                >
                  <div className="absolute inset-0 bg-border/60 rounded-full" />
                  <div className="absolute inset-0 overflow-hidden">
                    <div
                      ref={spineRef}
                      className="h-full w-full bg-gradient-to-b from-accent via-accent/80 to-purple-500 origin-top"
                    />
                  </div>
                </div>

                {experiences.map((experience, index) => (
                  <StackedTimelineItem
                    key={experience.id}
                    experience={experience}
                    index={index}
                    isExpanded={expandedItems.includes(experience.id)}
                    onToggle={() => toggleExpanded(experience.id)}
                  />
                ))}

                <div
                  className="absolute left-4 md:left-1/2 bottom-0 -translate-x-1/2"
                  aria-hidden
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-purple-500 shadow-glow flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

InteractiveTimeline.displayName = "InteractiveTimeline";

export default InteractiveTimeline;
