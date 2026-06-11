import { useEffect } from "react";
import { useLenis } from "@/hooks/useLenis";

/**
 * Pauses Lenis and blocks native wheel/touch scroll while `locked` is true.
 */
export const useScrollLock = (locked: boolean) => {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return;

    lenis?.stop();

    const { documentElement: html, body } = document;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const blockWheel = (event: WheelEvent) => {
      event.preventDefault();
    };

    const blockTouch = (event: TouchEvent) => {
      event.preventDefault();
    };

    const blockKeys = (event: KeyboardEvent) => {
      const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      if (keys.includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", blockWheel, { passive: false });
    window.addEventListener("touchmove", blockTouch, { passive: false });
    window.addEventListener("keydown", blockKeys);

    return () => {
      window.removeEventListener("wheel", blockWheel);
      window.removeEventListener("touchmove", blockTouch);
      window.removeEventListener("keydown", blockKeys);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      lenis?.start();
    };
  }, [locked, lenis]);
};
