"use client";

import StatusIndicator from "@/components/ui/feedback/StatusIndicator";
import { checkAuthStatus } from "@/lib/supabase/actionsStatus";
import { Box } from "@mui/material";
import { useCallback, useEffect, useState } from "react";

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
    label: "Treinador: Offline (clique para testar novamente)",
    pulse: false,
  },
};

export default function UserStatusIndicator() {
  const [status, setStatus] = useState("checking");

  const performCheck = useCallback(async (isMounted = () => true) => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      if (isMounted()) setStatus("offline");
      return;
    }

    try {
      const { loggedIn } = await checkAuthStatus();
      if (isMounted()) setStatus(loggedIn ? "online" : "offline");
    } catch {
      if (isMounted()) setStatus("offline");
    }
  }, []);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      performCheck(() => active);
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [performCheck]);

  function handleRecheck() {
    setStatus("checking");
    performCheck();
  }

  const current = USER_STATUS_CONFIG[status];

  return (
    <Box
      onClick={handleRecheck}
      sx={{ display: "inline-flex", cursor: "pointer", flexShrink: 0 }}
    >
      <StatusIndicator
        color={current.color}
        label={current.label}
        pulse={current.pulse}
      />
    </Box>
  );
}
