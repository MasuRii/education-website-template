import {
  HTMLMotionProps,
  motion,
  TargetAndTransition,
  useReducedMotion,
} from 'framer-motion';
import React from 'react';

import { press, reducedPress } from './variants';

interface PressAnimationProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  scale?: number;
}

/**
 * PressAnimation component for adding "press" feedback to interactive elements.
 * Scales down the element when clicked/tapped.
 * Respects system-level reduced motion preferences.
 */
export const PressAnimation: React.FC<PressAnimationProps> = ({
  children,
  scale,
  whileTap,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Determine tap animation based on reduced motion and props
  const tapAnimation = (
    shouldReduceMotion
      ? reducedPress.tap
      : {
          ...press.tap,
          ...(scale !== undefined ? { scale } : {}),
          ...(typeof whileTap === 'object'
            ? (whileTap as TargetAndTransition)
            : {}),
        }
  ) as TargetAndTransition;

  return (
    <motion.div whileTap={tapAnimation} {...props}>
      {children}
    </motion.div>
  );
};

export default PressAnimation;
