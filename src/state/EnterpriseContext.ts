import { createContext } from "react";

export type EnterpriseCtx = {
  selectedEnterpriseId: string | null;
  setSelectedEnterpriseId: React.Dispatch<
    React.SetStateAction<string | null>
  >;
};

export const EnterpriseContext =
  createContext<EnterpriseCtx | null>(null);