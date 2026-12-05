"use client";

import StatusIndicator from "@/components/ui/feedback/StatusIndicator";
import { createClient } from "@/lib/supabase/client";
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

  const checkStatus = useCallback(async () => {
    setStatus("checking");

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setStatus("offline");
      return;
    }

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      setStatus(!error && data?.user ? "online" : "offline");
    } catch {
      setStatus("offline");
    }
  }, []);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  const current = USER_STATUS_CONFIG[status];

  return (
    <Box
      onClick={checkStatus}
      sx={{ display: "inline-flex", cursor: "pointer", flexShrink: 0 }}
    >
      <StatusIndicator
        color={current.color}
        label={current.label}
        pulse={current.pulse}
        onClick={checkStatus}
      />
    </Box>
  );
}
