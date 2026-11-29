"use client";

import { ELEMENT_LIST } from "@/lib/elements";
import { Box, Paper, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";

export default function ElementLoader({
  message = "Carregando Monstros...",
  intervalMs = 950,
  minHeight = "60vh",
}) {
  const [index, setIndex] = useState(0);
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const hasGlow = theme.custom?.elementalGlow ?? true;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ELEMENT_LIST.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs]);

  const current = ELEMENT_LIST[index];
  const ActiveIcon = current.Icon;
  const activeColor = theme.palette.elements?.[current.key] || current.color;

  const pixelBoxShadow = isLightPixel
    ? `3px 3px 0px ${theme.palette.text.primary}`
    : "3px 3px 0px #040804";

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        position: "relative",
        zIndex: 1,
        minHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          px: { xs: 4, sm: 5 },
          py: { xs: 4, sm: 4.5 },
          minWidth: { xs: 250, sm: 290 },
          bgcolor: "background.paper",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2.5,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            width: 88,
            height: 88,
            borderRadius: isPixelated ? 0 : "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: activeColor,
            bgcolor: alpha(activeColor, 0.12),
            border: "2px solid",
            borderColor: isLightPixel
              ? "text.primary"
              : alpha(activeColor, 0.55),
            transition:
              "color 0.45s ease, background-color 0.45s ease, border-color 0.45s ease",
            animation: "elementPulse 1.6s ease-in-out infinite",
            "@keyframes elementPulse": {
              "0%, 100%": {
                transform: "scale(1)",
                boxShadow: hasGlow
                  ? `0 0 20px ${alpha(activeColor, 0.25)}, inset 0 0 12px ${alpha(activeColor, 0.12)}`
                  : isPixelated
                    ? pixelBoxShadow
                    : "none",
              },
              "50%": {
                transform: "scale(1.08)",
                boxShadow: hasGlow
                  ? `0 0 36px ${alpha(activeColor, 0.45)}, inset 0 0 20px ${alpha(activeColor, 0.2)}`
                  : isPixelated
                    ? pixelBoxShadow
                    : "none",
              },
            },
          }}
        >
          <Box
            key={current.key}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "iconSwap 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              "@keyframes iconSwap": {
                "0%": { opacity: 0, transform: "scale(0.72) rotate(-10deg)" },
                "100%": { opacity: 1, transform: "scale(1) rotate(0deg)" },
              },
            }}
          >
            <ActiveIcon sx={{ fontSize: 42 }} />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography variant="body2" color="text.primary" fontWeight={600}>
            {message}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
            {ELEMENT_LIST.map((item, idx) => {
              const isActive = idx === index;
              const dotColor = theme.palette.elements?.[item.key] || item.color;

              return (
                <Box
                  key={item.key}
                  sx={{
                    height: 6,
                    width: isActive ? 18 : 6,
                    borderRadius: isPixelated ? 0 : 3,
                    bgcolor: isActive
                      ? dotColor
                      : isLightPixel
                        ? alpha(theme.palette.text.primary, 0.25)
                        : "divider",
                    transition: "all 0.35s ease",
                  }}
                />
              );
            })}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
