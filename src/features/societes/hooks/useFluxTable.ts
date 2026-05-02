import { useMemo, useState } from "react";
import type { FluxColumn, FluxRow, FluxStatus } from "../../../data/mock";

export function useFluxTable(params: {
  rows: FluxRow[];
  columns: FluxColumn[];
  getStatus: (row: FluxRow) => FluxStatus;
  pageSize?: number;
}) {
  const { rows, columns, getStatus } = params;
  const pageSize = params.pageSize ?? 10;

  const [status, setStatus] = useState<FluxStatus>("erreur");
  const [search, setSearch] = useState("");
  const [requestedPage, setRequestedPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return rows.filter((r) => {
      const eff = getStatus(r);
      if (eff !== status) return false;
      if (!q) return true;

      return columns.some((c) => {
        const v = r.data[c.key];
        return v != null && String(v).toLowerCase().includes(q);
      });
    });
  }, [rows, columns, status, search, getStatus]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(requestedPage, totalPages);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const total = filtered.length;
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = total === 0 ? 0 : Math.min(page * pageSize, total);

  const resetPage = () => setRequestedPage(1);

  return {
    status,
    setStatus,
    search,
    setSearch,
    page,
    totalPages,
    setRequestedPage,
    paginated,
    filtered,
    total,
    from,
    to,
    resetPage,
  };
}