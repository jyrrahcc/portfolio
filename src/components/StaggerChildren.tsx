import { Children, cloneElement, ReactElement, ReactNode, memo, useMemo, RefObject } from 'react';
import { useInView } from '@/hooks/useInView';
import { ANIMATION_DELAYS } from '@/constants/animations';

interface StaggerChildrenProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  threshold?: number;
}

const StaggerChildren = memo(({
  children,
  staggerDelay = ANIMATION_DELAYS.STAGGER,
  className = '',
  threshold = 0.1
}: StaggerChildrenProps) => {
  const { ref, isInView } = useInView({ threshold, triggerOnce: true });

  const childrenArray = useMemo(() => Children.toArray(children), [children]);

  const styledChildren = useMemo(() => {
    return childrenArray.map((child, index) => {
      if (!child || typeof child !== 'object') return child;

      return cloneElement(child as ReactElement, {
        key: (child as ReactElement).key || index,
        style: {
          ...((child as ReactElement).props?.style || {}),
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1)`,
          transitionDelay: `${index * staggerDelay}ms`
        }
      });
    });
  }, [childrenArray, isInView, staggerDelay]);

  return (
    <div ref={ref as RefObject<HTMLDivElement>} className={className}>
      {styledChildren}
    </div>
  );
});

StaggerChildren.displayName = 'StaggerChildren';

export default StaggerChildren;
