import { RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap/register";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";
import {
  getTimelineChapterState,
  getTimelineScrollYForStep,
  getTimelineStoryMetrics,
  type TimelineChapterState,
} from "@/lib/timeline-journey-layout";

registerGsapPlugins();

export const TIMELINE_SCROLL_TRIGGER_ID = SCROLL_HANDOFF.experienceScrollTriggerId;

interface UseTimelineScrollSceneOptions {
  enabled: boolean;
  immersive: boolean;
  stepCount: number;
  sectionRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLElement | null>;
  pinRef: RefObject<HTMLElement | null>;
  spineRef: RefObject<HTMLElement | null>;
  headerRef: RefObject<HTMLElement | null>;
  layoutKey?: string;
}

const defaultChapterState = (stepCount: number): TimelineChapterState => ({
  scrollProgress: 0,
  moveProgress: 0,
  focusIndex: 0,
  segmentProgress: 0,
  introOpacity: 1,
  headerOpacity: 1,
  headerCompact: false,
  headerSlideY: 0,
  headerScale: 1,
  cardSlideX: 72,
  spineProgress: 0,
});

const refreshScrollMeasurements = () => {
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });
};

export const useTimelineScrollScene = ({
  enabled,
  immersive,
  stepCount,
  sectionRef,
  trackRef,
  pinRef,
  spineRef,
  headerRef,
  layoutKey = "",
}: UseTimelineScrollSceneOptions) => {
  const [chapter, setChapter] = useState(() => defaultChapterState(stepCount));
  const chapterRef = useRef(chapter);
  const publishedRef = useRef(defaultChapterState(stepCount));

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || stepCount < 1) return;

    const metrics = getTimelineStoryMetrics(stepCount);

    const applyCardSlideVar = (slideX: number) => {
      const pin = pinRef.current;
      if (!pin) return;
      pin.style.setProperty(
        "--timeline-card-slide-x",
        `${slideX * 0.5}px`,
      );
    };

    const shouldCommitChapter = (
      prev: TimelineChapterState,
      next: TimelineChapterState,
    ) =>
      prev.focusIndex !== next.focusIndex ||
      prev.headerCompact !== next.headerCompact ||
      Math.abs(prev.headerOpacity - next.headerOpacity) > 0.02 ||
      Math.abs(prev.scrollProgress - next.scrollProgress) > 0.008;

    const publish = (scrollProgress: number, immersivePublish = false) => {
      const next = getTimelineChapterState(
        scrollProgress,
        stepCount,
        metrics.introHoldRatio,
        metrics.outroHoldRatio,
      );
      chapterRef.current = next;

      if (immersivePublish) {
        applyCardSlideVar(next.cardSlideX);
        const prev = publishedRef.current;
        if (shouldCommitChapter(prev, next)) {
          publishedRef.current = next;
          setChapter(next);
        }
        return;
      }

      publishedRef.current = next;
      setChapter(next);
    };

    const ctx = gsap.context(() => {
      const items = Array.from(
        track.querySelectorAll<HTMLElement>("[data-timeline-item]"),
      );

      if (!enabled) {
        gsap.set([headerRef.current, spineRef.current, ...items], {
          clearProps: "all",
        });
        if (spineRef.current) {
          gsap.set(spineRef.current, { scaleY: 1, transformOrigin: "top center" });
        }
        track.querySelectorAll<HTMLElement>("[data-timeline-skill-fill]").forEach(
          (fill) => {
            const target = fill.dataset.skillTarget;
            if (target) gsap.set(fill, { width: `${target}%` });
          },
        );
        publish(0);
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([headerRef.current, spineRef.current, ...items], {
          clearProps: "all",
        });
        if (spineRef.current) {
          gsap.set(spineRef.current, { scaleY: 1, transformOrigin: "top center" });
        }
        publish(1);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (immersive) {
          const pin = pinRef.current;
          if (!pin) return;

          gsap.set(pin, {
            zIndex: SCROLL_HANDOFF.experiencePinZIndex,
            autoAlpha: 1,
            visibility: "visible",
          });

          if (spineRef.current) {
            gsap.set(spineRef.current, {
              scaleY: 0,
              transformOrigin: "top center",
            });
          }

          const pinTimeline = gsap.timeline({
            scrollTrigger: {
              id: TIMELINE_SCROLL_TRIGGER_ID,
              trigger: track,
              start: SCROLL_HANDOFF.experiencePinStart,
              end: () => `+=${metrics.pinScrollEndVh}%`,
              pin,
              pinSpacing: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onEnter: (self) => publish(self.progress, true),
              onEnterBack: (self) => publish(self.progress, true),
              onUpdate: (self) => publish(self.progress, true),
              onLeave: () => {
                gsap.set(pin, { autoAlpha: 1, clearProps: "visibility" });
              },
              onLeaveBack: () => {
                gsap.set(pin, { autoAlpha: 1 });
              },
            },
          });

          pinTimeline.to(pin, { autoAlpha: 0, ease: "none" }, 0.9);

          if (spineRef.current) {
            gsap.to(spineRef.current, {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: track,
                start: "top top",
                end: () => `+=${metrics.pinScrollEndVh}%`,
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            });
          }

          return;
        }

        if (headerRef.current) {
          gsap.fromTo(
            headerRef.current,
            { y: 40, opacity: 0.4 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: section,
                start: "top 90%",
                end: "top 68%",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (spineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              immediateRender: false,
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: track,
                start: "top 75%",
                end: "bottom 20%",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        items.forEach((item, index) => {
          const card = item.querySelector<HTMLElement>("[data-timeline-card]");
          const dot = item.querySelector<HTMLElement>("[data-timeline-dot]");
          if (!card) return;

          const xFrom = index % 2 === 0 ? -72 : 72;

          gsap.fromTo(
            card,
            { y: 80, x: xFrom, scale: 0.94 },
            {
              y: 0,
              x: 0,
              scale: 1,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: item,
                start: "top 96%",
                end: "top 32%",
                scrub: 0.55,
                invalidateOnRefresh: true,
              },
            },
          );

          if (dot) {
            gsap.fromTo(
              dot,
              { scale: 0.45, opacity: 0.35 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: item,
                  start: "top 92%",
                  end: "top 44%",
                  scrub: 0.45,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          item.querySelectorAll<HTMLElement>("[data-timeline-skill-fill]").forEach(
            (fill) => {
              const target = fill.dataset.skillTarget;
              if (!target) return;
              gsap.fromTo(
                fill,
                { width: "0%" },
                {
                  width: `${target}%`,
                  ease: "none",
                  immediateRender: false,
                  scrollTrigger: {
                    trigger: item,
                    start: "top 50%",
                    end: "bottom 28%",
                    scrub: 0.55,
                    invalidateOnRefresh: true,
                  },
                },
              );
            },
          );
        });
      });

      refreshScrollMeasurements();
      window.setTimeout(refreshScrollMeasurements, 450);
    }, section);

    return () => ctx.revert();
  }, [
    enabled,
    immersive,
    stepCount,
    sectionRef,
    trackRef,
    pinRef,
    spineRef,
    headerRef,
    layoutKey,
  ]);

  useLayoutEffect(() => {
    if (!enabled) return;
    refreshScrollMeasurements();
  }, [enabled, immersive, layoutKey, stepCount]);

  return chapter;
};

export const scrollTimelineToStep = (
  stepIndex: number,
  stepCount: number,
  lenisScrollTo: (target: number, options?: { duration?: number }) => void,
) => {
  const trigger = ScrollTrigger.getById(TIMELINE_SCROLL_TRIGGER_ID);
  if (!trigger) return;
  const y = getTimelineScrollYForStep(stepIndex, stepCount, trigger);
  lenisScrollTo(y, { duration: 1.1 });
};
