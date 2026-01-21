import { useStore } from '@nanostores/react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import React from 'react';

import { useAccessibility } from '../hooks/useAccessibility';
import { themeStore, toggleTheme } from '../stores/themeStore';

export const ThemeToggle: React.FC = () => {
  const theme = useStore(themeStore);
  const { isReducedMotion } = useAccessibility();

  return (
    <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
      <button
        onClick={toggleTheme}

      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      aria-pressed={theme === 'dark'}
      className="rounded-full w-10 h-10 flex items-center justify-center bg-surface-secondary text-text-primary hover:bg-surface-tertiary transition-colors border border-border-subtle"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={theme}
          initial={{ y: -20, opacity: 0, rotate: -90 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center"
        >
          {theme === 'light' ? (
            <Sun className="w-5 h-5 text-warning-dark" />
          ) : (
            <Moon className="w-5 h-5 text-brand-primary-light" />
          )}
        </motion.div>
        </AnimatePresence>
      </button>
    </MotionConfig>
  );
};

export default ThemeToggle;
