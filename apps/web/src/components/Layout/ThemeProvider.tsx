import React, { useLayoutEffect } from 'react';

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

  useLayoutEffect(() => {
    // Sync theme with document attribute for CSS variable resolution
    // useLayoutEffect is used to ensure the attribute is set before paint
    // to prevent theme flashing during rapid navigation or reloads.
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <>{children}</>;
};

export default ThemeProvider;
