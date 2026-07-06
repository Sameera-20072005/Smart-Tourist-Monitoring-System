import { createContext, useContext, useMemo, useState } from "react";

const UiCtx = createContext(null);

export function UiProvider({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem("sidebarCollapsed") === "1");

  const value = useMemo(
    () => ({
      sidebarCollapsed,
      setSidebarCollapsed: (v) => {
        setSidebarCollapsed((prev) => {
          const next = typeof v === "function" ? v(prev) : v;
          localStorage.setItem("sidebarCollapsed", next ? "1" : "0");
          return next;
        });
      }
    }),
    [sidebarCollapsed]
  );

  return <UiCtx.Provider value={value}>{children}</UiCtx.Provider>;
}

export const useUi = () => useContext(UiCtx);
