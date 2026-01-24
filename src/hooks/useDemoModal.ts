'use client';

import * as React from 'react';
import { useModal } from '@/context/ModalContext';
import { DemoTriggerType } from '@/components/DemoModal';

/**
 * Hook to intercept links and actions for demo purposes.
 *
 * Provides a way to prevent default behavior and show a demo modal instead.
 *
 * @example
 * const { interceptLink } = useDemoModal();
 *
 * <a href="/login" onClick={(e) => interceptLink(e, 'navigation')}>Login</a>
 */
export const useDemoModal = () => {
  const { showModal } = useModal();

  /**
   * Returns demo content based on the trigger type.
   * In a real implementation, this might pull from a configuration file.
   */
  const getDemoContent = React.useCallback((type: DemoTriggerType) => {
    switch (type) {
      case 'social':
        return {
          title: 'External Social Link',
          description:
            'In the production version, this would redirect you to the official social media platform.',
        };
      case 'navigation':
        return {
          title: 'Navigation Placeholder',
          description:
            'This link would normally take you to another page within the application.',
        };
      case 'form':
        return {
          title: 'Form Submission Demo',
          description:
            'This action would typically process and submit your form data to our backend services.',
        };
      case 'feature':
      default:
        return {
          title: 'Feature Preview',
          description:
            'This exciting new feature is currently under development and will be available soon.',
        };
    }
  }, []);

  /**
   * Intercepts a click or keyboard event to show a demo modal.
   *
   * @param e - The event to intercept
   * @param type - The type of demo trigger (defaults to 'feature')
   */
  const interceptLink = React.useCallback(
    (
      e: React.MouseEvent | React.KeyboardEvent,
      type: DemoTriggerType = 'feature'
    ) => {
      e.preventDefault();
      const content = getDemoContent(type);
      showModal({
        triggerType: type,
        ...content,
      });
    },
    [showModal, getDemoContent]
  );

  return {
    interceptLink,
    getDemoContent,
    showModal, // Also expose showModal for direct usage
  };
};
