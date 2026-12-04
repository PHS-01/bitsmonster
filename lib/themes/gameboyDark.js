import PixelBlocksBackground from "@/components/theme/backgrounds/PixelBlocksBackground";
import { pixelFont } from "./fonts";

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
    MuiCssBaseline: {
      styleOverrides: (theme) => {
        const border = theme.palette.divider;
        const shadowColor = "#040804";

        return {
          "a.nav-link::after": {
            height: "3px",
          },
          "footer.app-footer": {
            borderTop: `2px solid ${border}`,
          },
          ".surface-card.surface-card--interactive": {
            transition:
              "transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease",
            "&:hover, &:focus-visible": {
              transform: "translate(-2px, -2px)",
              borderColor: theme.palette.primary.main,
              boxShadow: `6px 6px 0px ${shadowColor}`,
            },
          },
          "div.icon-badge": {
            borderRadius: 0,
            border: `2px solid ${border}`,
          },
          "div.element-icon-box": {
            borderRadius: 0,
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
            border: `1px solid ${theme.palette.text.primary}`,
            backgroundColor: theme.palette.text.primary,
          },
          '[role="status"] .status-dot.disabled': {
            borderColor: theme.palette.text.disabled,
            backgroundColor: theme.palette.text.disabled,
          },
          "div.element-orb": {
            borderRadius: 0,
          },
          "div.progress-dot": {
            borderRadius: 0,
          },
          "div.error-badge": {
            borderRadius: 0,
          },
          ".error-message-box": {
            borderRadius: 0,
            border: `1px solid ${border}`,
            fontFamily: "inherit",
          },
          ".surface-card.empty-state": {
            border: `2px dashed ${border}`,
            borderRadius: 0,
            boxShadow: "none",
          },
          ".search-bar": {
            border: `2px solid ${theme.palette.primary.main}`,
            boxShadow: `2px 2px 0px ${shadowColor}`,
          },
          ".monster-sprite__img": {
            imageRendering: "pixelated",
          },
          ".element-chip": {
            borderColor: border,
            "&.MuiChip-clickable": {
              borderWidth: "2px",
              boxShadow: `2px 2px 0px ${shadowColor}`,
            },
            "&.element-chip--selected": {
              borderColor: "var(--el-color)",
            },
            "&.MuiChip-clickable:hover": {
              borderColor: "var(--el-hover-border)",
            },
          },
          ".folder-tab": {
            border: `2px solid ${border}`,
            borderBottom: "none",
          },
          ".folder-card__panel--tabbed": {
            marginTop: "-2px",
          },
          ".folder-card__badge": {
            borderRadius: 0,
            border: `2px solid ${border}`,
          },
          ".MuiTypography-h3": {
            fontSize: "1.35rem",
            [theme.breakpoints.up("sm")]: {
              fontSize: "1.75rem",
            },
          },
          ".stat-tile": {
            border: `2px solid ${border}`,
          },
        };
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `2px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRight: `2px solid ${theme.palette.divider}`,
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
    MuiAvatar: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.divider}`,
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
    MuiButtonBase: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&.expandable-btn": {
            border: `2px solid ${theme.palette.divider}`,
            boxShadow: "2px 2px 0px #040804",
            [theme.breakpoints.down("sm")]: {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            },
            "&:hover, &:focus-visible": {
              backgroundColor: theme.palette.primary.main,
              borderColor: theme.palette.primary.main,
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
            border: `2px solid ${theme.palette.divider}`,
            boxShadow: "2px 2px 0px #040804",
          },
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0 },
        contained: ({ theme }) => ({
          border: `2px solid ${theme.palette.primary.main}`,
          boxShadow: "3px 3px 0px #040804",
          "&:active": {
            transform: "translate(2px, 2px)",
            boxShadow: "1px 1px 0px #040804",
          },
        }),
        outlined: ({ theme }) => ({
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "3px 3px 0px #040804",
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
    MuiPaginationItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 0,
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "2px 2px 0px #040804",
          "&.Mui-selected": {
            borderColor: theme.palette.primary.main,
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
          border: `2px solid ${theme.palette.divider}`,
          boxShadow: "3px 3px 0px #040804",
        }),
      },
    },
  },
};
