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

  const performCheck = useCallback(async (isMounted = () => true) => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      if (isMounted()) setStatus("offline");
      return;
    }

    try {
      const { online } = await checkDbConnection();
      if (isMounted()) setStatus(online ? "online" : "offline");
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

  const current = DB_STATUS_CONFIG[status];

  return (
    <StatusIndicator
      color={current.color}
      label={current.label}
      pulse={current.pulse}
      onClick={handleRecheck}
    />
  );
}
