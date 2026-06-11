import { describe, expect, it } from "vitest";
import { getAdjacentProjects, PROJECTS } from "./projects";

describe("projects data", () => {
  it("assigns slug and case study blocks to every project", () => {
    PROJECTS.forEach((project) => {
      expect(project.slug.length).toBeGreaterThan(0);
      expect(project.assets.cover).toContain("/assets/placeholders/");
      expect(project.caseStudy.challenge.length).toBeGreaterThan(0);
      expect(project.caseStudy.metrics.length).toBeGreaterThan(0);
      expect(project.caseStudy.highlights.length).toBeGreaterThan(0);
      expect(project.caseStudy.learnings.length).toBeGreaterThan(0);
      expect(project.image).toBe(project.assets.cover);
    });
  });

  it("returns prev and next neighbors", () => {
    const middle = PROJECTS[2];
    const { prev, next } = getAdjacentProjects(middle.id);
    expect(prev?.id).toBe(PROJECTS[1].id);
    expect(next?.id).toBe(PROJECTS[3].id);
  });

  it("returns null prev on first project", () => {
    const { prev, next } = getAdjacentProjects(PROJECTS[0].id);
    expect(prev).toBeNull();
    expect(next?.id).toBe(PROJECTS[1].id);
  });
});
