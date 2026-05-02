import { useState } from "react";
import type { EntrepriseFilters } from "../types";

const DEFAULT_FILTERS: EntrepriseFilters = {
  search: "",
  onlyWithFlux: false,
  onlyWithTraite: false,
  onlyWithErreur: false,
  minFlux: undefined,
  minTraite: undefined,
  minErreur: undefined,
};

export function useEnterpriseFilters() {
  const [filters, setFilters] = useState<EntrepriseFilters>(DEFAULT_FILTERS);

  function set<K extends keyof EntrepriseFilters>(
    key: K,
    value: EntrepriseFilters[K]
  ) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function reset() {
    setFilters(DEFAULT_FILTERS);
  }

  return { filters, set, reset };
}