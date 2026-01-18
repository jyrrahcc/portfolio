import { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { motion } from 'framer-motion';
import { useThrottle } from '@/hooks/useThrottle';

interface CursorPosition {
  x: number;
  y: number;
}

const CustomCursor = memo(() => {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  
  // Only enable on desktop with mouse - memoize to avoid recalculation
  const isEnabled = useMemo(() => {
    if (typeof window === 'undefined') return false;
    // Check for mouse pointer and reasonable screen size
    return window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 768;
  }, []);

  // Initialize cursor position on mount
  useEffect(() => {
    if (!isEnabled) return;
    
    // Set initial position
    const handleInitialMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setIsMounted(true);
      setIsVisible(true);
      window.removeEventListener('mousemove', handleInitialMove);
    };
    
    window.addEventListener('mousemove', handleInitialMove, { passive: true, once: true });
    
    return () => {
      window.removeEventListener('mousemove', handleInitialMove);
    };
  }, [isEnabled]);

  // Throttled cursor position update (60fps)
  const updateCursorPosition = useCallback((e: MouseEvent) => {
    setCursorPosition({ x: e.clientX, y: e.clientY });
    setIsVisible(true);
  }, []);

  const throttledUpdatePosition = useThrottle(updateCursorPosition, 16);

  // Throttled style update to avoid excessive DOM queries
  const updateCursorStyle = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isClickable = target.closest('a, button, input, textarea, select, [role="button"]');
    setIsPointer(prev => prev !== !!isClickable ? !!isClickable : prev);
  }, []);

  const throttledUpdateStyle = useThrottle(updateCursorStyle, 100);

  // Only hide cursor when mouse leaves the document entirely
  const handleMouseLeave = useCallback((e: MouseEvent) => {
    // Only hide if mouse actually left the document (not just a child element)
    // Check if we're leaving to null (outside window) or to body/html
    const target = e.target as Node;
    const relatedTarget = e.relatedTarget as Node | null;
    
    // If no related target, mouse left the window - hide cursor
    if (!relatedTarget) {
      setIsVisible(false);
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      // Remove data attribute if disabled
      document.body.removeAttribute('data-custom-cursor');
      return;
    }

    // Add data attribute to enable CSS cursor hiding
    document.body.setAttribute('data-custom-cursor', 'enabled');

    window.addEventListener('mousemove', throttledUpdatePosition, { passive: true });
    window.addEventListener('mouseover', throttledUpdateStyle, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.removeAttribute('data-custom-cursor');
      window.removeEventListener('mousemove', throttledUpdatePosition);
      window.removeEventListener('mouseover', throttledUpdateStyle);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isEnabled, throttledUpdatePosition, throttledUpdateStyle, handleMouseLeave, handleMouseEnter]);

  // Don't render if not enabled or not mounted yet
  if (!isEnabled || !isMounted) return null;

  return (
    <>
      {/* Cursor dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference will-change-transform"
        animate={{
          x: cursorPosition.x - 4,
          y: cursorPosition.y - 4,
          scale: isPointer ? 0.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      />

      {/* Cursor ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border-2 border-accent rounded-full pointer-events-none z-[9998] mix-blend-difference will-change-transform"
        animate={{
          x: cursorPosition.x - 16,
          y: cursorPosition.y - 16,
          scale: isPointer ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
          mass: 0.5,
        }}
      />
    </>
  );
});

CustomCursor.displayName = 'CustomCursor';

export default CustomCursor;
