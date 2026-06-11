import { memo } from "react";
import { motion } from "framer-motion";
import { getPlanetTransform, getUniverseAccent } from "@/lib/project-universe-layout";
import type { Project } from "@/constants/projects";
import { cn } from "@/lib/utils";

interface ProjectUniverseVisualCardProps {
  project: Project;
  moveProgress: number;
  slideCount: number;
  projectIndex: number;
  isActive: boolean;
}

const ProjectUniverseVisualCard = memo(
  ({
    project,
    moveProgress,
    slideCount,
    projectIndex,
    isActive,
  }: ProjectUniverseVisualCardProps) => {
    const accent = getUniverseAccent(project.slug);
    const planet = getPlanetTransform(projectIndex, moveProgress, slideCount, 1);
    const size = 24 + planet.scale * 52;

    return (
      <motion.div
        className="absolute left-[28%] top-[50%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ zIndex: Math.round(planet.scale * 10) }}
        animate={{
          opacity: planet.opacity,
          x: planet.x * 28,
          y: planet.y * 22,
          scale: isActive ? 1.05 : 1,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden
      >
        <span
          className="absolute rounded-full blur-lg opacity-50"
          style={{
            width: size * 1.4,
            height: size * 1.4,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)`,
          }}
        />
        <span
          className={cn(
            "relative block rounded-full",
            isActive && "ring-2 ring-white/20",
          )}
          style={{
            width: size,
            height: size,
            background: `radial-gradient(circle at 32% 28%, ${accent} 0%, #0c1018 90%)`,
            boxShadow: isActive ? `0 0 24px ${accent}66` : undefined,
          }}
        />
      </motion.div>
    );
  },
);

ProjectUniverseVisualCard.displayName = "ProjectUniverseVisualCard";

export default ProjectUniverseVisualCard;
