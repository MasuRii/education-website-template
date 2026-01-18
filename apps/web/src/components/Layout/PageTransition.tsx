import React from 'react';

import { PresenceChild } from '../../animations';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * PageTransition component wraps page content with standardized entry/exit animations.
 * Uses PresenceChild to handle variants and respect reduced motion preferences.
 */
const PageTransition: React.FC<PageTransitionProps> = ({ children, className }) => {
  return (
    <PresenceChild
      variant="page"
      className={className}
    >
      {children}
    </PresenceChild>
  );
};

export default PageTransition;
