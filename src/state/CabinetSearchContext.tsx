import React, { createContext, useContext, useMemo, useState } from "react";

type CabinetSearchCtx = {
  cabinetQuery: string;
  setCabinetQuery: React.Dispatch<React.SetStateAction<string>>;
};

const Ctx = createContext<CabinetSearchCtx | null>(null);

export function CabinetSearchProvider({ children }: { children: React.ReactNode }) {
  const [cabinetQuery, setCabinetQuery] = useState("");

  const value = useMemo(
    () => ({ cabinetQuery, setCabinetQuery }),
    [cabinetQuery]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCabinetSearch() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCabinetSearch must be used within CabinetSearchProvider");
  return ctx;
}