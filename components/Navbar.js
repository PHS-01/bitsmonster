"use client";

import AnimatedIconButton from "@/components/AnimatedIconButton";
import NavLink from "@/components/NavLink";
import StatusIndicator from "@/components/StatusIndicator";
import ThemeSelector from "@/components/ThemeSelector";
import UserMenu from "@/components/UserMenu";
import { createClient } from "@/lib/supabase/client";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Monstros", href: "/monsters" },
  { label: "Times", href: "/teams" },
  { label: "Arena", href: "/battle" },
];

const STATUS_CONFIG = {
  checking: {
    color: "warning",
    label: "API e Banco: Verificando...",
    pulse: true,
  },
  online: {
    color: "success",
    label: "API e Banco: Online",
    pulse: true,
  },
  offline: {
    color: "error",
    label: "API e Banco: Offline (clique para testar novamente)",
    pulse: false,
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const [dbStatus, setDbStatus] = useState("checking");
  const [mobileOpen, setMobileOpen] = useState(false);

  const checkConnection = useCallback(async () => {
    setDbStatus("checking");
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("monsters")
        .select("id", { count: "exact", head: true });

      setDbStatus(error ? "offline" : "online");
    } catch {
      setDbStatus("offline");
    }
  }, []);

  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  const currentStatus = STATUS_CONFIG[dbStatus];

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          ...(isPixelated && {
            borderBottom: "2px solid",
            borderColor: isLightPixel ? "text.primary" : "divider",
          }),
        }}
      >
        <Toolbar
          sx={{
            width: "100%",
            px: { xs: 1.5, sm: 4 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
          }}
        >
          {/* Esquerda: Botão mobile + Logo + Links desktop */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, md: 4 },
              minWidth: 0,
            }}
          >
            <AnimatedIconButton
              onClick={() => setMobileOpen(true)}
              rotate={false}
              aria-label="Abrir menu de navegação"
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <MenuIcon />
            </AnimatedIconButton>

            <Box
              component={Link}
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.75, sm: 1 },
                textDecoration: "none",
                color: "primary.main",
                flexShrink: 0,
                transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": {
                  transform: "scale(1.05)",
                  "& .logo-icon": {
                    transform: "rotate(-10deg)",
                  },
                },
              }}
            >
              <SmartToyIcon
                className="logo-icon"
                sx={{
                  fontSize: { xs: 24, sm: 28 },
                  transition:
                    "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              />
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.05rem", sm: "1.25rem" },
                }}
              >
                BitsMonster
              </Typography>
            </Box>

            <Box
              component="nav"
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.href} href={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </Box>
          </Box>

          {/* Direita: Status + Tema + Usuário */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.75, sm: 1.5 },
              flexShrink: 0,
            }}
          >
            <Box
              onClick={checkConnection}
              sx={{ display: "inline-flex", cursor: "pointer" }}
            >
              <StatusIndicator
                color={currentStatus.color}
                label={currentStatus.label}
                pulse={currentStatus.pulse}
              />
            </Box>
            <ThemeSelector />
            <UserMenu />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Menu lateral para dispositivos móveis */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              bgcolor: "background.paper",
              ...(isPixelated && {
                borderRight: "2px solid",
                borderColor: isLightPixel ? "text.primary" : "divider",
              }),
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
          <Box
            component={Link}
            href="/"
            onClick={() => setMobileOpen(false)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "primary.main",
            }}
          >
            <SmartToyIcon sx={{ fontSize: 26 }} />
            <Typography variant="h6" fontWeight={700}>
              BitsMonster
            </Typography>
          </Box>

          <IconButton
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
            size="small"
            sx={{ borderRadius: isPixelated ? 0 : undefined }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider
          sx={{ ...(isLightPixel && { borderColor: "text.primary" }) }}
        />

        <List sx={{ px: 1.5, py: 1 }}>
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <ListItem key={item.href} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  href={item.href}
                  selected={isActive}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    borderRadius: isPixelated ? 0 : 1.5,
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
                        fontWeight: isActive ? 700 : 500,
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
