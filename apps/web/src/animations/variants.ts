import { Variants } from 'framer-motion';

/**
 * Fade animations for simple entrance/exit effects
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

export const fadeOut: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 0,
    transition: { duration: 0.3 },
  },
};

/**
 * Slide animations with directional entrance
 */
export const slideInUp: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

/**
 * Alias for slideInUp for backward compatibility with theme/animations
 */
export const slideUp = slideInUp;

export const slideInDown: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export const slideInLeft: Variants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export const slideInRight: Variants = {
  hidden: { x: 20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

/**
 * Scale animations for zoom-in/out effects
 */
export const scaleIn: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export const scaleOut: Variants = {
  hidden: { scale: 1, opacity: 1 },
  visible: {
    scale: 0.95,
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};

/**
 * Rotate animations for playful interactions
 */
export const rotateIn: Variants = {
  hidden: { rotate: -10, opacity: 0, scale: 0.9 },
  visible: {
    rotate: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

/**
 * Hover animations for micro-interactions
 */
export const hover: Variants = {
  hover: {
    scale: 1.05,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};

/**
 * Reduced motion hover animations (no scale)
 */
export const reducedHover: Variants = {
  hover: {
    scale: 1,
  },
};

/**
 * Press animations for interactive elements
 */
export const press: Variants = {
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 },
  },
};

/**
 * Reduced motion press animations (no scale)
 */
export const reducedPress: Variants = {
  tap: {
    scale: 1,
  },
};

/**
 * Stagger container for orchestrating multiple children animations
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Standard transition presets
 */
export const transitionPresets = {
  default: { duration: 0.3, ease: 'easeInOut' },
  slow: { duration: 0.5, ease: 'easeInOut' },
  fast: { duration: 0.2, ease: 'easeInOut' },
  spring: { type: 'spring', damping: 20, stiffness: 100 },
};
