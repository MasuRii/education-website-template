import React, { useEffect } from 'react';

import { useThemeStore } from '../../store';

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * ThemeProvider component that synchronizes the application theme state
 * with the document root's data-theme attribute.
 * This ensures that CSS variables defined in tokens.css and dark-theme.css
 * are correctly applied throughout the application.
 */
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    // Sync theme with document attribute for CSS variable resolution
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <>{children}</>;
};

export default ThemeProvider;
