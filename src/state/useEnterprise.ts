import { useContext } from "react";
import { EnterpriseContext } from "./EnterpriseContext";

export function useEnterprise() {
  const ctx = useContext(EnterpriseContext);
  if (!ctx) {
    throw new Error(
      "useEnterprise must be used within EnterpriseProvider"
    );
  }
  return ctx;
}