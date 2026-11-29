import { pixelFont } from "./fonts";
import PixelBlocksBackground from "@/components/backgrounds/PixelBlocksBackground";

export const gameboyDarkTheme = {
  id: "gameboyDark",
  label: "Game Boy Escuro",
  category: "Game Boy",
  background: {
    Component: PixelBlocksBackground,
  },
  palette: {
    mode: "dark",
    primary: { main: "#8bac0f", contrastText: "#0a140a" },
    secondary: { main: "#9bbc0f", contrastText: "#0a140a" },
    background: { default: "#0a140a", paper: "#132413" },
    text: { primary: "#cce885", secondary: "#8bac0f" },
    action: { active: "#cce885" },
    divider: "#306230",
  },
  shape: {
    borderRadius: 0,
  },
  typography: {
    fontFamily: pixelFont.style.fontFamily,
  },
  custom: {
    pixelated: true,
    elementalGlow: true,
    elementalHover: false,
    coloredStats: true,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "4px 4px 0px #040804",
          transition:
            "transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease",
          "&:has(.MuiCardActionArea-root):hover": {
            transform: "translate(-2px, -2px)",
            borderColor: theme.palette.primary.main,
            boxShadow: "6px 6px 0px #040804",
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "4px 4px 0px #040804",
        }),
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "4px 4px 0px #040804",
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "6px 6px 0px #040804",
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 8,
          borderRadius: 0,
          border: `1px solid ${theme.palette.divider}`,
        }),
        bar: { borderRadius: 0 },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0 },
        contained: ({ theme }) => ({
          border: `2px solid ${theme.palette.primary.main}`,
          boxShadow: "3px 3px 0px #040804",
        }),
        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          "&:hover": {
            border: `2px solid ${theme.palette.primary.main}`,
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }) => ({
          borderWidth: "2px",
          borderColor: theme.palette.divider,
        }),
      },
    },
  },
};
