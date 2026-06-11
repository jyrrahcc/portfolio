import { type RefObject, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap/register";

interface UseAboutBeatEntranceOptions {
  enabled: boolean;
  beatIndex: number;
  containerRef: RefObject<HTMLElement | null>;
  portraitRef: RefObject<HTMLElement | null>;
  showPortrait: boolean;
}

export const useAboutBeatEntrance = ({
  enabled,
  beatIndex,
  containerRef,
  portraitRef,
  showPortrait,
}: UseAboutBeatEntranceOptions) => {
  const prevBeatRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const beatChanged =
      prevBeatRef.current !== null && prevBeatRef.current !== beatIndex;
    const isFirstEntrance = prevBeatRef.current === null;

    if (!beatChanged && !isFirstEntrance) return;

    prevBeatRef.current = beatIndex;

    const storyLines = containerRef.current
      ? Array.from(
          containerRef.current.querySelectorAll<HTMLElement>("[data-about-line]"),
        )
      : [];

    const portrait = portraitRef.current;
    const portraitLine = portrait?.querySelector<HTMLElement>("[data-about-line='portrait']");

    const targets = [...storyLines, portraitLine].filter(Boolean) as HTMLElement[];

    if (!targets.length) return;

    gsap.killTweensOf(targets);
    gsap.set(targets, { opacity: 0, y: 24, filter: "blur(5px)" });

    gsap.to(targets, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.5,
      stagger: 0.07,
      ease: "power3.out",
      overwrite: true,
    });

    if (portrait && !showPortrait) {
      gsap.to(portrait, {
        opacity: 0,
        scale: 0.96,
        duration: 0.35,
        ease: "power2.in",
      });
    } else if (portrait && showPortrait) {
      gsap.to(portrait, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" });
    }
  }, [enabled, beatIndex, containerRef, portraitRef, showPortrait]);
};
