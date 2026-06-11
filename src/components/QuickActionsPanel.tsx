import { Download, Linkedin, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { RECRUITER_UTILITY_ITEMS } from "@/constants/immersive-narrative";
import { SITE_CONTACT } from "@/constants/site-contact";

const actionBase = cn(
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

const secondaryAction = cn(
  actionBase,
  "border border-border bg-background/70 hover:border-accent/40 hover:bg-accent/10 hover:text-foreground",
);

interface QuickActionsPanelProps {
  variant?: "card" | "minimal";
  className?: string;
}

const QuickActionsPanel = ({
  variant = "card",
  className,
}: QuickActionsPanelProps) => {
  const resume = RECRUITER_UTILITY_ITEMS.find((item) => item.id === "resume");
  const linkedin = RECRUITER_UTILITY_ITEMS.find((item) => item.id === "linkedin");
  const contact = RECRUITER_UTILITY_ITEMS.find((item) => item.id === "contact");

  const isMinimal = variant === "minimal";

  return (
    <div
      className={cn(
        isMinimal
          ? "relative z-10 flex flex-col gap-3"
          : "glass-premium relative z-10 mb-8 rounded-2xl p-3 md:p-4",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", !isMinimal && "sm:gap-3")}>
        {contact && (
          <a
            href={contact.href}
            className={cn(
              actionBase,
              "w-full bg-gradient-to-r from-accent to-indigo-600 text-white hover:from-accent/90 hover:to-indigo-600/90",
            )}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            Get in touch
          </a>
        )}
        <div
          className={cn(
            "grid gap-2",
            isMinimal ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 sm:gap-3",
          )}
        >
          {resume && (
            <a href={resume.href} download className={secondaryAction}>
              <Download className="h-4 w-4 shrink-0" aria-hidden />
              {SITE_CONTACT.resumeLabel}
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryAction}
            >
              <Linkedin className="h-4 w-4 shrink-0" aria-hidden />
              Connect on LinkedIn
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;
