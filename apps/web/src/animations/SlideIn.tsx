import {
  HTMLMotionProps,
  motion,
  TargetAndTransition,
  useReducedMotion,
} from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';
import {
  fadeIn,
  slideInDown,
  slideInLeft,
  slideInRight,
  slideInUp,
} from './variants';

type Direction = 'up' | 'down' | 'left' | 'right';

interface SlideInProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  /** Whether this animation is part of a staggered group. If true, it won't trigger its own viewport animation. */
  inGroup?: boolean;
}

const variantsMap = {
  up: slideInUp,
  down: slideInDown,
  left: slideInLeft,
  right: slideInRight,
};

/**
 * SlideIn animation component that reveals content from a direction.
 * Automatically falls back to a simple fade animation if reduced motion is enabled.
 */
export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'up',
  delay = 0,
  inGroup = false,
  transition,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? fadeIn : variantsMap[direction];
  const variantVisible = variants.visible as TargetAndTransition;
  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange();

  return (
    <motion.div
      variants={variants}
      initial={inGroup ? undefined : 'hidden'}
      whileInView={inGroup ? undefined : 'visible'}
      viewport={inGroup ? undefined : { once: true, amount: 0, margin: '50px' }}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
      transition={{
        ...(variantVisible?.transition || {}),
        delay,
        ...transition,
      }}
      style={{ overflowAnchor: 'none', ...willChangeStyle, ...props.style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default SlideIn;
