import { HTMLMotionProps,motion } from 'framer-motion';
import React from 'react';

import { fadeIn } from './variants';

interface FadeInProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
}

export const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  transition, 
  ...props 
}) => {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ 
        ...((fadeIn.visible as any)?.transition || {}), 
        delay, 
        ...transition 
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
