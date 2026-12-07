"use client";

import { Box } from "@mui/material";

export default function ProgressDots({
  items = [],
  activeIndex = 0,
  getColor,
  sx = [],
}) {
  return (
    <Box
      sx={[
        {
          display: "flex",
          alignItems: "center",
          gap: 0.75,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const key = item?.key ?? item?.id ?? idx;

        return (
          <Box
            key={key}
            className="progress-dot"
            sx={(theme) => ({
              height: 6,
              width: isActive ? 18 : 6,
              borderRadius: 3,
              bgcolor: isActive
                ? getColor?.(item, theme) || theme.palette.primary.main
                : "text.primary",
              opacity: isActive ? 1 : 0.25,
              transition: "all 0.35s ease",
            })}
          />
        );
      })}
    </Box>
  );
}
