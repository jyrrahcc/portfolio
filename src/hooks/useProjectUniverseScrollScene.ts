import {

  type MutableRefObject,

  type RefObject,

  useEffect,

  useLayoutEffect,

  useRef,

  useState,

} from "react";

import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap/register";

import {

  getUniverseChapterState,

  getUniverseStoryMetrics,

  type UniverseChapterState,

} from "@/lib/project-universe-layout";

import { shouldPublishUniverseUiState } from "@/lib/universe-scroll-bridge";



registerGsapPlugins();



interface UseProjectUniverseScrollSceneOptions {

  enabled: boolean;

  slideCount: number;

  trackRef: RefObject<HTMLElement | null>;

  pinRef: RefObject<HTMLElement | null>;

  moveProgressRef: MutableRefObject<number>;

  onSceneInvalidate?: () => void;

}



const defaultState = (slideCount: number): UniverseChapterState => ({

  scrollProgress: 0,

  moveProgress: 0,

  focusIndex: 0,

  segmentProgress: 0,

  introOpacity: 1,

  panelOpacity: 0,

  focusZoom: 0,

  contentReveal: 0,

  isIntro: true,

});



const refreshScrollMeasurements = () => {

  requestAnimationFrame(() => {

    ScrollTrigger.refresh();

    requestAnimationFrame(() => ScrollTrigger.refresh());

  });

};



export const useProjectUniverseScrollScene = ({

  enabled,

  slideCount,

  trackRef,

  pinRef,

  moveProgressRef,

  onSceneInvalidate,

}: UseProjectUniverseScrollSceneOptions) => {

  const [state, setState] = useState(() => defaultState(slideCount));

  const [sceneActive, setSceneActive] = useState(false);

  const uiStateRef = useRef(state);
  const stickyFocusRef = useRef(0);



  useEffect(() => {

    if (!enabled || slideCount < 1) {

      moveProgressRef.current = 0;

      setState(defaultState(slideCount));

      setSceneActive(false);

      uiStateRef.current = defaultState(slideCount);
      stickyFocusRef.current = 0;

      return;

    }



    const track = trackRef.current;

    const pin = pinRef.current;

    if (!track || !pin) return;



    const metrics = getUniverseStoryMetrics(slideCount);

    gsap.set(pin, {

      zIndex: 2,

      autoAlpha: 1,

      visibility: "visible",

      pointerEvents: "auto",

      clearProps: "transform",

    });



    const publishScroll = (progress: number) => {

      const chapter = getUniverseChapterState(
        progress,
        slideCount,
        metrics.introHoldRatio,
        stickyFocusRef.current,
        metrics.postIntroHoldRatio,
        metrics.outroHoldRatio,
      );

      stickyFocusRef.current = chapter.focusIndex;
      moveProgressRef.current = chapter.moveProgress;



      if (shouldPublishUniverseUiState(uiStateRef.current, chapter)) {

        uiStateRef.current = chapter;

        setState(chapter);

      }



      onSceneInvalidate?.();
    };

    const ctx = gsap.context(() => {

      ScrollTrigger.create({

        id: "project-universe-pin",

        trigger: track,

        start: "top top",

        end: () => `+=${metrics.pinScrollEndVh}%`,

        pin,

        pinSpacing: true,

        scrub: 1.35,

        anticipatePin: 1,

        invalidateOnRefresh: true,

        onUpdate: (self) => {
          publishScroll(self.progress);
          setSceneActive(self.isActive);
        },

        onEnter: () => setSceneActive(true),

        onEnterBack: () => setSceneActive(true),

        onLeave: () => setSceneActive(false),

        onLeaveBack: () => setSceneActive(false),

      });

    }, track);



    publishScroll(0);

    refreshScrollMeasurements();

    const delayedRefresh = window.setTimeout(refreshScrollMeasurements, 500);



    return () => {
      window.clearTimeout(delayedRefresh);

      ctx.revert();

      moveProgressRef.current = 0;

      setState(defaultState(slideCount));

      uiStateRef.current = defaultState(slideCount);
      stickyFocusRef.current = 0;

      setSceneActive(false);

    };

  }, [

    enabled,

    slideCount,

    trackRef,

    pinRef,

    moveProgressRef,

    onSceneInvalidate,

  ]);



  useLayoutEffect(() => {

    if (!enabled || slideCount < 1) return;

    refreshScrollMeasurements();

  }, [enabled, slideCount]);



  return { ...state, sceneActive };

};


