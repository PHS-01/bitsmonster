"use client";

import UserMenu from "@/components/auth/UserMenu";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { getCurrentProfile } from "@/lib/supabase/profiles";
import LoginIcon from "@mui/icons-material/Login";
import { CircularProgress } from "@mui/material";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function UserNav() {
  const pathname = usePathname();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getCurrentProfile()
      .then(({ data }) => {
        if (!active) return;
        setProfile(data ?? null);
      })
      .catch(() => {
        if (!active) return;
        setProfile(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pathname]);

  if (loading) {
    return <CircularProgress size={20} />;
  }

  if (!profile) {
    return (
      <ExpandableButton href="/auth" label="Entrar">
        <LoginIcon />
      </ExpandableButton>
    );
  }

  return <UserMenu user={profile} onSignOut={() => setProfile(null)} />;
}
