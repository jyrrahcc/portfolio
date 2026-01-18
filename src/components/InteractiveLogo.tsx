import { useEffect, useRef, useState, memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useThrottle } from '@/hooks/useThrottle';
import { THROTTLE_DELAYS } from '@/constants/animations';

interface LogoProps {
  onClick?: () => void;
}

const InteractiveLogo = memo(({ onClick }: LogoProps) => {
  const [rotation, setRotation] = useState(0);
  const logoRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!logoRef.current) return;

    const rect = logoRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const degrees = (angle * 180) / Math.PI;

    setRotation(degrees);
  }, []);

  const throttledMouseMove = useThrottle(handleMouseMove, THROTTLE_DELAYS.MOUSE_MOVE);

  useEffect(() => {
    window.addEventListener('mousemove', throttledMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', throttledMouseMove);
  }, [throttledMouseMove]);

  return (
    <motion.a
      ref={logoRef}
      href="#home"
      onClick={onClick}
      className="relative group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute -inset-2 bg-gradient-to-r from-accent to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity"
        animate={{ rotate: rotation * 0.1 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      
      <span className="relative text-2xl font-heading font-bold text-gradient z-10">
        JY<span className="text-accent">.</span>
      </span>
    </motion.a>
  );
});

InteractiveLogo.displayName = 'InteractiveLogo';

export default InteractiveLogo;
