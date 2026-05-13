import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

const themes = {
  light: {
    name: 'Light',
    background: '#f8fafc',
    text: '#1e293b',
    heading: '#0f172a',
    link: '#2563eb',
    buttonBackground: '#2563eb',
    buttonText: '#ffffff',
  },

  dark: {
    name: 'Dark',
    background: '#111827',
    text: '#e5e7eb',
    heading: '#f9fafb',
    link: '#38bdf8',
    buttonBackground: '#38bdf8',
    buttonText: '#0f172a',
  },

  amazon: {
    name: 'Amazon',
    background: '#131921',
    text: '#f3f4f6',
    heading: '#febd69',
    link: '#f59e0b',
    buttonBackground: '#febd69',
    buttonText: '#111827',
  },
};

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState('light');

  const theme = themes[themeName];

  useEffect(() => {
    document.body.style.background = theme.background;
    document.body.style.color = theme.text;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName, theme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}