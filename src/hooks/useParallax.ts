import { useEffect, useRef, useState } from 'react';
import { useThrottle } from './useThrottle';
import { useLenis } from './useLenis';

interface ParallaxOptions {
  speed?: number;
  direction?: 'vertical' | 'horizontal';
  scale?: boolean;
  opacity?: boolean;
}

export const useParallax = ({
  speed = 0.5,
  direction = 'vertical',
  scale = false,
  opacity = false
}: ParallaxOptions = {}) => {
  const lenis = useLenis();
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  const handleScroll = useThrottle(() => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const movement = (scrollPercent - 0.5) * 100 * speed;
    
    setOffset(movement);
  }, 16);

  useEffect(() => {
    handleScroll();
    
    if (lenis) {
      lenis.on('scroll', handleScroll);
      return () => {
        lenis.off('scroll', handleScroll);
      };
    } else {
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll, lenis]);

  const getTransform = () => {
    let transform = '';
    
    if (direction === 'vertical') {
      transform += `translateY(${offset}px)`;
    } else {
      transform += `translateX(${offset}px)`;
    }

    if (scale) {
      const scaleValue = 1 + Math.abs(offset) * 0.001;
      transform += ` scale(${scaleValue})`;
    }

    return transform;
  };

  const getOpacity = () => {
    if (!opacity) return 1;
    return Math.max(0.3, 1 - Math.abs(offset) * 0.01);
  };

  return {
    ref,
    style: {
      transform: getTransform(),
      opacity: getOpacity(),
      transition: 'transform 0.1s ease-out, opacity 0.1s ease-out'
    }
  };
};
