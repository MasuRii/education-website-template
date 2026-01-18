import { motion } from 'framer-motion';
import React from 'react';

import { cn } from '../utils/cn';

export interface ShimmerProps {
  /**
   * Additional class names for the shimmer container
   */
  className?: string;
  /**
   * Animation duration in seconds.
   * @default 1.5
   */
  duration?: number;
  /**
   * Custom gradient background.
   * Defaults to a linear gradient from transparent to white/20 (or white/10 in dark mode) to transparent.
   */
  gradient?: string;
}

/**
 * A reusable shimmer animation component that can be used as an overlay
 * to provide a loading effect.
 */
export const Shimmer: React.FC<ShimmerProps> = ({
  className,
  duration = 1.5,
  gradient,
}) => {
  const defaultGradient =
    'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)';
  
  // Note: For dark mode, we might want a slightly different opacity, 
  // but since we're using a generic component, white/20 works reasonably well on dark surfaces too.
  // The consumer can override via 'gradient' prop if needed.

  return (
    <motion.div
      className={cn('absolute inset-0 z-10 pointer-events-none', className)}
      style={{
        background: gradient || defaultGradient,
      }}
      initial={{ x: '-100%' }}
      animate={{ x: '100%' }}
      transition={{
        repeat: Infinity,
        duration,
        ease: 'linear',
      }}
      aria-hidden="true"
    />
  );
};

Shimmer.displayName = 'Shimmer';
