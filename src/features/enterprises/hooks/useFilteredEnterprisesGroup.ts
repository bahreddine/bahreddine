import { useMemo } from "react";
import type { Enterprise } from "../../../data/types";
import { sumEnterpriseKpis } from "../../../utils/kpis";

export type EnterpriseGroupFilters = {
  search: string;

  onlyWithFlux: boolean;
  onlyWithTraite: boolean;
  onlyWithErreur: boolean;

  minFlux?: number;
  minTraite?: number;
  minErreur?: number;
};

export function useFilteredEnterprisesGroup(
  enterprises: Enterprise[],
  filters: EnterpriseGroupFilters
) {
  return useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return enterprises.filter((enterprise) => {
      /* 🔍 Recherche sur le nom de l’entreprise */
      if (q && !enterprise.name.toLowerCase().includes(q)) {
        return false;
      }

      /* ✅ Totaux entreprise (somme des cabinets) */
      const total = sumEnterpriseKpis(enterprise);

      /* ✅ Filtres par existence */
      if (filters.onlyWithFlux && total.flux <= 0) return false;
      if (filters.onlyWithTraite && total.traite <= 0) return false;
      if (filters.onlyWithErreur && total.erreur <= 0) return false;

      /* ✅ Filtres par seuil (LE POINT CLÉ) */
      if (
        filters.minFlux !== undefined &&
        total.flux < filters.minFlux
      ) {
        return false;
      }

      if (
        filters.minTraite !== undefined &&
        total.traite < filters.minTraite
      ) {
        return false;
      }

      if (
        filters.minErreur !== undefined &&
        total.erreur < filters.minErreur
      ) {
        return false;
      }

      return true;
    });
  }, [enterprises, filters]);
}