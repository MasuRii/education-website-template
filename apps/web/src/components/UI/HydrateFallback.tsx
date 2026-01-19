import { motion } from 'framer-motion';
import React from 'react';

import { Spinner } from './Spinner';

/**
 * HydrateFallback component is shown during the initial application hydration phase.
 * It provides a full-screen loading state that is accessible and theme-aware.
 */
export const HydrateFallback: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface-primary"
      role="alert"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading application"
    >
      <motion.div
        className="flex flex-col items-center gap-4 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.4,
          ease: [0.34, 1.56, 0.64, 1], // spring-like feel
        }}
      >
        <Spinner size="xl" variant="primary" />
        <div className="space-y-1">
          <h2 className="text-xl font-display font-semibold text-text-primary">
            Education Platform
          </h2>
          <p className="text-sm font-medium text-text-secondary animate-pulse">
            Initializing your learning experience...
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default HydrateFallback;
