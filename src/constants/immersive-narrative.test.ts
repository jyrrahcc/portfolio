import { describe, expect, it } from "vitest";
import {
  IMMERSIVE_STYLE_GUIDE,
  NARRATIVE_CHAPTERS,
  RECRUITER_UTILITY_ITEMS,
} from "./immersive-narrative";

describe("immersive narrative constants", () => {
  it("defines chapters in expected story order", () => {
    expect(NARRATIVE_CHAPTERS.map((c) => c.id)).toEqual([
      "hero",
      "about",
      "projects",
      "experience",
      "skills",
      "contact",
    ]);
  });

  it("includes primary visitor actions", () => {
    expect(RECRUITER_UTILITY_ITEMS.some((item) => item.id === "resume")).toBe(
      true,
    );
    expect(RECRUITER_UTILITY_ITEMS.some((item) => item.id === "contact")).toBe(
      true,
    );
  });

  it("locks immersive visual direction tokens", () => {
    expect(IMMERSIVE_STYLE_GUIDE.mood).toBe("cinematic");
    expect(IMMERSIVE_STYLE_GUIDE.lighting.primary).toContain("cyan");
  });
});
