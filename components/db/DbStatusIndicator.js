"use client";

import StatusIndicator from "@/components/ui/feedback/StatusIndicator";
import { createClient } from "@/lib/supabase/client";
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
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("monsters")
        .select("id", { count: "exact", head: true });

      setStatus(error ? "offline" : "online");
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
