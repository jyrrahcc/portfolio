import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap/register";

registerGsapPlugins();
import {
  refreshScrollTriggers,
  killScrollTriggers,
} from "@/lib/scroll-trigger-lifecycle";
import {
  setupLenisScrollTrigger,
  teardownLenisScrollTrigger,
} from "@/lib/lenis-scroll-trigger";
import { useLenis } from "@/hooks/useLenis";

const LenisGsapBridge = () => {
  const lenis = useLenis();
  const location = useLocation();

  useEffect(() => {
    if (!lenis) return;

    setupLenisScrollTrigger(lenis);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      window.clearTimeout(refreshTimeout);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(tickerCallback);
      teardownLenisScrollTrigger();
    };
  }, [lenis]);

  useEffect(() => {
    if (location.pathname !== "/") {
      killScrollTriggers();
    }
    const timeout = window.setTimeout(() => refreshScrollTriggers(), 120);
    return () => window.clearTimeout(timeout);
  }, [location.pathname]);

  return null;
};

export default LenisGsapBridge;
