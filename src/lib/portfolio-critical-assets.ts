import { PROJECTS } from "@/constants/projects";

/** Shared timeline logos (deduped). */
export const TIMELINE_LOGO_URLS = [
  "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80",
  "https://images.unsplash.com/photo-1562774053-701939374585?w=100&q=80",
] as const;

export const HERO_ASSET_URLS = ["/assets/placeholders/hero-world.svg"] as const;

/** Lazy 3D + heavy UI used on the home page. */
export const CRITICAL_MODULE_LOADERS = [
  () => import("@/components/3d/HeroScene"),
  () => import("@/components/3d/ProjectUniverseScene"),
  () => import("@/components/projects/ProjectUniverseChapter"),
  () => import("@/components/InteractiveTimeline"),
] as const;

export const getAllProjectAssetUrls = (): string[] => {
  const urls = new Set<string>();
  for (const project of PROJECTS) {
    urls.add(project.assets.cover);
    for (const galleryUrl of project.assets.gallery) {
      urls.add(galleryUrl);
    }
    if (project.image) urls.add(project.image);
  }
  return [...urls];
};

/** Every raster/SVG URL needed for a flicker-free first paint of the home page. */
export const getCriticalPortfolioAssetUrls = (): string[] => [
  ...new Set([
    ...HERO_ASSET_URLS,
    ...getAllProjectAssetUrls(),
    ...TIMELINE_LOGO_URLS,
  ]),
];

export const getProjectCoverUrls = (): string[] =>
  PROJECTS.map((project) => project.assets.cover);
