import { useEffect, useState } from "react";

const DEFAULT_SECTIONS = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
] as const;

export type ChapterSectionId = (typeof DEFAULT_SECTIONS)[number];

export const useChapterSpy = (
  sectionIds: readonly string[] = DEFAULT_SECTIONS,
  rootMargin = "-20% 0px -55% 0px",
) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "home");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, rootMargin]);

  return activeSection;
};
