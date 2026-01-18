import { ReactNode, memo, useMemo } from 'react';
import { use3DTilt } from '@/hooks/use3DTilt';
import { cn } from '@/lib/utils';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  speed?: number;
}

const Tilt3D = memo(({
  children,
  className = '',
  maxTilt = 10,
  perspective = 1000,
  scale = 1.05,
  speed = 400
}: Tilt3DProps) => {
  const { ref, style, handlers } = use3DTilt({
    maxTilt,
    perspective,
    scale,
    speed
  });

  const combinedStyle = useMemo(() => ({
    ...style,
    transformStyle: 'preserve-3d' as const
  }), [style]);

  return (
    <div
      ref={ref}
      className={cn('transform-gpu', className)}
      style={combinedStyle}
      {...handlers}
    >
      {children}
    </div>
  );
});

Tilt3D.displayName = 'Tilt3D';

export default Tilt3D;
