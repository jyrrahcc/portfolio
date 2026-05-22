# Immersive 3D Asset Prompt Pack

## Purpose
Generate cinematic visual assets for the recruiter-first 3D portfolio experience. Every generated image should support readability, motion layering, and project storytelling.

## Generator Assumption
- Primary tool: Nano Banana Pro (or equivalent image model)
- Output style target: high-end web cinematic, not game HUD clutter

## Folder and Filename Convention
- Store source outputs in `public/assets/ai/`.
- Naming:
  - `hero-world-v01.png`
  - `project-<slug>-scene-v01.png`
  - `overlay-<type>-v01.png`
  - `poster-<slug>-fallback-v01.png`
- Keep numbered versions (`v01`, `v02`, `v03`) for A/B selection.

## Resolution Targets
- Hero world: `3840x2160` (16:9)
- Project scene plate: `2560x1440` (16:9)
- Texture overlay: `2048x2048` (square, tile-friendly)
- Mobile fallback poster: `1440x1920` (3:4)

## Master Prompt Template
Use this template for all assets:

```text
Create a cinematic futuristic scene for a recruiter-focused developer portfolio.
Style: immersive 3D, premium, clean composition, high contrast focal lighting, deep atmospheric depth.
Mood: confident, innovative, calm, professional.
Color direction: cyan, indigo, violet accents over dark neutral background.
Composition: reserve center-left negative space for UI text overlays, avoid clutter in readable zones.
Lighting: soft volumetric rim lighting, realistic reflections, subtle bloom.
Quality: sharp details, physically plausible materials, no noisy artifacts, no logos/watermarks/text.
Output: high-resolution, production-ready.
```

## Hero World Prompt
```text
Create a hero background for a web developer portfolio landing page.
Scene: abstract floating geometry ring system with layered depth fields, subtle holographic particles, futuristic but minimal.
Camera feel: slight wide angle, cinematic perspective depth, smooth directional flow from left to right.
Readability: leave clear central region for heading and CTA text.
No people, no logos, no random typography.
```

## Project Chapter Prompt Template
Use one per project.

```text
Create a cinematic project chapter visual for "<PROJECT_TITLE>".
Project context: <ONE-SENTENCE OUTCOME>.
Scene metaphor: <SYSTEM/NETWORK/OPERATIONS/TRAVEL/FINTECH>.
Visual language: immersive 3D environment with depth layers and guided perspective lines.
Include implied motion direction from top-to-bottom (to support scroll-driven horizontal movement in UI).
Lighting palette: cyan and violet highlights, controlled contrast, professional tone.
No text overlays or logos.
```

## Overlay Texture Prompts

### Depth Fog Overlay
```text
Generate a transparent-friendly abstract depth fog texture with soft volumetric gradients in cyan and violet, subtle film grain, no hard shapes, no text.
```

### Holographic Grid Overlay
```text
Generate a subtle futuristic holographic grid texture for web UI layering, low contrast, clean lines, transparent look, no central focal object.
```

### Motion Streak Overlay
```text
Generate abstract directional light streaks suggesting smooth movement from left to right, cinematic style, restrained brightness, dark background compatible.
```

## Project-Specific Prompt Starters

### DLSU-D Alumni Bazaar Corner
```text
Create a cinematic e-commerce operations scene with modular storefront nodes, secure payment pathways, and real-time communication signals represented as elegant data streams.
```

### GoGusto
```text
Create an immersive travel-tech scene with connected destination clusters, route arcs, and booking hubs, emphasizing exploration and seamless planning.
```

### Derive Travel & Tours
```text
Create a premium tour management visual with workflow corridors, customer lifecycle touchpoints, and layered booking orchestration visuals.
```

### Custodial Crypto Wallet System
```text
Create a high-trust fintech infrastructure scene with secure vault geometry, transaction pathways, and resilient distributed processing motifs.
```

### Internal Admin Platform
```text
Create a command-center style operations scene with analytics planes, workflow automations, and role-based control layers in a cohesive enterprise aesthetic.
```

## Acceptance Checklist (Use Before Importing)
- Readability safe zone remains clear for headings/buttons.
- Visual identity matches cyan/indigo cinematic direction.
- Asset has depth but no distracting artifact noise.
- No text, logo, watermark, or legal-risk content.
- File size and compression are suitable for web delivery.

## Compression and Conversion Workflow
1. Keep original PNG/JPG source in archive.
2. Create web-ready variants:
   - AVIF (primary)
   - WebP (secondary fallback)
3. Suggested command pattern:
   - `npx @squoosh/cli --avif '{"cqLevel":30}' --webp '{"quality":75}' <input>`
4. Keep final hero/background assets below 500 KB whenever possible.

## Notes for Motion/Video-Like Feel
- If using static images, fake motion with layered parallax and subtle shader drift.
- If testing short loop video plates, keep duration 4-8s and ensure seamless loop.
- Always provide poster fallback for reduced-motion and low-power devices.
