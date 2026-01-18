import { useEffect, useState, useCallback, memo } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useLenis } from '@/hooks/useLenis';

const ScrollProgress = memo(() => {
  const lenis = useLenis();
  const [scrollProgress, setScrollProgress] = useState(0);
  const scaleX = useSpring(scrollProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const updateProgress = useCallback(() => {
    if (!lenis) return;
    
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = lenis.scroll;
    const progress = scrollHeight > 0 ? scrolled / scrollHeight : 0;
    const clampedProgress = Math.min(1, Math.max(0, progress));
    
    // Only update state if changed (avoid unnecessary re-renders)
    setScrollProgress(prev => {
      // Round to 2 decimals to avoid micro-updates
      const rounded = Math.round(clampedProgress * 100) / 100;
      return prev !== rounded ? rounded : prev;
    });
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;

    // Listen to Lenis scroll events
    lenis.on('scroll', updateProgress);
    updateProgress(); // Initial update

    return () => {
      lenis.off('scroll', updateProgress);
    };
  }, [lenis, updateProgress]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-purple-600 origin-left z-[100] shadow-glow will-change-transform"
      style={{ scaleX }}
    />
  );
});

ScrollProgress.displayName = 'ScrollProgress';

export default ScrollProgress;
