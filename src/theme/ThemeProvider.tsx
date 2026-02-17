import React, { createContext, useContext } from 'react';
import { theme as defaultTheme } from './theme';

const ThemeContext = createContext(defaultTheme);

export const ThemeProvider = ({ children }: any) => {
  return <ThemeContext.Provider value={defaultTheme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);

export default ThemeProvider;
