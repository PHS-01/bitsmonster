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

const baseThemeOptions = {
  components: {
    MuiAppBar: {
      defaultProps: {
        color: "inherit",
        elevation: 0,
      },
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        }),
      },
    },
    MuiToolbar: {
      styleOverrides: {
        gutters: ({ theme }) => ({
          paddingLeft: theme.spacing(1.5),
          paddingRight: theme.spacing(1.5),
          [theme.breakpoints.up("sm")]: {
            paddingLeft: theme.spacing(4),
            paddingRight: theme.spacing(4),
          },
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
