import { memo } from "react";
import { Github, Mail, Phone, Linkedin, MapPin, FileText } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { cn } from "@/lib/utils";
import {
  PRIMARY_NAV_ITEMS,
  SITE_CONTACT,
  mailtoHref,
} from "@/constants/site-contact";
import { RECRUITER_UTILITY_ITEMS } from "@/constants/immersive-narrative";
import InteractiveLogo from "./InteractiveLogo";
import { useMotionSystem } from "@/contexts/MotionSystemContext";

const socialLinkClass = cn(
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg glass-card",
  "transition-colors duration-200 hover:bg-accent/20",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

const footerNavLinkClass = cn(
  "text-muted-foreground transition-colors duration-200 hover:text-accent w-fit min-h-[44px] inline-flex items-center",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm",
);

const reachLinkClass = cn(
  "flex items-start gap-3 text-muted-foreground transition-colors duration-200 hover:text-accent group min-h-[44px]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm",
);

const Footer = memo(() => {
  const { motionProfile } = useMotionSystem();
  const currentYear = new Date().getFullYear();
  const resumeItem = RECRUITER_UTILITY_ITEMS.find((item) => item.id === "resume");

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -z-10 rounded-full bg-accent/5 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 -z-10 rounded-full bg-[#7B6CFF]/10 blur-3xl"
        aria-hidden
      />

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="mb-4 inline-block">
              <InteractiveLogo />
            </div>
            <div className="mb-2 max-w-md min-h-[44px] leading-relaxed text-muted-foreground">
              {motionProfile.reducedMotion ? (
                <span>Full Stack Software Engineer</span>
              ) : (
                <TypeAnimation
                  sequence={[
                    "Full Stack Software Engineer",
                    2400,
                    "React · Next.js · NestJS",
                    2400,
                    "AI Agents & Workflow Automation",
                    2400,
                    "Intentional Systems Architecture",
                    2400,
                  ]}
                  wrapper="span"
                  speed={45}
                  repeat={Infinity}
                />
              )}
            </div>
            <p className="mb-5 text-sm text-accent/90">{SITE_CONTACT.availability}</p>
            <div className="flex gap-3" role="list" aria-label="Social profiles">
              <a
                href={SITE_CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="GitHub profile"
                role="listitem"
              >
                <Github className="h-5 w-5 transition-colors group-hover:text-accent" />
              </a>
              <a
                href={SITE_CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="LinkedIn profile"
                role="listitem"
              >
                <Linkedin className="h-5 w-5 transition-colors group-hover:text-accent" />
              </a>
              <a
                href={mailtoHref()}
                className={socialLinkClass}
                aria-label="Send email"
                role="listitem"
              >
                <Mail className="h-5 w-5 transition-colors group-hover:text-accent" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 font-heading text-lg font-semibold">Explore</h2>
            <nav className="flex flex-col gap-1" aria-label="Footer">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a key={item.id} href={item.href} className={footerNavLinkClass}>
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Reach */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 font-heading text-lg font-semibold">Reach</h2>
            <div className="flex flex-col gap-2">
              <a href={mailtoHref()} className={reachLinkClass}>
                <Mail className="mt-0.5 h-5 w-5 shrink-0 group-hover:text-accent transition-colors" />
                <span className="break-all">{SITE_CONTACT.email}</span>
              </a>
              <a href={`tel:${SITE_CONTACT.phoneTel}`} className={reachLinkClass}>
                <Phone className="h-5 w-5 shrink-0 group-hover:text-accent transition-colors" />
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>
              <div className="flex min-h-[44px] items-start gap-3 text-muted-foreground">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                <span>{SITE_CONTACT.location}</span>
              </div>
              {resumeItem && (
                <a
                  href={resumeItem.href}
                  download
                  className={reachLinkClass}
                >
                  <FileText className="h-5 w-5 shrink-0 group-hover:text-accent transition-colors" />
                  <span>{SITE_CONTACT.resumeLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              &copy; {currentYear} {SITE_CONTACT.legalName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <a
                href="#contact"
                className="text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm min-h-[44px] inline-flex items-center"
              >
                Contact form
              </a>
              {resumeItem && (
                <a
                  href={resumeItem.href}
                  download
                  className="text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm min-h-[44px] inline-flex items-center"
                >
                  {SITE_CONTACT.resumeLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
