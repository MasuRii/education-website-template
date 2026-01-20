import { HTMLMotionProps, motion, TargetAndTransition } from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';
import { fadeIn } from './variants';

interface FadeInProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  /** Whether this animation is part of a staggered group. If true, it won't trigger its own viewport animation. */
  inGroup?: boolean;
}

/**
 * FadeIn animation component for simple entrance effects.
 * Respects reduced motion by keeping the animation (as fades are generally safe)
 * but allowing for further customization if needed.
 */
export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  inGroup = false,
  transition,
  ...props
}) => {
  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange('opacity');

  return (
    <motion.div
      variants={fadeIn}
      initial={inGroup ? undefined : 'hidden'}
      whileInView={inGroup ? undefined : 'visible'}
      viewport={inGroup ? undefined : { once: true, amount: 0, margin: '50px' }}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
      transition={{
        ...((fadeIn.visible as TargetAndTransition)?.transition || {}),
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

export default FadeIn;
