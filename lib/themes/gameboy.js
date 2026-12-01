import { alpha } from "@mui/material/styles";
import { pixelFont } from "./fonts";
import PixelBlocksBackground from "@/components/theme/backgrounds/PixelBlocksBackground";

export const gameboyTheme = {
  id: "gameboy",
  label: "Game Boy",
  category: "Game Boy",
  background: {
    Component: PixelBlocksBackground,
  },
  palette: {
    mode: "light",
    primary: { main: "#0f380f", contrastText: "#9bbc0f" },
    secondary: { main: "#306230", contrastText: "#9bbc0f" },
    background: { default: "#9bbc0f", paper: "#8bac0f" },
    text: { primary: "#0f380f", secondary: "#306230" },
    action: { active: "#0f380f" },
    divider: "#306230",
    elements: {
      fire: "#0f380f",
      water: "#0f380f",
      grass: "#0f380f",
      electric: "#0f380f",
      normal: "#0f380f",
    },
  },
  shape: {
    borderRadius: 0,
  },
  typography: {
    fontFamily: pixelFont.style.fontFamily,
  },
  custom: {
    pixelated: true,
    elementalGlow: false,
    elementalHover: false,
    coloredStats: false,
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
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
          transition: "transform 0.18s ease, box-shadow 0.18s ease",
          "&:has(.MuiCardActionArea-root):hover": {
            transform: "translate(-2px, -2px)",
            boxShadow: `6px 6px 0px ${theme.palette.text.primary}`,
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `4px 4px 0px ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `6px 6px 0px ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: ({ theme }) => ({
          height: 8,
          borderRadius: 0,
          border: `1px solid ${theme.palette.text.primary}`,
          backgroundColor: alpha(theme.palette.text.primary, 0.16),
        }),
        bar: ({ theme }) => ({
          borderRadius: 0,
          backgroundColor: theme.palette.text.primary,
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0 },
        contained: ({ theme }) => ({
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `3px 3px 0px ${theme.palette.text.primary}`,
          "&:active": {
            transform: "translate(2px, 2px)",
            boxShadow: `1px 1px 0px ${theme.palette.text.primary}`,
          },
        }),
        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `3px 3px 0px ${theme.palette.text.primary}`,
          "&:hover": {
            border: `2px solid ${theme.palette.text.primary}`,
            backgroundColor: alpha(theme.palette.text.primary, 0.08),
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }) => ({
          borderWidth: "2px",
          borderColor: theme.palette.text.primary,
        }),
      },
    },
  },
};
