import { RefObject, useEffect, useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap/register";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";

export interface HeroScrollSceneTargets {
  trackRef: RefObject<HTMLElement | null>;
  pinRef: RefObject<HTMLElement | null>;
  contentColumnRef: RefObject<HTMLElement | null>;
}

interface UseHeroScrollSceneOptions extends HeroScrollSceneTargets {
  enabled: boolean;
  onProgress: (progress: number) => void;
}

export const useHeroScrollScene = ({
  enabled,
  trackRef,
  pinRef,
  contentColumnRef,
  onProgress,
}: UseHeroScrollSceneOptions) => {
  useEffect(() => {
    if (!enabled) {
      onProgress(0);
      return;
    }

    const track = trackRef.current;
    const pin = pinRef.current;
    if (!track || !pin) return;

    const ctx = gsap.context(() => {
      const contentColumn = contentColumnRef.current;
      gsap.set(pin, { zIndex: 1 });

      if (contentColumn) {
        gsap.set(contentColumn, { x: 0, opacity: 1 });
      }

      const visualLayer = pin.querySelector<HTMLElement>(".hero-visual-layer");

      const tl = gsap.timeline({
        scrollTrigger: {
          id: SCROLL_HANDOFF.heroScrollTriggerId,
          trigger: track,
          start: "top top",
          end: `+=${SCROLL_HANDOFF.heroPinScrollVh}%`,
          pin,
          pinSpacing: true,
          scrub: 2.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            onProgress(self.progress);
            pin.style.pointerEvents = self.progress > 0.5 ? "none" : "";
          },
        },
      });

      if (contentColumn) {
        tl.to(
          contentColumn,
          {
            x: -160,
            opacity: 0,
            ease: "power2.in",
          },
          0.12,
        );
      }

      if (visualLayer) {
        tl.to(
          visualLayer,
          { opacity: 0, ease: "none" },
          SCROLL_HANDOFF.heroVisualFadeAt,
        );
      }

      tl.to(
        pin,
        { autoAlpha: 0, ease: "none" },
        SCROLL_HANDOFF.heroPinFadeAt,
      );
    }, track);

    return () => {
      ctx.revert();
      onProgress(0);
    };
  }, [enabled, trackRef, pinRef, contentColumnRef, onProgress]);

  useLayoutEffect(() => {
    if (!enabled) return;
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [enabled]);
};
