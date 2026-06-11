import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ReactNode } from "react";
import { LenisProvider } from "@/contexts/LenisContext";
import { MotionSystemProvider } from "@/contexts/MotionSystemContext";
import LenisGsapBridge from "@/components/motion/LenisGsapBridge";
import AppWithBoot from "@/components/AppWithBoot";
import { useLenisContext } from "@/contexts/LenisContext";
import Index from "./pages/Index";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const PageTransition = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.28, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  const { lenis } = useLenisContext();

  return (
    <LayoutGroup id="route-shared-elements">
      <AnimatePresence 
        mode="wait"
        onExitComplete={() => {
          if (lenis) {
            lenis.scrollTo(0, { immediate: true });
          }
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route
            path="/projects/:projectId"
            element={
              <PageTransition>
                <ProjectDetail />
              </PageTransition>
            }
          />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </LayoutGroup>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppWithBoot>
      <MotionSystemProvider>
        <LenisProvider>
          <BrowserRouter>
            <LenisGsapBridge />
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <AnimatedRoutes />
            </TooltipProvider>
          </BrowserRouter>
        </LenisProvider>
      </MotionSystemProvider>
    </AppWithBoot>
  </QueryClientProvider>
);

export default App;
