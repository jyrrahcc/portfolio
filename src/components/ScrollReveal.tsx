import { ReactNode, memo, useMemo, RefObject } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';
import { ANIMATION_DELAYS } from '@/constants/animations';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  duration?: number;
  threshold?: number;
  triggerOnce?: boolean;
}

const ScrollReveal = memo(({ 
  children, 
  className = '', 
  delay = 0, 
  direction = 'up',
  distance = 30,
  duration = ANIMATION_DELAYS.MEDIUM,
  threshold = 0.1,
  triggerOnce = true
}: ScrollRevealProps) => {
  const { ref, isInView } = useInView({ threshold, triggerOnce });

  const transformDirection = useMemo(() => {
    switch (direction) {
      case 'up': return `translateY(${distance}px)`;
      case 'down': return `translateY(-${distance}px)`;
      case 'left': return `translateX(${distance}px)`;
      case 'right': return `translateX(-${distance}px)`;
      default: return `translateY(${distance}px)`;
    }
  }, [direction, distance]);

  const style = useMemo(() => ({
    transform: isInView ? 'translate(0, 0)' : transformDirection,
    opacity: isInView ? 1 : 0,
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' as const
  }), [isInView, transformDirection, duration, delay]);

  return (
    <div
      ref={ref as RefObject<HTMLDivElement>}
      className={cn('transition-all', className)}
      style={style}
    >
      {children}
    </div>
  );
});

ScrollReveal.displayName = 'ScrollReveal';

export default ScrollReveal;