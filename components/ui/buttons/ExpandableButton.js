"use client";

import { Box, ButtonBase } from "@mui/material";
import Link from "next/link";
import { forwardRef } from "react";

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

const ExpandableButton = forwardRef(function ExpandableButton(
  {
    children,
    label,
    href,
    color = "primary",
    rotateIcon = true,
    className = "",
    sx = {},
    ...props
  },
  ref,
) {
  return (
    <ButtonBase
      ref={ref}
      className={`expandable-btn ${className}`.trim()}
      {...(href ? { component: Link, href } : {})}
      aria-label={label}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        height: 40,
        minWidth: 40,
        px: { xs: 1.5, sm: 1 },
        border: "1px solid",
        borderRadius: 1.5, // Vira 0px automaticamente quando theme.shape.borderRadius for 0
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
          fontSize: "0.875rem",
          fontWeight: 600,
          lineHeight: 1,
          maxWidth: { xs: "180px", sm: "0px" },
          opacity: { xs: 1, sm: 0 },
          ml: { xs: 1, sm: 0 },
          overflow: "hidden",
          whiteSpace: "nowrap",
          transition: `max-width 0.3s ${SPRING}, opacity 0.2s ease, margin-left 0.3s ${SPRING}`,
        },
        "&:hover, &:focus-visible": {
          px: 1.5,
          bgcolor: `${color}.main`,
          borderColor: `${color}.main`,
          color: `${color}.contrastText`,
          "& .btn-icon": {
            transform: rotateIcon
              ? "rotate(-12deg) scale(1.08)"
              : "scale(1.08)",
          },
          "& .btn-label": {
            maxWidth: "180px",
            opacity: 1,
            ml: 1,
          },
        },
        ...sx,
      }}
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
