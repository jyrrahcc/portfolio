import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/constants/projects";
import { getUniverseAccent } from "@/lib/project-universe-layout";
import { cn } from "@/lib/utils";

interface UniverseBackdropProps {
  focusIndex: number;
  moveProgress: number;
  sceneActive: boolean;
}

const STAR_LAYERS = [
  { count: 48, size: 1, opacity: 0.35, duration: 90 },
  { count: 32, size: 1.5, opacity: 0.55, duration: 120 },
  { count: 16, size: 2, opacity: 0.75, duration: 150 },
] as const;

const UniverseBackdrop = memo(
  ({ focusIndex, moveProgress, sceneActive }: UniverseBackdropProps) => {
    const accent = getUniverseAccent(PROJECTS[focusIndex]?.slug ?? "");

    const stars = useMemo(
      () =>
        STAR_LAYERS.flatMap((layer, layerIndex) =>
          Array.from({ length: layer.count }, (_, i) => {
            const seed = layerIndex * 997 + i * 131;
            return {
              id: `${layerIndex}-${i}`,
              left: `${(seed * 17) % 100}%`,
              top: `${(seed * 23) % 100}%`,
              size: layer.size,
              opacity: layer.opacity,
              duration: layer.duration,
              delay: (seed % 40) / 10,
            };
          }),
        ),
      [],
    );

    const orbitAngle = moveProgress * 360;

    return (
      <div
        className={cn(
          "absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-500",
          sceneActive ? "opacity-100" : "opacity-40",
        )}
        aria-hidden
      >
        {/* Deep space gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_30%_40%,hsl(199_89%_48%/0.12),transparent_55%),radial-gradient(ellipse_80%_70%_at_78%_22%,hsl(262_83%_58%/0.1),transparent_50%),radial-gradient(ellipse_90%_80%_at_55%_88%,hsl(174_72%_40%/0.08),transparent_45%)]" />

        {/* Nebula blooms */}
        <motion.div
          className="absolute -left-[15%] top-[18%] h-[55%] w-[50%] rounded-full blur-[80px]"
          style={{ background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)` }}
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-8%] top-[8%] h-[42%] w-[38%] rounded-full blur-[70px] bg-accent/15"
          animate={{ opacity: [0.2, 0.38, 0.2] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Star field */}
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-foreground"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
            animate={{ opacity: [star.opacity * 0.5, star.opacity, star.opacity * 0.5] }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Orbital guide rings (CSS) */}
        <div
          className="absolute left-[28%] top-[50%] -translate-x-1/2 -translate-y-1/2"
          style={{ transform: `translate(-50%, -50%) rotate(${orbitAngle}deg)` }}
        >
          <div className="h-[min(72vw,520px)] w-[min(72vw,520px)] rounded-full border border-accent/10" />
          <div className="absolute inset-[12%] rounded-full border border-dashed border-muted-foreground/15" />
          <div className="absolute inset-[24%] rounded-full border border-accent/5" />
        </div>

        {/* Sector ticks */}
        {PROJECTS.map((project, index) => {
          const angle = (index / PROJECTS.length) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const radius = 42;
          const x = 28 + Math.cos(rad) * radius;
          const y = 50 + Math.sin(rad) * radius * 0.72;
          const isActive = index === focusIndex;
          return (
            <motion.span
              key={project.id}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                isActive ? "bg-accent" : "bg-muted-foreground/35",
              )}
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{
                width: isActive ? 14 : 6,
                height: isActive ? 14 : 6,
                boxShadow: isActive
                  ? "0 0 16px hsl(var(--accent))"
                  : "0 0 0 transparent",
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          );
        })}

        {/* Constellation lines toward focus */}
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line
            x1="28"
            y1="50"
            x2="22"
            y2="32"
            stroke="currentColor"
            strokeWidth="0.08"
            className="text-accent/40"
          />
          <line
            x1="28"
            y1="50"
            x2="62"
            y2="28"
            stroke="currentColor"
            strokeWidth="0.08"
            className="text-accent/25"
          />
          <line
            x1="28"
            y1="50"
            x2="55"
            y2="68"
            stroke="currentColor"
            strokeWidth="0.08"
            className="text-accent/20"
          />
        </svg>

        <p className="absolute left-6 top-[42%] hidden font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground/50 lg:block">
          Sector {String(focusIndex + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
        </p>
      </div>
    );
  },
);

UniverseBackdrop.displayName = "UniverseBackdrop";

export default UniverseBackdrop;
