"use client";

import { IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import { forwardRef } from "react";

const AnimatedIconButton = forwardRef(function AnimatedIconButton(
  {
    children,
    tooltip,
    href,
    rotate = true,
    bordered = true,
    className = "",
    sx = [],
    ...props
  },
  ref,
) {
  const button = (
    <IconButton
      ref={ref}
      color="inherit"
      className={`${bordered ? "bordered" : ""} ${className}`.trim()}
      {...(href ? { component: Link, href } : {})}
      sx={[
        {
          ...(bordered && {
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1.5,
          }),
          transition:
            "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s, border-color 0.2s",
          "&:hover": {
            transform: rotate ? "scale(1.1) rotate(12deg)" : "scale(1.1)",
            backgroundColor: "action.hover",
            ...(bordered && { borderColor: "primary.main" }),
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {children}
    </IconButton>
  );

  if (!tooltip) {
    return button;
  }

  return (
    <Tooltip title={tooltip} arrow>
      {button}
    </Tooltip>
  );
});

export default AnimatedIconButton;
