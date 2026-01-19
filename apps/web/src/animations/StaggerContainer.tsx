import { HTMLMotionProps, motion, TargetAndTransition } from 'framer-motion';
import React from 'react';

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
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{
        ...((staggerContainer.visible as TargetAndTransition)?.transition ||
          {}),
        staggerChildren: staggerDelay,
        delayChildren: delay,
        ...transition,
      }}
      style={{ overflowAnchor: 'none', ...props.style }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default StaggerContainer;
