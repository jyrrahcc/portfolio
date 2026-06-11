# Launch Readiness Checklist

## Core Journey QA
- [ ] Landing hero loads with clear title, proof strip, and QuickActions (resume / email / LinkedIn).
- [ ] Hero ScrollTrigger pin scrubs on desktop (`tier !== low`, reduced-motion off).
- [ ] Horizontal project story scrolls smoothly with wheel and touchpad (desktop `lg+`).
- [ ] Active project index and progress rail update while scrolling horizontal chapter.
- [ ] Mobile / tablet (`<1024px`) shows bento `ProjectShowcase` instead of horizontal pin.
- [ ] Contact section remains reachable without animation blockers.

## Accessibility QA
- [ ] `prefers-reduced-motion` shows static hero (no pin), no WebGL, bento projects.
- [ ] Keyboard users can navigate links/buttons in hero and projects sections.
- [ ] Color contrast remains readable over project visual overlays.
- [ ] Decorative 3D visuals do not trap focus or require pointer interaction.

## Performance QA
- [ ] Build succeeds with chunks: `animation-vendor` (framer + gsap), `three-vendor` for hero 3D.
- [ ] GSAP ScrollTrigger only active on `/` (killed on route change).
- [ ] Hero fallback poster (`/assets/placeholders/hero-world.svg`) when WebGL off.
- [ ] Project placeholders served from `public/assets/placeholders/`.
- [ ] Syne preloaded; Instrument Sans async via Google Fonts.

## Regression QA
- [ ] Navbar chapter spy (`useChapterSpy`) highlights correct section on home.
- [ ] Resume/LinkedIn/email actions remain functional.
- [ ] No runtime console errors during full scroll journey on `/`.
- [ ] `/projects/:id` case study sections render (challenge / approach / outcome / gallery).
- [ ] Prev/next project navigation on detail page works.
- [ ] Non-project sections (About, Experience, Skills) render as before.
