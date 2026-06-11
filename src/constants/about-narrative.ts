import { SITE_CONTACT } from "@/constants/site-contact";

export type AboutBeatId =
  | "ignite"
  | "builder"
  | "proof"
  | "stack"
  | "release";

export interface AboutStoryBeat {
  id: AboutBeatId;
  chapter: string;
  eyebrow?: string;
  headline: string;
  subhead?: string;
  body: string;
  caption?: string;
  chips?: string[];
  quote?: string;
  timeline?: string;
  showPortrait?: boolean;
  ctas?: { label: string; href: string }[];
}

/** Cinematic beats — layered copy for scrollytelling (English). */
export const ABOUT_STORY_BEATS: AboutStoryBeat[] = [
  {
    id: "ignite",
    chapter: "01",
    eyebrow: "About",
    headline: SITE_CONTACT.legalName,
    subhead: "Full Stack Developer",
    body: "I ship production software with an AI-enabled workflow—translating complex requirements into practical, fast-to-deploy solutions without trading away quality or maintainability.",
    chips: ["AI-assisted delivery", "React", "NestJS", ".NET"],
    showPortrait: true,
  },
  {
    id: "builder",
    chapter: "02",
    eyebrow: "How I work",
    headline: "Built for production",
    body: "From data models and APIs to interfaces and release paths—I own the full stack so features land complete, tested, and ready for real users.",
    chips: ["Clean architecture", "RBAC", "Workflows", "Real-time"],
    quote:
      "Ships the unglamorous parts—auth, edge cases, and operations—not just the showcase UI.",
  },
  {
    id: "proof",
    chapter: "03",
    eyebrow: "Credentials",
    headline: "Summa Cum Laude",
    body: "DLSU-D Web Development and CodeSpace valedictorian—strong fundamentals applied across enterprise HR platforms, fintech flows, and multi-tenant products.",
    timeline: "2024 · DLSU-D CCSIT",
    chips: ["Web Development", "Capstone", "Full-stack training"],
  },
  {
    id: "stack",
    chapter: "04",
    eyebrow: "Depth",
    headline: "End-to-end delivery",
    body: "React and TypeScript up front; NestJS and .NET on the API layer; PostgreSQL, Redis, and cloud workflows when reliability and scale matter.",
    chips: ["TypeScript", "PostgreSQL", "SignalR", "AWS"],
  },
  {
    id: "release",
    chapter: "05",
    eyebrow: "Next",
    headline: "Ready for full-time ownership",
    body: "Seeking a full-time role where I can own features end to end—from design through deployment—and grow with a team that values fast, thoughtful delivery.",
    chips: ["Full-time", "Feature ownership", "End-to-end"],
    ctas: [
      { label: "View experience", href: "#experience" },
      { label: "Get in touch", href: "#contact" },
    ],
  },
];

export const ABOUT_PORTRAIT_IMAGE = "/assets/images/me.png";

export const ABOUT_SCROLL = {
  pinScrollVh: 640,
  exitBufferVh: 0,
  scrub: 0.85,
  beatThresholds: [0, 0.18, 0.36, 0.54, 0.72, 1] as const,
  snap: {
    durationMin: 0.04,
    durationMax: 0.12,
  },
} as const;

export const ABOUT_PIN_SCROLL_VH = ABOUT_SCROLL.pinScrollVh;

export const getAboutTrackHeightVh = () =>
  100 + ABOUT_SCROLL.pinScrollVh + ABOUT_SCROLL.exitBufferVh;
