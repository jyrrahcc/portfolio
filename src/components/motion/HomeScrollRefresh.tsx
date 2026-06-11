import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap/register";

/**
 * Refreshes ScrollTrigger measurements after home layout changes (fonts, images, resize).
 */
const HomeScrollRefresh = () => {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();

    const timeout = window.setTimeout(refresh, 400);
    const afterBoot = window.setTimeout(refresh, 900);
    window.addEventListener("resize", refresh);

    const onBootReady = () => refresh();
    document.addEventListener("portfolio-ready", onBootReady);

    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(afterBoot);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("portfolio-ready", onBootReady);
    };
  }, []);

  return null;
};

export default HomeScrollRefresh;
