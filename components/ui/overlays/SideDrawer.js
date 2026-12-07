"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import Link from "next/link";

export default function SideDrawer({
  open,
  onClose,
  header = null,
  items = [],
  children = null,
  anchor = "left",
  width = 260,
  sx = {},
}) {
  return (
    <Drawer
      anchor={anchor}
      open={open}
      onClose={onClose}
      sx={sx}
      slotProps={{
        paper: {
          sx: {
            width,
            bgcolor: "background.paper",
          },
        },
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
          {header}
        </Box>

        <AnimatedIconButton
          size="small"
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <CloseIcon />
        </AnimatedIconButton>
      </Box>

      <Divider />

      {items.length > 0 && (
        <List sx={{ px: 1.5, py: 1 }}>
          {items.map((item) => (
            <ListItem
              key={item.href || item.label}
              disablePadding
              sx={{ mb: 0.5 }}
            >
              <ListItemButton
                component={Link}
                href={item.href}
                selected={Boolean(item.active)}
                onClick={onClose}
                sx={{
                  borderRadius: 1.5,
                  "&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: {
                        fontWeight: item.active ? 700 : 500,
                      },
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      )}

      {children}
    </Drawer>
  );
}
