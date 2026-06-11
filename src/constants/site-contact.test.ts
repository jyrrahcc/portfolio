import { describe, expect, it } from "vitest";
import {
  FOOTER_TAGLINE,
  PRIMARY_NAV_ITEMS,
  SITE_CONTACT,
  mailtoHref,
} from "./site-contact";
import { RECRUITER_UTILITY_ITEMS } from "./immersive-narrative";

describe("site-contact", () => {
  it("uses E.164 phone format for tel links", () => {
    expect(SITE_CONTACT.phoneTel).toMatch(/^\+63\d{10}$/);
  });

  it("aligns recruiter utility hrefs with site contact", () => {
    const resume = RECRUITER_UTILITY_ITEMS.find((i) => i.id === "resume");
    const linkedin = RECRUITER_UTILITY_ITEMS.find((i) => i.id === "linkedin");
    expect(resume?.href).toBe(SITE_CONTACT.resumePath);
    expect(linkedin?.href).toBe(SITE_CONTACT.linkedin);
  });

  it("matches navbar section order", () => {
    expect(PRIMARY_NAV_ITEMS.map((i) => i.id)).toEqual([
      "home",
      "about",
      "experience",
      "skills",
      "projects",
      "contact",
    ]);
  });

  it("builds mailto with encoded subject", () => {
    expect(mailtoHref()).toContain(SITE_CONTACT.email);
    expect(mailtoHref()).toContain("subject=");
  });

  it("exposes proof-led footer copy", () => {
    expect(FOOTER_TAGLINE).toContain("Dowinn");
    expect(FOOTER_TAGLINE).toContain("Summa");
  });
});
