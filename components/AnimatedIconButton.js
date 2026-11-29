"use client";

import { IconButton, Tooltip } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import { forwardRef } from "react";

const AnimatedIconButton = forwardRef(function AnimatedIconButton(
  {
    children,
    tooltip,
    href,
    rotate = true,
    bordered = true,
    sx = {},
    ...props
  },
  ref,
) {
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightMode = theme.palette.mode === "light";

  const pixelBorderColor = isLightMode ? "text.primary" : "divider";
  const pixelShadow = isLightMode
    ? `2px 2px 0px ${theme.palette.text.primary}`
    : "2px 2px 0px #040804";

  const button = (
    <IconButton
      ref={ref}
      color="inherit"
      {...(href ? { component: Link, href } : {})}
      sx={{
        ...(bordered && {
          border: isPixelated ? "2px solid" : "1px solid",
          borderRadius: isPixelated ? 0 : 1.5,
          borderColor: isPixelated ? pixelBorderColor : "divider",
          ...(isPixelated && { boxShadow: pixelShadow }),
        }),
        transition:
          "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s, border-color 0.2s",
        "&:hover": {
          transform: rotate ? "scale(1.1) rotate(12deg)" : "scale(1.1)",
          backgroundColor: "action.hover",
          ...(bordered && {
            borderColor:
              isPixelated && isLightMode ? "text.primary" : "primary.main",
          }),
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </IconButton>
  );

  if (!tooltip) return button;

  return (
    <Tooltip title={tooltip} arrow>
      {button}
    </Tooltip>
  );
});

export default AnimatedIconButton;
