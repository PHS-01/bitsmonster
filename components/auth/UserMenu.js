"use client";

import UserStatusIndicator from "@/components/auth/UserStatusIndicator";
import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import DropdownMenu, { useMenu } from "@/components/ui/overlays/DropdownMenu";
import { signOut } from "@/lib/supabase/actionsAuth";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import GroupsIcon from "@mui/icons-material/Groups";
import LogoutIcon from "@mui/icons-material/Logout";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

const USER_MENU_GROUPS = [
  {
    category: "Gerenciamento",
    items: [
      {
        id: "my-monsters",
        label: "Meus monstros",
        href: "/monsters/my",
        Icon: CatchingPokemonIcon,
      },
      {
        id: "my-teams",
        label: "Meus times",
        Icon: GroupsIcon,
        disabled: true,
        badge: "Em breve",
      },
    ],
  },
  {
    category: "Conta",
    items: [
      {
        id: "account-info",
        label: "Informações da conta",
        Icon: ManageAccountsIcon,
        disabled: true,
        badge: "Em breve",
      },
      {
        id: "settings",
        label: "Configurações",
        Icon: SettingsIcon,
        disabled: true,
        badge: "Em breve",
      },
    ],
  },
];

export default function UserMenu({ user, onSignOut }) {
  const router = useRouter();
  const menu = useMenu();
  const [loggingOut, setLoggingOut] = useState(false);

  if (!user) return null;

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    menu.onClose();

    try {
      await signOut();
      onSignOut?.();
      router.push("/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const displayName =
    user.username ||
    user.user_metadata?.username ||
    user.email?.split("@")[0] ||
    "Treinador";

  const userHeader = (
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <PersonIcon sx={{ fontSize: 26, color: "text.primary", flexShrink: 0 }} />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>
          {displayName}
        </Typography>
        <Typography
          variant="caption"
          noWrap
          sx={{ color: "text.secondary", display: "block" }}
        >
          {user.email}
        </Typography>
      </Box>

      <UserStatusIndicator />
    </Box>
  );

  const userFooter = (
    <Box
      sx={{
        px: 1.5,
        py: 1,
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <ExpandableButton
        onClick={handleLogout}
        disabled={loggingOut}
        label="Sair"
        color="error"
      >
        <LogoutIcon />
      </ExpandableButton>
    </Box>
  );

  return (
    <>
      <AnimatedIconButton
        onClick={menu.onOpen}
        tooltip={displayName}
        aria-label="Menu do usuário"
        aria-controls={menu.open ? menu.id : undefined}
        aria-haspopup="true"
        aria-expanded={menu.open ? "true" : undefined}
      >
        <PersonIcon />
      </AnimatedIconButton>

      <DropdownMenu
        id={menu.id}
        anchorEl={menu.anchorEl}
        onClose={menu.onClose}
        header={userHeader}
        footer={userFooter}
        groups={USER_MENU_GROUPS}
        minWidth={260}
      />
    </>
  );
}
