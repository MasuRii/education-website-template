import {
  HTMLMotionProps,
  motion,
  useReducedMotion,
  Variants,
} from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';

/**
 * Page transition variants for use with AnimatePresence
 * Provides a subtle slide and fade effect
 */
export const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1], // Standard easing
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1], // Accelerated easing
    },
  },
};

/**
 * Reduced motion variants for page transitions
 * Removes y-axis movement, keeps only fade
 */
export const reducedPageTransitionVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

/**
 * Layout-level transition variants
 * Useful for switching between large layout sections
 */
export const layoutVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
      when: 'beforeChildren',
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      when: 'afterChildren',
    },
  },
};

/**
 * List transition variants for items being added/removed from a list
 */
export const listItemVariants: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.2,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.2,
    },
  },
};

/**
 * Reduced motion variants for list items
 * Removes scale, keeps only fade
 */
export const reducedListItemVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

interface PresenceChildProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'page' | 'layout' | 'list' | Variants;
}

/**
 * A wrapper component designed to work with AnimatePresence
 * automatically handles initial, animate, and exit states.
 * Respects system-level reduced motion preferences by simplifying animations.
 */
export const PresenceChild: React.FC<PresenceChildProps> = ({
  children,
  variant = 'page',
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  let variants: Variants;

  if (variant === 'page') {
    variants = shouldReduceMotion
      ? reducedPageTransitionVariants
      : pageTransitionVariants;
  } else if (variant === 'layout') {
    variants = layoutVariants;
  } else if (variant === 'list') {
    variants = shouldReduceMotion ? reducedListItemVariants : listItemVariants;
  } else {
    variants = variant;
  }

  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange();

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
      style={{ ...willChangeStyle, ...props.style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
