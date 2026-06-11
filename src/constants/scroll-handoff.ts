/**
 * Scroll handoffs between pinned chapters — overlap margins prevent empty dead zones.
 */
export const SCROLL_HANDOFF = {
  /** Scroll distance while hero is pinned (vh) */
  heroPinScrollVh: 110,
  /** Hero track = 100vh pin panel + scroll lane */
  heroTrackVh: 185,
  /** Progress along hero pin when visuals fade (0–1) */
  heroVisualFadeAt: 0.68,
  /** Progress when hero pin fully releases */
  heroPinFadeAt: 0.82,
  /** Pull About up into hero tail (overlap while hero fades) */
  aboutOverlapVh: 18,
  /** Pull Experience up into About release beat (overlap while about fades) */
  experienceOverlapVh: 4,
  /** Pull Skills up into Experience pin tail (crossfade, no stack clash) */
  skillsOverlapVh: 12,
  /** Pin when section top hits viewport top — NOT "top 88%" (that delays until content scrolled away) */
  aboutPinStart: "top top",
  experiencePinStart: "top top",
  aboutScrollTriggerId: "about-pin",
  heroScrollTriggerId: "hero-pin",
  experienceScrollTriggerId: "timeline-journey-pin",
  /** Stacking: skills above experience only after experience fade/unpin */
  experiencePinZIndex: 4,
  skillsSectionZIndex: 5,
} as const;
