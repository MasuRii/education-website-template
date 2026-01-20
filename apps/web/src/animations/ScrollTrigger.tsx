import {
  HTMLMotionProps,
  motion,
  useReducedMotion,
  Variants,
} from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';
import {
  fadeIn,
  scaleIn,
  slideInDown,
  slideInLeft,
  slideInRight,
  slideInUp,
} from './variants';

export type ScrollAnimationType =
  | 'fade'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'scale';

interface ScrollTriggerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  animation?: ScrollAnimationType;
  variants?: Variants;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  /** Whether this animation is part of a staggered group. If true, it won't trigger its own viewport animation. */
  inGroup?: boolean;
}

const animationMap: Record<ScrollAnimationType, Variants> = {
  fade: fadeIn,
  slideUp: slideInUp,
  slideDown: slideInDown,
  slideLeft: slideInLeft,
  slideRight: slideInRight,
  scale: scaleIn,
};

/**
 * ScrollTrigger component that animates children when they enter the viewport.
 * Supports various built-in animation types and custom variants.
 * Respects reduced motion preferences by defaulting to a simple fade animation.
 */
export const ScrollTrigger: React.FC<ScrollTriggerProps> = ({
  children,
  animation = 'fade',
  variants: customVariants,
  delay = 0,
  duration,
  once = true,
  amount = 0,
  inGroup = false,
  transition,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Choose variants: custom > map[animation] > fadeIn (fallback)
  let selectedVariants = customVariants || animationMap[animation] || fadeIn;

  // Force fade if reduced motion is preferred and it's not already a fade
  if (shouldReduceMotion && animation !== 'fade' && !customVariants) {
    selectedVariants = fadeIn;
  }

  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange();

  return (
    <motion.div
      variants={selectedVariants}
      initial={inGroup ? undefined : 'hidden'}
      whileInView={inGroup ? undefined : 'visible'}
      viewport={inGroup ? undefined : { once, amount, margin: '50px' }}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
      transition={{
        delay,
        ...(duration ? { duration } : {}),
        ...transition,
      }}
      style={{ overflowAnchor: 'none', ...willChangeStyle, ...props.style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollTrigger;
