import { useCallback, useState } from "react";
import type { FluxRow, FluxStatus } from "../../../data/mock";

export function useRowOverrides() {
  const [overrides, setOverrides] = useState<Record<string, FluxStatus>>({});

  const getEffectiveStatus = useCallback(
    (row: FluxRow) => overrides[row.id] ?? row.status,
    [overrides]
  );

  const setRowStatus = useCallback((rowId: string, status: FluxStatus) => {
    setOverrides((prev) => ({ ...prev, [rowId]: status }));
  }, []);

  const setManyStatus = useCallback((ids: string[], status: FluxStatus) => {
    setOverrides((prev) => {
      const next = { ...prev };
      for (const id of ids) next[id] = status;
      return next;
    });
  }, []);

  const executeFlux = useCallback((rows: FluxRow[]) => {
    let executed = 0;

    setOverrides((prev) => {
      const next = { ...prev };
      for (const r of rows) {
        const eff = next[r.id] ?? r.status;
        if (eff !== "supprime") {
          next[r.id] = "traite";
          executed += 1;
        }
      }
      return next;
    });

    return executed;
  }, []);

  return { overrides, getEffectiveStatus, setRowStatus, setManyStatus, executeFlux };
}