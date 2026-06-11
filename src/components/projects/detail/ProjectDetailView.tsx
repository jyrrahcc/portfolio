import { memo, useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/constants/projects";
import { PROJECTS } from "@/constants/projects";
import { getUniverseAccent } from "@/lib/project-universe-layout";
import PlaceholderFrame from "@/components/media/PlaceholderFrame";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "results", label: "Results" },
  { id: "gallery", label: "Gallery" },
  { id: "stack", label: "Stack" },
  { id: "reflection", label: "Reflection" },
] as const;

const fadeUp = (reduce: boolean) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-8%" },
        transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      };

interface ProjectDetailViewProps {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

const ProjectDetailView = memo(({ project, prev, next }: ProjectDetailViewProps) => {
  const reduceMotion = useReducedMotion();
  const accent = getUniverseAccent(project.slug);
  const projectIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const primaryMetric = project.caseStudy.metrics[0];

  const sectionMotion = useMemo(() => fadeUp(!!reduceMotion), [reduceMotion]);

  return (
    <article className="relative">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute -left-32 top-20 h-72 w-72 rounded-full blur-3xl opacity-35"
          style={{
            background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)`,
          }}
        />
        <div
          className="absolute right-0 top-40 h-56 w-56 rounded-full blur-3xl opacity-20"
          style={{
            background: `radial-gradient(circle, ${accent}44 0%, transparent 68%)`,
          }}
        />
      </div>

      <header className="relative z-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
          <Link
            to="/"
            state={{ scrollTo: "projects" }}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Project Universe
          </Link>
          <span className="text-muted-foreground/50" aria-hidden>
            /
          </span>
          <span className="text-foreground font-medium truncate max-w-[min(100%,20rem)]">
            {project.title}
          </span>
        </nav>

        <div className="mt-8 relative overflow-hidden rounded-3xl border border-white/10 min-h-[min(72vh,520px)]">
          <img
            src={project.assets.cover}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className={cn("absolute inset-0 bg-gradient-to-br opacity-70", project.color)}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 80% 60% at 18% 55%, ${accent}55 0%, transparent 55%)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/20" />

          <div className="relative z-10 flex min-h-[min(72vh,520px)] flex-col justify-end p-6 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-[0.16em] text-accent font-medium">
                {String(projectIndex + 1).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] uppercase tracking-wide text-white/90">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  Featured
                </span>
              ) : null}
              <span className="text-[11px] uppercase tracking-[0.14em] text-white/70">
                Case study
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05] max-w-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg md:text-xl text-muted-foreground max-w-2xl">
              {project.subtitle}
            </p>

            {primaryMetric ? (
              <p className="mt-6 text-base md:text-lg text-foreground/90 max-w-3xl leading-relaxed">
                <span className="text-gradient font-semibold">{primaryMetric.value}</span>
                <span className="text-muted-foreground"> {primaryMetric.label} — </span>
                {project.caseStudy.outcome}
              </p>
            ) : (
              <p className="mt-6 text-base md:text-lg text-foreground/90 max-w-3xl leading-relaxed">
                {project.caseStudy.outcome}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              {project.link !== "#" ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  Live project
                </a>
              ) : null}
              {project.github !== "#" ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-white/10 transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  Source
                </a>
              ) : null}
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
              >
                Read case study
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-10 xl:gap-14">
        <div className="min-w-0">
          <nav
            aria-label="Case study sections"
            className="sticky top-20 z-20 -mx-4 px-4 py-3 mb-8 flex gap-2 overflow-x-auto border-b border-border/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75"
          >
            {SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-full border border-transparent px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-border hover:bg-muted/40 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <motion.section
            id="overview"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Overview" title="What this project is" />
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-3xl">
              {project.longDescription}
            </p>
            <dl className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetaItem label="Role" value={project.projectSnapshot.role} />
              <MetaItem label="Timeline" value={project.projectSnapshot.duration} />
              <MetaItem label="Team" value={project.projectSnapshot.team} />
              <MetaItem label="Impact" value={project.projectSnapshot.impact} />
            </dl>
          </motion.section>

          <motion.section
            id="problem"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Problem" title="The challenge" />
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/10 max-w-3xl">
              <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
                {project.caseStudy.challenge}
              </p>
            </div>
          </motion.section>

          <motion.section
            id="solution"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Solution" title="How it was built" />
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-3xl mb-6">
              {project.caseStudy.approach}
            </p>
            <ul className="grid gap-3 max-w-3xl">
              {project.caseStudy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-border/80 bg-muted/20 px-4 py-3.5"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-accent mt-0.5"
                    aria-hidden
                  />
                  <span className="text-sm md:text-base text-foreground/90 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            id="results"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Results" title="Outcomes & metrics" />
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-3xl mb-8">
              {project.caseStudy.outcome}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-3xl">
              {project.caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-card rounded-2xl p-6 text-center border border-white/10"
                >
                  <p
                    className="text-2xl md:text-3xl font-bold font-heading"
                    style={{ color: accent }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{metric.label}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="gallery"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Visuals" title="Product gallery" />
            <p className="text-sm text-muted-foreground mb-6 max-w-2xl">
              Key screens and flows from the build. Replace placeholders with final
              captures when assets are ready.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.assets.gallery.map((src, index) => (
                <figure key={`${project.slug}-gallery-${index}`} className="group">
                  <PlaceholderFrame
                    slot={`${project.slug}-gallery-${index}`}
                    label={`${project.title} — frame ${index + 1}`}
                    src={src}
                    aspectRatio="16/9"
                    className="rounded-2xl overflow-hidden border border-white/10 transition-shadow group-hover:shadow-deep"
                  />
                  <figcaption className="mt-2 text-xs text-muted-foreground">
                    {project.title} · Screen {index + 1}
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="stack"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Stack" title="Technologies" />
            <div className="flex flex-wrap gap-2 max-w-3xl">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-sm border border-border bg-muted/30 text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="reflection"
            className="scroll-mt-28 mb-14"
            {...sectionMotion}
          >
            <SectionHeading eyebrow="Reflection" title="What I learned" />
            <ul className="grid gap-4 max-w-3xl">
              {project.caseStudy.learnings.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 glass-card rounded-2xl p-5 md:p-6 border border-white/10"
                >
                  <Lightbulb
                    className="h-5 w-5 shrink-0 text-accent mt-0.5"
                    aria-hidden
                  />
                  <span className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <h2 className="font-heading text-lg font-semibold mb-4">At a glance</h2>
              <dl className="space-y-4 text-sm">
                <MetaItem label="Role" value={project.projectSnapshot.role} compact />
                <MetaItem label="Timeline" value={project.projectSnapshot.duration} compact />
                <MetaItem label="Team" value={project.projectSnapshot.team} compact />
              </dl>
              <div className="mt-6 pt-6 border-t border-border flex flex-col gap-2">
                {project.link !== "#" ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live project
                  </a>
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-2">
                    Live demo unavailable (private / NDA)
                  </p>
                )}
                {project.github !== "#" ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted/30 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    Repository
                  </a>
                ) : null}
              </div>
            </div>

            <Link
              to="/"
              state={{ scrollTo: "projects" }}
              className="block glass-card rounded-2xl p-5 border border-white/10 text-sm font-medium text-muted-foreground hover:text-accent transition-colors text-center"
            >
              ← Return to Project Universe
            </Link>
          </div>
        </aside>
      </div>

      <nav
        className="mt-16 grid sm:grid-cols-2 gap-4 border-t border-border pt-10"
        aria-label="Adjacent projects"
      >
        {prev ? (
          <AdjacentCard project={prev} direction="prev" accent={getUniverseAccent(prev.slug)} />
        ) : (
          <div className="hidden sm:block" />
        )}
        {next ? (
          <AdjacentCard project={next} direction="next" accent={getUniverseAccent(next.slug)} />
        ) : null}
      </nav>

      <div className="mt-12 glass-card rounded-2xl p-8 md:p-10 border border-white/10 text-center">
        <p className="text-xs uppercase tracking-[0.16em] text-accent mb-2">
          Next step
        </p>
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3">
          Interested in similar work?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-6">
          Explore the full orbit on the homepage or reach out to discuss your product.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            state={{ scrollTo: "projects" }}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>
          <Link
            to="/"
            state={{ scrollTo: "contact" }}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted/30 transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </article>
  );
});

ProjectDetailView.displayName = "ProjectDetailView";

const SectionHeading = ({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) => (
  <header className="mb-6">
    <p className="text-xs uppercase tracking-[0.16em] text-accent mb-2">{eyebrow}</p>
    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
      {title}
    </h2>
  </header>
);

const MetaItem = ({
  label,
  value,
  compact = false,
}: {
  label: string;
  value: string;
  compact?: boolean;
}) =>
  compact ? (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium mt-0.5 text-foreground">{value}</dd>
    </div>
  ) : (
    <div className="rounded-xl border border-border/80 bg-muted/20 p-4">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="font-semibold mt-1.5 text-foreground text-sm leading-snug">{value}</dd>
    </div>
  );

const AdjacentCard = ({
  project,
  direction,
  accent,
}: {
  project: Project;
  direction: "prev" | "next";
  accent: string;
}) => (
  <Link
    to={`/projects/${project.id}`}
    className={cn(
      "group glass-card rounded-2xl p-5 md:p-6 border border-white/10 overflow-hidden relative transition-colors hover:border-accent/30",
      direction === "next" && "sm:text-right",
    )}
  >
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      style={{
        background: `radial-gradient(circle at ${direction === "next" ? "100%" : "0%"} 50%, ${accent}22 0%, transparent 55%)`,
      }}
    />
    <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground relative">
      {direction === "prev" ? "Previous world" : "Next world"}
    </p>
    <p className="font-heading text-lg font-semibold mt-2 relative group-hover:text-accent transition-colors">
      {project.title}
    </p>
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm text-muted-foreground mt-2 relative",
        direction === "next" && "sm:flex-row-reverse",
      )}
    >
      {direction === "prev" ? (
        <>
          <ArrowLeft className="h-4 w-4" />
          View case study
        </>
      ) : (
        <>
          View case study
          <ArrowRight className="h-4 w-4" />
        </>
      )}
    </span>
  </Link>
);

export default ProjectDetailView;
