// hooks/useTheme.tsx
import { useState } from 'react';
import { Colors, ThemeName } from '../constants/Colors';

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeName>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return {
    theme,
    colors: Colors[theme],
    toggleTheme,
  };
};