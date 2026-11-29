"use client";

import { Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const lineHeight = isPixelated ? "3px" : "2px";

  return (
    <Typography
      component={Link}
      href={href}
      variant="button"
      sx={{
        display: "inline-block",
        position: "relative",
        textDecoration: "none",
        color: isActive ? "primary.main" : "inherit",
        fontWeight: isActive ? 700 : 500,
        opacity: isActive ? 1 : 0.82,
        px: 1.2,
        py: 0.5,
        transition:
          "color 0.2s ease, opacity 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "&:hover": {
          color: "primary.main",
          opacity: 1,
          transform: "scale(1.06)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          left: 0,
          bottom: 0,
          height: lineHeight,
          width: isActive ? "100%" : "0%",
          backgroundColor: "primary.main",
          transition: "width 0.25s ease-in-out",
        },
        "&:hover::after": {
          width: "100%",
        },
      }}
    >
      {children}
    </Typography>
  );
}
