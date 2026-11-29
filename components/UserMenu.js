"use client";

import AnimatedIconButton from "@/components/AnimatedIconButton";
import ExpandableButton from "@/components/ExpandableButton";
import StatusIndicator from "@/components/StatusIndicator";
import { createClient } from "@/lib/supabase/client";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import GroupsIcon from "@mui/icons-material/Groups";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import {
  Box,
  CircularProgress,
  Divider,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const USER_STATUS_CONFIG = {
  checking: {
    color: "warning",
    label: "Verificando status...",
    pulse: true,
  },
  online: {
    color: "success",
    label: "Treinador: Online",
    pulse: true,
  },
  offline: {
    color: "error",
    label: "Treinador: Offline",
    pulse: false,
  },
};

export default function UserMenu() {
  const router = useRouter();
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const [supabase] = useState(() => createClient());

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userStatus, setUserStatus] = useState("online");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setUserStatus(data.user ? "online" : "offline");
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setUserStatus(session?.user ? "online" : "offline");
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const userId = user?.id;
  useEffect(() => {
    if (!userId) return;
    let active = true;

    supabase
      .from("profiles")
      .select("id, username")
      .eq("id", userId)
      .single()
      .then(({ data }) => {
        if (active && data) setProfile(data);
      });

    return () => {
      active = false;
    };
  }, [userId, supabase]);

  const displayName =
    (profile?.id === userId && profile?.username) ||
    user?.user_metadata?.username ||
    user?.email?.split("@")[0];

  async function handleOpenMenu(event) {
    setAnchorEl(event.currentTarget);
    setUserStatus("checking");

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setUserStatus("offline");
      return;
    }

    const { data, error } = await supabase.auth.getUser();
    setUserStatus(!error && data?.user ? "online" : "offline");
  }

  async function handleLogout() {
    setAnchorEl(null);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return <CircularProgress size={20} />;
  }

  if (!user) {
    return (
      <ExpandableButton href="/auth" label="Entrar">
        <LoginIcon />
      </ExpandableButton>
    );
  }

  const currentUserStatus = USER_STATUS_CONFIG[userStatus];
  const itemRadius = isPixelated ? 0 : 1;
  const dividerSx = isLightPixel ? { borderColor: "text.primary" } : {};

  return (
    <>
      <AnimatedIconButton
        onClick={handleOpenMenu}
        tooltip={displayName}
        aria-label="Menu do usuário"
        aria-controls={open ? "user-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <PersonIcon />
      </AnimatedIconButton>

      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              minWidth: 260,
              maxWidth: 310,
              mt: 1,
            },
          },
        }}
      >
        {/* Cabeçalho: Ícone limpo + Nome/E-mail + Indicador de Status */}
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <PersonIcon
            sx={{ fontSize: 26, color: "text.primary", flexShrink: 0 }}
          />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle2" fontWeight={700} noWrap>
              {displayName}
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              noWrap
            >
              {user.email}
            </Typography>
          </Box>

          <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            <StatusIndicator
              color={currentUserStatus.color}
              label={currentUserStatus.label}
              pulse={currentUserStatus.pulse}
            />
          </Box>
        </Box>

        <Divider sx={dividerSx} />

        {/* Categoria: Gerenciamento */}
        <Typography
          variant="caption"
          sx={{
            px: 2,
            pt: 1.25,
            pb: 0.5,
            display: "block",
            color: "text.secondary",
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          Gerenciamento
        </Typography>

        <MenuItem
          component={Link}
          href="/monsters/my"
          onClick={() => setAnchorEl(null)}
          sx={{ mx: 1, borderRadius: itemRadius }}
        >
          <ListItemIcon>
            <CatchingPokemonIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Meus monstros" />
        </MenuItem>

        <MenuItem disabled sx={{ mx: 1, borderRadius: itemRadius }}>
          <ListItemIcon>
            <GroupsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Meus times" />
          <Typography variant="caption" color="text.disabled" sx={{ ml: 1.5 }}>
            Em breve
          </Typography>
        </MenuItem>

        <Divider sx={{ my: 0.75, ...dividerSx }} />

        {/* Categoria: Conta */}
        <Typography
          variant="caption"
          sx={{
            px: 2,
            pt: 0.5,
            pb: 0.5,
            display: "block",
            color: "text.secondary",
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          Conta
        </Typography>

        <MenuItem disabled sx={{ mx: 1, borderRadius: itemRadius }}>
          <ListItemIcon>
            <ManageAccountsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Informações da conta" />
          <Typography variant="caption" color="text.disabled" sx={{ ml: 1.5 }}>
            Em breve
          </Typography>
        </MenuItem>

        <MenuItem disabled sx={{ mx: 1, borderRadius: itemRadius }}>
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Configurações" />
          <Typography variant="caption" color="text.disabled" sx={{ ml: 1.5 }}>
            Em breve
          </Typography>
        </MenuItem>

        <Divider sx={{ mt: 1, ...dividerSx }} />

        {/* Rodapé: Botão Sair expansível alinhado à direita */}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <ExpandableButton onClick={handleLogout} label="Sair" color="error">
            <LogoutIcon />
          </ExpandableButton>
        </Box>
      </Menu>
    </>
  );
}
