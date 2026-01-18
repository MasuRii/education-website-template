import { HTMLMotionProps, motion, Variants } from 'framer-motion';
import React from 'react';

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

interface PresenceChildProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'page' | 'layout' | 'list' | Variants;
}

/**
 * A wrapper component designed to work with AnimatePresence
 * automatically handles initial, animate, and exit states.
 */
export const PresenceChild: React.FC<PresenceChildProps> = ({
  children,
  variant = 'page',
  ...props
}) => {
  const variants = 
    variant === 'page' ? pageTransitionVariants :
    variant === 'layout' ? layoutVariants :
    variant === 'list' ? listItemVariants :
    variant;

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
};
