"use client";

import { useAppTheme } from "@/components/theme/ThemeRegistry";
import { THEMES } from "@/lib/theme";
import { Box } from "@mui/material";

export default function ThemeBackground() {
  const { themeName } = useAppTheme();

  const bgConfig = THEMES[themeName]?.background;
  if (!bgConfig?.Component) return null;

  const BackgroundEffect = bgConfig.Component;

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
        "@media (prefers-reduced-motion: reduce)": {
          "& *": {
            animation: "none !important",
          },
        },
      }}
    >
      <BackgroundEffect {...bgConfig.props} />
    </Box>
  );
}
