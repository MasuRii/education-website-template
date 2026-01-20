import { HTMLMotionProps, motion, TargetAndTransition } from 'framer-motion';
import React from 'react';

import { useWillChange } from './useWillChange';
import { staggerContainer } from './variants';

interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerDelay?: number;
  delay?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.1,
  delay = 0,
  transition,
  ...props
}) => {
  const { onAnimationStart, onAnimationComplete, style: willChangeStyle } = useWillChange('opacity');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0, margin: '50px' }}
      onAnimationStart={onAnimationStart}
      onAnimationComplete={onAnimationComplete}
      transition={{
        ...((staggerContainer.visible as TargetAndTransition)?.transition ||
          {}),
        staggerChildren: staggerDelay,
        delayChildren: delay,
        ...transition,
      }}
      style={{ overflowAnchor: 'none', ...willChangeStyle, ...props.style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default StaggerContainer;
