import { HTMLMotionProps,motion } from 'framer-motion';
import React from 'react';

import { slideInDown, slideInLeft, slideInRight, slideInUp } from './variants';

type Direction = 'up' | 'down' | 'left' | 'right';

interface SlideInProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
}

const variantsMap = {
  up: slideInUp,
  down: slideInDown,
  left: slideInLeft,
  right: slideInRight,
};

export const SlideIn: React.FC<SlideInProps> = ({ 
  children, 
  direction = 'up', 
  delay = 0, 
  transition, 
  ...props 
}) => {
  const variants = variantsMap[direction];
  
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ 
        ...((variants.visible as any)?.transition || {}), 
        delay, 
        ...transition 
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default SlideIn;
