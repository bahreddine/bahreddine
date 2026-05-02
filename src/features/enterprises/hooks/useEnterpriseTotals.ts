import { useMemo } from "react";
import type { Enterprise, Kpis } from "../../../data/types";

export type EnterpriseTotals = Kpis;

export function useEnterpriseTotals(enterprises: Enterprise[]) {
  return useMemo(() => {
    const map = new Map<string, EnterpriseTotals>();

    for (const enterprise of enterprises) {
      const total = enterprise.cabinets.reduce<Kpis>(
        (acc, c) => ({
          flux: acc.flux + c.kpis.flux,
          traite: acc.traite + c.kpis.traite,
          erreur: acc.erreur + c.kpis.erreur,
          demandes: acc.demandes + c.kpis.demandes,
          factFournisseurs: acc.factFournisseurs + c.kpis.factFournisseurs,
          factClients: acc.factClients + c.kpis.factClients,
        }),
        {
          flux: 0,
          traite: 0,
          erreur: 0,
          demandes: 0,
          factFournisseurs: 0,
          factClients: 0,
        }
      );

      map.set(enterprise.id, total);
    }

    return map;
  }, [enterprises]);
}