"use client";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import { Box, Typography } from "@mui/material";
import Link from "next/link";

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

export default function BrandLogo({ href = "/", onClick, sx = [] }) {
  return (
    <Box
      component={Link}
      href={href}
      onClick={onClick}
      aria-label="BitsMonster - Página inicial"
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          textDecoration: "none",
          color: "primary.main",
          flexShrink: 0,
          transition: `transform 0.25s ${SPRING}`,
          "&:hover, &:focus-visible": {
            transform: "scale(1.05)",
            "& .brand-icon": {
              transform: "rotate(-10deg)",
            },
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <SmartToyIcon
        className="brand-icon"
        sx={{
          fontSize: 28,
          transition: `transform 0.25s ${SPRING}`,
        }}
      />
      <Typography
        variant="h6"
        component="span"
        sx={{
          fontWeight: 700,
          fontSize: "1.25rem",
          lineHeight: 1,
        }}
      >
        BitsMonster
      </Typography>
    </Box>
  );
}
