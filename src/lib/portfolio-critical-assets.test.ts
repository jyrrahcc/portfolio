import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/constants/projects";
import {
  getAllProjectAssetUrls,
  getCriticalPortfolioAssetUrls,
} from "./portfolio-critical-assets";

describe("portfolio-critical-assets", () => {
  it("includes every project cover and gallery asset", () => {
    const urls = getAllProjectAssetUrls();
    PROJECTS.forEach((project) => {
      expect(urls).toContain(project.assets.cover);
      project.assets.gallery.forEach((galleryUrl) => {
        expect(urls).toContain(galleryUrl);
      });
    });
  });

  it("includes hero and timeline logos in critical set", () => {
    const urls = getCriticalPortfolioAssetUrls();
    expect(urls).toContain("/assets/placeholders/hero-world.svg");
    expect(urls.some((url) => url.includes("unsplash.com"))).toBe(true);
  });
});
