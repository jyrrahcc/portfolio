import { useState, useEffect, useCallback, useMemo, memo } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import InteractiveLogo from './InteractiveLogo';
import { useLenis } from '@/hooks/useLenis';
import { useThrottle } from '@/hooks/useThrottle';
import { NARRATIVE_CHAPTERS } from '@/constants/immersive-narrative';

const navItems = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  // { name: 'Achievements', href: '#achievements', id: 'achievements' },
  { name: 'Contact', href: '#contact', id: 'contact' },
] as const;

// Memoize section IDs to avoid recalculation
const SECTION_IDS = navItems.map(item => item.id).reverse();

export const Navbar = memo(() => {
  const lenis = useLenis();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') as 'light' | 'dark' || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });
  const activeChapterIndex = useMemo(() => {
    const idx = NARRATIVE_CHAPTERS.findIndex((chapter) => chapter.id === activeSection);
    return idx >= 0 ? idx : 0;
  }, [activeSection]);
  const chapterProgress = useMemo(() => {
    if (NARRATIVE_CHAPTERS.length <= 1) return 0;
    return (activeChapterIndex / (NARRATIVE_CHAPTERS.length - 1)) * 100;
  }, [activeChapterIndex]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.setProperty('color-scheme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    // Add smooth transition
    document.documentElement.style.setProperty('transition', 'background-color 0.3s ease, color 0.3s ease');
    
    setTheme(newTheme);
    
    // Remove transition after it's done
    setTimeout(() => {
      document.documentElement.style.removeProperty('transition');
    }, 300);
  }, [theme]);

  // Throttled scroll handler for performance
  const handleScrollUpdate = useCallback(() => {
    const scrollY = lenis ? lenis.scroll : window.scrollY;
    const newScrolled = scrollY > 20;
    
    // Only update state if changed
    setScrolled(prev => prev !== newScrolled ? newScrolled : prev);

    // Find active section - optimized to avoid unnecessary DOM queries
    for (const sectionId of SECTION_IDS) {
      const element = document.getElementById(sectionId);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 150) {
          setActiveSection(prev => prev !== sectionId ? sectionId : prev);
          break;
        }
      }
    }
  }, [lenis]);

  // Throttle scroll handler to ~16ms (60fps)
  const throttledScrollHandler = useThrottle(handleScrollUpdate, 16);

  useEffect(() => {
    if (lenis) {
      lenis.on('scroll', throttledScrollHandler);
      handleScrollUpdate(); // Initial call
      return () => {
        lenis.off('scroll', throttledScrollHandler);
      };
    } else {
      // Fallback to native scroll if Lenis is not available
      window.addEventListener('scroll', throttledScrollHandler, { passive: true });
      handleScrollUpdate();
      return () => {
        window.removeEventListener('scroll', throttledScrollHandler);
      };
    }
  }, [lenis, throttledScrollHandler, handleScrollUpdate]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-2 glass shadow-lg" : "py-4 glass-card"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <InteractiveLogo onClick={() => setIsOpen(false)} />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                activeSection === item.id
                  ? "text-accent"
                  : "hover:text-accent"
              )}
            >
              {item.name}
            </a>
          ))}
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 glass-premium hover:shadow-glow hover:scale-110 relative overflow-hidden group"
            aria-label="Toggle theme"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            {theme === 'light' ? (
              <Moon className="h-5 w-5 relative z-10 transition-transform group-hover:rotate-12" />
            ) : (
              <Sun className="h-5 w-5 relative z-10 transition-transform group-hover:rotate-180" />
            )}
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 glass-premium hover:scale-110 relative overflow-hidden group"
            aria-label="Toggle theme"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            {theme === 'light' ? (
              <Moon className="h-5 w-5 relative z-10 transition-transform group-hover:rotate-12" />
            ) : (
              <Sun className="h-5 w-5 relative z-10 transition-transform group-hover:rotate-180" />
            )}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md bg-accent/10 hover:bg-accent/20 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 p-4 glass md:hidden animate-fade-in">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                    activeSection === item.id
                      ? "bg-accent/20 text-accent font-semibold"
                      : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                  )}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-accent to-indigo-500 transition-all duration-300"
          style={{ width: `${chapterProgress}%` }}
        />
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;
