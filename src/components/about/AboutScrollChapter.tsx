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
import { useMotionSystem } from "@/contexts/MotionSystemContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useAboutScrollScene } from "@/hooks/useAboutScrollScene";
import { useAboutBeatEntrance } from "@/hooks/useAboutBeatEntrance";
import {
  ABOUT_STORY_BEATS,
  getAboutTrackHeightVh,
} from "@/constants/about-narrative";
import {
  getAboutBeatPhaseState,
  getActiveBeatIndex,
} from "@/lib/about-scroll";
import AboutStoryLine from "./AboutStoryLine";
import AboutProgressRail from "./AboutProgressRail";
import AboutPortraitFrame from "./AboutPortraitFrame";

const AboutScene = lazy(() => import("@/components/3d/AboutScene"));

const AboutPortalFallback = ({
  scrollProgress,
}: {
  scrollProgress: number;
}) => {
  const phase = getAboutBeatPhaseState(scrollProgress);
  return (
    <div
      className="flex h-full w-full items-start justify-end pt-[6%] pr-[4%] pointer-events-none transition-transform duration-300 ease-out"
      style={{
        opacity: phase.portalOpacity,
        transform: `translate(${phase.portalShiftX * 24}px, ${-phase.portalShiftY * 16}px)`,
      }}
      aria-hidden
    >
      <div
        className="relative"
        style={{
          transform: `perspective(900px) scale(${phase.coreScale}) rotateY(${phase.coreRotation * 32}deg)`,
        }}
      >
        <div className="h-[min(34vw,260px)] w-[min(34vw,260px)] rounded-full border-2 border-accent/40 shadow-[0_0_80px_hsl(var(--accent)/0.2)]" />
        <div
          className="absolute inset-7 rounded-full border border-purple-500/35"
          style={{ transform: `rotate(${phase.orbitSpread * 36}deg)` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-20 w-20 rotate-45 rounded-xl bg-gradient-to-br from-accent/55 to-purple-500/45" />
        </div>
      </div>
    </div>
  );
};

const AboutStaticChapter = memo(() => (
  <>
    <h2 className="sr-only">About</h2>
    {ABOUT_STORY_BEATS.map((beat) => (
      <section
        key={beat.id}
        className="relative flex min-h-svh w-full flex-col justify-end px-6 pb-20 sm:px-10 md:px-14"
      >
        <AboutPortraitFrame visible={Boolean(beat.showPortrait)} />
        <div className="pointer-events-none absolute right-[4%] top-[10%] h-[42%] w-[48%] opacity-40">
          <AboutPortalFallback scrollProgress={0.5} />
        </div>
        <AboutStoryLine beat={beat} />
      </section>
    ))}
  </>
));

AboutStaticChapter.displayName = "AboutStaticChapter";

const AboutScrollChapter = memo(() => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);

  const { motionProfile } = useMotionSystem();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shouldRender3D, setShouldRender3D] = useState(false);

  const pinEnabled =
    isDesktop &&
    !motionProfile.reducedMotion &&
    motionProfile.tier !== "low";

  const activeBeatIndex = useMemo(
    () => getActiveBeatIndex(scrollProgress),
    [scrollProgress],
  );

  const activeBeat = useMemo(
    () => ABOUT_STORY_BEATS[activeBeatIndex] ?? ABOUT_STORY_BEATS[0],
    [activeBeatIndex],
  );

  const phase = useMemo(
    () => getAboutBeatPhaseState(scrollProgress),
    [scrollProgress],
  );

  const onProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
  }, []);

  useAboutScrollScene({
    enabled: pinEnabled,
    trackRef,
    pinRef,
    portalRef,
    onProgress,
  });

  useAboutBeatEntrance({
    enabled: pinEnabled && !motionProfile.reducedMotion,
    beatIndex: activeBeatIndex,
    containerRef: storyRef,
    portraitRef: portraitLayerRef,
    showPortrait: Boolean(activeBeat.showPortrait),
  });

  useEffect(() => {
    if (!motionProfile.features.enableWebGL) {
      setShouldRender3D(false);
      return;
    }
    const pin = pinRef.current;
    if (!pin) return;

    const schedule3DLoad = () => {
      const idleLoad = () => setShouldRender3D(true);
      const requestIdle = (window as Window & {
        requestIdleCallback?: (cb: () => void) => number;
      }).requestIdleCallback;
      if (requestIdle) requestIdle(idleLoad);
      else window.setTimeout(idleLoad, 150);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          schedule3DLoad();
          observer.disconnect();
        }
      },
      { rootMargin: "280px 0px", threshold: 0.01 },
    );
    observer.observe(pin);
    return () => observer.disconnect();
  }, [motionProfile.features.enableWebGL, pinEnabled]);

  const showWebGL =
    motionProfile.features.enableWebGL && shouldRender3D && pinEnabled;
  const showPortalFallback =
    pinEnabled && !showWebGL && motionProfile.tier !== "low";

  if (!pinEnabled) {
    return <AboutStaticChapter />;
  }

  return (
    <div
      ref={trackRef}
      className="about-scroll-track relative w-full"
      style={{ height: `${getAboutTrackHeightVh()}vh` }}
      aria-live="polite"
    >
      <div
        ref={pinRef}
        className="about-cinematic-stage relative z-[3] h-svh min-h-svh w-full max-w-[100vw] overflow-x-clip overflow-y-hidden bg-background isolate"
      >
        <h2 className="sr-only">About</h2>

        <p
          className="pointer-events-none absolute left-6 top-8 z-[4] font-heading text-[clamp(4rem,12vw,9rem)] font-bold leading-none text-foreground/[0.04] md:left-14"
          aria-hidden
        >
          {activeBeat.chapter}
        </p>

        <div ref={portraitLayerRef} className="absolute inset-0 pointer-events-none z-[5]">
          <AboutPortraitFrame visible={Boolean(activeBeat.showPortrait)} />
        </div>

        <div
          ref={portalRef}
          className="about-visual-layer pointer-events-none absolute inset-0 z-0 transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${phase.portalShiftX * 28}px, ${-phase.portalShiftY * 20}px)`,
          }}
          aria-hidden
        >
          <div className="absolute right-[0%] top-[4%] h-[min(50vh,52%)] w-[min(52vw,58%)] md:right-[2%] md:top-[2%]">
            {showWebGL && (
              <Suspense fallback={null}>
                <AboutScene scrollProgress={scrollProgress} />
              </Suspense>
            )}
            {showPortalFallback && (
              <AboutPortalFallback scrollProgress={scrollProgress} />
            )}
          </div>
          <div className="absolute inset-0 gradient-mesh-bg opacity-15" />
          <div
            className="absolute rounded-full bg-accent/10 blur-3xl transition-all duration-500 ease-out"
            style={{
              right: `${8 + phase.portalShiftX * 6}%`,
              top: `${10 + phase.portalShiftY * 4}%`,
              width: `${180 + phase.coreScale * 80}px`,
              height: `${180 + phase.coreScale * 80}px`,
            }}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-[min(42%,320px)] bg-gradient-to-r from-background/90 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-[48%] items-end pb-12 pl-6 pr-16 sm:pl-10 sm:pr-20 md:pb-14 md:pl-14 md:pr-24">
          <AboutStoryLine
            key={activeBeat.id}
            ref={storyRef}
            beat={activeBeat}
          />
        </div>

        <AboutProgressRail
          activeIndex={activeBeatIndex}
          progress={scrollProgress}
        />

        <p
          className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground/40"
          aria-hidden
        >
          Scroll to explore
        </p>
      </div>
    </div>
  );
});

AboutScrollChapter.displayName = "AboutScrollChapter";

export default AboutScrollChapter;
