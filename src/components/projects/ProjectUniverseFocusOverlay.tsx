import { memo } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { getUniverseAccent } from "@/lib/project-universe-layout";

import type { Project } from "@/constants/projects";

import { cn } from "@/lib/utils";



const clamp = (v: number) => Math.max(0, Math.min(1, v));



interface ProjectUniverseFocusOverlayProps {

  project: Project;

  focusZoom: number;

  contentReveal: number;

  isIntro: boolean;

}



/** CSS fallback planet only — WebGL path uses lit 3D spheres */

const ProjectUniverseFocusOverlay = memo(

  ({

    project,

    focusZoom,

    contentReveal,

    isIntro,

  }: ProjectUniverseFocusOverlayProps) => {

    const accent = getUniverseAccent(project.slug);

    const reveal = clamp(contentReveal);

    const show = !isIntro && reveal > 0.2;

    const planetOpacity = show ? clamp(focusZoom) * reveal : 0;

    const size = 56 + focusZoom * 64;



    return (

      <div

        className="pointer-events-none absolute inset-0 z-[15] flex items-center"

        aria-hidden={planetOpacity < 0.08}

      >

        <AnimatePresence mode="sync" initial={false}>

          <motion.div

            key={project.id}

            className={cn(

              "relative ml-[8%] md:ml-[10%]",

              planetOpacity < 0.08 && "pointer-events-none",

            )}

            initial={false}

            animate={{

              opacity: planetOpacity,

              scale: show ? 0.9 + focusZoom * 0.15 : 0.9,

            }}

            exit={{ opacity: 0, scale: 0.9 }}

            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}

          >

            <span

              className="absolute rounded-full blur-xl opacity-60"

              style={{

                width: size * 1.5,

                height: size * 1.5,

                left: "50%",

                top: "50%",

                transform: "translate(-50%, -50%)",

                background: `radial-gradient(circle, ${accent}55 0%, transparent 68%)`,

              }}

            />

            <span

              className="relative block rounded-full"

              style={{

                width: size,

                height: size,

                background: `radial-gradient(circle at 30% 26%, ${accent} 0%, ${accent}99 38%, #0c1018 88%)`,

                boxShadow: `0 0 32px ${accent}55, inset -12px -16px 28px rgba(0,0,0,0.45)`,

              }}

            />

          </motion.div>

        </AnimatePresence>

      </div>

    );

  },

);



ProjectUniverseFocusOverlay.displayName = "ProjectUniverseFocusOverlay";



export default ProjectUniverseFocusOverlay;

