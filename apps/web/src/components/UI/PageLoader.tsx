import React from 'react';

import { Spinner } from './Spinner';

/**
 * PageLoader component is used as a fallback for lazy-loaded pages.
 * It is theme-aware and can be positioned within a layout.
 */
const PageLoader: React.FC = () => {
  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-surface-primary/80 backdrop-blur-sm transition-colors duration-300">
      <div className="flex flex-col items-center gap-4 text-center">
        <Spinner size="xl" variant="primary" />
        <p className="text-lg font-display font-medium text-text-secondary animate-pulse">
          Loading content...
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
