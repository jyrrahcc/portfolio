import { SITE_CONTACT } from "./site-contact";

export interface NarrativeChapter {
  id: "hero" | "about" | "projects" | "experience" | "skills" | "contact";
  title: string;
  objective: string;
}

export const NARRATIVE_CHAPTERS: NarrativeChapter[] = [
  {
    id: "hero",
    title: "Opening Sequence",
    objective: "Establish identity, strengths, and clear visitor actions.",
  },
  {
    id: "about",
    title: "Profile Core",
    objective:
      "Reveal background, credentials, and technical identity through scroll-guided beats.",
  },
  {
    id: "projects",
    title: "Project Universe",
    objective:
      "Shipped products across fintech, travel, and enterprise — explored orbit by orbit.",
  },
  {
    id: "experience",
    title: "Execution Timeline",
    objective: "Show growth, delivery discipline, and ownership over time.",
  },
  {
    id: "skills",
    title: "Capability Grid",
    objective: "Present technical depth with practical delivery context.",
  },
  {
    id: "contact",
    title: "Conversion Endcap",
    objective: "Turn interest into interview and follow-up action.",
  },
];

export const getNarrativeChapter = (id: NarrativeChapter["id"]) =>
  NARRATIVE_CHAPTERS.find((chapter) => chapter.id === id);

export const RECRUITER_UTILITY_ITEMS = [
  { id: "resume", label: "Resume", href: SITE_CONTACT.resumePath },
  { id: "linkedin", label: "LinkedIn", href: SITE_CONTACT.linkedin },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const IMMERSIVE_STYLE_GUIDE = {
  mood: "cinematic",
  geometry: "layered depth fields with subtle holographic overlays",
  lighting: {
    primary: "cyan to indigo volumetric highlights",
    ambient: "muted violet fog and dark neutral shadows",
  },
  typography: {
    hero: "high-contrast title with short kinetic copy",
    body: "clean readable text blocks for broad visitor scanning",
  },
} as const;
