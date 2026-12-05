import { alpha } from "@mui/material/styles";
import { vaporFont, viceFont } from "./fonts";
import VaporwaveBackground from "@/components/theme/backgrounds/VaporwaveBackground";

export const neonTheme = {
  id: "neon",
  label: "Neon",
  category: "Vaporwave",
  background: {
    Component: VaporwaveBackground,
  },
  palette: {
    mode: "dark",
    primary: { main: "#ff71ce", contrastText: "#120428" },
    secondary: { main: "#01cdfe", contrastText: "#120428" },
    warning: { main: "#ffbe0b" },
    background: { default: "#120428", paper: "#1f0c3d" },
    text: { primary: "#f8f0ff", secondary: "#c4b5fd" },
    action: { active: "#f8f0ff" },
    divider: "rgba(255, 113, 206, 0.25)",
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: vaporFont.style.fontFamily,
    h1: { fontFamily: viceFont.style.fontFamily },
    h2: { fontFamily: viceFont.style.fontFamily },
    h3: { fontFamily: viceFont.style.fontFamily },
    h4: { fontFamily: viceFont.style.fontFamily },
    h5: { fontFamily: viceFont.style.fontFamily },
    h6: { fontFamily: viceFont.style.fontFamily, letterSpacing: "1.5px" },
  },
  custom: {
    pixelated: false,
    elementalGlow: true,
    elementalHover: false,
    coloredStats: true,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${alpha(theme.palette.primary.main, 0.35)}`,
          boxShadow: `0 0 18px ${alpha(theme.palette.primary.main, 0.14)}`,
          transition:
            "transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
          "&:has(.MuiCardActionArea-root):hover": {
            transform: "translateY(-4px)",
            borderColor: theme.palette.secondary.main,
            boxShadow: `0 8px 26px ${alpha(theme.palette.secondary.main, 0.3)}`,
          },
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: ({ theme }) => ({
          border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
          boxShadow: `0 0 20px ${alpha(theme.palette.primary.main, 0.12)}`,
        }),
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
          boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          border: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
          boxShadow: `0 0 32px ${alpha(theme.palette.primary.main, 0.25)}`,
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${alpha(theme.palette.primary.main, 0.35)}`,
        }),
      },
    },
  },
};
