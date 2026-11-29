"use client";

import { useAppTheme } from "@/components/ThemeRegistry";
import { THEMES } from "@/lib/theme";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";

export default function ThemeBackground() {
  const { themeName } = useAppTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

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
