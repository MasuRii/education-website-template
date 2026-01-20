import React from 'react';

import { useDemoModalStore } from '../../store';
import { DemoModal } from '../UI';

interface DemoModalProviderProps {
  children: React.ReactNode;
}

/**
 * DemoModalProvider component that renders the global DemoModal
 * and provides it to the entire application.
 * It connects to useDemoModalStore to manage visibility and content.
 */
export const DemoModalProvider: React.FC<DemoModalProviderProps> = ({ children }) => {
  const isOpen = useDemoModalStore((state) => state.isOpen);
  const closeModal = useDemoModalStore((state) => state.closeModal);
  const title = useDemoModalStore((state) => state.title);
  const message = useDemoModalStore((state) => state.message);
  const linkUrl = useDemoModalStore((state) => state.linkUrl);

  return (
    <>
      {children}
      <DemoModal
        isOpen={isOpen}
        onClose={closeModal}
        title={title}
        message={message}
        linkUrl={linkUrl}
      />
    </>
  );
};

export default DemoModalProvider;
