import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext({});

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); // sempre dark por padrão
  const [customColors, setCustomColors] = useState(null);

  // Aplicar tema customizado da escola
  const applySchoolTheme = (escolaTheme) => {
    if (escolaTheme) {
      setCustomColors(escolaTheme);
      
      // Aplicar cores CSS customizadas
      const root = document.documentElement;
      if (escolaTheme.primary) root.style.setProperty('--primary', escolaTheme.primary);
      if (escolaTheme.secondary) root.style.setProperty('--secondary', escolaTheme.secondary);
      if (escolaTheme.accent) root.style.setProperty('--accent', escolaTheme.accent);
    }
  };

  // Resetar para tema padrão
  const resetTheme = () => {
    setCustomColors(null);
    const root = document.documentElement;
    root.style.removeProperty('--primary');
    root.style.removeProperty('--secondary');
    root.style.removeProperty('--accent');
  };

  const value = {
    theme,
    customColors,
    applySchoolTheme,
    resetTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
