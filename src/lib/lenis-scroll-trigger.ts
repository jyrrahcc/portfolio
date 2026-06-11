import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let proxyInstalled = false;

/**
 * Sync ScrollTrigger with Lenis virtual scroll position (document root).
 */
export const setupLenisScrollTrigger = (lenis: Lenis) => {
  if (!proxyInstalled) {
    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      // "fixed" avoids transform-on-ancestor glitches with WebGL canvas pins.
      pinType: "fixed",
    });

    ScrollTrigger.defaults({ scroller: document.documentElement });
    proxyInstalled = true;
  }

  return () => {
    // Keep proxy for app lifetime; full teardown happens on Lenis destroy.
  };
};

export const teardownLenisScrollTrigger = () => {
  ScrollTrigger.scrollerProxy(document.documentElement, {});
  ScrollTrigger.defaults({ scroller: window });
  proxyInstalled = false;
};
