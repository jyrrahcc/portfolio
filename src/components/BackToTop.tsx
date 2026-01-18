import { useState, useEffect, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLenis } from '@/hooks/useLenis';
import { useThrottle } from '@/hooks/useThrottle';

const BackToTop = memo(() => {
  const lenis = useLenis();
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = useCallback(() => {
    if (!lenis) return;
    
    if (lenis.scroll > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [lenis]);

  // Throttle visibility toggle for better performance
  const throttledToggleVisibility = useThrottle(toggleVisibility, 100);

  useEffect(() => {
    if (!lenis) return;

    lenis.on('scroll', throttledToggleVisibility);
    toggleVisibility(); // Initial check

    return () => {
      lenis.off('scroll', throttledToggleVisibility);
    };
  }, [lenis, throttledToggleVisibility, toggleVisibility]);

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: false });
    }
  }, [lenis]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-accent to-purple-600 text-white shadow-glow hover:shadow-2xl transition-all duration-300 hover:scale-110 z-[60] group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:animate-bounce" />
        </motion.button>
      )}
    </AnimatePresence>
  );
});

BackToTop.displayName = 'BackToTop';

export default BackToTop;
