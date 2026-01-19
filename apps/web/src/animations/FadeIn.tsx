import { HTMLMotionProps, motion, TargetAndTransition } from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';
import { fadeIn } from './variants';

interface FadeInProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
}

/**
 * FadeIn animation component for simple entrance effects.
 * Respects reduced motion by keeping the animation (as fades are generally safe)
 * but allowing for further customization if needed.
 */
export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  transition,
  ...props
}) => {
  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange('opacity');

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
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
