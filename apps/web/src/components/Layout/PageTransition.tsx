import { motion } from 'framer-motion';
import React from 'react';

import { pageTransitionVariants } from '../../animations';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * PageTransition component wraps page content with standardized entry/exit animations.
 * Wrapped in motion.div to work correctly with AnimatePresence in MainLayout.
 */
const PageTransition: React.FC<PageTransitionProps> = ({ children, className }) => {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
