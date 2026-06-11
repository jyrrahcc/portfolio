import { ScrollTrigger } from "gsap/ScrollTrigger";

export const killScrollTriggers = (scope?: Element | string) => {
  if (scope) {
    const scopeEl =
      typeof scope === "string" ? document.querySelector(scope) : scope;
    ScrollTrigger.getAll().forEach((trigger) => {
      if (
        scopeEl &&
        trigger.trigger &&
        scopeEl.contains(trigger.trigger as Node)
      ) {
        trigger.kill();
      }
    });
    return;
  }
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};

export const refreshScrollTriggers = () => {
  ScrollTrigger.refresh();
};
