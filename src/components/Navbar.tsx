import { useState, useEffect, useCallback, memo } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import InteractiveLogo from "./InteractiveLogo";
import SoundToggle from "./SoundToggle";
import { useChapterSpy } from "@/hooks/useChapterSpy";
import { useHeaderScrollVisibility } from "@/hooks/useHeaderScrollVisibility";
import { useMotionSystem } from "@/contexts/MotionSystemContext";

import { PAGE_GUTTER_X } from "@/constants/layout";
import { PRIMARY_NAV_ITEMS } from "@/constants/site-contact";

const navItems = PRIMARY_NAV_ITEMS;

const chromeButtonClass =
  "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-foreground/10 bg-foreground/[0.06] transition-all duration-200 hover:border-foreground/20 hover:bg-foreground/[0.12] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const Navbar = memo(() => {
  const location = useLocation();
  const { motionProfile } = useMotionSystem();
  const chapterFromSpy = useChapterSpy(navItems.map((item) => item.id));
  const showSoundToggle = motionProfile.features.enableSoundFx;
  const [isOpen, setIsOpen] = useState(false);
  const isHome = location.pathname === "/";
  const { visible: headerVisible } = useHeaderScrollVisibility(isOpen, isHome);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      return (
        (window.localStorage.getItem("theme") as "light" | "dark") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light")
      );
    }
    return "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.style.setProperty("color-scheme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === "light" ? "dark" : "light";
    document.documentElement.style.setProperty(
      "transition",
      "background-color 0.3s ease, color 0.3s ease",
    );
    setTheme(newTheme);
    setTimeout(() => {
      document.documentElement.style.removeProperty("transition");
    }, 300);
  }, [theme]);

  useEffect(() => {
    if (location.pathname === "/") {
      setActiveSection(chapterFromSpy);
    }
  }, [location.pathname, chapterFromSpy]);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinkClass = (isActive: boolean) =>
    cn(
      "site-header__link rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 md:px-4",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      isActive ? "text-accent" : "text-foreground/90 hover:text-accent",
    );

  return (
    <header
      role="banner"
      className="site-header fixed top-0 left-0 right-0 z-50"
      data-visible={headerVisible ? "true" : "false"}
      data-surface={isHome ? "transparent" : "solid"}
      aria-hidden={!headerVisible}
    >
      <div className="site-header__bar">
        <div className={cn("relative z-10 w-full", PAGE_GUTTER_X)}>
          <div className="flex min-h-[44px] items-center justify-between gap-3">
            <InteractiveLogo onClick={() => setIsOpen(false)} />

            <nav
              className="site-header__chrome hidden flex-1 items-center justify-center gap-0.5 md:flex"
              aria-label="Primary"
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={isHome ? item.href : `/${item.href}`}
                  className={navLinkClass(isHome && activeSection === item.id)}
                  aria-current={
                    isHome && activeSection === item.id ? "page" : undefined
                  }
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="site-header__chrome flex shrink-0 items-center gap-2">
              {showSoundToggle && <SoundToggle />}

              <button
                type="button"
                onClick={toggleTheme}
                className={chromeButtonClass}
                aria-label="Toggle theme"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-purple-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
                {theme === "light" ? (
                  <Moon className="relative z-10 h-5 w-5" />
                ) : (
                  <Sun className="relative z-10 h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                className={cn(chromeButtonClass, "rounded-md md:hidden")}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {isOpen && (
            <nav
              id="mobile-nav-drawer"
              className="site-header__drawer glass absolute inset-x-0 top-full z-20 animate-fade-in p-4 md:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "min-h-[44px] rounded-md px-4 py-3 text-sm font-medium transition-colors",
                      isHome && activeSection === item.id
                        ? "bg-accent/15 font-semibold text-accent"
                        : "text-muted-foreground hover:bg-accent/10 hover:text-foreground",
                    )}
                    aria-current={
                      isHome && activeSection === item.id ? "page" : undefined
                    }
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
