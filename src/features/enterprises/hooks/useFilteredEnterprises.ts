import { useMemo } from "react";
import type { EntrepriseRow, EntrepriseFilters } from "../types";

export function useFilteredEntreprises(rows: EntrepriseRow[], filters: EntrepriseFilters) {
  return useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return rows.filter((r) => {
      // 🔍 search (nom + cabinet)
      if (q) {
        const hay = `${r.name} ${r.cabinet}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      // ✅ flags
      if (filters.onlyWithNotifications && r.notifications <= 0) return false;
      if (filters.onlyWithToProcess && r.transATraiter <= 0) return false;
      if (filters.onlyWithToJustify && r.aJustifier <= 0) return false;

      // 🔽 min threshold
      if (typeof filters.minToProcess === "number" && r.transATraiter < filters.minToProcess) {
        return false;
      }

      return true;
    });
  }, [rows, filters]);
}