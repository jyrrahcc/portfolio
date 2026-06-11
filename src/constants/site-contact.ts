/** Shared contact, navigation, and footer copy — single source of truth. */

export const SITE_CONTACT = {
  legalName: "John Yrrah Cabiles",
  shortName: "John Yrrah Cabiles",
  email: "jyrrahcc@gmail.com",
  phoneDisplay: "+63 956 954 9490",
  phoneTel: "+639569549490",
  location: "Silang, Cavite, Philippines",
  locationShort: "Silang, Cavite",
  github: "https://github.com/jyrrahcc",
  githubHandle: "jyrrahcc",
  linkedin: "https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0",
  resumePath: "/Latest_Resume.pdf",
  resumeLabel: "Resume (PDF)",
  availability: "Open to full-time roles with ownership",
  mailtoSubject: "Project Inquiry",
} as const;

export const FOOTER_TAGLINE =
  "Full stack developer @ Dowinn · React, NestJS, .NET · Summa Cum Laude.";

export const PRIMARY_NAV_ITEMS = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Contact", href: "#contact", id: "contact" },
] as const;

export type PrimaryNavId = (typeof PRIMARY_NAV_ITEMS)[number]["id"];

export const mailtoHref = (subject = SITE_CONTACT.mailtoSubject) =>
  `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(subject)}`;
