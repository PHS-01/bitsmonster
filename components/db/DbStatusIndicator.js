"use client";

import StatusIndicator from "@/components/ui/feedback/StatusIndicator";
import { checkDbConnection } from "@/lib/supabase/actionsStatus";
import { useCallback, useEffect, useState } from "react";

const DB_STATUS_CONFIG = {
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

export default function DbStatusIndicator() {
  const [status, setStatus] = useState("checking");

  const checkConnection = useCallback(async () => {
    setStatus("checking");

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setStatus("offline");
      return;
    }

    try {
      const { online } = await checkDbConnection();
      setStatus(online ? "online" : "offline");
    } catch {
      setStatus("offline");
    }
  }, []);

  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  const current = DB_STATUS_CONFIG[status];

  return (
    <StatusIndicator
      color={current.color}
      label={current.label}
      pulse={current.pulse}
      onClick={checkConnection}
    />
  );
}
