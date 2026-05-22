# Launch Readiness Checklist

## Core Journey QA
- [ ] Landing hero loads with clear title and visible recruiter CTAs.
- [ ] Horizontal project story scrolls smoothly with wheel and touchpad.
- [ ] Active project snapshot updates correctly while scrolling.
- [ ] Contact section remains reachable without animation blockers.

## Accessibility QA
- [ ] `prefers-reduced-motion` mode shows static/fallback-friendly hero behavior.
- [ ] Keyboard users can navigate links/buttons in hero and projects sections.
- [ ] Color contrast remains readable over project visual overlays.
- [ ] Decorative 3D visuals do not trap focus or require pointer interaction.

## Performance QA
- [ ] Build succeeds with chunk split for hero 3D scene.
- [ ] Hero fallback mode is used when WebGL support is unavailable.
- [ ] Project visuals use lazy-loaded image resources.
- [ ] Largest visual assets are compressed (AVIF/WebP where possible).

## Regression QA
- [ ] Existing navbar section links still scroll correctly.
- [ ] Resume/LinkedIn/email actions remain functional.
- [ ] No runtime console errors during full scroll journey.
- [ ] Existing non-project sections render as before.
