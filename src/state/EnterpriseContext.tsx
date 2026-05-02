import React, { createContext, useMemo, useState } from "react";

type EnterpriseCtx = {
  selectedEnterpriseId: string | null;
  setSelectedEnterpriseId: React.Dispatch<React.SetStateAction<string | null>>;
};

const Ctx = createContext<EnterpriseCtx | null>(null);

export function EnterpriseProvider({ children }: { children: React.ReactNode }) {
  const [selectedEnterpriseId, setSelectedEnterpriseId] = useState<string | null>(null);

  const value = useMemo(
    () => ({ selectedEnterpriseId, setSelectedEnterpriseId }),
    [selectedEnterpriseId]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/* export function useEnterprise() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useEnterprise must be used within EnterpriseProvider");
  return ctx;
} */