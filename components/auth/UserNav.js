"use client";

import UserMenu from "@/components/auth/UserMenu";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import { createClient } from "@/lib/supabase/client";
import LoginIcon from "@mui/icons-material/Login";
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";

export default function UserNav() {
  const [supabase] = useState(() => createClient());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  if (loading) {
    return <CircularProgress size={20} />;
  } else if (!user) {
    return (
      <ExpandableButton href="/auth" label="Entrar">
        <LoginIcon />
      </ExpandableButton>
    );
  } else {
    return <UserMenu user={user} />;
  }
}
