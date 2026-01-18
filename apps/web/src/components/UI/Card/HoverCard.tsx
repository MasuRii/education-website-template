import { useReducedMotion } from 'framer-motion';
import * as React from 'react';

import { cn } from '../../../utils/cn';
import { Card } from './Card';
import { type CardProps } from './types';

export interface HoverCardProps extends CardProps {
  /**
   * The scale factor when hovering. Defaults to 1.05.
   */
  hoverScale?: number;
}

/**
 * An interactive card component that scales and adds shadow on hover.
 * Uses Framer Motion for smooth animations and respects reduced motion preferences.
 */
const HoverCard = React.forwardRef<HTMLDivElement, HoverCardProps>(
  ({ children, className, hoverScale = 1.05, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion();

    return (
      <Card
        ref={ref}
        className={cn(
          'transition-shadow duration-300 hover:shadow-xl hover:z-10',
          className
        )}
        whileHover={
          shouldReduceMotion
            ? {}
            : {
                scale: hoverScale,
                transition: { duration: 0.2, ease: 'easeOut' },
              }
        }
        whileTap={
          shouldReduceMotion
            ? {}
            : {
                scale: 0.98,
                transition: { duration: 0.1 },
              }
        }
        // Ensure we don't conflict with Card's internal hover variant if passed
        hover={false}
        {...props}
      >
        {children}
      </Card>
    );
  }
);

HoverCard.displayName = 'HoverCard';

export { HoverCard };
