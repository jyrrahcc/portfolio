import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { useMotionSystem } from "@/contexts/MotionSystemContext";

/** Always show header within this distance from the top. */
export const HEADER_TOP_LOCK_PX = 32;

/** Do not auto-hide until the user scrolls past this point. */
export const HEADER_MIN_HIDE_PX = 80;

/** Ignore scroll jitter smaller than this (px). */
export const HEADER_SCROLL_DELTA_PX = 3;

/** Lenis velocity (px/frame) above which direction is trusted immediately. */
export const HEADER_VELOCITY_THRESHOLD = 0.12;

export type ScrollIntent = "down" | "up" | null;

export function resolveScrollIntent(
  delta: number,
  direction = 0,
  velocity = 0,
): ScrollIntent {
  if (Math.abs(delta) >= HEADER_SCROLL_DELTA_PX) {
    return delta > 0 ? "down" : "up";
  }
  if (
    Math.abs(velocity) >= HEADER_VELOCITY_THRESHOLD &&
    (direction === 1 || direction === -1)
  ) {
    return direction > 0 ? "down" : "up";
  }
  return null;
}

export function resolveHeaderVisible(
  scrollY: number,
  intent: ScrollIntent,
  menuOpen: boolean,
  autoHideEnabled: boolean,
  wasVisible: boolean,
): boolean {
  if (!autoHideEnabled || menuOpen) return true;
  if (scrollY <= HEADER_TOP_LOCK_PX) return true;
  if (scrollY < HEADER_MIN_HIDE_PX) return true;
  if (intent === null) return wasVisible;
  if (intent === "down") return false;
  return true;
}

/** @param enableAutoHide When false (e.g. project detail), header stays visible while scrolling. */
export function useHeaderScrollVisibility(
  menuOpen = false,
  enableAutoHide = true,
) {
  const lenis = useLenis();
  const { motionProfile } = useMotionSystem();
  const [visible, setVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  const autoHideEnabled = enableAutoHide && !motionProfile.reducedMotion;

  const update = useCallback(() => {
    const y = lenis ? lenis.scroll : window.scrollY;
    const delta = y - lastScrollYRef.current;
    lastScrollYRef.current = y;

    const intent = resolveScrollIntent(
      delta,
      lenis?.direction ?? 0,
      lenis?.velocity ?? 0,
    );

    setVisible((prev) => {
      const next = resolveHeaderVisible(
        y,
        intent,
        menuOpen,
        autoHideEnabled,
        prev,
      );
      return prev === next ? prev : next;
    });
  }, [lenis, menuOpen, autoHideEnabled]);

  useEffect(() => {
    if (menuOpen || !enableAutoHide) {
      setVisible(true);
    }
  }, [menuOpen, enableAutoHide]);

  useEffect(() => {
    if (lenis) {
      lenis.on("scroll", update);
    } else {
      window.addEventListener("scroll", update, { passive: true });
    }

    update();

    return () => {
      if (lenis) {
        lenis.off("scroll", update);
      } else {
        window.removeEventListener("scroll", update);
      }
    };
  }, [lenis, update]);

  return {
    visible: menuOpen ? true : visible,
    autoHideEnabled,
  };
}
