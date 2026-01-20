import { useCallback } from 'react';

import { useDemoModalStore } from '../store/useDemoModalStore';

/**
 * Custom hook for handling external links in the demo environment.
 * Intercepts clicks to external domains and social media links
 * to show an informational modal instead of navigating away.
 */
export const useExternalLink = () => {
  const { openModal, closeModal, isOpen, title, message, linkUrl } = useDemoModalStore();

  /**
   * Checks if a URL is external.
   * @param url - The URL to check.
   * @returns boolean - True if the URL is external.
   */
  const isExternalLink = useCallback((url: string): boolean => {
    if (!url) return false;
    
    // Internal links starting with / or # are definitely internal
    if (url.startsWith('/') || url.startsWith('#')) return false;
    
    // Check for protocol
    if (/^https?:\/\//i.test(url)) {
      try {
        const urlObj = new URL(url);
        // Compare origins to determine if it's truly external
        return urlObj.origin !== window.location.origin;
      } catch {


        // If it has http but is invalid, treat as external/unhandled
        return true;
      }
    }
    
    // Check for common social media and external platforms that might be passed without protocol
    const externalPatterns = [
      'twitter.com',
      'facebook.com',
      'linkedin.com',
      'instagram.com',
      'youtube.com',
      'github.com',
      'coursera.org',
      'udemy.com',
      'edx.org'
    ];
    
    return externalPatterns.some(pattern => url.toLowerCase().includes(pattern));
  }, []);

  /**
   * Handles the click event for a link.
   * @param url - The target URL.
   * @param e - Optional mouse event to prevent default navigation.
   * @returns boolean - True if the link was intercepted and handled by the modal.
   */
  const handleLinkClick = useCallback((url: string, e?: React.MouseEvent) => {
    if (isExternalLink(url)) {
      if (e) {
        e.preventDefault();
      }
      
      openModal({
        title: 'External Link Notice',
        message: 'You are about to visit an external website. In this demo environment, we intercept these links to keep you within the education platform template experience.',
        linkUrl: url
      });
      return true;
    }
    return false;
  }, [isExternalLink, openModal]);

  return {
    handleLinkClick,
    isExternalLink,
    isModalOpen: isOpen,
    modalContent: {
      title,
      message,
      linkUrl
    },
    closeModal
  };
};

export default useExternalLink;
