import { ReactNode } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' | 'scale' | 'fade';
  duration?: number;
}

const ScrollReveal = ({ 
  children, 
  className, 
  delay = 0,
  direction = 'up',
  duration = 700
}: ScrollRevealProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const directionStyles = {
    up: 'translate-y-10',
    down: '-translate-y-10',
    left: 'translate-x-10',
    right: '-translate-x-10',
    none: '',
    scale: 'scale-95',
    fade: ''
  };

  return (
    <div
      ref={ref}
      className={cn(
        'ease-out',
        isVisible 
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100' 
          : `opacity-0 ${directionStyles[direction]}`,
        className
      )}
      style={{ 
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transitionProperty: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;