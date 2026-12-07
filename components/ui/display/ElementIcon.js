"use client";

import { Box } from "@mui/material";
import { alpha } from "@mui/material/styles";

export default function ElementIcon({
  element,
  size = 24,
  contained = false,
  sx = [],
}) {
  if (!element?.Icon) return null;

  const IconComponent = element.Icon;

  if (!contained) {
    return (
      <IconComponent
        aria-label={element.label || element.key}
        sx={[
          (theme) => ({
            fontSize: size,
            color: theme.palette.elements?.[element.key] || element.color,
          }),
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      />
    );
  }

  return (
    <Box
      className="element-icon-box"
      role="img"
      aria-label={element.label || element.key}
      sx={[
        (theme) => {
          const activeColor =
            theme.palette.elements?.[element.key] || element.color;

          return {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2,
            color: activeColor,
            bgcolor: alpha(activeColor, 0.12),
            border: "1px solid",
            borderColor: alpha(activeColor, 0.35),
          };
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <IconComponent sx={{ fontSize: size }} />
    </Box>
  );
}
