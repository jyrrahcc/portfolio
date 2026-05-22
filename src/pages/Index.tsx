
import React, { useEffect } from "react";
import { toast } from "sonner";
import EnhancedHero from "@/components/EnhancedHero";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import EnhancedSkills from "@/components/EnhancedSkills";
import ProjectShowcase from "@/components/ProjectShowcase";
// import Achievements from "@/components/Achievements";
// import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import ErrorBoundary from "@/components/ErrorBoundary";
import CustomCursor from "@/components/CustomCursor";
import EasterEgg from "@/components/EasterEgg";
import SoundEffects from "@/components/SoundEffects";
import { useMotionSystem } from "@/contexts/MotionSystemContext";
const Index = () => {
  const { motionProfile } = useMotionSystem();
  
  useEffect(() => {
    // Welcome toast
    toast.success("Welcome to my portfolio!", {
      description: "Feel free to explore and get in touch!",
      duration: 5000,
    });

    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registered'))
        .catch((error) => console.error('Service Worker registration failed:', error));
    }
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {motionProfile.features.enableAmbientEffects && <CustomCursor />}
        {motionProfile.features.enableAmbientEffects && <EasterEgg />}
        <ScrollProgress />
        <Navbar />
        <main id="main-content">
          <EnhancedHero />
          <About />
          <InteractiveTimeline />
          <EnhancedSkills />
          <ProjectShowcase />
          {/* <Achievements /> */}
          {/* <Testimonials /> */}
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        {motionProfile.features.enableSoundFx && <SoundEffects />}
      </div>
    </ErrorBoundary>
  );
};

export default Index;
