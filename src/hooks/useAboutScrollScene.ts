import { type RefObject, useEffect, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap/register";
import { ABOUT_SCROLL } from "@/constants/about-narrative";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";
import { getAboutSnapPoints } from "@/lib/about-scroll";

export interface AboutScrollSceneTargets {
  trackRef: RefObject<HTMLElement | null>;
  pinRef: RefObject<HTMLElement | null>;
  portalRef: RefObject<HTMLElement | null>;
}

interface UseAboutScrollSceneOptions extends AboutScrollSceneTargets {
  enabled: boolean;
  onProgress: (progress: number) => void;
}

export const useAboutScrollScene = ({
  enabled,
  trackRef,
  pinRef,
  portalRef,
  onProgress,
}: UseAboutScrollSceneOptions) => {
  useEffect(() => {
    if (!enabled) {
      onProgress(0);
      return;
    }

    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;

    const snapPoints = getAboutSnapPoints();

    const ctx = gsap.context(() => {
      gsap.set(pin, { zIndex: 3, autoAlpha: 1 });

      const portal = portalRef.current;
      if (portal) {
        gsap.set(portal, {
          opacity: 1,
          scale: 1,
          transformOrigin: "85% 35%",
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          id: SCROLL_HANDOFF.aboutScrollTriggerId,
          trigger: track,
          start: SCROLL_HANDOFF.aboutPinStart,
          end: `+=${ABOUT_SCROLL.pinScrollVh}%`,
          pin,
          pinSpacing: true,
          scrub: ABOUT_SCROLL.scrub,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: snapPoints,
            duration: {
              min: ABOUT_SCROLL.snap.durationMin,
              max: ABOUT_SCROLL.snap.durationMax,
            },
            delay: 0,
            ease: "power3.out",
            inertia: false,
          },
          onUpdate: (self) => {
            onProgress(self.progress);
          },
        },
      });

      if (portal) {
        tl.to(
          portal,
          { opacity: 0, scale: 1.03, ease: "none", duration: 0.12 },
          0.95,
        );
      }

      tl.to(pin, { autoAlpha: 0, ease: "none" }, 0.95);
    }, track);

    return () => {
      ctx.revert();
      onProgress(0);
    };
  }, [enabled, trackRef, pinRef, portalRef, onProgress]);

  useLayoutEffect(() => {
    if (!enabled) return;
    const refresh = () => ScrollTrigger.refresh();
    const id = window.requestAnimationFrame(refresh);
    const timeout = window.setTimeout(refresh, 450);
    return () => {
      window.cancelAnimationFrame(id);
      window.clearTimeout(timeout);
    };
  }, [enabled]);
};
