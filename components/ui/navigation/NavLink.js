"use client";

import { Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

export default function NavLink({ href, children, className = "", sx = [] }) {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Typography
      component={Link}
      href={href}
      variant="button"
      aria-current={isActive ? "page" : undefined}
      className={`nav-link ${className}`.trim()}
      sx={[
        {
          display: "inline-block",
          position: "relative",
          textDecoration: "none",
          color: isActive ? "primary.main" : "inherit",
          fontWeight: isActive ? 700 : 500,
          opacity: isActive ? 1 : 0.82,
          px: 1.2,
          py: 0.5,
          transition: `color 0.2s ease, opacity 0.2s ease, transform 0.2s ${SPRING}`,
          "&:hover, &:focus-visible": {
            color: "primary.main",
            opacity: 1,
            transform: "scale(1.06)",
            "&::after": {
              width: "100%",
            },
          },
          "&::after": {
            content: '""',
            position: "absolute",
            left: 0,
            bottom: 0,
            height: "2px",
            width: isActive ? "100%" : "0%",
            backgroundColor: "primary.main",
            transition: "width 0.25s ease-in-out",
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Typography>
  );
}
