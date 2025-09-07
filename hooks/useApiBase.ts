"use client";

import * as React from "react";

const LS_KEY = "iqqa.apiBase";

function readEnvBase(): string | null {
  if (typeof process === "undefined") return null;
  const v = process.env.NEXT_PUBLIC_API_URL;
  if (!v) return null;
  return v.replace(/\/$/, "");
}

export function useApiBase() {
  const envBase = React.useMemo(readEnvBase, []);
  const [apiBase, setApiBase] = React.useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(LS_KEY);
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (apiBase) localStorage.setItem(LS_KEY, apiBase);
    else localStorage.removeItem(LS_KEY);
  }, [apiBase]);

  const effectiveBase = apiBase?.replace(/\/$/, "") || envBase?.replace(/\/$/, "") || null;

  const saveApiBase = (v: string | null) => {
    setApiBase(v && v.trim() ? v.trim().replace(/\/$/, "") : null);
  };

  return { apiBase, envBase, effectiveBase, saveApiBase };
}
