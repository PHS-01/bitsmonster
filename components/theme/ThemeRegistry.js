"use client";

import { buildAppTheme, THEMES } from "@/lib/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "bitsmonster-theme";

const ThemeContext = createContext({
  themeName: "dark",
  setThemeName: () => {},
});

export function useAppTheme() {
  return useContext(ThemeContext);
}

export default function ThemeRegistry({ children }) {
  const [themeName, setThemeNameState] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme && THEMES[savedTheme]) {
      setThemeNameState(savedTheme);
    } else {
      const prefersLight = window.matchMedia(
        "(prefers-color-scheme: light)",
      ).matches;
      setThemeNameState(prefersLight ? "light" : "dark");
    }

    setMounted(true);
  }, []);

  const setThemeName = (newTheme) => {
    if (!THEMES[newTheme]) return;
    setThemeNameState(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
  };

  const theme = useMemo(() => buildAppTheme(themeName), [themeName]);

  if (!mounted) {
    return null;
  }

  return (
    <AppRouterCacheProvider>
      <ThemeContext.Provider value={{ themeName, setThemeName }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ThemeContext.Provider>
    </AppRouterCacheProvider>
  );
}
