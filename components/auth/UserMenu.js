"use client";

import UserStatusIndicator from "@/components/auth/UserStatusIndicator";
import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import DropdownMenu, { useMenu } from "@/components/ui/overlays/DropdownMenu";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { createClient } from "@/lib/supabase/client";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import GroupsIcon from "@mui/icons-material/Groups";
import LogoutIcon from "@mui/icons-material/Logout";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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

export default function UserMenu({ user }) {
  const router = useRouter();
  const menu = useMenu();
  const [supabase] = useState(() => createClient());
  const [profile, setProfile] = useState(null);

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

  if (!user) return null;

  async function handleLogout() {
    menu.onClose();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  const displayName =
    (profile?.id === userId && profile?.username) ||
    user.user_metadata?.username ||
    user.email?.split("@")[0];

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
      <ExpandableButton onClick={handleLogout} label="Sair" color="error">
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
