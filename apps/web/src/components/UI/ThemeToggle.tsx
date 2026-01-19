import { AnimatePresence,motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import React from 'react';

import { useThemeStore } from '../../store/useThemeStore';
import { Button } from './Button';

/**
 * A toggle component that allows users to switch between light and dark themes.
 * Uses Framer Motion for a smooth transition between icons.
 */
export const ThemeToggle: React.FC = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      aria-pressed={theme === 'dark'}
      className="rounded-full w-10 h-10 flex items-center justify-center hover:bg-surface-secondary transition-colors"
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
    </Button>
  );
};

export default ThemeToggle;
