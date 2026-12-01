import { pixelFont } from "./fonts";
import PixelBlocksBackground from "@/components/theme/backgrounds/PixelBlocksBackground";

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
    MuiButtonBase: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&.expandable-btn": {
            border: `2px solid ${theme.palette.mode === "light" ? theme.palette.text.primary : theme.palette.divider}`,
            boxShadow:
              theme.palette.mode === "light"
                ? `2px 2px 0px ${theme.palette.text.primary}`
                : "2px 2px 0px #040804",
            [theme.breakpoints.down("sm")]: {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            },
            "&:hover, &:focus-visible": {
              backgroundColor: theme.palette.primary.main,
              borderColor:
                theme.palette.mode === "light"
                  ? theme.palette.text.primary
                  : theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            },
            "&:active": {
              transform: "translate(1px, 1px)",
              boxShadow: "none",
            },
          },
        }),
      },
    },
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        '[role="status"] .status-dot': {
          borderRadius: 0,
          border: `1px solid ${theme.palette.text.primary}`,
          backgroundColor: theme.palette.text.primary,
        },
        '[role="status"] .status-dot.disabled': {
          borderColor: theme.palette.text.disabled,
          backgroundColor: theme.palette.text.disabled,
        },
        "a.nav-link::after": {
          height: "3px",
        },
      }),
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          "&.bordered": {
            border: `2px solid ${theme.palette.mode === "light" ? theme.palette.text.primary : theme.palette.divider}`,
            boxShadow:
              theme.palette.mode === "light"
                ? `2px 2px 0px ${theme.palette.text.primary}`
                : "2px 2px 0px #040804",
          },
        }),
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `2px solid ${theme.palette.mode === "light" ? theme.palette.text.primary : theme.palette.divider}`,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRight: `2px solid ${theme.palette.mode === "light" ? theme.palette.text.primary : theme.palette.divider}`,
        }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ theme }) => ({
          ...(theme.palette.mode === "light" && {
            borderColor: theme.palette.text.primary,
          }),
        }),
      },
    },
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
