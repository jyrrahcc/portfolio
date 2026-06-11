import { createContext, useContext, useEffect, useState, useMemo, ReactNode } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from '@/lib/gsap/register';

interface LenisContextType {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextType>({ lenis: null });

export const useLenisContext = () => useContext(LenisContext);

interface LenisProviderProps {
  children: ReactNode;
}

export const LenisProvider = ({ children }: LenisProviderProps) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({ lenis }), [lenis]);

  useEffect(() => {
    // Initialize Lenis with optimized settings
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    setLenis(lenisInstance);
    document.documentElement.classList.add("lenis", "lenis-smooth");

    const scrollToHash = (hash: string, immediate = false) => {
      const id = hash.replace(/^#/, "");
      if (!id) return;
      const targetElement = document.getElementById(id);
      if (!targetElement) return;
      lenisInstance.scrollTo(targetElement, {
        offset: -80,
        duration: immediate ? 0 : 1.5,
        immediate,
        onComplete: () => ScrollTrigger.refresh(),
      });
    };

    // Handle in-page and /#section anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href*="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const hash = href.includes("#") ? `#${href.split("#")[1]}` : "";
      if (!hash || hash === "#") return;

      const targetElement = document.getElementById(hash.replace(/^#/, ""));
      if (!targetElement) return;

      e.preventDefault();
      scrollToHash(hash);
    };

    // RAF is driven by LenisGsapBridge via gsap.ticker

    // Add click listener for anchor links
    document.addEventListener('click', handleAnchorClick);

    // Cleanup
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      lenisInstance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={contextValue}>
      {children}
    </LenisContext.Provider>
  );
};