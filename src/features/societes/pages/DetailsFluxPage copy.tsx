import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { enterprises, fluxDetailsByCabinetId } from "../../../data/mock";
import type { FluxColumn, FluxRow, FluxStatus } from "../../../data/mock";
import { Pagination } from "../../../components/pagination/Pagination";

const TABS: { key: FluxStatus; label: string }[] = [
  { key: "traite", label: "Traités" },
  { key: "erreur", label: "En erreur" },
  { key: "attente", label: "En attente" },
  { key: "supprime", label: "Supprimés" },
];

function badgeClass(status: FluxStatus) {
  switch (status) {
    case "traite":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "erreur":
      return "bg-red-50 text-red-700 border-red-200";
    case "attente":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "supprime":
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function formatCell(col: FluxColumn, value: unknown) {
  if (value == null) return "—";

  if (col.type === "money" && typeof value === "number") {
    return value.toLocaleString("fr-FR", {
      style: "currency",
      currency: "EUR",
    });
  }

  if (col.type === "date" && typeof value === "string") {
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? value : d.toLocaleString("fr-FR");
  }

  return String(value);
}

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

type ToastType = "success" | "danger" | "info";
type ToastState = { type: ToastType; message: string } | null;

export function DetailsFluxPage() {
  const { enterpriseId, companyId, fluxId } = useParams<{
    enterpriseId: string;
    companyId: string;
    fluxId: string;
  }>();

  const { enterprise, cabinet } = useMemo(() => {
    const enterprise = enterprises.find((e) => e.id === enterpriseId);
    const cabinet = enterprise?.cabinets.find((c) => c.id === companyId);
    return { enterprise, cabinet };
  }, [enterpriseId, companyId]);

  const details = useMemo(() => {
    if (!companyId || !fluxId) return undefined;
    return fluxDetailsByCabinetId[companyId]?.[fluxId];
  }, [companyId, fluxId]);

  // --- UI states ---
  const [status, setStatus] = useState<FluxStatus>("erreur");
  const [search, setSearch] = useState("");
  const [requestedPage, setRequestedPage] = useState(1);
  const pageSize = 10;

  // --- selection + local actions (soft delete / execute) ---
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [overrides, setOverrides] = useState<Record<string, FluxStatus>>({});
  const [detailRow, setDetailRow] = useState<FluxRow | null>(null);

  // --- toast ---
  const [toast, setToast] = useState<ToastState>(null);
  const showToast = (type: ToastType, message: string) =>
    setToast({ type, message });

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  // --- data safe arrays ---
  const rows = details?.rows ?? [];
  const columns = details?.columns ?? [];

  // type ConfirmAction = "delete-selected" | "delete-row";

  const [confirmOpen, setConfirmOpen] = useState(false);
  /* const [confirmAction, setConfirmAction] =
    useState<ConfirmAction>("delete-selected"); */
  const [confirmTargetIds, setConfirmTargetIds] = useState<string[]>([]);

  // --- filtering uses EFFECTIVE STATUS (override or original) ---
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return rows.filter((r) => {
      const eff = overrides[r.id] ?? r.status;

      if (eff !== status) return false;
      if (!q) return true;

      return columns.some((c) => {
        const v = r.data[c.key];
        return v != null && String(v).toLowerCase().includes(q);
      });
    });
  }, [rows, columns, status, search, overrides]);

  // --- pagination ---
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(requestedPage, totalPages);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const total = filtered.length;
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = total === 0 ? 0 : Math.min(page * pageSize, total);

  // --- selection helpers ---
  const toggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const clearSelection = () => setSelectedIds(new Set());

  const pageIds = useMemo(() => paginated.map((r) => r.id), [paginated]);

  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const somePageSelected =
    pageIds.some((id) => selectedIds.has(id)) && !allPageSelected;

  const selectAllRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (selectAllRef.current)
      selectAllRef.current.indeterminate = somePageSelected;
  }, [somePageSelected]);

  const toggleSelectAllPage = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allPageSelected) pageIds.forEach((id) => next.delete(id));
      else pageIds.forEach((id) => next.add(id));
      return next;
    });
  };

  // --- actions ---
  const executeSelected = () => {
    if (selectedIds.size === 0) {
      showToast("info", "Aucune ligne sélectionnée.");
      return;
    }
    const count = selectedIds.size;

    setOverrides((prev) => {
      const next = { ...prev };
      selectedIds.forEach((id) => (next[id] = "traite"));
      return next;
    });

    clearSelection();
    showToast(
      "success",
      `✅ ${count} ligne${count > 1 ? "s" : ""} exécutée${count > 1 ? "s" : ""}.`,
    );
  };

  /*  const deleteSelected = () => {
    if (selectedIds.size === 0) {
      showToast("info", "Aucune ligne sélectionnée.");
      return;
    }
    const count = selectedIds.size;

    setOverrides((prev) => {
      const next = { ...prev };
      selectedIds.forEach((id) => (next[id] = "supprime")); // ✅ soft delete
      return next;
    });

    clearSelection();
    showToast("danger", `🗑️ ${count} ligne${count > 1 ? "s" : ""} supprimée${count > 1 ? "s" : ""}.`);
  }; */

  const askDeleteSelected = () => {
    if (selectedIds.size === 0) {
      showToast("info", "Aucune ligne sélectionnée.");
      return;
    }

    // setConfirmAction("delete-selected");
    setConfirmTargetIds(Array.from(selectedIds));
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    const ids = confirmTargetIds;
    if (ids.length === 0) {
      setConfirmOpen(false);
      return;
    }

    setOverrides((prev) => {
      const next = { ...prev };
      ids.forEach((id) => (next[id] = "supprime")); // ✅ soft delete
      return next;
    });

    setSelectedIds((prev) => {
      // Nettoyer la sélection des ids supprimés
      const next = new Set(prev);
      ids.forEach((id) => next.delete(id));
      return next;
    });

    setConfirmOpen(false);

    showToast(
      "danger",
      `🗑️ ${ids.length} ligne${ids.length > 1 ? "s" : ""} supprimée${ids.length > 1 ? "s" : ""}.`,
    );
  };

  const viewSelectedDetail = () => {
    if (selectedIds.size !== 1) {
      showToast("info", "Sélectionne exactement 1 ligne pour voir le détail.");
      return;
    }
    const id = Array.from(selectedIds)[0];
    const row = rows.find((r) => r.id === id);
    if (row) setDetailRow(row);
  };

  const executeFlux = () => {
    let executed = 0;

    setOverrides((prev) => {
      const next = { ...prev };
      rows.forEach((r) => {
        const eff = next[r.id] ?? r.status;
        if (eff !== "supprime") {
          next[r.id] = "traite";
          executed += 1;
        }
      });
      return next;
    });

    clearSelection();
    showToast(
      "success",
      `▶ Flux exécuté : ${executed} ligne${executed > 1 ? "s" : ""} traitée${executed > 1 ? "s" : ""}.`,
    );
  };

  const onTab = (s: FluxStatus) => {
    setStatus(s);
    setRequestedPage(1);
    clearSelection();
  };

  // --- guards ---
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

  return (
    <div className="space-y-5">
      {/* Top actions */}
      <div className="mt-4 flex items-center justify-between">
        <Link
          to={`/entreprises/${enterpriseId}/societes/${companyId}`}
          className="text-sm font-semibold text-[#289295] hover:underline"
        >
          ← Retour société
        </Link>

        <button
          type="button"
          onClick={executeFlux}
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

      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="text-sm text-slate-500">{enterprise.name}</div>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Détails Flux
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Société{" "}
          <span className="ml-1 inline-flex items-center rounded-full bg-[#289295]/10 px-3 py-1 text-xs font-semibold text-[#289295]">
            {cabinet.name}
          </span>
          <span className="ml-2 text-xs text-slate-500 font-mono">
            {fluxId}
          </span>
        </p>
      </div>

      {/* Tabs + Search + Bulk actions */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const active = status === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => onTab(t.key)}
                  className={[
                    "rounded-xl border px-3 py-2 text-sm font-semibold transition",
                    "focus:outline-none focus:ring-4",
                    active
                      ? tabActiveClasses(t.key)
                      : tabInactiveClasses(t.key),
                  ].join(" ")}
                >
                  <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-current opacity-60" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="text-sm text-slate-600">Rechercher</div>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setRequestedPage(1);
                clearSelection();
              }}
              placeholder="Taper le texte recherché…"
              className="w-[320px] max-w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-[#289295]/20"
            />
          </div>
        </div>

        {/* Bulk actions bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="text-sm text-slate-700">
            Sélection :{" "}
            <span className="font-semibold">{selectedIds.size}</span>
          </div>

          <button
            type="button"
            disabled={selectedIds.size === 0}
            onClick={executeSelected}
            className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Exécuter
          </button>

          <button
            type="button"
            disabled={selectedIds.size === 0}
            onClick={askDeleteSelected}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Supprimer
          </button>

          <button
            type="button"
            disabled={selectedIds.size !== 1}
            onClick={viewSelectedDetail}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            Voir détail
          </button>

          <button
            type="button"
            disabled={selectedIds.size === 0}
            onClick={clearSelection}
            className="ml-auto rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            Effacer
          </button>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-[980px] w-full text-sm">
            <thead className="text-slate-600">
              <tr className="border-b border-slate-200">
                <th className="px-4 py-3">
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allPageSelected}
                    onChange={toggleSelectAllPage}
                    aria-label="Sélectionner toute la page"
                  />
                </th>

                {columns.map((c, i) => (
                  <th
                    key={`${c.key}-${i}`}
                    className={
                      "px-4 py-3 text-left font-semibold " + (c.className ?? "")
                    }
                  >
                    {c.header}
                  </th>
                ))}

                <th className="px-4 py-3 text-right font-semibold">Statut</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + 3}
                    className="py-8 text-center text-slate-500"
                  >
                    Aucun élément pour ce filtre.
                  </td>
                </tr>
              ) : (
                paginated.map((r) => {
                  const eff = overrides[r.id] ?? r.status;
                  const checked = selectedIds.has(r.id);

                  return (
                    <tr
                      key={r.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRow(r.id)}
                          aria-label={`Sélectionner ${r.id}`}
                        />
                      </td>

                      {columns.map((c, i) => (
                        <td
                          key={`${c.key}-${i}`}
                          className={
                            "px-4 py-3 text-slate-800 " + (c.className ?? "")
                          }
                        >
                          {formatCell(c, r.data[c.key])}
                        </td>
                      ))}

                      <td className="px-4 py-3 text-right">
                        <span
                          className={
                            "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold " +
                            badgeClass(eff)
                          }
                        >
                          {TABS.find((t) => t.key === eff)?.label ?? eff}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setOverrides((p) => ({ ...p, [r.id]: "traite" }));
                              showToast("success", "✅ 1 ligne exécutée.");
                            }}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            Exécuter
                          </button>

                          <button
                            type="button"
                            /* onClick={() => {
                              setOverrides((p) => ({ ...p, [r.id]: "supprime" }));
                              showToast("danger", "🗑️ 1 ligne supprimée.");
                            }} */

                            onClick={() => {
                              // setConfirmAction("delete-row");
                              setConfirmTargetIds([r.id]);
                              setConfirmOpen(true);
                              showToast("danger", "🗑️ 1 ligne supprimée.");
                            }}
                            className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            Supprimer
                          </button>

                          <button
                            type="button"
                            onClick={() => setDetailRow(r)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                          >
                            Détail
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-500">
            Affichage {from}–{to} sur {total}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={setRequestedPage}
          />
        </div>
      </div>

      {/* Modal detail row */}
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

            <div className="mt-3 text-xs text-slate-500">
              ID: <span className="font-mono">{detailRow.id}</span>
            </div>

            <pre className="mt-4 max-h-[60vh] overflow-auto rounded-xl bg-slate-50 p-4 text-xs">
              {JSON.stringify(detailRow.data, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm p-4">
          <div className="mx-auto max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200">
            {/* Header */}
            <div className="flex items-start gap-3 p-5 border-b border-slate-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
                🗑️
              </div>

              <div className="flex-1">
                <h2 className="text-lg font-semibold text-slate-900">
                  Confirmer la suppression
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Voulez-vous supprimer{" "}
                  <strong>{confirmTargetIds.length} lignes</strong> ?
                </p>
              </div>

              <button
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-4 text-sm text-slate-600">
              Les lignes seront déplacées dans l’onglet
              <span className="font-semibold text-slate-900"> Supprimés</span>.
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 px-5 py-4 border-t border-slate-200">
              <button
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Annuler
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-[60] max-w-sm rounded-2xl border bg-white px-4 py-3 shadow-lg">
          <div className="inline-flex items-start gap-3">
            <span
              className={[
                "mt-0.5 inline-block h-3 w-3 rounded-full",
                toast.type === "success"
                  ? "bg-emerald-500"
                  : toast.type === "danger"
                    ? "bg-red-500"
                    : "bg-slate-500",
              ].join(" ")}
            />
            <div
              className={[
                "text-sm font-semibold",
                toast.type === "success"
                  ? "text-emerald-800"
                  : toast.type === "danger"
                    ? "text-red-800"
                    : "text-slate-800",
              ].join(" ")}
            >
              {toast.message}
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-auto rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
