import {
  useEffect,
  useRef,
  useMemo,
  useCallback,
  memo,
  useState,
  lazy,
  Suspense,
} from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { cn } from "@/lib/utils";
import { useThrottle } from "@/hooks/useThrottle";
import { THROTTLE_DELAYS } from "@/constants/animations";
import { getHeroMotionState } from "@/lib/hero-scroll";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";
import { useMotionSystem } from "@/contexts/MotionSystemContext";
import { useHeroScrollScene } from "@/hooks/useHeroScrollScene";
import QuickActionsPanel from "@/components/QuickActionsPanel";
import { PAGE_GUTTER_X } from "@/constants/layout";
import { SITE_CONTACT, mailtoHref } from "@/constants/site-contact";

const HeroScene = lazy(() => import("./3d/HeroScene"));

const EnhancedHero = memo(() => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const contentColumnRef = useRef<HTMLDivElement>(null);

  const { motionProfile } = useMotionSystem();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shouldRender3D, setShouldRender3D] = useState(false);

  const pinEnabled =
    !motionProfile.reducedMotion && motionProfile.tier !== "low";

  const onProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
  }, []);

  useHeroScrollScene({
    enabled: pinEnabled,
    trackRef,
    pinRef,
    contentColumnRef,
    onProgress,
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const pin = pinRef.current;
    if (!pin) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xPos = (clientX / innerWidth) * 100;
    const yPos = (clientY / innerHeight) * 100;
    const bg = pin.querySelector(".hero-bg");
    if (bg) {
      (bg as HTMLElement).style.transform = `translate(${xPos * 0.015}px, ${yPos * 0.015}px)`;
    }
  }, []);

  const throttledMouseMove = useThrottle(handleMouseMove, THROTTLE_DELAYS.MOUSE_MOVE);

  useEffect(() => {
    if (!motionProfile.features.enableAmbientEffects) return;
    window.addEventListener("mousemove", throttledMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", throttledMouseMove);
  }, [motionProfile.features.enableAmbientEffects, throttledMouseMove]);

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
      else window.setTimeout(idleLoad, 120);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          schedule3DLoad();
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px", threshold: 0.01 },
    );
    observer.observe(pin);
    return () => observer.disconnect();
  }, [motionProfile.features.enableWebGL]);

  const heroMotionState = useMemo(
    () => getHeroMotionState(scrollProgress),
    [scrollProgress],
  );

  const showPoster = !motionProfile.features.enableWebGL || !shouldRender3D;

  const content = (
    <div
      ref={pinRef}
      className="hero-pin-panel relative z-10 h-[100dvh] min-h-[600px] w-full overflow-hidden bg-background isolate"
    >
      <div
        className="hero-visual-layer pointer-events-none absolute inset-0 z-0 h-full w-full"
        aria-hidden
      >
        {motionProfile.features.enableWebGL && shouldRender3D && (
          <Suspense fallback={null}>
            <div className="absolute inset-0">
              <HeroScene
                motion={heroMotionState}
                reducedMotion={motionProfile.reducedMotion}
              />
            </div>
          </Suspense>
        )}

        {showPoster && (
          <img
            src="/assets/placeholders/hero-world.svg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-40"
          />
        )}

        <div className="hero-bg absolute inset-0 gradient-mesh-bg opacity-30" />
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 58% 50%, hsl(var(--accent) / 0.1), transparent 70%)",
          }}
        />
        <div className="absolute top-[14%] left-[48%] h-48 w-48 rounded-full bg-accent/14 blur-3xl floating sm:h-60 sm:w-60" />
        <div
          className="absolute top-[36%] right-[26%] h-44 w-44 rounded-full bg-purple-500/12 blur-3xl floating"
          style={{ animationDelay: "1.2s" }}
        />
        <div
          className="absolute bottom-[22%] right-[30%] h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl floating"
          style={{ animationDelay: "2.2s" }}
        />
      </div>

      <div
        className="hero-scrim pointer-events-none absolute inset-0 z-[1] max-lg:bg-gradient-to-t max-lg:from-background max-lg:from-35% max-lg:via-background/90 max-lg:to-transparent lg:bg-[linear-gradient(to_right,hsl(var(--background))_0%,hsl(var(--background)/0.9)_32%,hsl(var(--background)/0.5)_52%,transparent_80%)]"
        aria-hidden
      />
      <div
        className="hero-scrim-mobile pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[55%] bg-gradient-to-t from-background via-background/92 to-transparent lg:hidden"
        aria-hidden
      />

      <div
        className={cn(
          "hero-stage relative z-20 mx-auto flex h-full w-full max-w-6xl flex-col justify-end pb-10 pt-28 sm:max-w-7xl sm:pb-12 lg:grid lg:max-w-[1320px] lg:grid-cols-2 lg:items-center lg:gap-8 lg:pb-0 lg:pt-32 xl:max-w-[1400px] xl:gap-10",
          PAGE_GUTTER_X,
        )}
      >
        <div
          ref={contentColumnRef}
          className="hero-content-column flex min-w-0 w-full flex-col items-center text-center will-change-transform lg:col-start-1 lg:items-start lg:text-left"
        >
        <h1 className="font-heading w-full text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-foreground lg:whitespace-nowrap">
          John Yrrah{" "}
          <span className="text-gradient">Cabiles</span>
        </h1>

        <p className="mt-3 w-full min-h-[2.75rem] text-lg font-medium text-foreground/90 sm:min-h-[3rem] sm:text-xl lg:mt-4 lg:text-2xl">
          {motionProfile.reducedMotion ? (
            <span className="inline-block lg:whitespace-nowrap">Full Stack Software Engineer</span>
          ) : (
            <TypeAnimation
              sequence={[
                "Full Stack Software Engineer",
                2400,
                "React · Next.js · NestJS",
                2400,
                "AI Agents & Workflow Automation",
                2400,
                "Intentional Systems Architecture",
                2400,
              ]}
              wrapper="span"
              className="inline-block min-w-[32ch] text-left lg:whitespace-nowrap"
              speed={45}
              repeat={Infinity}
            />
          )}
        </p>

        <p className="mt-4 w-full text-sm text-muted-foreground sm:text-[0.95rem] lg:whitespace-nowrap lg:text-base">
          Summa Cum Laude · Architecting robust enterprise systems with AI-driven velocity
        </p>

        <div className="mt-7 w-full max-w-md lg:mt-8 lg:max-w-[26rem]">
          <QuickActionsPanel variant="minimal" />
        </div>

        <div className="mt-5 flex gap-3 lg:mt-6">
          <a
            href={SITE_CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="GitHub profile"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={mailtoHref()}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Send email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
        </div>

        <div
          className="pointer-events-none hidden min-h-[min(42vh,380px)] lg:block lg:col-start-2"
          aria-hidden
        />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[5] h-20 bg-gradient-to-t from-background/80 to-transparent lg:h-28" />
    </div>
  );

  if (!pinEnabled) {
    return (
      <section id="home" className="relative">
        {content}
      </section>
    );
  }

  return (
    <section id="home" className="relative z-[1]">
      <div
        ref={trackRef}
        className="relative"
        style={{ height: `${SCROLL_HANDOFF.heroTrackVh}vh` }}
      >
        {content}
      </div>
    </section>
  );
});

EnhancedHero.displayName = "EnhancedHero";

export default EnhancedHero;
