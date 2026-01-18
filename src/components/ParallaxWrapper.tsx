import { ReactNode, memo, RefObject } from 'react';
import { useParallax } from '@/hooks/useParallax';

interface ParallaxWrapperProps {
  children: ReactNode;
  speed?: number;
  className?: string;
  direction?: 'vertical' | 'horizontal';
  scale?: boolean;
  opacity?: boolean;
}

const ParallaxWrapper = memo(({ 
  children, 
  speed = 0.5, 
  className = '',
  direction = 'vertical',
  scale = false,
  opacity = false
}: ParallaxWrapperProps) => {
  const { ref, style } = useParallax({ speed, direction, scale, opacity });

  return (
    <div ref={ref as RefObject<HTMLDivElement>} style={style} className={className}>
      {children}
    </div>
  );
});

ParallaxWrapper.displayName = 'ParallaxWrapper';

export default ParallaxWrapper;
