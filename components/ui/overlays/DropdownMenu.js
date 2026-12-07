"use client";

import CheckIcon from "@mui/icons-material/Check";
import {
  Divider,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useId, useState } from "react";

export function useMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const id = useId();

  return {
    id,
    anchorEl,
    open: Boolean(anchorEl),
    onOpen: (event) => setAnchorEl(event.currentTarget),
    onClose: () => setAnchorEl(null),
  };
}

export default function DropdownMenu({
  id,
  anchorEl,
  onClose,
  header = null,
  footer = null,
  groups = [],
  minWidth = 220,
  maxWidth = 310,
  slotProps = {},
  ...props
}) {
  const open = Boolean(anchorEl);

  return (
    <Menu
      id={id}
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      slotProps={{
        ...slotProps,
        paper: {
          ...slotProps.paper,
          sx: [
            { minWidth, maxWidth, mt: 1 },
            ...(Array.isArray(slotProps.paper?.sx)
              ? slotProps.paper.sx
              : slotProps.paper?.sx
                ? [slotProps.paper.sx]
                : []),
          ],
        },
      }}
      {...props}
    >
      {header}
      {header && (groups.length > 0 || !footer) && <Divider />}

      {groups.flatMap((group, groupIndex) => [
        ...(groupIndex > 0
          ? [<Divider key={`div-${groupIndex}`} sx={{ my: 0.75 }} />]
          : []),
        ...(group.category
          ? [
              <ListSubheader
                key={`sub-${groupIndex}-${group.category}`}
                sx={{
                  lineHeight: "32px",
                  fontWeight: 600,
                  bgcolor: "transparent",
                }}
              >
                {group.category}
              </ListSubheader>,
            ]
          : []),
        ...group.items.map((item) => {
          const ItemIcon = item.Icon;
          const isError = item.color === "error";

          return (
            <MenuItem
              key={item.id}
              selected={Boolean(item.selected)}
              disabled={item.disabled}
              {...(item.href ? { component: Link, href: item.href } : {})}
              onClick={() => {
                item.onClick?.();
                onClose?.();
              }}
              sx={{
                mx: 1,
                borderRadius: 1,
                ...(isError && { color: "error.main" }),
              }}
            >
              {ItemIcon && (
                <ListItemIcon sx={isError ? { color: "inherit" } : undefined}>
                  <ItemIcon
                    fontSize="small"
                    color={item.selected ? "primary" : undefined}
                  />
                </ListItemIcon>
              )}

              <ListItemText primary={item.label} />

              {item.badge && (
                <Typography
                  variant="caption"
                  sx={{ ml: 1.5, color: "text.disabled" }}
                >
                  {item.badge}
                </Typography>
              )}

              {item.selected && (
                <CheckIcon fontSize="small" color="primary" sx={{ ml: 1 }} />
              )}
            </MenuItem>
          );
        }),
      ])}

      {footer && <Divider sx={{ mt: 1 }} />}
      {footer}
    </Menu>
  );
}
