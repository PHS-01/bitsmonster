import { createTheme } from "@mui/material/styles";
import { darkTheme } from "./themes/dark";
import { gameboyTheme } from "./themes/gameboy";
import { gameboyDarkTheme } from "./themes/gameboyDark";
import { lightTheme } from "./themes/light";
import { neonTheme } from "./themes/neon";

export const THEMES = {
  light: lightTheme,
  dark: darkTheme,
  gameboy: gameboyTheme,
  gameboyDark: gameboyDarkTheme,
  neon: neonTheme,
};

export const colorSchemes = Object.fromEntries(
  Object.entries(THEMES).map(([key, config]) => [key, config.palette]),
);

const baseThemeOptions = {
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundImage: "none",
          boxShadow: "none",
          borderBottom: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 6,
          borderRadius: 3,
          backgroundColor: theme.palette.action.hover,
        }),
        bar: {
          borderRadius: 3,
        },
      },
    },
  },
};

export function buildAppTheme(themeName = "dark") {
  const selectedTheme = THEMES[themeName] || THEMES.dark;

  return createTheme(
    {
      palette: selectedTheme.palette,
      typography: selectedTheme.typography,
      shape: selectedTheme.shape,
      ...baseThemeOptions,
    },
    selectedTheme,
  );
}
