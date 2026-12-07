"use client";

import { Paper } from "@mui/material";

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

export default function SurfaceCard({
  children,
  centered = false,
  interactive = false,
  variant = "outlined",
  className = "",
  sx = [],
  ...props
}) {
  return (
    <Paper
      variant={variant}
      className={`surface-card ${interactive ? "surface-card--interactive" : ""} ${className}`.trim()}
      sx={[
        {
          p: { xs: 2.5, sm: 3 },
          bgcolor: "background.paper",
          ...(centered && {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }),
          ...(interactive && {
            cursor: "pointer",
            transition: `transform 0.22s ${SPRING}, border-color 0.2s ease, box-shadow 0.2s ease`,
            "&:hover, &:focus-visible": {
              transform: "translateY(-3px)",
              borderColor: "primary.main",
            },
          }),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {children}
    </Paper>
  );
}
