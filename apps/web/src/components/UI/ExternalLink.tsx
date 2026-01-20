import React from 'react';

import { useExternalLink } from '../../hooks/useExternalLink';

export interface ExternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

/**
 * A wrapper component for anchor tags that intercepts external links
 * and displays an informational DemoModal instead of navigating.
 */
export const ExternalLink: React.FC<ExternalLinkProps> = ({ 
  href, 
  children, 
  onClick, 
  ...props 
}) => {
  const { handleLinkClick } = useExternalLink();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Attempt to intercept external links
    const intercepted = handleLinkClick(href, e);
    
    // If it wasn't an external link (intercepted === false),
    // trigger the original onClick handler if provided.
    if (!intercepted && onClick) {
      onClick(e);
    }
  };

  return (
    <a 
      href={href} 
      onClick={handleClick} 
      {...props}
    >
      {children}
    </a>
  );
};

export default ExternalLink;
