import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap,Menu, X } from 'lucide-react';
import React, { useState } from 'react';

import { openDemoModal } from '../stores/demoModalStore';

const base = (import.meta.env.BASE_URL || '').replace(/\/$/, '');

const navLinks = [
  { name: 'Home', path: `${base}/` },
  { name: 'Courses', path: `${base}/courses` },
  { name: 'About', path: `${base}/about` },
  { name: 'Contact', path: `${base}/contact` },
];


export const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-text-secondary hover:text-brand-primary transition-colors"
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[280px] bg-surface-primary z-[70] shadow-xl p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-text-primary">EduPlatform</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-text-secondary hover:text-brand-primary transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.path}
                    href={link.path}
                    className="text-lg font-medium text-text-primary hover:text-brand-primary transition-colors py-2 border-b border-border-subtle"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-4">
                <a
                  href={`${base}/login`}
                  className="w-full py-3 px-4 rounded-lg bg-surface-secondary text-text-primary text-center font-medium hover:bg-surface-tertiary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </a>

                <button
                  className="w-full py-3 px-4 rounded-lg bg-brand-primary text-white text-center font-medium hover:bg-brand-primary/90 transition-colors shadow-md"
                  onClick={() => {
                    setIsOpen(false);
                    openDemoModal();
                  }}
                >
                  Sign Up
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
