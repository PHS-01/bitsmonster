import { inter } from "./fonts";
import BinaryBackground from "@/components/theme/backgrounds/BinaryBackground";

export const darkTheme = {
  id: "dark",
  label: "Escuro",
  category: "Padrão",
  background: {
    Component: BinaryBackground,
    props: { opacity: 0.34 },
  },
  palette: {
    mode: "dark",
    primary: { main: "#90caf9" },
    secondary: { main: "#f43f5e" },
    background: { default: "#0f172a", paper: "#1e293b" },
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
