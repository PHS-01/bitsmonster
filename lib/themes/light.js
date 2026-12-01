import { inter } from "./fonts";
import BinaryBackground from "@/components/theme/backgrounds/BinaryBackground";

export const lightTheme = {
  id: "light",
  label: "Claro",
  category: "Padrão",
  background: {
    Component: BinaryBackground,
    props: { opacity: 0.25 },
  },
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#dc2626" },
    background: { default: "#f4f6f8", paper: "#ffffff" },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: inter.style.fontFamily,
  },
  custom: {
    pixelated: false,
    elementalGlow: true,
    elementalHover: true,
    coloredStats: true,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${theme.palette.divider}`,
          transition:
            "transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
          "&:has(.MuiCardActionArea-root):hover": {
            transform: "translateY(-4px)",
          },
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          border: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
  },
};
