
import React, { useEffect, lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import EnhancedHero from "@/components/EnhancedHero";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import EnhancedSkills from "@/components/EnhancedSkills";
import ProjectShowcase from "@/components/ProjectShowcase";
import ProjectUniverseChapter from "@/components/projects/ProjectUniverseChapter";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePortfolioReady } from "@/hooks/usePortfolioReady";
import HomeScrollRefresh from "@/components/motion/HomeScrollRefresh";
// import Achievements from "@/components/Achievements";
// import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ErrorBoundary from "@/components/ErrorBoundary";
import CustomCursor from "@/components/CustomCursor";
import { useMotionSystem } from "@/contexts/MotionSystemContext";
import {
  EASTER_EGGS_ENABLED,
} from "@/lib/feature-flags";

const EasterEgg = lazy(() => import("@/components/EasterEgg"));
const Index = () => {
  const { hash, state } = useLocation() as {
    hash: string;
    state?: { scrollTo?: string };
  };
  const lenis = useLenis();
  const { motionProfile } = useMotionSystem();
  const portfolioReady = usePortfolioReady();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const showHorizontalProjects =
    isDesktop &&
    motionProfile.features.enableHorizontalStory &&
    !motionProfile.reducedMotion;

  useEffect(() => {
    const scrollTargetId =
      state?.scrollTo ?? (hash ? hash.replace(/^#/, "") : "");
    if (!scrollTargetId || !lenis) return;
    const target = document.getElementById(scrollTargetId);
    if (!target) return;
    const timeout = window.setTimeout(() => {
      lenis.scrollTo(target, { offset: -80, duration: 1.2 });
    }, 400);
    return () => window.clearTimeout(timeout);
  }, [hash, state?.scrollTo, lenis]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker
        .register("/sw.js")
        .catch((error) =>
          console.error("Service Worker registration failed:", error),
        );
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(register, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }

    const timeout = window.setTimeout(register, 2000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {motionProfile.features.enableAmbientEffects && <CustomCursor />}
        {EASTER_EGGS_ENABLED && motionProfile.features.enableAmbientEffects && (
          <Suspense fallback={null}>
            <EasterEgg />
          </Suspense>
        )}
        <HomeScrollRefresh />
        <Navbar />
        <main id="main-content" className="relative">
          <EnhancedHero />
          <div className="relative z-[2] bg-background">
            <About />
          <InteractiveTimeline />
          <EnhancedSkills />
          {showHorizontalProjects ? (
            portfolioReady ? (
              <ProjectUniverseChapter />
            ) : (
              <section
                id="projects"
                className="min-h-screen bg-background"
                aria-busy="true"
                aria-label="Loading projects"
              />
            )
          ) : (
            <ProjectShowcase />
          )}
          {/* <Achievements /> */}
          {/* <Testimonials /> */}
          </div>
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ErrorBoundary>
  );
};

export default Index;
