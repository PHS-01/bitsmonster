"use client";

import { buildAppTheme, THEMES } from "@/lib/theme";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const THEME_STORAGE_KEY = "bitsmonster-theme";

const ThemeContext = createContext({
  themeName: "dark",
  setThemeName: () => {},
});

export function useAppTheme() {
  return useContext(ThemeContext);
}

function persistTheme(name) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, name);
  } catch {
    // Ignora falhas em ambientes com storage restrito
  }
  document.cookie = `${THEME_STORAGE_KEY}=${name}; path=/; max-age=31536000; SameSite=Lax`;
}

export default function ThemeRegistry({ initialTheme = "dark", children }) {
  const [themeName, setThemeNameState] = useState(
    THEMES[initialTheme] ? initialTheme : "dark",
  );

  const setThemeName = useCallback((nextTheme) => {
    if (!THEMES[nextTheme]) return;
    setThemeNameState(nextTheme);
    persistTheme(nextTheme);
  }, []);

  const value = useMemo(
    () => ({ themeName, setThemeName }),
    [themeName, setThemeName],
  );

  const theme = useMemo(() => buildAppTheme(themeName), [themeName]);

  return (
    <AppRouterCacheProvider>
      <ThemeContext.Provider value={value}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ThemeContext.Provider>
    </AppRouterCacheProvider>
  );
}
