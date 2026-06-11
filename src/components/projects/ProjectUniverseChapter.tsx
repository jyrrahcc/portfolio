import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  lazy,
  Suspense,
} from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { PROJECTS } from "@/constants/projects";
import ChapterHeader from "@/components/ChapterHeader";
import ProjectUniversePanel from "@/components/projects/ProjectUniversePanel";
import ProjectUniverseFocusOverlay from "@/components/projects/ProjectUniverseFocusOverlay";
import ProjectUniverseVisualCard from "@/components/projects/ProjectUniverseVisualCard";
import { useProjectUniverseScrollScene } from "@/hooks/useProjectUniverseScrollScene";
import UniverseBackdrop from "@/components/projects/UniverseBackdrop";
import { usePortfolioReady } from "@/hooks/usePortfolioReady";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useMotionSystem } from "@/contexts/MotionSystemContext";
import { getUniverseStoryMetrics } from "@/lib/project-universe-layout";
import { cn } from "@/lib/utils";

const ProjectUniverseScene = lazy(
  () => import("@/components/3d/ProjectUniverseScene"),
);

const PROJECT_COVERS = PROJECTS.map((p) => p.assets.cover);
const PROJECT_SLUGS = PROJECTS.map((p) => p.slug);
const SLIDE_COUNT = PROJECTS.length;

const getVisibleCardIndices = (focusIndex: number, total: number) => {
  const indices = new Set<number>();
  for (let offset = -1; offset <= 1; offset++) {
    const idx = focusIndex + offset;
    if (idx >= 0 && idx < total) indices.add(idx);
  }
  return indices;
};

