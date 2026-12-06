import PixelBlocksBackground from "@/components/theme/backgrounds/PixelBlocksBackground";
import { alpha } from "@mui/material/styles";
import { pixelFont } from "./fonts";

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
    MuiCssBaseline: {
      styleOverrides: (theme) => {
        const ink = theme.palette.text.primary;

        return {
          "a.nav-link::after": {
            height: "3px",
          },
          "footer.app-footer": {
            borderTop: `2px solid ${ink}`,
          },
          ".surface-card.surface-card--interactive": {
            transition: "transform 0.18s ease, box-shadow 0.18s ease",
            "&:hover, &:focus-visible": {
              transform: "translate(-2px, -2px)",
              borderColor: ink,
              boxShadow: `6px 6px 0px ${ink}`,
            },
          },
          "div.icon-badge": {
            borderRadius: 0,
            border: `2px solid ${ink}`,
          },
          "div.element-icon-box": {
            borderRadius: 0,
            borderColor: ink,
          },
          ".MuiTypography-h2": {
            fontSize: "1.35rem",
            lineHeight: 1.35,
            [theme.breakpoints.up("sm")]: {
              fontSize: "1.85rem",
            },
            [theme.breakpoints.up("md")]: {
              fontSize: "2.25rem",
            },
          },
          '[role="status"] .status-dot': {
            borderRadius: 0,
            border: `1px solid ${ink}`,
            backgroundColor: ink,
          },
          '[role="status"] .status-dot.disabled': {
            borderColor: theme.palette.text.disabled,
            backgroundColor: theme.palette.text.disabled,
          },
          "div.element-orb": {
            borderRadius: 0,
            borderColor: ink,
            "--orb-shadow-rest": `3px 3px 0px ${ink}`,
            "--orb-shadow-peak": `3px 3px 0px ${ink}`,
          },
          "div.progress-dot": {
            borderRadius: 0,
          },
          "div.error-badge": {
            borderRadius: 0,
            color: ink,
            borderColor: ink,
            "--badge-shadow": "none",
          },
          ".error-message-box": {
            borderRadius: 0,
            border: `1px solid ${ink}`,
            color: ink,
            fontFamily: "inherit",
          },
          ".surface-card.empty-state": {
            border: `2px dashed ${ink}`,
            borderRadius: 0,
            boxShadow: "none",
          },
          ".search-bar": {
            border: `2px solid ${ink}`,
            boxShadow: `2px 2px 0px ${ink}`,
          },
          ".monster-sprite__img": {
            imageRendering: "pixelated",
          },
          ".element-chip": {
            borderColor: ink,
            "&.MuiChip-clickable": {
              boxShadow: `2px 2px 0px ${ink}`,
            },
            "&:hover, &.MuiChip-clickable:hover": {
              borderColor: ink,
            },
          },
          ".folder-tab": {
            border: `2px solid ${ink}`,
            borderBottom: "none",
          },
          ".folder-card__panel--tabbed": {
            marginTop: "-2px",
          },
          ".folder-card__badge": {
            borderRadius: 0,
            border: `2px solid ${ink}`,
          },
          ".caps-lock-warning": {
            color: ink,
          },
          ".MuiTypography-h3": {
            fontSize: "1.35rem",
            [theme.breakpoints.up("sm")]: {
              fontSize: "1.75rem",
            },
          },
          ".stat-tile": {
            border: `2px solid ${ink}`,
          },
          ".monster-details__stage": {
            background: "var(--stage-tint)",
          },
        };
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `2px solid ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRight: `2px solid ${theme.palette.text.primary}`,
        }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderColor: theme.palette.text.primary,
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
    MuiAvatar: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.text.primary}`,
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
    MuiButtonBase: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&.expandable-btn": {
            border: `2px solid ${theme.palette.text.primary}`,
            boxShadow: `2px 2px 0px ${theme.palette.text.primary}`,
            [theme.breakpoints.down("sm")]: {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            },
            "&:hover, &:focus-visible": {
              backgroundColor: theme.palette.primary.main,
              borderColor: theme.palette.text.primary,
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
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          "&.bordered": {
            border: `2px solid ${theme.palette.text.primary}`,
            boxShadow: `2px 2px 0px ${theme.palette.text.primary}`,
          },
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
    MuiPaginationItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `2px 2px 0px ${theme.palette.text.primary}`,
          "&.Mui-selected": {
            borderColor: theme.palette.text.primary,
          },
          "&.MuiPaginationItem-ellipsis": {
            border: "none",
            boxShadow: "none",
            backgroundColor: "transparent",
          },
        }),
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.text.primary}`,
          boxShadow: `3px 3px 0px ${theme.palette.text.primary}`,
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        }),
        icon: ({ theme }) => ({
          color: `${theme.palette.text.primary} !important`,
        }),
      },
    },
  },
};
