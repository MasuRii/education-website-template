'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { DemoModal } from '@/components/demo-modal';

interface DemoContextType {
  openDemo: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDemo = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const closeDemo = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <DemoContext.Provider value={{ openDemo }}>
      {children}
      <DemoModal isOpen={isModalOpen} onClose={closeDemo} />
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
}