const ProjectUniverseChapter = memo(() => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const moveProgressRef = useRef(0);
  const invalidateSceneRef = useRef<(() => void) | null>(null);
  const storyMetrics = useMemo(
    () => getUniverseStoryMetrics(SLIDE_COUNT),
    [],
  );
  const { motionProfile } = useMotionSystem();
  const portfolioReady = usePortfolioReady();
  const [shouldRender3D, setShouldRender3D] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);

  const handleSceneInvalidate = useCallback(() => {
    invalidateSceneRef.current?.();
  }, []);

  const useWebGL =
    motionProfile.features.enableUniverseWebGL &&
    shouldRender3D &&
    !motionProfile.reducedMotion;

  const scrollSceneEnabled =
    portfolioReady && motionProfile.features.enableHorizontalStory;

  const universeState = useProjectUniverseScrollScene({
    enabled: scrollSceneEnabled,
    slideCount: SLIDE_COUNT,
    trackRef,
    pinRef,
    moveProgressRef,
    onSceneInvalidate: handleSceneInvalidate,
  });

  /** Only block scroll on first asset load while the pin is active. */
  const isSceneLoading =
    useWebGL && universeState.sceneActive && !sceneMounted;
  const showWebGLScene = useWebGL;

  useScrollLock(isSceneLoading);

  const activeProject = PROJECTS[universeState.focusIndex] ?? PROJECTS[0];
  const visibleCardIndices = useMemo(
    () => getVisibleCardIndices(universeState.focusIndex, SLIDE_COUNT),
    [universeState.focusIndex],
  );

  useEffect(() => {
    if (
      !portfolioReady ||
      !motionProfile.features.enableUniverseWebGL ||
      motionProfile.reducedMotion
    ) {
      setShouldRender3D(false);
      setSceneMounted(false);
      return;
    }
    setShouldRender3D(true);
  }, [
    portfolioReady,
    motionProfile.features.enableUniverseWebGL,
    motionProfile.reducedMotion,
  ]);

  const registerSceneInvalidate = useCallback((invalidate: () => void) => {
    invalidateSceneRef.current = invalidate;
  }, []);

  const handleSceneLoaded = useCallback(() => {
    setSceneMounted(true);
  }, []);

  return (
    <section
      id="projects"
      className="relative w-full max-w-[100vw] bg-background"
      aria-label="Project universe"
      aria-busy={isSceneLoading}
    >
      <div
        ref={trackRef}
        className="relative w-full"
        style={{ height: `${storyMetrics.trackHeightVh}vh` }}
      >
        <div
          ref={pinRef}
          className="project-universe-stage relative z-10 h-svh min-h-svh w-full max-w-[100vw] overflow-hidden bg-background isolate"
        >
          <UniverseBackdrop
            focusIndex={universeState.focusIndex}
            moveProgress={universeState.moveProgress}
            sceneActive={universeState.sceneActive}
          />
          <div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_50%_at_72%_48%,transparent_0%,hsl(var(--background))_75%)]"
            aria-hidden
          />

          {!useWebGL && scrollSceneEnabled ? (
            <ProjectUniverseFocusOverlay
              project={activeProject}
              focusZoom={universeState.focusZoom}
              contentReveal={universeState.contentReveal}
              isIntro={universeState.isIntro}
            />
          ) : null}

          {showWebGLScene ? (
            <div
              className={cn(
                "absolute inset-0 z-0 transition-opacity duration-200",
                universeState.sceneActive
                  ? "opacity-100"
                  : "pointer-events-none opacity-0 invisible",
              )}
              aria-hidden={!universeState.sceneActive}
            >
              <Suspense fallback={null}>
                <ProjectUniverseScene
                  moveProgressRef={moveProgressRef}
                  slideCount={SLIDE_COUNT}
                  covers={PROJECT_COVERS}
                  slugs={PROJECT_SLUGS}
                  highQuality={motionProfile.tier === "high"}
                  sceneActive={universeState.sceneActive}
                  contentReveal={universeState.contentReveal}
                  onReady={registerSceneInvalidate}
                  onLoaded={handleSceneLoaded}
                />
              </Suspense>
            </div>
          ) : !useWebGL && scrollSceneEnabled ? (
            <div
              className="absolute inset-0 z-[1] pointer-events-none"
              aria-hidden
            >
              {PROJECTS.map((project, index) => {
                if (!visibleCardIndices.has(index)) return null;
                return (
                  <ProjectUniverseVisualCard
                    key={project.id}
                    project={project}
                    moveProgress={universeState.moveProgress}
                    slideCount={SLIDE_COUNT}
                    projectIndex={index}
                    isActive={index === universeState.focusIndex}
                  />
                );
              })}
            </div>
          ) : null}

          {isSceneLoading ? (
            <div
              className="absolute inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-background"
              role="status"
              aria-live="polite"
              aria-label="Loading project universe"
            >
              <Loader2 className="h-10 w-10 animate-spin text-accent" aria-hidden />
              <p className="font-heading text-lg text-foreground">
                Loading Project Universe
              </p>
              <p className="text-sm text-muted-foreground">
                Preparing scenes and project assets…
              </p>
            </div>
          ) : null}

          <div
            className={cn(
              "relative z-10 flex h-full min-h-svh w-full flex-col pointer-events-none transition-opacity duration-300",
              isSceneLoading && "opacity-0",
            )}
          >
            <motion.div
              className="container mx-auto px-4 pt-24 pb-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: universeState.introOpacity,
                y: universeState.isIntro ? 0 : -4,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ChapterHeader
                chapterId="projects"
                eyebrow="Selected work"
                title="Project Universe"
                subtitle="Scroll the orbit — each planet is a shipped product. The active world zooms in on the left; details sit on the right."
                showObjective={false}
              />
            </motion.div>

            <ProjectUniversePanel
              project={activeProject}
              slideCount={SLIDE_COUNT}
              opacity={universeState.isIntro ? 0 : universeState.panelOpacity}
            />

            <div
              className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Project progress"
            >
              {PROJECTS.map((project, index) => (
                <motion.span
                  key={project.id}
                  className={cn(
                    "h-1.5 rounded-full bg-muted-foreground/40",
                    index === universeState.focusIndex && "bg-accent",
                  )}
                  animate={{
                    width: index === universeState.focusIndex ? 32 : 8,
                    opacity: index === universeState.focusIndex ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  aria-current={
                    index === universeState.focusIndex ? "step" : undefined
                  }
                />
              ))}
            </div>

            <p className="sr-only" aria-live="polite">
              Viewing project {universeState.focusIndex + 1} of {SLIDE_COUNT},{" "}
              {activeProject.title}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});

ProjectUniverseChapter.displayName = "ProjectUniverseChapter";

export default ProjectUniverseChapter;
