import { memo } from "react";

import { Link } from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import { ArrowUpRight, Sparkles } from "lucide-react";

import type { Project } from "@/constants/projects";
import { PROJECTS } from "@/constants/projects";
import { cn } from "@/lib/utils";



interface ProjectUniversePanelProps {

  project: Project;

  slideCount: number;

  opacity: number;

}



const contentTransition = {

  duration: 0.32,

  ease: [0.22, 1, 0.36, 1] as const,

};



const ProjectUniversePanel = memo(

  ({ project, slideCount, opacity }: ProjectUniversePanelProps) => {
    const projectIndex = Math.max(
      0,
      PROJECTS.findIndex((entry) => entry.id === project.id),
    );

    return (

    <div

      className={cn(

        "pointer-events-none absolute inset-x-0 bottom-16 md:bottom-20 z-30 transition-opacity duration-300 ease-out",

        opacity > 0.05 && "pointer-events-auto",

      )}

      style={{ opacity }}

      aria-hidden={opacity < 0.1}

    >

      <div className="container mx-auto px-4">

        <div className="max-w-xl ml-auto md:mr-6 lg:mr-10 glass-card rounded-2xl border border-white/10 shadow-deep backdrop-blur-xl overflow-hidden">

          {/* Fixed stage — exiting + entering layers stack in place (no height jump) */}

          <div className="relative min-h-[18.5rem] sm:min-h-[19.5rem] md:min-h-[21rem]">

            <AnimatePresence mode="sync" initial={false}>

              <motion.div

                key={project.id}

                className="absolute inset-0 p-6 md:p-8 flex flex-col"

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                exit={{ opacity: 0 }}

                transition={contentTransition}

              >

                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-accent mb-3">

                  <span>

                    {String(projectIndex + 1).padStart(2, "0")} /{" "}

                    {String(slideCount).padStart(2, "0")}

                  </span>

                  {project.featured && (

                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-white/80">

                      <Sparkles className="w-3 h-3" />

                      Featured

                    </span>

                  )}

                </div>

                <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-2">

                  {project.title}

                </h3>

                <p className="text-muted-foreground text-base md:text-lg mb-3">

                  {project.subtitle}

                </p>

                <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-4">

                  {project.caseStudy.outcome}

                </p>

                <div className="flex flex-wrap gap-2 mb-5">

                  {project.technologies.slice(0, 5).map((tech) => (

                    <span

                      key={tech}

                      className="text-xs px-2.5 py-1 rounded-full border border-border bg-muted/40"

                    >

                      {tech}

                    </span>

                  ))}

                </div>

                <Link

                  to={`/projects/${project.id}`}

                  tabIndex={opacity > 0.5 ? 0 : -1}

                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline w-fit mt-auto"

                >

                  View case study

                  <ArrowUpRight className="w-4 h-4" />

                </Link>

              </motion.div>

            </AnimatePresence>

          </div>

        </div>

      </div>

    </div>
    );
  },
);



ProjectUniversePanel.displayName = "ProjectUniversePanel";



export default ProjectUniversePanel;

