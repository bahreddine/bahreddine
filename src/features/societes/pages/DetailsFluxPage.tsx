import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useFluxDetails } from "../hooks/useFluxDetails";
import { useToast } from "../../../hooks/useToast";
import { Toast } from "../../../components/Toast";

import { useRowOverrides } from "../hooks/useRowOverrides";
import { useFluxTable } from "../hooks/useFluxTable";
import { useRowSelection } from "../hooks/useRowSelection";

import { DeleteConfirmModal } from "../components/flux/DeleteConfirmModal";
import { FluxTable } from "../components/flux/FluxTable";
import {
  fluxByCabinetId,
  type FluxRow,
  type FluxStatus,
} from "../../../data/mock";
import { Pagination } from "../../../components/pagination/Pagination";

export function DetailsFluxPage() {
  const { enterpriseId, companyId, fluxId, enterprise, cabinet, details } =
    useFluxDetails();

  const fluxTitle = useMemo(() => {
    if (!companyId || !fluxId) return fluxId ?? "—";
    const list = fluxByCabinetId[companyId] ?? [];
    return list.find((f) => f.id === fluxId)?.label ?? fluxId;
  }, [companyId, fluxId]);

  const { toast, setToast, showToast } = useToast();

  const { getEffectiveStatus, setRowStatus, setManyStatus, executeFlux } =
    useRowOverrides();

  const rows = details?.rows ?? [];
  const columns = details?.columns ?? [];

  const table = useFluxTable({
    rows,
    columns,
    getStatus: getEffectiveStatus,
    pageSize: 10,
  });

  const pageIds = useMemo(
    () => table.paginated.map((r) => r.id),
    [table.paginated],
  );
  const selection = useRowSelection(pageIds);

  const [detailRow, setDetailRow] = useState<FluxRow | null>(null);

  // confirm modal
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmIds, setConfirmIds] = useState<string[]>([]);

  const askDelete = (ids: string[]) => {
    if (ids.length === 0) {
      showToast("info", "Aucune ligne sélectionnée.");
      return;
    }
    setConfirmIds(ids);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    setManyStatus(confirmIds, "supprime");
    selection.clearSelection();
    setConfirmOpen(false);
    showToast("danger", `🗑️ ${confirmIds.length} ligne(s) supprimée(s).`);
  };

  const onExecuteSelected = () => {
    if (selection.selectedIds.size === 0)
      return showToast("info", "Aucune ligne sélectionnée.");
    setManyStatus(selection.selectedArray, "traite");
    selection.clearSelection();
    showToast(
      "success",
      `✅ ${selection.selectedArray.length} ligne(s) exécutée(s).`,
    );
  };

  const onExecuteFlux = () => {
    const executed = executeFlux(rows);
    selection.clearSelection();
    showToast("success", `▶ Flux exécuté : ${executed} ligne(s).`);
  };

  if (!enterprise || !cabinet || !enterpriseId || !companyId || !fluxId) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-600">Page introuvable.</div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="text-sm text-slate-500">{enterprise.name}</div>
          <div className="mt-2 text-xl font-semibold text-slate-900">
            Détails Flux
          </div>

          <div className="mt-2 text-sm text-slate-600">
            Société : <span className="font-semibold">{cabinet.name}</span>
          </div>

          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
            Aucun détail mock disponible pour ce flux :{" "}
            <span className="ml-2 font-mono">{fluxId}</span>
          </div>

          <div className="mt-4">
            <Link
              to={`/entreprises/${enterpriseId}/societes/${companyId}`}
              className="text-sm font-semibold text-[#289295] hover:underline"
            >
              ← Retour société
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const TABS: { key: FluxStatus; label: string }[] = [
    { key: "traite", label: "Traités" },
    { key: "erreur", label: "En erreur" },
    { key: "attente", label: "En attente" },
    { key: "supprime", label: "Supprimés" },
  ];

  function tabActiveClasses(status: FluxStatus) {
    switch (status) {
      case "traite":
        return "bg-emerald-600 text-white border-emerald-700";
      case "erreur":
        return "bg-red-600 text-white border-red-700";
      case "attente":
        return "bg-amber-500 text-white border-amber-600";
      case "supprime":
        return "bg-slate-500 text-white border-slate-600";
    }
  }

  function tabInactiveClasses(status: FluxStatus) {
    switch (status) {
      case "traite":
        return "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50";
      case "erreur":
        return "bg-white text-red-700 border-red-200 hover:bg-red-50";
      case "attente":
        return "bg-white text-amber-700 border-amber-200 hover:bg-amber-50";
      case "supprime":
        return "bg-white text-slate-700 border-slate-200 hover:bg-slate-50";
    }
  }

  return (
    <div className="space-y-5">
      {/* Top bar */}
      <div className="mt-4 flex items-center justify-between">
        <Link
          to={`/entreprises/${enterpriseId}/societes/${companyId}`}
          className="text-sm font-semibold text-[#289295] hover:underline"
        >
          ← Retour société
        </Link>

        <button
          type="button"
          onClick={onExecuteFlux}
          className="
    inline-flex items-center gap-2
    rounded-xl
    bg-emerald-100
    px-5 py-2.5
    text-sm font-semibold text-emerald-800
    hover:bg-emerald-200
    focus:outline-none
    focus:ring-4 focus:ring-emerald-300/40
    transition
  "
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polygon points="10,8 16,12 10,16" fill="currentColor" />
          </svg>
          Exécuter le flux
        </button>
      </div>

      {/* Filters + bulk actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        {/* Titre Flux */}
        <div>
          <div className="text-lg mb-5 font-semibold text-slate-900">
            {fluxTitle}
          </div>
        </div>

        {/* Tabs + search */}
        {/* (tu peux factoriser en composant si tu veux, mais déjà c’est court) */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* ✅ Tabs */}
            <div className="flex flex-wrap gap-2">
              {TABS.map((t) => {
                const active = table.status === t.key;

                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => {
                      table.setStatus(t.key);
                      table.resetPage();
                      selection.clearSelection();
                    }}
                    className={[
                      "rounded-xl border px-3 py-2 text-sm font-semibold transition",
                      "focus:outline-none focus:ring-4",
                      active
                        ? tabActiveClasses(t.key)
                        : tabInactiveClasses(t.key),
                      active
                        ? "shadow-sm focus:ring-black/10"
                        : "focus:ring-slate-200",
                    ].join(" ")}
                  >
                    <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-current opacity-60" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* ✅ Search */}
            {/* <div className="flex items-center gap-2">
    <div className="text-sm text-slate-600">Rechercher</div>
    <input
      value={table.search}
      onChange={(e) => {
        table.setSearch(e.target.value);
        table.resetPage();
        selection.clearSelection();
      }}
      placeholder="Rechercher…"
      className="w-[320px] max-w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#289295]/20"
    />
  </div> */}
          </div>

          <input
            value={table.search}
            onChange={(e) => {
              table.setSearch(e.target.value);
              table.resetPage();
              selection.clearSelection();
            }}
            placeholder="Rechercher…"
            className="w-[320px] max-w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#289295]/20"
          />
        </div>

        {/* Bulk actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="text-sm text-slate-700">
            Sélection :{" "}
            <span className="font-semibold">{selection.selectedIds.size}</span>
          </div>

          <button
            type="button"
            disabled={selection.selectedIds.size === 0}
            onClick={onExecuteSelected}
            className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Exécuter
          </button>

          <button
            type="button"
            disabled={selection.selectedIds.size === 0}
            onClick={() => askDelete(selection.selectedArray)}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Supprimer
          </button>

          <button
            type="button"
            disabled={selection.selectedIds.size !== 1}
            onClick={() => {
              const id = selection.selectedArray[0];
              const row = rows.find((r) => r.id === id);
              if (row) setDetailRow(row);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            Voir détail
          </button>

          <button
            type="button"
            disabled={selection.selectedIds.size === 0}
            onClick={selection.clearSelection}
            className="ml-auto rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            Effacer
          </button>
        </div>

        {/* Table */}
        <FluxTable
          columns={columns}
          rows={table.paginated}
          getStatus={getEffectiveStatus}
          selectAllRef={selection.selectAllRef}
          allPageSelected={selection.allPageSelected}
          onToggleSelectAllPage={selection.toggleSelectAllPage}
          selectedIds={selection.selectedIds}
          onToggleRow={selection.toggleRow}
          onExecuteRow={(id) => {
            setRowStatus(id, "traite");
            showToast("success", "✅ 1 ligne exécutée.");
          }}
          onDeleteRow={(id) => askDelete([id])}
          onOpenDetail={(row) => setDetailRow(row)}
        />

        {/* Footer */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-500">
            Affichage {table.from}–{table.to} sur {table.total}
          </div>
          <Pagination
            page={table.page}
            totalPages={table.totalPages}
            onChange={table.setRequestedPage}
          />
        </div>
      </div>

      {/* Confirm delete */}
      <DeleteConfirmModal
        open={confirmOpen}
        count={confirmIds.length}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

      {/* Row detail (simple) */}
      {detailRow && (
        <div className="fixed inset-0 z-50 bg-black/40 p-4">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-900">
                Détail ligne
              </div>
              <button
                type="button"
                onClick={() => setDetailRow(null)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-50"
              >
                Fermer
              </button>
            </div>

            <pre className="mt-4 max-h-[60vh] overflow-auto rounded-xl bg-slate-50 p-4 text-xs">
              {JSON.stringify(detailRow.data, null, 2)}
            </pre>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
