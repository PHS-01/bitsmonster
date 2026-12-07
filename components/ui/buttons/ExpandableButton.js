"use client";

import { Box, ButtonBase } from "@mui/material";
import Link from "next/link";
import { forwardRef } from "react";

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

const SIZES = {
  medium: {
    height: 40,
    minWidth: 40,
    pxRest: { xs: 1.5, sm: 1 },
    pxHover: 1.5,
    fontSize: "0.875rem",
    maxWidth: "180px",
  },
  large: {
    height: 48,
    minWidth: 48,
    pxRest: { xs: 2.25, sm: 1.5 },
    pxHover: 2.25,
    fontSize: "0.95rem",
    maxWidth: "240px",
  },
};

const ExpandableButton = forwardRef(function ExpandableButton(
  {
    children,
    label,
    href,
    color = "primary",
    size = "medium",
    fullWidth = false,
    rotateIcon = true,
    className = "",
    sx = [],
    ...props
  },
  ref,
) {
  const s = SIZES[size] || SIZES.medium;

  return (
    <ButtonBase
      ref={ref}
      className={`expandable-btn ${className}`.trim()}
      {...(href ? { component: Link, href } : {})}
      aria-label={label}
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: fullWidth ? "100%" : "auto",
          height: s.height,
          minWidth: s.minWidth,
          px: fullWidth ? s.pxHover : s.pxRest,
          border: "1px solid",
          borderRadius: 1.5,
          borderColor: { xs: `${color}.main`, sm: "divider" },
          bgcolor: { xs: `${color}.main`, sm: "background.paper" },
          color: { xs: `${color}.contrastText`, sm: "inherit" },
          overflow: "hidden",
          transition: `background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease, padding 0.3s ${SPRING}, transform 0.15s ease`,
          "& .btn-icon": {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            transition: `transform 0.25s ${SPRING}`,
          },
          "& .btn-label": {
            display: "inline-block",
            fontFamily: "inherit",
            fontSize: s.fontSize,
            fontWeight: 600,
            lineHeight: 1,
            maxWidth: fullWidth ? s.maxWidth : { xs: s.maxWidth, sm: "0px" },
            opacity: fullWidth ? 1 : { xs: 1, sm: 0 },
            ml: fullWidth ? 1 : { xs: 1, sm: 0 },
            overflow: "hidden",
            whiteSpace: "nowrap",
            transition: `max-width 0.3s ${SPRING}, opacity 0.2s ease, margin-left 0.3s ${SPRING}`,
          },
          "&:hover, &:focus-visible": {
            px: s.pxHover,
            bgcolor: `${color}.main`,
            borderColor: `${color}.main`,
            color: `${color}.contrastText`,
            "& .btn-icon": {
              transform: rotateIcon
                ? "rotate(-12deg) scale(1.08)"
                : "scale(1.08)",
            },
            "& .btn-label": {
              maxWidth: s.maxWidth,
              opacity: 1,
              ml: 1,
            },
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      <Box component="span" className="btn-icon">
        {children}
      </Box>
      <Box component="span" className="btn-label">
        {label}
      </Box>
    </ButtonBase>
  );
});

export default ExpandableButton;
