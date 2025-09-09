// 'use client';

// import { createContext, useContext, useMemo, useState, useEffect } from 'react';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import getTheme from './theme';

// const ThemeModeContext = createContext();

// export function useThemeMode() {
//   return useContext(ThemeModeContext);
// }

// export default function ThemeProviderWrapper({ children }) {
//   const [mode, setMode] = useState('light');

//   // Load saved mode
//   useEffect(() => {
//     const saved = localStorage.getItem('themeMode');
//     if (saved) setMode(saved);
//   }, []);

//   const toggleMode = () => {
//     setMode((prev) => {
//       const next = prev === 'light' ? 'dark' : 'light';
//       localStorage.setItem('themeMode', next);
//       return next;
//     });
//   };

//   const theme = useMemo(() => getTheme(mode), [mode]);

//   return (
//     <ThemeModeContext.Provider value={{ mode, toggleMode }}>
//       <ThemeProvider theme={theme}>
//         <CssBaseline />
//         {children}
//       </ThemeProvider>
//     </ThemeModeContext.Provider>
//   );
// }


'use client';

import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import getTheme from './theme';

const ThemeModeContext = createContext();

export function useThemeMode() {
  return useContext(ThemeModeContext);
}

export default function ThemeProviderWrapper({ children }) {
  const [mode, setMode] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('themeMode');
    if (saved) {
      setMode(saved);
      document.documentElement.classList.toggle('dark', saved === 'dark');
    }
  }, []);

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return next;
    });
  };

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
